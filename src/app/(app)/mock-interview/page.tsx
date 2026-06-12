"use client";
import { useState } from "react";
import TopNav from "@/components/layout/TopNav";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ScoreRing from "@/components/ui/ScoreRing";
import ProgressBar from "@/components/ui/ProgressBar";
import { Mic, MicOff, Send, ChevronRight, Star, ThumbsUp, ThumbsDown, RotateCcw, Sparkles } from "lucide-react";

interface QA { question: string; answer: string; score: number; feedback: string; }

const interviewQuestions = [
  "Tell me about yourself and your experience with data analytics.",
  "Explain a complex analysis project you handled. What was the business impact?",
  "How do you handle missing data in a dataset?",
  "Write a SQL query to find the top 3 customers by revenue per month.",
  "What is the difference between a star schema and a snowflake schema?",
];

const feedbackData: Record<number, { feedback: string; score: number }> = {
  0: { score: 78, feedback: "Good introduction! You covered experience well. Missing: Quantified achievements and specific tech stack mention. Add a 'key achievement' statement at the end." },
  1: { score: 85, feedback: "Excellent STAR-method response! Strong business impact mentioned. Tip: Be more specific about the tools and methods used for reproducibility." },
  2: { score: 72, feedback: "Covered imputation and deletion methods. Missing: Data validation, business context impact, and when to escalate data quality issues to stakeholders." },
  3: { score: 65, feedback: "Basic SQL shown. Improvement needed: Use window functions (RANK/DENSE_RANK), proper date handling, and CTEs for clarity. Practice on LeetCode SQL." },
  4: { score: 88, feedback: "Very accurate explanation! Added bonus points for mentioning normalization trade-offs. Consider adding a real-world use case example." },
};

