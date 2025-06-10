from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import fitz  # PyMuPDF
import requests
import tempfile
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
        os.remove(file_path)

def is_text_readable(text: str) -> bool:
    return len(text.split()) > 50

def classify_report(text: str) -> str:
    lower = text.lower()
    if "hemoglobin" in lower or "wbc" in lower or "platelet" in lower or "rbc" in lower:
        return "cbc"
    return "unknown"

def analyze_cbc_report(text: str) -> str:
    lower = text.lower()

    if "hemoglobin" not in lower or "wbc" not in lower or "platelet" not in lower:
        return "normal"
    if "low" in lower or "high" in lower or "abnormal" in lower:
        return "bad"
    return "good"

@app.post("/analyze-reports")
def analyze_cbc_only(report_urls: ReportURLs):
    if len(report_urls.urls) != 1:
        raise HTTPException(status_code=400, detail="Exactly one report should be uploaded")

    url = report_urls.urls[0]

    pdf_path = download_pdf(url)
    text = extract_text_from_pdf(pdf_path)

    if not is_text_readable(text):
        raise HTTPException(status_code=400, detail="The report is not readable")

    report_type = classify_report(text)

    if report_type != "cbc":
        raise HTTPException(status_code=400, detail="Uploaded report is not a CBC report")

    health = analyze_cbc_report(text)

    return { "health": health }
