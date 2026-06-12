"use client";
import { useState } from "react";
import TopNav from "@/components/layout/TopNav";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { mockInterviewQuestions } from "@/lib/mockData";
import { MessageSquare, ChevronDown, ChevronUp, Filter, Sparkles } from "lucide-react";
import { InterviewQuestion } from "@/lib/types";

const topics = ["All", "SQL", "Power BI", "Python", "Machine Learning", "General", "Excel", "Azure", "Communication"];
const categories = ["All", "technical", "behavioral", "hr", "scenario"];
const difficulties = ["All", "easy", "medium", "hard"];

const categoryColors: Record<InterviewQuestion["category"], string> = {
  technical: "default",
  behavioral: "info",
  hr: "warning",
  scenario: "success",
};

const diffColors: Record<InterviewQuestion["difficulty"], string> = {
  easy: "success",
  medium: "warning",
  hard: "danger",
};

export default function InterviewPrepPage() {
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = mockInterviewQuestions.filter((q) => {
    const topicMatch = selectedTopic === "All" || q.topic === selectedTopic;
    const catMatch = selectedCategory === "All" || q.category === selectedCategory;
    const diffMatch = selectedDifficulty === "All" || q.difficulty === selectedDifficulty;
    return topicMatch && catMatch && diffMatch;
  });

  return (
    <div className="flex flex-col">
      <TopNav title="Interview Preparation" />
      <div className="p-6 space-y-6">

        {/* Header stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Questions", value: "250+", color: "text-blue-600" },
            { label: "Topics Covered", value: "12", color: "text-purple-600" },
            { label: "Practice Sessions", value: "3", color: "text-green-600" },
            { label: "Avg. Score", value: "72%", color: "text-orange-600" },
          ].map((s) => (
            <Card key={s.label} className="text-center py-4">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-gray-500">{s.label}</p>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card>
          <div className="flex flex-wrap gap-4">
            <div>
              <p className="text-xs font-medium text-gray-500 mb-2 flex items-center gap-1"><Filter className="h-3 w-3" /> Topic</p>
              <div className="flex flex-wrap gap-1.5">
                {topics.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTopic(t)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${selectedTopic === t ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-2">Category</p>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedCategory(c)}
                    className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${selectedCategory === c ? "bg-purple-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400"}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-2">Difficulty</p>
              <div className="flex flex-wrap gap-1.5">
                {difficulties.map((d) => (
                  <button
                    key={d}
                    onClick={() => setSelectedDifficulty(d)}
                    className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${selectedDifficulty === d ? "bg-green-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400"}`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Questions */}
        <div className="space-y-3">
          <p className="text-sm text-gray-500">{filtered.length} questions</p>
          {filtered.map((q) => (
            <Card key={q.id} className="cursor-pointer" onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}>
              <div className="flex items-start gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/30">
                  <MessageSquare className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 dark:text-white">{q.question}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Badge variant={categoryColors[q.category] as "default"} className="capitalize">{q.category}</Badge>
                    <Badge variant={diffColors[q.difficulty] as "default"} className="capitalize">{q.difficulty}</Badge>
                    <Badge variant="outline">{q.topic}</Badge>
                  </div>
                </div>
                <button className="shrink-0 text-gray-400">
                  {expandedId === q.id ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </button>
              </div>

              {expandedId === q.id && (
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                  {q.sampleAnswer ? (
                    <div className="rounded-lg bg-green-50 dark:bg-green-900/20 p-4">
                      <p className="text-sm font-medium text-green-800 dark:text-green-300 mb-1">Sample Answer</p>
                      <p className="text-sm text-green-700 dark:text-green-400">{q.sampleAnswer}</p>
                    </div>
                  ) : (
                    <div className="flex gap-3">
                      <Button size="sm">
                        <Sparkles className="h-3.5 w-3.5" /> Generate AI Answer
                      </Button>
                      <Button size="sm" variant="outline">Practice Answer</Button>
                    </div>
                  )}
                </div>
              )}
            </Card>
          ))}
        </div>

        <div className="flex gap-3 justify-center pt-2">
          <Button>Load More Questions</Button>
          <Button variant="outline">
            <Sparkles className="h-4 w-4" /> Generate Custom Questions from My Resume
          </Button>
        </div>
      </div>
    </div>
  );
}
