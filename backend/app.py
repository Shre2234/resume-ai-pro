from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import shutil
import os
import json
from datetime import datetime

from resume_parser import extract_text
from skills import extract_skills
from ats_engine import calculate_ats
from job_match import analyze_job_match

app = FastAPI(title="ResumeAI Pro API")

# =====================================================
# CORS
# =====================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =====================================================
# Folders
# =====================================================

UPLOAD_FOLDER = "uploads"
ANALYSIS_FOLDER = "analysis"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(ANALYSIS_FOLDER, exist_ok=True)

# =====================================================
# Home
# =====================================================

@app.get("/")
def home():
    return {
        "status": "running",
        "message": "ResumeAI Pro Backend 🚀"
    }

# =====================================================
# Upload Resume
# =====================================================

@app.post("/upload")
async def upload_resume(file: UploadFile = File(...)):

    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Extract text
    extracted_text = extract_text(file_path)

    # Extract skills
    skills = extract_skills(extracted_text)

    # ATS Analysis
    analysis = calculate_ats(skills)

    # -----------------------------
    # Prepare dashboard data
    # -----------------------------

    analysis_data = {
        "resume_score": analysis.get("resume_score", 0),
        "ats_score": analysis.get("ats_score", 0),
        "job_match": analysis.get("job_match", 0),
        "ai_reviews": 1,

        "latest_resume": file.filename,

        "uploaded_on": datetime.now().strftime("%d %b %Y %H:%M"),

        "skills": skills,

        "recommendation": analysis.get(
            "recommendation",
            "Resume analyzed successfully."
        )
    }

    # Save latest analysis
    with open(
        os.path.join(ANALYSIS_FOLDER, "latest_analysis.json"),
        "w",
        encoding="utf-8"
    ) as f:
        json.dump(analysis_data, f, indent=4)

    return {
        "status": "success",
        "filename": file.filename,
        "text": extracted_text,
        "skills": skills,
        "analysis": analysis,
    }

# =====================================================
# Job Match
# =====================================================

class JobRequest(BaseModel):
    resume_text: str
    job_description: str

@app.post("/job-match")
def job_match(data: JobRequest):

    result = analyze_job_match(
        data.resume_text,
        data.job_description
    )

    return {
        "status": "success",
        **result
    }

# =====================================================
# Dashboard API
# =====================================================

@app.get("/dashboard")
def dashboard():

    analysis_file = os.path.join(
        ANALYSIS_FOLDER,
        "latest_analysis.json"
    )

    if os.path.exists(analysis_file):
        with open(
            analysis_file,
            "r",
            encoding="utf-8"
        ) as f:
            return json.load(f)

    # Default response if no resume has been uploaded yet
    return {
        "resume_score": 0,
        "ats_score": 0,
        "job_match": 0,
        "ai_reviews": 0,
        "latest_resume": "No resume uploaded",
        "uploaded_on": "-",
        "skills": [],
        "recommendation": "Upload a resume to begin analysis."
    }