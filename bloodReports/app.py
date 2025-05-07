from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import fitz  # PyMuPDF
import requests
import tempfile
import os

app = FastAPI()

class ReportURLs(BaseModel):
    urls: list[str]  # Accept any 3 PDF URLs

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
    try:
        doc = fitz.open(file_path)
        text = ""
        for page in doc:
            text += page.get_text()
        return text.strip()
    finally:
        os.remove(file_path)

def is_text_readable(text: str) -> bool:
    return len(text.split()) > 50

def classify_report(text: str) -> str:
    lower = text.lower()
    if "hemoglobin" in lower or "wbc" in lower or "platelet" in lower or "rbc" in lower:
        return "cbc"
    if "hbsag" in lower or "hepatitis b" in lower:
        return "hep_b"
    if "hcv" in lower or "hepatitis c" in lower:
        return "hep_c"
    return "unknown"

def analyze_reports(cbc_text, hep_b_text, hep_c_text):
    reasons = []
    eligible = True

    if "reactive" in hep_b_text.lower():
        eligible = False
        reasons.append("Hepatitis B is reactive")

    if "reactive" in hep_c_text.lower():
        eligible = False
        reasons.append("Hepatitis C is reactive")

    if "hemoglobin" not in cbc_text.lower():
        reasons.append("CBC report does not contain Hemoglobin info")

    return eligible, reasons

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
