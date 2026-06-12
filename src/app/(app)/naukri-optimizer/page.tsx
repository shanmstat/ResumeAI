"use client";
import { useState } from "react";
import TopNav from "@/components/layout/TopNav";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import ScoreRing from "@/components/ui/ScoreRing";
import ProgressBar from "@/components/ui/ProgressBar";
import Badge from "@/components/ui/Badge";
import { naukriOptimizationData } from "@/lib/mockData";
import { Briefcase, Copy, CheckCircle, Sparkles, Eye, AlertTriangle, ArrowUpRight } from "lucide-react";

export default function NaukriOptimizerPage() {
  const [optimized, setOptimized] = useState(false);
  const [optimizing, setOptimizing] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const data = naukriOptimizationData;

  const copyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const optimize = () => {
    setOptimizing(true);
    setTimeout(() => { setOptimized(true); setOptimizing(false); }, 2000);
  };

  return (
    <div className="flex flex-col">
      <TopNav title="Naukri Profile Optimizer" />
      <div className="p-6 space-y-6">

        {/* Score Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="flex flex-col items-center py-4">
            <ScoreRing score={data.scores.naukriScore} size="md" />
            <p className="mt-2 text-xs text-gray-500">Naukri Score</p>
          </Card>
          <Card className="flex flex-col items-center py-4">
            <ScoreRing score={data.scores.recruiterVisibility} size="md" />
            <p className="mt-2 text-xs text-gray-500">Recruiter Visibility</p>
          </Card>
          <Card className="flex flex-col items-center py-4">
            <ScoreRing score={data.scores.completeness} size="md" />
            <p className="mt-2 text-xs text-gray-500">Profile Completeness</p>
          </Card>
          <Card className="flex flex-col items-center py-4">
            <ScoreRing score={data.scores.keywordCoverage} size="md" />
            <p className="mt-2 text-xs text-gray-500">Keyword Coverage</p>
          </Card>
        </div>

        {!optimized ? (
          <Card className="max-w-lg mx-auto text-center py-8">
            <div className="mb-4 flex h-16 w-16 mx-auto items-center justify-center rounded-2xl bg-blue-50 dark:bg-blue-900/30">
              <Briefcase className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Optimize Your Naukri Profile</h3>
            <p className="text-gray-500 text-sm mb-6">
              AI will generate an optimized headline, summary, and skill list to maximize recruiter search visibility.
            </p>
            <Button loading={optimizing} onClick={optimize} className="w-full">
              <Sparkles className="h-4 w-4" /> Generate Optimized Profile
            </Button>
          </Card>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center gap-2 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <p className="text-sm font-medium text-green-800 dark:text-green-300">Profile optimization complete! Copy the content below to your Naukri profile.</p>
            </div>

            {/* Headline */}
            <Card>
              <div className="flex items-start justify-between mb-2">
                <CardTitle>Optimized Headline</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => copyText("headline", data.headline)}>
                  {copied === "headline" ? <CheckCircle className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <p className="text-gray-700 dark:text-gray-300 rounded-lg bg-gray-50 dark:bg-gray-700/50 p-3 text-sm font-medium">{data.headline}</p>
              <p className="text-xs text-gray-400 mt-2">Tip: Include your current location and preferred work mode (Remote/Hybrid)</p>
            </Card>

            {/* Summary */}
            <Card>
              <div className="flex items-start justify-between mb-2">
                <CardTitle>Profile Summary</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => copyText("summary", data.summary)}>
                  {copied === "summary" ? <CheckCircle className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <p className="text-gray-700 dark:text-gray-300 rounded-lg bg-gray-50 dark:bg-gray-700/50 p-4 text-sm leading-relaxed">{data.summary}</p>
            </Card>

            {/* Key Skills */}
            <Card>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <CardTitle>Key Skills</CardTitle>
                  <CardDescription>Add all these skills to your Naukri profile</CardDescription>
                </div>
                <Button variant="ghost" size="sm" onClick={() => copyText("skills", data.keySkills.join(", "))}>
                  {copied === "skills" ? <CheckCircle className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {data.keySkills.map((skill) => (
                  <Badge key={skill} variant="default">{skill}</Badge>
                ))}
              </div>
            </Card>

            {/* Missing Keywords */}
            <Card>
              <CardTitle className="mb-2 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-yellow-500" /> Missing Keywords
              </CardTitle>
              <CardDescription className="mb-4">Add these to boost your profile in recruiter searches</CardDescription>
              <div className="flex flex-wrap gap-2">
                {data.missingKeywords.map((kw) => (
                  <span key={kw} className="rounded-full border border-yellow-200 bg-yellow-50 px-3 py-1 text-xs font-medium text-yellow-700 dark:border-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">{kw}</span>
                ))}
              </div>
            </Card>

            {/* Recommendations */}
            <Card>
              <CardTitle className="mb-4 flex items-center gap-2">
                <ArrowUpRight className="h-5 w-5 text-blue-500" /> Optimization Recommendations
              </CardTitle>
              <ul className="space-y-3">
                {data.recommendations.map((r, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-700 dark:text-gray-300">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 text-xs font-semibold">{i + 1}</span>
                    {r}
                  </li>
                ))}
              </ul>
            </Card>

            {/* Recruiter Search Simulation */}
            <Card>
              <CardTitle className="mb-4 flex items-center gap-2">
                <Eye className="h-5 w-5 text-purple-500" /> Recruiter Search Simulation
              </CardTitle>
              <div className="space-y-3">
                {[
                  { query: "Data Analyst SQL Python", rank: "#12 of 856", visibility: 85, status: "good" },
                  { query: "Power BI Developer 3 years", rank: "#24 of 412", visibility: 72, status: "good" },
                  { query: "Business Intelligence Analyst", rank: "#48 of 1,200", visibility: 58, status: "warning" },
                  { query: "Data Engineer PySpark", rank: "Not found", visibility: 15, status: "bad" },
                ].map((item) => (
                  <div key={item.query} className="flex items-center gap-4 rounded-lg p-3 bg-gray-50 dark:bg-gray-700/50">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">&ldquo;{item.query}&rdquo;</p>
                      <p className={`text-xs ${item.status === "good" ? "text-green-600" : item.status === "warning" ? "text-yellow-600" : "text-red-600"}`}>{item.rank}</p>
                    </div>
                    <ProgressBar value={item.visibility} showValue className="w-32" />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
