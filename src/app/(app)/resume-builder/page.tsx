"use client";
import { useState } from "react";
import TopNav from "@/components/layout/TopNav";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { mockResumes } from "@/lib/mockData";
import { Plus, FileText, Download, Edit2, Copy, Sparkles, ChevronRight, Star } from "lucide-react";

const templates = [
  { id: "modern", name: "Modern Professional", tags: ["ATS-Friendly", "Popular"], preview: "bg-gradient-to-br from-blue-600 to-blue-400" },
  { id: "corporate", name: "Corporate Classic", tags: ["Traditional"], preview: "bg-gradient-to-br from-gray-700 to-gray-500" },
  { id: "technical", name: "Tech Specialist", tags: ["ATS-Friendly", "Engineering"], preview: "bg-gradient-to-br from-purple-600 to-purple-400" },
  { id: "creative", name: "Creative Designer", tags: ["Visual"], preview: "bg-gradient-to-br from-pink-500 to-orange-400" },
  { id: "executive", name: "Executive Elite", tags: ["Senior", "C-Suite"], preview: "bg-gradient-to-br from-green-600 to-teal-400" },
  { id: "minimal", name: "Clean Minimal", tags: ["ATS-Friendly", "Simple"], preview: "bg-gradient-to-br from-slate-500 to-slate-300" },
];

const targetRoles = [
  "Data Analyst", "Business Analyst", "Data Engineer", "Data Scientist",
  "Software Developer", "Power BI Developer", "ML Engineer", "Generic Professional",
];

export default function ResumeBuilderPage() {
  const [view, setView] = useState<"list" | "new" | "template">("list");
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 2000);
  };

  return (
    <div className="flex flex-col">
      <TopNav title="Resume Builder" />
      <div className="p-6 space-y-6">

        {view === "list" && (
          <>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">{mockResumes.length} resumes</p>
              </div>
              <Button onClick={() => setView("new")}>
                <Plus className="h-4 w-4" /> Create New Resume
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockResumes.map((resume) => (
                <Card key={resume.id} hover>
                  <div className="mb-4 flex h-32 items-center justify-center rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-900/40">
                    <FileText className="h-12 w-12 text-blue-400" />
                  </div>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{resume.title}</h3>
                      <p className="text-sm text-gray-500">{resume.targetRole} · {resume.template}</p>
                    </div>
                    <div className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${resume.atsScore >= 75 ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                      <Star className="h-3 w-3" /> {resume.atsScore}
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mb-4">Modified {resume.lastModified}</p>
                  <div className="flex gap-2">
                    <Button variant="primary" size="sm" className="flex-1">
                      <Edit2 className="h-3.5 w-3.5" /> Edit
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Copy className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </Card>
              ))}

              <Card hover onClick={() => setView("new")} className="flex flex-col items-center justify-center border-dashed border-2 min-h-[240px]">
                <Plus className="h-8 w-8 text-gray-400 mb-2" />
                <p className="text-sm text-gray-500">Create New Resume</p>
              </Card>
            </div>

            {/* AI Generate Section */}
            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-5 w-5" />
                    <h3 className="text-lg font-semibold">AI Resume Generator</h3>
                  </div>
                  <p className="text-blue-100 text-sm">Generate a complete, ATS-optimized resume in under 2 minutes. Just describe your experience and let AI do the rest.</p>
                </div>
                <Button variant="secondary" className="bg-white text-blue-600 hover:bg-blue-50 shrink-0">
                  Generate with AI <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          </>
        )}

        {view === "new" && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" onClick={() => setView("list")}>← Back</Button>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Create New Resume</h2>
            </div>

            {/* Role Selection */}
            <Card>
              <CardTitle className="mb-2">Select Target Role</CardTitle>
              <CardDescription className="mb-4">Choose the role you&apos;re targeting — AI will optimize content for it</CardDescription>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {targetRoles.map((role) => (
                  <button
                    key={role}
                    onClick={() => setSelectedRole(role)}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${selectedRole === role ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" : "border-gray-200 text-gray-600 hover:border-blue-300 dark:border-gray-700 dark:text-gray-400"}`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </Card>

            {/* Template Selection */}
            <Card>
              <CardTitle className="mb-2">Choose Template</CardTitle>
              <CardDescription className="mb-4">All templates are ATS-compatible</CardDescription>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {templates.map((tmpl) => (
                  <div
                    key={tmpl.id}
                    onClick={() => setSelectedTemplate(tmpl.id)}
                    className={`cursor-pointer rounded-xl border-2 overflow-hidden transition-all ${selectedTemplate === tmpl.id ? "border-blue-500 shadow-lg" : "border-gray-200 dark:border-gray-700"}`}
                  >
                    <div className={`h-24 ${tmpl.preview} flex items-center justify-center`}>
                      <FileText className="h-8 w-8 text-white/80" />
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{tmpl.name}</p>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {tmpl.tags.map((t) => (
                          <span key={t} className="rounded text-[10px] bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 text-gray-600 dark:text-gray-400">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <div className="flex gap-3">
              <Button
                className="flex-1"
                disabled={!selectedRole || !selectedTemplate}
                onClick={handleGenerate}
                loading={generating}
              >
                <Sparkles className="h-4 w-4" /> Generate AI Resume
              </Button>
              <Button variant="outline" disabled={!selectedRole || !selectedTemplate}>
                Build Manually
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
