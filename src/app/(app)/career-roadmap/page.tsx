"use client";
import { useState } from "react";
import TopNav from "@/components/layout/TopNav";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { Map, ArrowRight, TrendingUp, Award, Clock, DollarSign, BookOpen, Sparkles } from "lucide-react";

const careerPaths = [
  {
    id: "data-analyst",
    title: "Data Analyst Path",
    icon: "📊",
    from: "MIS / Fresher",
    to: "Senior Data Analyst",
    duration: "2-3 years",
    salaryRange: "₹4 – 12 LPA",
    stages: [
      { title: "Junior Data Analyst", duration: "0-1 yr", salary: "₹4-6 LPA", skills: ["SQL Basics", "Excel", "Basic Python", "Tableau"] },
      { title: "Data Analyst", duration: "1-3 yr", salary: "₹6-10 LPA", skills: ["Advanced SQL", "Python (Pandas)", "Power BI", "Statistics"] },
      { title: "Senior Data Analyst", duration: "3-5 yr", salary: "₹10-16 LPA", skills: ["ML Basics", "Spark Intro", "Leadership", "Strategy"] },
      { title: "Lead Analyst / Manager", duration: "5+ yr", salary: "₹16-25 LPA", skills: ["Team Management", "Stakeholder Mgmt", "AI/ML", "Architecture"] },
    ],
    certifications: ["Google Data Analytics", "Microsoft PL-300 (Power BI)", "Tableau Desktop Specialist"],
  },
  {
    id: "data-engineer",
    title: "Data Engineer Path",
    icon: "⚙️",
    from: "Data Analyst / Developer",
    to: "Senior Data Engineer",
    duration: "2-4 years",
    salaryRange: "₹8 – 25 LPA",
    stages: [
      { title: "Junior Data Engineer", duration: "0-2 yr", salary: "₹8-12 LPA", skills: ["Python", "SQL", "ETL Basics", "Linux"] },
      { title: "Data Engineer", duration: "2-4 yr", salary: "₹12-20 LPA", skills: ["PySpark", "Airflow", "Cloud (Azure/AWS)", "dbt"] },
      { title: "Senior Data Engineer", duration: "4-7 yr", salary: "₹20-30 LPA", skills: ["Databricks", "Kafka", "Architecture", "Snowflake"] },
      { title: "Data Architect", duration: "7+ yr", salary: "₹30-50 LPA", skills: ["Enterprise Design", "Governance", "AI/ML Ops"] },
    ],
    certifications: ["Azure DP-203 Data Engineer", "Databricks Certified", "AWS Data Analytics"],
  },
  {
    id: "data-scientist",
    title: "Data Scientist Path",
    icon: "🤖",
    from: "Analyst / Developer",
    to: "Senior Data Scientist",
    duration: "3-5 years",
    salaryRange: "₹10 – 30 LPA",
    stages: [
      { title: "Junior Data Scientist", duration: "0-2 yr", salary: "₹8-14 LPA", skills: ["Python", "ML Basics", "Statistics", "Scikit-learn"] },
      { title: "Data Scientist", duration: "2-4 yr", salary: "₹14-22 LPA", skills: ["Deep Learning", "NLP", "TensorFlow", "MLOps"] },
      { title: "Senior Data Scientist", duration: "4-7 yr", salary: "₹22-35 LPA", skills: ["LLMs", "GenAI", "Research", "Model Deployment"] },
      { title: "AI/ML Architect", duration: "7+ yr", salary: "₹35-60 LPA", skills: ["AI Strategy", "MLOps Scale", "Team Lead"] },
    ],
    certifications: ["TensorFlow Developer", "AWS ML Specialty", "DeepLearning.AI Specialization"],
  },
];

