"use client";
import { useState } from "react";
import TopNav from "@/components/layout/TopNav";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import ScoreRing from "@/components/ui/ScoreRing";
import ProgressBar from "@/components/ui/ProgressBar";
import Badge from "@/components/ui/Badge";
import { Globe, Copy, CheckCircle, Sparkles, AlertTriangle, TrendingUp } from "lucide-react";

const linkedinData = {
  scores: { profileStrength: 55, keywordCoverage: 48, discoverability: 62, engagement: 40 },
  headline: "Data Analyst | Turning Data into Business Insights | SQL • Python • Power BI | Open to Opportunities",
  about: `Passionate Data Analyst with 3+ years of experience translating complex data into actionable business intelligence that drives strategic decisions.

🔹 Technical Stack: SQL, Python (Pandas, NumPy), Power BI, Advanced Excel, Tableau
🔹 Domain Expertise: Sales Analytics, Financial Reporting, Operations Intelligence
🔹 Key Achievement: Built automated reporting system reducing manual effort by 60%

I thrive at the intersection of data and business strategy — helping organizations move from gut feelings to data-driven decisions.

📊 Currently exploring opportunities in Data Engineering and Advanced Analytics.
📬 Let's connect: shanmstat@gmail.com`,
  skills: ["Data Analysis", "SQL", "Python", "Power BI", "Tableau", "Business Intelligence", "ETL", "Data Visualization", "Statistics", "Excel"],
  missing: ["Apache Spark", "Azure Data Factory", "dbt", "Snowflake", "ML/AI"],
  recommendations: [
    "Add a professional profile photo (profiles with photos get 21x more views)",
    "Complete the 'About' section with your value proposition",
    "Add your projects with measurable outcomes",
    "Request 5 LinkedIn recommendations from colleagues/managers",
    "Post 2-3 data insights articles to build thought leadership",
    "Join and engage in Data Analytics LinkedIn Groups",
    "Enable 'Open to Work' badge for targeted roles",
  ],
};

export default function LinkedInOptimizerPage() {
  const [optimized, setOptimized] = useState(false);
  const [optimizing, setOptimizing] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const copyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="flex flex-col">
      <TopNav title="LinkedIn Profile Optimizer" />
      <div className="p-6 space-y-6">

        {/* Scores */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Profile Strength", score: linkedinData.scores.profileStrength },
            { label: "Keyword Coverage", score: linkedinData.scores.keywordCoverage },
            { label: "Discoverability", score: linkedinData.scores.discoverability },
            { label: "Engagement Rate", score: linkedinData.scores.engagement },
          ].map((s) => (
            <Card key={s.label} className="flex flex-col items-center py-4">
              <ScoreRing score={s.score} size="md" />
              <p className="mt-2 text-xs text-gray-500">{s.label}</p>
            </Card>
          ))}
        </div>

        {!optimized ? (
          <Card className="max-w-lg mx-auto text-center py-8">
            <div className="mb-4 flex h-16 w-16 mx-auto items-center justify-center rounded-2xl bg-blue-50 dark:bg-blue-900/30">
              <Globe className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Optimize Your LinkedIn Profile</h3>
            <p className="text-gray-500 text-sm mb-6">Generate AI-powered headline, about section, and skills to maximize LinkedIn discoverability and recruiter reach.</p>
            <Button
              loading={optimizing}
              onClick={() => { setOptimizing(true); setTimeout(() => { setOptimized(true); setOptimizing(false); }, 1800); }}
              className="w-full"
            >
              <Sparkles className="h-4 w-4" /> Generate Optimized Content
            </Button>
          </Card>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center gap-2 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <p className="text-sm font-medium text-green-800 dark:text-green-300">LinkedIn optimization ready! Update your profile with the content below.</p>
            </div>

            <Card>
              <div className="flex items-start justify-between mb-2">
                <CardTitle>Professional Headline</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => copyText("headline", linkedinData.headline)}>
                  {copied === "headline" ? <CheckCircle className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <p className="rounded-lg bg-gray-50 dark:bg-gray-700/50 p-3 text-sm font-medium text-gray-700 dark:text-gray-300">{linkedinData.headline}</p>
            </Card>

            <Card>
              <div className="flex items-start justify-between mb-2">
                <CardTitle>About Section</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => copyText("about", linkedinData.about)}>
                  {copied === "about" ? <CheckCircle className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <pre className="whitespace-pre-wrap rounded-lg bg-gray-50 dark:bg-gray-700/50 p-4 text-sm text-gray-700 dark:text-gray-300 font-sans leading-relaxed">{linkedinData.about}</pre>
            </Card>

            <Card>
              <div className="flex items-start justify-between mb-4">
                <CardTitle>Featured Skills</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => copyText("skills", linkedinData.skills.join(", "))}>
                  {copied === "skills" ? <CheckCircle className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {linkedinData.skills.map((s) => <Badge key={s} variant="default">{s}</Badge>)}
              </div>
            </Card>

            <Card>
              <CardTitle className="mb-4 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-yellow-500" /> Skills to Add
              </CardTitle>
              <div className="flex flex-wrap gap-2">
                {linkedinData.missing.map((s) => (
                  <span key={s} className="rounded-full border border-yellow-200 bg-yellow-50 px-3 py-1 text-xs text-yellow-700 dark:border-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">{s}</span>
                ))}
              </div>
            </Card>

            <Card>
              <CardTitle className="mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-500" /> Growth Recommendations
              </CardTitle>
              <ul className="space-y-3">
                {linkedinData.recommendations.map((r, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-700 dark:text-gray-300">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-semibold">{i + 1}</span>
                    {r}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
