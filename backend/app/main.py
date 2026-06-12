from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import resume, ats, job_match, cover_letter, interview, career

app = FastAPI(
    title="CareerPilot AI API",
    description="AI-powered career acceleration platform backend",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://careerpilot.ai"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(resume.router, prefix="/api/resume", tags=["Resume"])
app.include_router(ats.router, prefix="/api/ats", tags=["ATS"])
app.include_router(job_match.router, prefix="/api/job-match", tags=["Job Match"])
app.include_router(cover_letter.router, prefix="/api/cover-letter", tags=["Cover Letter"])
app.include_router(interview.router, prefix="/api/interview", tags=["Interview"])
app.include_router(career.router, prefix="/api/career", tags=["Career"])


@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "CareerPilot AI API"}
