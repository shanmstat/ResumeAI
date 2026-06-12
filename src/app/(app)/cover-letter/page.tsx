"use client";
import { useState } from "react";
import TopNav from "@/components/layout/TopNav";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Sparkles, Copy, Download, CheckCircle, RefreshCw } from "lucide-react";

const tones = ["Professional", "Executive", "Technical", "Creative"];
const mockLetter = `Dear Hiring Manager,

I am writing to express my strong interest in the Senior Data Analyst position at ABC Tech Solutions. With over 3 years of hands-on experience transforming complex datasets into actionable business insights using SQL, Python, and Power BI, I am confident in my ability to contribute meaningfully to your data-driven initiatives.

In my current role, I have successfully:
• Designed and deployed 15+ automated Power BI dashboards, reducing manual reporting time by 60%
• Built SQL-based ETL pipelines processing 2M+ records daily with 99.9% accuracy
• Collaborated with cross-functional teams to deliver data insights that increased operational efficiency by 25%

What excites me most about ABC Tech Solutions is your commitment to data-driven innovation and the scale of your analytics challenges. I am particularly eager to contribute to your cloud migration project and help establish scalable data infrastructure.

I hold a Bachelor's degree in Computer Science and have completed the Google Data Analytics Professional Certificate. I am actively expanding my expertise in Azure Data Factory and Databricks to align with your tech stack requirements.

I would welcome the opportunity to discuss how my technical skills and business acumen can add immediate value to your team. I am available for an interview at your earliest convenience.

Thank you for considering my application.

Warm regards,
Alex Johnson
shanmstat@gmail.com | LinkedIn: linkedin.com/in/alexjohnson`;

export default function CoverLetterPage() {
  const [step, setStep] = useState(1);
  const [tone, setTone] = useState("Professional");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [jd, setJd] = useState("");
  const [generating, setGenerating] = useState(false);
  const [letter, setLetter] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const generate = () => {
    setGenerating(true);
    setTimeout(() => { setLetter(mockLetter); setGenerating(false); setStep(3); }, 2000);
  };

  const copy = () => {
    if (letter) { navigator.clipboard.writeText(letter); setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };

  return (
    <div className="flex flex-col">
      <TopNav title="Cover Letter Generator" />
      <div className="p-6 space-y-6 max-w-3xl mx-auto w-full">

        {/* Steps */}
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold ${step >= s ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-500 dark:bg-gray-700"}`}>{s}</div>
              {s < 3 && <div className={`h-0.5 w-12 ${step > s ? "bg-blue-600" : "bg-gray-200 dark:bg-gray-700"}`} />}
            </div>
          ))}
          <span className="ml-2 text-sm text-gray-500">
            {step === 1 ? "Job Details" : step === 2 ? "Tone & Style" : "Generated Letter"}
          </span>
        </div>

        {step === 1 && (
          <Card>
            <CardTitle className="mb-1">Job Details</CardTitle>
            <CardDescription className="mb-6">Provide information about the role you&apos;re applying for</CardDescription>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Target Company *</label>
                <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="e.g., TCS, Infosys, Accenture" className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Target Role *</label>
                <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g., Senior Data Analyst" className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Job Description (optional)</label>
                <textarea value={jd} onChange={(e) => setJd(e.target.value)} placeholder="Paste the JD for a highly personalized letter..." rows={6} className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 resize-none" />
              </div>
              <Button className="w-full" disabled={!company || !role} onClick={() => setStep(2)}>Continue</Button>
            </div>
          </Card>
        )}

        {step === 2 && (
          <Card>
            <CardTitle className="mb-1">Choose Tone & Style</CardTitle>
            <CardDescription className="mb-6">Select the writing style that matches your target role and company culture</CardDescription>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {tones.map((t) => (
                <button
                  key={t}
                  onClick={() => setTone(t)}
                  className={`rounded-xl border-2 p-4 text-left transition-all ${tone === t ? "border-blue-500 bg-blue-50 dark:bg-blue-900/30" : "border-gray-200 hover:border-blue-300 dark:border-gray-700"}`}
                >
                  <p className="font-semibold text-gray-900 dark:text-white">{t}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {t === "Professional" ? "Formal, structured, industry-standard" :
                     t === "Executive" ? "Confident, strategic, leadership-focused" :
                     t === "Technical" ? "Detail-oriented, skills-centric, precise" :
                     "Engaging, personality-driven, innovative"}
                  </p>
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
              <Button className="flex-1" loading={generating} onClick={generate}>
                <Sparkles className="h-4 w-4" /> Generate Cover Letter
              </Button>
            </div>
          </Card>
        )}

        {step === 3 && letter && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 px-3 py-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm text-green-800 dark:text-green-300">Cover letter generated for {company}</span>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => { setStep(2); setLetter(null); }}>
                  <RefreshCw className="h-3.5 w-3.5" /> Regenerate
                </Button>
                <Button variant="outline" size="sm" onClick={copy}>
                  {copied ? <CheckCircle className="h-3.5 w-3.5 text-green-500" /> : <Copy className="h-3.5 w-3.5" />}
                </Button>
                <Button size="sm">
                  <Download className="h-3.5 w-3.5" /> Export PDF
                </Button>
              </div>
            </div>

            <Card>
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-2">
                  <span className="text-xs text-gray-500">Tone:</span>
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400">{tone}</span>
                </div>
                <span className="text-xs text-gray-400">{letter.split(" ").length} words</span>
              </div>
              <textarea
                value={letter}
                onChange={(e) => setLetter(e.target.value)}
                rows={24}
                className="w-full rounded-lg bg-gray-50 dark:bg-gray-700/50 p-4 text-sm text-gray-700 dark:text-gray-300 outline-none focus:ring-1 focus:ring-blue-500 resize-none font-sans leading-relaxed border border-gray-200 dark:border-gray-700"
              />
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
