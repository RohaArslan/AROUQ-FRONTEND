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
    doc = None
    try:
        doc = fitz.open(file_path)
        text = ""
        for page in doc:
            text += page.get_text()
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
def analyze_blood_reports(report_urls: ReportURLs = None):
    test_urls =  [
    "https://arouq-cui-fyp-2025.s3.eu-north-1.amazonaws.com/uploads/1748193213191_1748191701886_Report%20-%20030525-06.pdf",
    "https://arouq-cui-fyp-2025.s3.eu-north-1.amazonaws.com/uploads/1748193213655_cbc.pdf",
    "https://arouq-cui-fyp-2025.s3.eu-north-1.amazonaws.com/uploads/1748193213726_CamScanner%2004-05-2025%2017.46.pdf"
  ]
    
    urls_to_process = report_urls.urls if report_urls else test_urls

    if len(urls_to_process) != 3:
        raise HTTPException(status_code=400, detail="Missing one or more report types")

    texts = {}
    readability = {}

    for url in urls_to_process:
        file_path = download_pdf(url)
        text = extract_text_from_pdf(file_path)
        report_type = classify_report(text)
        texts[report_type] = text
        readability[report_type] = is_text_readable(text)

    eligible, reasons = analyze_reports(
        cbc_text=texts.get("cbc", ""),
        hep_b_text=texts.get("hep_b", ""),
        hep_c_text=texts.get("hep_c", "")
    )

    return {
        "readability": readability,
        "eligibility": eligible,
        "reasons": reasons if not eligible else ["All parameters appear normal"],
        "classified_reports": list(texts.keys())
    }