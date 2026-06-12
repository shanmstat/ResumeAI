"use client";
import { useState, useCallback } from "react";
import TopNav from "@/components/layout/TopNav";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import ScoreRing from "@/components/ui/ScoreRing";
import ProgressBar from "@/components/ui/ProgressBar";
import Badge from "@/components/ui/Badge";
import { Upload, FileText, CheckCircle, XCircle, AlertTriangle, Sparkles } from "lucide-react";
import { useDropzone } from "react-dropzone";

const mockATSResult = {
  overall: 72,
  formatting: 85,
  keywords: 60,
  grammar: 90,
  sections: 78,
  readability: 82,
  relevance: 65,
  suggestions: [
    "Add more quantifiable achievements (e.g., 'Increased sales by 30%')",
    "Include relevant certifications section",
    "Use action verbs to start bullet points",
    "Optimize keyword density for target role",
    "Add a dedicated Skills section with technical tools",
  ],
  missingKeywords: ["Apache Spark", "Azure", "Machine Learning", "dbt", "Snowflake", "Data Pipeline", "ETL Design"],
  missingSection: ["Certifications", "Projects"],
  weakStatements: [
    '"Worked on data analysis projects" → "Led data analysis initiative resulting in 25% efficiency improvement"',
    '"Helped with reporting" → "Automated 15+ weekly reports using Python, saving 8 hours/week"',
  ],
  strengths: ["Clear formatting", "Strong work experience", "Good use of metrics in 2 bullets", "ATS-readable fonts"],
};

export default function ATSAnalyzerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<typeof mockATSResult | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) setFile(acceptedFiles[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"], "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"] },
    maxFiles: 1,
  });

  const analyze = () => {
    if (!file) return;
    setAnalyzing(true);
    setTimeout(() => {
      setResult(mockATSResult);
      setAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col">
      <TopNav title="ATS Resume Analyzer" />
      <div className="p-6 space-y-6">
        {!result ? (
          <div className="max-w-2xl mx-auto space-y-6">
            <Card>
              <CardTitle>Upload Your Resume</CardTitle>
              <CardDescription className="mb-6">Get a detailed ATS compatibility report with improvement suggestions</CardDescription>

              <div
                {...getRootProps()}
                className={`cursor-pointer rounded-xl border-2 border-dashed p-12 text-center transition-colors ${isDragActive ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20" : "border-gray-300 hover:border-blue-400 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-800"}`}
              >
                <input {...getInputProps()} />
                <Upload className="mx-auto mb-4 h-12 w-12 text-gray-400" />
                {file ? (
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{file.name}</p>
                    <p className="text-sm text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
                  </div>
                ) : (
                  <>
                    <p className="text-lg font-medium text-gray-900 dark:text-white">Drag & drop your resume</p>
                    <p className="text-gray-500 mt-1">or click to browse</p>
                    <p className="text-xs text-gray-400 mt-2">Supports PDF, DOCX</p>
                  </>
                )}
              </div>

              {file && (
                <div className="mt-6 flex gap-3">
                  <Button onClick={analyze} loading={analyzing} className="flex-1">
                    <Sparkles className="h-4 w-4" /> Analyze with AI
                  </Button>
                  <Button variant="outline" onClick={() => setFile(null)}>Remove</Button>
                </div>
              )}
            </Card>

            <Card className="bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800">
              <div className="flex gap-3">
                <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-blue-900 dark:text-blue-300">What we analyze</p>
                  <ul className="mt-2 space-y-1 text-sm text-blue-700 dark:text-blue-400">
                    {["ATS Compatibility Score", "Keyword Density & Missing Keywords", "Formatting Quality", "Section Completeness", "Grammar & Readability", "Experience Relevance"].map((item) => (
                      <li key={item} className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5" /> {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Analysis Results</h2>
                <p className="text-gray-500 text-sm">{file?.name}</p>
              </div>
              <Button variant="outline" onClick={() => { setResult(null); setFile(null); }}>Analyze Another</Button>
            </div>

            {/* Score Overview */}
            <div className="grid md:grid-cols-4 gap-4">
              <Card className="md:col-span-1 flex flex-col items-center py-6">
                <ScoreRing score={result.overall} size="lg" label="Overall ATS Score" />
                <Badge
                  variant={result.overall >= 80 ? "success" : result.overall >= 60 ? "warning" : "danger"}
                  className="mt-3"
                >
                  {result.overall >= 80 ? "Excellent" : result.overall >= 60 ? "Needs Work" : "Poor"}
                </Badge>
              </Card>
              <Card className="md:col-span-3">
                <CardTitle className="mb-4">Detailed Scores</CardTitle>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Formatting", value: result.formatting },
                    { label: "Keywords", value: result.keywords },
                    { label: "Grammar", value: result.grammar },
                    { label: "Sections", value: result.sections },
                    { label: "Readability", value: result.readability },
                    { label: "Relevance", value: result.relevance },
                  ].map((s) => (
                    <ProgressBar key={s.label} label={s.label} value={s.value} />
                  ))}
                </div>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Suggestions */}
              <Card>
                <CardTitle className="mb-4 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-500" /> Improvement Suggestions
                </CardTitle>
                <ul className="space-y-3">
                  {result.suggestions.map((s, i) => (
                    <li key={i} className="flex gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 text-xs font-semibold">{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Missing Keywords */}
              <Card>
                <CardTitle className="mb-4 flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-red-500" /> Missing Keywords
                </CardTitle>
                <div className="flex flex-wrap gap-2">
                  {result.missingKeywords.map((kw) => (
                    <span key={kw} className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">{kw}</span>
                  ))}
                </div>
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Missing Sections</p>
                  <div className="flex flex-wrap gap-2">
                    {result.missingSection.map((s) => (
                      <Badge key={s} variant="warning">{s}</Badge>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Strengths */}
              <Card>
                <CardTitle className="mb-4 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" /> Strengths
                </CardTitle>
                <ul className="space-y-2">
                  {result.strengths.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <CheckCircle className="h-4 w-4 text-green-500 shrink-0" /> {s}
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Weak Statements */}
              <Card>
                <CardTitle className="mb-4">Weak Statement Examples</CardTitle>
                <div className="space-y-3">
                  {result.weakStatements.map((s, i) => (
                    <div key={i} className="rounded-lg bg-gray-50 dark:bg-gray-700/50 p-3 text-sm text-gray-700 dark:text-gray-300 font-mono">{s}</div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1">
                <Sparkles className="h-4 w-4" /> Auto-Optimize Resume
              </Button>
              <Button variant="outline">Download Full Report</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
