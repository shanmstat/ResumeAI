from fastapi import APIRouter, UploadFile, File
from pydantic import BaseModel
from typing import List

router = APIRouter()


class JobMatchRequest(BaseModel):
    resume_text: str
    job_description: str


class JobMatchResult(BaseModel):
    overall_match: int
    skill_match: int
    experience_match: int
    keyword_match: int
    matched_skills: List[str]
    missing_skills: List[str]
    resume_suggestions: List[str]
    profile_suggestions: List[str]


@router.post("/analyze", response_model=JobMatchResult)
async def analyze_job_match(request: JobMatchRequest):
    """Calculate match percentage between resume and job description."""
    # TODO: Use embeddings + GPT to compare resume vs JD
    return JobMatchResult(
        overall_match=78,
        skill_match=82,
        experience_match=75,
        keyword_match=68,
        matched_skills=["SQL", "Power BI", "Python", "Data Analysis"],
        missing_skills=["Apache Spark", "Azure Data Factory", "dbt"],
        resume_suggestions=["Add Azure experience", "Mention ETL pipelines explicitly"],
        profile_suggestions=["Update Naukri headline to include target role"],
    )
