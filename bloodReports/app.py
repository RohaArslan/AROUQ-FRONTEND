from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import fitz  # PyMuPDF (unused, can be removed if not used elsewhere)
import requests
import tempfile
import re
import os

from pdf2image import convert_from_path
from PIL import Image
import pytesseract

app = FastAPI()

class ReportURLs(BaseModel):
    urls: list[str]

def download_pdf(url: str) -> str:
    try:
        response = requests.get(url)
        response.raise_for_status()
        temp_file = tempfile.NamedTemporaryFile(delete=False, suffix=".pdf")
        temp_file.write(response.content)
        temp_file.close()
        return temp_file.name
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Download failed: {str(e)}")

def extract_text_from_pdf(file_path: str) -> str:
    text = ""
    try:
        images = convert_from_path(file_path)
        for img in images:
            page_text = pytesseract.image_to_string(img)
            text += page_text + "\n"
        return text.strip()
    finally:
        if doc:
            doc.close()  # Close the file before removing
        os.remove(file_path)

def is_text_readable(text: str) -> bool:
    return len(text.split()) > 50

def classify_report(text: str) -> str:
    lower = text.lower()
    if "hemoglobin" in lower or "wbc" in lower or "platelet" in lower or "rbc" in lower:
        return "cbc"
    return "unknown"

def extract_cbc_values(text: str):
    rbc = wbc = platelet = None
    lines = text.lower().splitlines()

    for line in lines:
        clean_line = line.strip()
        parts = re.split(r'\s{1,}', clean_line)

        # RBC
        if not rbc and "rbc" in clean_line and "total" in clean_line:
            numbers = [float(p) for p in parts if re.match(r"^\d+\.?\d*$", p)]
            if numbers:
                val = numbers[-1]
                if val > 10 and re.search(r"x10", clean_line):
                    rbc = val / 10  # Normalize if unit implies ×10^12/L
                else:
                    rbc = val

        # WBC
        if not wbc and ("wbc" in clean_line or "white" in clean_line):
            numbers = [float(p) for p in parts if re.match(r"^\d+\.?\d*$", p)]
            if numbers:
                wbc = numbers[-1]  # Usually no normalization needed

        # Platelets
        if not platelet and "platelet" in clean_line:
            numbers = [float(p) for p in parts if re.match(r"^\d+\.?\d*$", p)]
            if numbers:
                platelet = numbers[-1]  # Use as-is; no multiplication

    return rbc, wbc, platelet
def analyze_cbc_report(rbc, wbc, platelet):
    print("Extracted values:", rbc, wbc, platelet)
    if rbc is None or wbc is None or platelet is None:
        return "normal"  # Incomplete data, assume normal
    if (
        rbc < 4.5 or rbc > 6.0 or
        wbc < 4.0 or wbc > 11.0 or
        platelet < 150 or platelet > 450
    ):
        return "bad"
    return "good"

@app.post("/analyze-reports")
def analyze_blood_reports(report_urls: ReportURLs):
    if len(report_urls.urls) != 3:
        raise HTTPException(status_code=400, detail="Please provide exactly 3 report URLs")

    texts = {}
    readability = {}

    for url in report_urls.urls:
        pdf_path = download_pdf(url)
        text = extract_text_from_pdf(pdf_path)
        label = classify_report(text)

        if label in texts:
            raise HTTPException(status_code=400, detail="Duplicate report types detected")
        if label == "unknown":
            raise HTTPException(status_code=400, detail="Could not classify one of the reports")

        texts[label] = text
        readability[label] = is_text_readable(text)

    if len(texts) != 3:
        raise HTTPException(status_code=400, detail="Missing one or more report types")

    eligible, reasons = analyze_reports(
        cbc_text=texts["cbc"],
        hep_b_text=texts["hep_b"],
        hep_c_text=texts["hep_c"]
    )

    return {
        "readability": readability,
        "eligibility": eligible,
        "reasons": reasons if not eligible else ["All parameters appear normal"],
        "classified_reports": list(texts.keys())
    }