export default function CareerRoadmapPage() {
  const [selectedPath, setSelectedPath] = useState<typeof careerPaths[0] | null>(null);

  return (
    <div className="flex flex-col">
      <TopNav title="AI Career Roadmap" />
      <div className="p-6 space-y-6">
        {!selectedPath ? (
          <>
            <div className="text-center py-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Choose Your Career Path</h2>
              <p className="text-gray-500">AI-generated roadmaps with timelines, salaries, and certifications</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {careerPaths.map((path) => (
                <Card key={path.id} hover onClick={() => setSelectedPath(path)} className="cursor-pointer">
                  <div className="text-4xl mb-3">{path.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{path.title}</h3>
                  <p className="text-sm text-gray-500 mb-4">{path.from} → {path.to}</p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-blue-500" />
                      <span className="text-gray-600 dark:text-gray-400">Timeline: <strong>{path.duration}</strong></span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="h-4 w-4 text-green-500" />
                      <span className="text-gray-600 dark:text-gray-400">Salary: <strong className="text-green-600">{path.salaryRange}</strong></span>
                    </div>
                  </div>
                  <Button size="sm" className="w-full">View Roadmap <ArrowRight className="h-3.5 w-3.5" /></Button>
                </Card>
              ))}
            </div>

            <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-5 w-5" />
                    <h3 className="text-lg font-semibold">Get a Personalized Roadmap</h3>
                  </div>
                  <p className="text-purple-100 text-sm">Upload your resume and get a custom career roadmap based on your specific experience, skills, and goals.</p>
                </div>
                <Button variant="secondary" className="bg-white text-purple-600 hover:bg-purple-50 shrink-0">
                  Generate My Roadmap
                </Button>
              </div>
            </Card>
          </>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{selectedPath.icon}</span>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">{selectedPath.title}</h2>
                  <p className="text-gray-500 text-sm">{selectedPath.from} → {selectedPath.to}</p>
                </div>
              </div>
              <Button variant="outline" onClick={() => setSelectedPath(null)}>← Back</Button>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <Card className="text-center py-4">
                <Clock className="h-5 w-5 text-blue-500 mx-auto mb-1" />
                <p className="font-bold text-gray-900 dark:text-white">{selectedPath.duration}</p>
                <p className="text-xs text-gray-500">Total Timeline</p>
              </Card>
              <Card className="text-center py-4">
                <DollarSign className="h-5 w-5 text-green-500 mx-auto mb-1" />
                <p className="font-bold text-green-600">{selectedPath.salaryRange}</p>
                <p className="text-xs text-gray-500">Salary Range</p>
              </Card>
              <Card className="text-center py-4">
                <Award className="h-5 w-5 text-yellow-500 mx-auto mb-1" />
                <p className="font-bold text-gray-900 dark:text-white">{selectedPath.certifications.length}</p>
                <p className="text-xs text-gray-500">Key Certifications</p>
              </Card>
            </div>

            {/* Stages */}
            <Card>
              <CardTitle className="mb-6 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-600" /> Career Progression Stages
              </CardTitle>
              <div className="relative">
                <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 to-purple-400" />
                <div className="space-y-6">
                  {selectedPath.stages.map((stage, i) => (
                    <div key={i} className="relative flex gap-4 pl-12">
                      <div className="absolute left-3 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white text-xs font-bold">
                        {i + 1}
                      </div>
                      <div className="flex-1 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <h4 className="font-semibold text-gray-900 dark:text-white">{stage.title}</h4>
                          <div className="flex gap-2">
                            <Badge variant="info">{stage.duration}</Badge>
                            <Badge variant="success">{stage.salary}</Badge>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {stage.skills.map((s) => (
                            <span key={s} className="rounded bg-gray-100 dark:bg-gray-700 px-2 py-0.5 text-xs text-gray-600 dark:text-gray-400">{s}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Certifications */}
            <Card>
              <CardTitle className="mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-yellow-500" /> Recommended Certifications
              </CardTitle>
              <div className="space-y-3">
                {selectedPath.certifications.map((cert, i) => (
                  <div key={cert} className="flex items-center gap-3 rounded-lg p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-yellow-500 text-white text-xs font-bold">{i + 1}</div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{cert}</span>
                    <Button size="sm" variant="outline" className="ml-auto text-xs">Find Course</Button>
                  </div>
                ))}
              </div>
            </Card>

            <div className="flex gap-3">
              <Button className="flex-1"><BookOpen className="h-4 w-4" /> Create Study Plan</Button>
              <Button variant="outline">Download as PDF</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
