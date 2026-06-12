"use client";
import { useState } from "react";
import TopNav from "@/components/layout/TopNav";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";
import { skillRoadmaps } from "@/lib/mockData";
import { TrendingUp, ArrowRight, BookOpen, Award, Wrench, ChevronRight } from "lucide-react";

const currentRoles = ["MIS Executive", "Data Analyst", "Business Analyst", "Data Engineer", "Software Developer"];
const targetRoles = ["Data Analyst", "Business Analyst", "Data Engineer", "Data Scientist", "ML Engineer", "Data Architect"];

export default function SkillGapPage() {
  const [currentRole, setCurrentRole] = useState<string | null>(null);
  const [targetRole, setTargetRole] = useState<string | null>(null);
  const [result, setResult] = useState<(typeof skillRoadmaps)[keyof typeof skillRoadmaps] | null>(null);

  const analyze = () => {
    const key = `${currentRole} → ${targetRole}` as keyof typeof skillRoadmaps;
    const found = skillRoadmaps[key];
    setResult(found || skillRoadmaps["MIS Executive → Data Analyst"]);
  };

  return (
    <div className="flex flex-col">
      <TopNav title="Skill Gap Analysis" />
      <div className="p-6 space-y-6">

        {!result ? (
          <div className="max-w-2xl mx-auto space-y-6">
            <Card>
              <CardTitle className="mb-1">Analyze Your Skill Gap</CardTitle>
              <CardDescription className="mb-6">Select your current and target roles to get a personalized learning roadmap</CardDescription>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Current Role</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {currentRoles.map((r) => (
                      <button
                        key={r}
                        onClick={() => setCurrentRole(r)}
                        className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${currentRole === r ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" : "border-gray-200 text-gray-600 hover:border-blue-300 dark:border-gray-700 dark:text-gray-400"}`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="flex items-center gap-2 text-gray-400">
                    <div className="h-px w-16 bg-gray-200" />
                    <ArrowRight className="h-4 w-4" />
                    <div className="h-px w-16 bg-gray-200" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Target Role</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {targetRoles.map((r) => (
                      <button
                        key={r}
                        onClick={() => setTargetRole(r)}
                        className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${targetRole === r ? "border-purple-500 bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" : "border-gray-200 text-gray-600 hover:border-purple-300 dark:border-gray-700 dark:text-gray-400"}`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <Button className="mt-6 w-full" disabled={!currentRole || !targetRole} onClick={analyze}>
                <TrendingUp className="h-4 w-4" /> Analyze Skill Gap
              </Button>
            </Card>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {currentRole} → {targetRole}
                </h2>
                <p className="text-gray-500 text-sm">Personalized learning roadmap</p>
              </div>
              <Button variant="outline" onClick={() => setResult(null)}>Change Roles</Button>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="text-center py-4">
                <p className="text-2xl font-bold text-blue-600">{result.timeline}</p>
                <p className="text-xs text-gray-500">Estimated Timeline</p>
              </Card>
              <Card className="text-center py-4">
                <p className="text-2xl font-bold text-green-600">{result.salaryGrowth.split("→")[1].trim()}</p>
                <p className="text-xs text-gray-500">Target Salary</p>
              </Card>
              <Card className="text-center py-4">
                <p className="text-2xl font-bold text-purple-600">{result.missingSkills.length}</p>
                <p className="text-xs text-gray-500">Skills to Learn</p>
              </Card>
              <Card className="text-center py-4">
                <p className="text-2xl font-bold text-orange-600">{result.missingCertifications.length}</p>
                <p className="text-xs text-gray-500">Certifications</p>
              </Card>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Missing Skills */}
              <Card>
                <CardTitle className="mb-4 flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-red-500" /> Missing Skills
                </CardTitle>
                <div className="flex flex-wrap gap-2">
                  {result.missingSkills.map((s) => (
                    <Badge key={s} variant="danger">{s}</Badge>
                  ))}
                </div>
              </Card>

              {/* Certifications */}
              <Card>
                <CardTitle className="mb-4 flex items-center gap-2">
                  <Award className="h-4 w-4 text-yellow-500" /> Recommended Certifications
                </CardTitle>
                <ul className="space-y-2">
                  {result.missingCertifications.map((c) => (
                    <li key={c} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <Award className="h-4 w-4 text-yellow-500 shrink-0" /> {c}
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Salary Growth */}
              <Card>
                <CardTitle className="mb-4">Salary Growth Path</CardTitle>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Current CTC Range</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">{result.salaryGrowth.split("→")[0].trim()}</p>
                  </div>
                  <div className="flex items-center justify-center">
                    <ArrowRight className="h-5 w-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Target CTC Range</p>
                    <p className="text-2xl font-bold text-green-600">{result.salaryGrowth.split("→")[1].trim()}</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Learning Roadmap */}
            <Card>
              <CardTitle className="mb-6 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-blue-600" /> Learning Roadmap
              </CardTitle>
              <div className="relative">
                <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />
                <div className="space-y-6">
                  {result.steps.map((step, i) => (
                    <div key={i} className="relative flex gap-4 pl-12">
                      <div className="absolute left-3 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white text-xs font-bold">
                        {i + 1}
                      </div>
                      <div className="flex-1 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900 dark:text-white">{step.title}</h4>
                          <Badge variant="info">{step.duration}</Badge>
                        </div>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {step.skills.map((s) => (
                            <span key={s} className="rounded bg-gray-100 dark:bg-gray-700 px-2 py-0.5 text-xs text-gray-600 dark:text-gray-400">{s}</span>
                          ))}
                        </div>
                        <div className="text-xs text-blue-600 dark:text-blue-400">
                          📚 {step.resources.join(" · ")}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <div className="flex gap-3">
              <Button className="flex-1">Create Study Schedule</Button>
              <Button variant="outline">Download Roadmap PDF</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