export default function MockInterviewPage() {
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [answer, setAnswer] = useState("");
  const [recording, setRecording] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [qaHistory, setQAHistory] = useState<QA[]>([]);
  const [finished, setFinished] = useState(false);

  const submitAnswer = () => {
    if (!answer.trim()) return;
    setEvaluating(true);
    setTimeout(() => {
      const fb = feedbackData[currentQ] || { score: 70, feedback: "Good attempt. Focus on providing more specific examples and quantified achievements." };
      const newQA: QA = {
        question: interviewQuestions[currentQ],
        answer,
        score: fb.score,
        feedback: fb.feedback,
      };
      setQAHistory((prev) => [...prev, newQA]);
      setAnswer("");
      setEvaluating(false);
      if (currentQ + 1 >= interviewQuestions.length) {
        setFinished(true);
      } else {
        setCurrentQ((prev) => prev + 1);
      }
    }, 1800);
  };

  const avgScore = qaHistory.length > 0 ? Math.round(qaHistory.reduce((sum, qa) => sum + qa.score, 0) / qaHistory.length) : 0;

  return (
    <div className="flex flex-col">
      <TopNav title="Mock Interview" />
      <div className="p-6 space-y-6">
        {!started && (
          <div className="max-w-lg mx-auto space-y-6">
            <Card>
              <div className="flex h-16 w-16 mx-auto mb-4 items-center justify-center rounded-2xl bg-purple-50 dark:bg-purple-900/30">
                <Mic className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <CardTitle className="text-center mb-2">AI Mock Interview</CardTitle>
              <CardDescription className="text-center mb-6">
                Practice with our AI interviewer. Answer questions by typing or voice. Get instant feedback and scoring.
              </CardDescription>
              <div className="space-y-3 mb-6">
                {[
                  { label: "Questions", value: "5 questions" },
                  { label: "Type", value: "Data Analyst Interview" },
                  { label: "Duration", value: "~20 minutes" },
                  { label: "Scoring", value: "AI-powered evaluation" },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between text-sm">
                    <span className="text-gray-500">{item.label}</span>
                    <span className="font-medium text-gray-900 dark:text-white">{item.value}</span>
                  </div>
                ))}
              </div>
              <Button className="w-full" onClick={() => setStarted(true)}>
                <Mic className="h-4 w-4" /> Start Mock Interview
              </Button>
            </Card>
          </div>
        )}

        {started && !finished && (
          <div className="max-w-2xl mx-auto space-y-4">
            {/* Progress */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">Question {currentQ + 1} of {interviewQuestions.length}</span>
              <div className="flex-1">
                <ProgressBar value={((currentQ) / interviewQuestions.length) * 100} showValue={false} color="blue" />
              </div>
            </div>

            {/* Current Question */}
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white text-sm font-bold">
                  Q
                </div>
                <p className="text-gray-900 dark:text-white font-medium">{interviewQuestions[currentQ]}</p>
              </div>
            </Card>

            {/* Previous QAs */}
            {qaHistory.length > 0 && (
              <div className="space-y-3">
                {qaHistory.map((qa, i) => (
                  <Card key={i} className="text-sm">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">Q{i + 1}</Badge>
                      <div className={`text-sm font-semibold ${qa.score >= 80 ? "text-green-600" : qa.score >= 65 ? "text-yellow-600" : "text-red-600"}`}>
                        {qa.score}/100
                      </div>
                    </div>
                    <p className="text-gray-500 text-xs mb-1">Your Answer:</p>
                    <p className="text-gray-700 dark:text-gray-300 mb-2">{qa.answer.slice(0, 120)}...</p>
                    <div className="rounded-lg bg-blue-50 dark:bg-blue-900/20 p-2">
                      <p className="text-xs font-medium text-blue-700 dark:text-blue-300 mb-0.5">AI Feedback:</p>
                      <p className="text-xs text-blue-600 dark:text-blue-400">{qa.feedback}</p>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {/* Answer Input */}
            <Card>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Your Answer</p>
                <Button
                  variant={recording ? "danger" : "outline"}
                  size="sm"
                  onClick={() => setRecording(!recording)}
                >
                  {recording ? <><MicOff className="h-3.5 w-3.5" /> Stop</> : <><Mic className="h-3.5 w-3.5" /> Record</>}
                </Button>
              </div>
              {recording && (
                <div className="mb-2 flex items-center gap-2 text-sm text-red-600">
                  <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                  Recording... (voice-to-text in production)
                </div>
              )}
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer here..."
                rows={5}
                className="w-full rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm text-gray-700 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 resize-none"
              />
              <div className="mt-3 flex justify-end">
                <Button loading={evaluating} disabled={!answer.trim()} onClick={submitAnswer}>
                  <Send className="h-4 w-4" /> Submit & Evaluate
                </Button>
              </div>
            </Card>
          </div>
        )}

        {finished && (
          <div className="max-w-2xl mx-auto space-y-6">
            <Card className="text-center py-6">
              <div className="mb-4">
                <ScoreRing score={avgScore} size="lg" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Interview Complete!</h2>
              <p className="text-gray-500">You answered {qaHistory.length} questions. Here&apos;s your performance report.</p>
            </Card>

            {/* Performance Breakdown */}
            <Card>
              <CardTitle className="mb-4">Performance Breakdown</CardTitle>
              <div className="space-y-3">
                {qaHistory.map((qa, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-sm text-gray-500 w-16">Q{i + 1}</span>
                    <div className="flex-1">
                      <ProgressBar value={qa.score} showValue={false} />
                    </div>
                    <span className={`text-sm font-semibold w-12 text-right ${qa.score >= 80 ? "text-green-600" : qa.score >= 65 ? "text-yellow-600" : "text-red-600"}`}>
                      {qa.score}%
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Strengths and Improvements */}
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardTitle className="mb-3 flex items-center gap-2 text-green-600">
                  <ThumbsUp className="h-4 w-4" /> Strengths
                </CardTitle>
                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                  <li>• Good communication clarity</li>
                  <li>• Used STAR method in behavioral Q</li>
                  <li>• Strong technical knowledge on schema design</li>
                </ul>
              </Card>
              <Card>
                <CardTitle className="mb-3 flex items-center gap-2 text-red-500">
                  <ThumbsDown className="h-4 w-4" /> Areas to Improve
                </CardTitle>
                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                  <li>• Practice advanced SQL window functions</li>
                  <li>• Add more quantified achievements</li>
                  <li>• Elaborate on data quality processes</li>
                </ul>
              </Card>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1" onClick={() => { setStarted(false); setFinished(false); setCurrentQ(0); setQAHistory([]); }}>
                <RotateCcw className="h-4 w-4" /> Try Again
              </Button>
              <Button variant="outline">Download Report</Button>
              <Button variant="outline">Practice Weak Areas</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
