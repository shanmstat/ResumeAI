"use client";
import { useState, useCallback } from "react";
import TopNav from "@/components/layout/TopNav";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import ScoreRing from "@/components/ui/ScoreRing";
import ProgressBar from "@/components/ui/ProgressBar";
import Badge from "@/components/ui/Badge";
import { Upload, Sparkles, CheckCircle, XCircle, AlertTriangle, FileText } from "lucide-react";
import { useDropzone } from "react-dropzone";

const mockMatchResult = {
  overallMatch: 78,
  skillMatch: 82,
  experienceMatch: 75,
  keywordMatch: 68,
  matchedSkills: ["SQL", "Power BI", "Python", "Data Analysis", "Excel", "Business Intelligence"],
  missingSkills: ["Apache Spark", "Azure Data Factory", "dbt", "Databricks"],
  resumeSuggestions: [
    "Add 'Azure' experience — the JD specifically mentions Azure Data Factory",
    "Mention 'ETL pipelines' explicitly in your Data Engineer experience",
    "Highlight Databricks/Spark projects if any",
    "Add a 'Projects' section with quantified impact metrics",
  ],
  profileSuggestions: [
    "Update Naukri headline to include 'Data Engineer'",
    "Add missing skills from JD to your Naukri profile",
    "Enable LinkedIn 'Open to Work' with matching role tags",
  ],
  jobDetails: {
    title: "Senior Data Analyst / Data Engineer",
    company: "ABC Tech Solutions",
    location: "Bangalore / Remote",
    experience: "3-6 Years",
    salary: "₹12-18 LPA",
  },
};

export default function JobMatchPage() {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jdText, setJdText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<typeof mockMatchResult | null>(null);

  const onDrop = useCallback((files: File[]) => { if (files.length) setResumeFile(files[0]); }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { "application/pdf": [".pdf"], "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"] }, maxFiles: 1 });

  const analyze = () => {
    setAnalyzing(true);
    setTimeout(() => { setResult(mockMatchResult); setAnalyzing(false); }, 2200);
  };

  return (
    <div className="flex flex-col">
      <TopNav title="Job Description Matching" />
      <div className="p-6 space-y-6">
        {!result ? (
          <div className="max-w-2xl mx-auto space-y-6">
            <Card>
              <CardTitle className="mb-1">Upload Resume</CardTitle>
              <CardDescription className="mb-4">PDF or DOCX format</CardDescription>
              <div
                {...getRootProps()}
                className={`cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-colors ${isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-blue-400 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-800"}`}
              >
                <input {...getInputProps()} />
                <Upload className="mx-auto mb-2 h-8 w-8 text-gray-400" />
                {resumeFile ? (
                  <p className="font-medium text-gray-900 dark:text-white">{resumeFile.name}</p>
                ) : (
                  <p className="text-gray-500 text-sm">Drop resume here or click to browse</p>
                )}
              </div>
            </Card>

            <Card>
              <CardTitle className="mb-1">Paste Job Description</CardTitle>
              <CardDescription className="mb-4">Copy the full JD from Naukri, LinkedIn, or any job portal</CardDescription>
              <textarea
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                placeholder="Paste the full job description here..."
                rows={10}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 resize-none"
              />
            </Card>

            <Button
              className="w-full"
              disabled={!resumeFile || jdText.length < 50}
              loading={analyzing}
              onClick={analyze}
            >
              <Sparkles className="h-4 w-4" /> Analyze Match Score
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Match Analysis</h2>
              <Button variant="outline" onClick={() => { setResult(null); setJdText(""); setResumeFile(null); }}>New Analysis</Button>
            </div>

            {/* Job Details */}
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <div className="flex flex-wrap gap-4 text-sm">
                <div><p className="text-gray-500 text-xs">Role</p><p className="font-semibold text-gray-900 dark:text-white">{result.jobDetails.title}</p></div>
                <div><p className="text-gray-500 text-xs">Company</p><p className="font-semibold text-gray-900 dark:text-white">{result.jobDetails.company}</p></div>
                <div><p className="text-gray-500 text-xs">Location</p><p className="font-semibold text-gray-900 dark:text-white">{result.jobDetails.location}</p></div>
                <div><p className="text-gray-500 text-xs">Experience</p><p className="font-semibold text-gray-900 dark:text-white">{result.jobDetails.experience}</p></div>
                <div><p className="text-gray-500 text-xs">Salary</p><p className="font-semibold text-green-600">{result.jobDetails.salary}</p></div>
              </div>
            </Card>

            {/* Score Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Overall Match", score: result.overallMatch },
                { label: "Skill Match", score: result.skillMatch },
                { label: "Experience", score: result.experienceMatch },
                { label: "Keywords", score: result.keywordMatch },
              ].map((s) => (
                <Card key={s.label} className="flex flex-col items-center py-4">
                  <ScoreRing score={s.score} size="md" />
                  <p className="mt-2 text-xs text-gray-500">{s.label}</p>
                </Card>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardTitle className="mb-4 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" /> Matched Skills
                </CardTitle>
                <div className="flex flex-wrap gap-2">
                  {result.matchedSkills.map((s) => <Badge key={s} variant="success">{s}</Badge>)}
                </div>
              </Card>

              <Card>
                <CardTitle className="mb-4 flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-red-500" /> Missing Skills
                </CardTitle>
                <div className="flex flex-wrap gap-2">
                  {result.missingSkills.map((s) => <Badge key={s} variant="danger">{s}</Badge>)}
                </div>
              </Card>

              <Card>
                <CardTitle className="mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-500" /> Resume Improvements
                </CardTitle>
                <ul className="space-y-2">
                  {result.resumeSuggestions.map((s, i) => (
                    <li key={i} className="flex gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <AlertTriangle className="h-4 w-4 text-yellow-500 shrink-0 mt-0.5" /> {s}
                    </li>
                  ))}
                </ul>
              </Card>

              <Card>
                <CardTitle className="mb-4 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" /> Profile Improvements
                </CardTitle>
                <ul className="space-y-2">
                  {result.profileSuggestions.map((s, i) => (
                    <li key={i} className="flex gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <AlertTriangle className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" /> {s}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1"><Sparkles className="h-4 w-4" /> Auto-Optimize Resume for this JD</Button>
              <Button variant="outline">Generate Tailored Cover Letter</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
