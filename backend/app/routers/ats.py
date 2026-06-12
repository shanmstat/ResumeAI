from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
from typing import List
import io

router = APIRouter()


class ATSResult(BaseModel):
    overall: int
    formatting: int
    keywords: int
    grammar: int
    sections: int
    readability: int
    relevance: int
    suggestions: List[str]
    missing_keywords: List[str]
    missing_sections: List[str]
    weak_statements: List[str]
    strengths: List[str]


@router.post("/analyze", response_model=ATSResult)
async def analyze_resume(file: UploadFile = File(...)):
    """
    Analyze uploaded resume for ATS compatibility.
    Accepts PDF or DOCX files.
    Returns detailed ATS scores and improvement suggestions.
    """
    if file.content_type not in [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ]:
        raise HTTPException(status_code=400, detail="Only PDF and DOCX files are supported")

    contents = await file.read()
    # TODO: Extract text from PDF/DOCX
    # TODO: Send to OpenAI for analysis
    # TODO: Parse response into ATSResult

    # Placeholder response
    return ATSResult(
        overall=72,
        formatting=85,
        keywords=60,
        grammar=90,
        sections=78,
        readability=82,
        relevance=65,
        suggestions=[
            "Add quantifiable achievements to bullet points",
            "Include relevant certifications section",
            "Use action verbs to start bullet points",
        ],
        missing_keywords=["Apache Spark", "Azure", "Machine Learning", "dbt"],
        missing_sections=["Certifications", "Projects"],
        weak_statements=[
            '"Worked on data analysis projects" → "Led data analysis initiative resulting in 25% efficiency improvement"'
        ],
        strengths=["Clear formatting", "Strong work experience"],
    )
