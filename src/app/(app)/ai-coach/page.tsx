"use client";
import { useState, useRef, useEffect } from "react";
import TopNav from "@/components/layout/TopNav";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Bot, User, Send, Sparkles, TrendingUp, DollarSign, HelpCircle, Lightbulb } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

const suggestions = [
  { icon: HelpCircle, text: "Why am I not getting recruiter calls?" },
  { icon: TrendingUp, text: "How can I switch from MIS to Data Analytics?" },
  { icon: DollarSign, text: "What salary should I expect as a Data Analyst?" },
  { icon: Lightbulb, text: "Which skills should I learn next?" },
];

const mockResponses: Record<string, string> = {
  default: "Based on your profile data, I can see a few key areas we should focus on. Let me analyze your situation...",
  "why am i not getting recruiter calls": `Based on your profile analysis, here are the top reasons you may not be getting calls:

**1. ATS Score is 72% (needs 80%+)**
Your resume may be getting filtered out by automated systems. Add more industry keywords like "Data Pipeline", "ETL", and "Business Intelligence".

**2. Naukri Profile Visibility is only 48%**
You need to update your profile more frequently. Naukri rewards active profiles. Login daily and refresh your profile to stay at the top of search results.

**3. Missing Certifications**
Recruiters filter for certifications. Google Data Analytics Certificate or Microsoft PL-300 (Power BI) would significantly boost your visibility.

**4. Profile Photo & Headline**
Your Naukri headline isn't optimized. Use: "Data Analyst | SQL | Python | Power BI | 3 Years | BI Dashboards | Open to Opportunities"

**Immediate Actions:**
→ Update Naukri profile today
→ Add 5+ missing keywords to resume
→ Start Google Data Analytics Certificate (free on Coursera)
→ Ask your manager for a LinkedIn recommendation`,
  "salary": `**Data Analyst Salary Benchmarks (2026, India)**

**By Experience Level:**
- 0-2 years: ₹3.5 - 6 LPA
- 2-4 years (your level): ₹6 - 10 LPA
- 4-7 years: ₹10 - 16 LPA
- 7+ years / Senior: ₹15 - 25 LPA

**By Company Type:**
- Startups: 15-20% higher base, equity component
- MNCs (TCS, Infosys): Stable, ₹7-12 LPA for 3 years
- Product Companies: ₹12-20 LPA for same experience
- Consulting (Accenture, Deloitte): ₹9-14 LPA

**With Premium Skills (adds 30-50%):**
- Python + Machine Learning
- Databricks + Apache Spark
- Azure/AWS Data Engineering

**My Recommendation:** You're likely being underpaid if you're below ₹8 LPA with 3 years. Negotiate using the Accenture offer (₹10+ range).`,
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("call") || lower.includes("recruiter") || lower.includes("interview")) {
    return mockResponses["why am i not getting recruiter calls"];
  }
  if (lower.includes("salary") || lower.includes("pay") || lower.includes("ctc")) {
    return mockResponses["salary"];
  }
  return `That's a great question! Based on your profile:

**Quick Analysis:**
- Your current ATS score is 72% — there's room to improve
- Your skill set aligns well with ${input.includes("data") ? "Data Analytics" : "your target role"}
- I'd recommend focusing on 3 key areas first

**My Recommendations:**
1. Strengthen your resume with quantifiable achievements
2. Update your Naukri and LinkedIn profiles with the latest keywords
3. Target companies in your match zone (75%+ match score)

Would you like me to dive deeper into any specific area? I can help with resume optimization, salary negotiation, interview preparation, or career transition planning.`;
}

export default function AICoachPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hi Alex! 👋 I'm your AI Career Coach. I've analyzed your profile and I'm ready to help you accelerate your career journey.\n\nYour current profile score is **68%** — there's significant room to boost your recruiter visibility. What would you like to work on today?",
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = (text?: string) => {
    const content = text || input.trim();
    if (!content) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date().toLocaleTimeString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getResponse(content),
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-0px)]">
      <TopNav title="AI Career Coach" />
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="hidden lg:flex w-64 flex-col border-r border-gray-200 dark:border-gray-700 p-4 gap-4">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Profile Insights</p>
            <div className="space-y-2 text-sm">
              {[
                { label: "ATS Score", value: "72%" },
                { label: "LinkedIn", value: "55%" },
                { label: "Naukri", value: "61%" },
                { label: "Applications", value: "24" },
              ].map((i) => (
                <div key={i.label} className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{i.label}</span>
                  <span className="font-medium text-gray-900 dark:text-white">{i.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Quick Topics</p>
            <div className="space-y-1">
              {suggestions.map((s) => (
                <button
                  key={s.text}
                  onClick={() => send(s.text)}
                  className="flex items-start gap-2 w-full rounded-lg p-2 text-left text-xs text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <s.icon className="h-3.5 w-3.5 shrink-0 mt-0.5 text-blue-500" />
                  {s.text}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Chat */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${msg.role === "assistant" ? "bg-blue-600" : "bg-gradient-to-br from-blue-500 to-purple-600"}`}>
                  {msg.role === "assistant" ? <Bot className="h-4 w-4 text-white" /> : <User className="h-4 w-4 text-white" />}
                </div>
                <div className={`max-w-[75%] ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col gap-1`}>
                  <div className={`rounded-2xl px-4 py-3 text-sm ${msg.role === "assistant" ? "bg-white border border-gray-200 text-gray-800 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200" : "bg-blue-600 text-white"}`}>
                    <div className="whitespace-pre-wrap leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: msg.content
                          .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                          .replace(/→/g, "→")
                      }}
                    />
                  </div>
                  <span className="text-xs text-gray-400">{msg.timestamp}</span>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600">
                  <Bot className="h-4 w-4 text-white" />
                </div>
                <div className="rounded-2xl bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700 px-4 py-3">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="h-2 w-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          <div className="px-4 pb-2 flex flex-wrap gap-2 lg:hidden">
            {suggestions.map((s) => (
              <button
                key={s.text}
                onClick={() => send(s.text)}
                className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
              >
                {s.text}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-4">
            <div className="flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
                placeholder="Ask your career coach anything..."
                className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
              />
              <Button onClick={() => send()} disabled={!input.trim() || loading}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
