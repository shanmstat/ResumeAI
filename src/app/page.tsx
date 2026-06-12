"use client";
import Link from "next/link";
import { Zap, CheckCircle, ArrowRight, Star, Users, TrendingUp, FileText, Brain, Target } from "lucide-react";

const features = [
  { icon: FileText, title: "AI Resume Builder", desc: "Create ATS-optimized resumes that pass automated screening with 90%+ success rate." },
  { icon: Target, title: "Job Match Engine", desc: "Upload a JD and instantly see your match score with targeted improvement suggestions." },
  { icon: Brain, title: "AI Career Coach", desc: "Get personalized career guidance, skill gap analysis, and salary benchmarking." },
  { icon: TrendingUp, title: "LinkedIn & Naukri Optimizer", desc: "Boost recruiter visibility and appear in more searches with AI-powered profiles." },
  { icon: Users, title: "Mock Interviews", desc: "Practice with an AI interviewer and get scored feedback to ace your next interview." },
  { icon: Zap, title: "Career Roadmaps", desc: "Get a personalized step-by-step plan to transition into your dream career." },
];

const stats = [
  { value: "10,000+", label: "Job Seekers Helped" },
  { value: "3.2x", label: "More Recruiter Calls" },
  { value: "78%", label: "Interview Success Rate" },
  { value: "₹4.5L+", label: "Avg. Salary Hike" },
];

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    features: ["Resume Builder", "Basic ATS Score", "5 AI Requests/month", "1 Resume Template"],
    cta: "Get Started Free",
    highlight: false,
  },
  {
    name: "Premium",
    price: "₹499",
    period: "per month",
    features: ["Unlimited Resume Optimization", "Naukri & LinkedIn Optimizer", "JD Matching", "Cover Letter Generator", "20+ Templates", "Priority Support"],
    cta: "Start Premium",
    highlight: true,
  },
  {
    name: "Pro",
    price: "₹999",
    period: "per month",
    features: ["Everything in Premium", "AI Career Coach", "Mock Interviews", "Skill Gap Analysis", "Career Roadmaps", "Advanced Analytics", "1-on-1 Guidance Session"],
    cta: "Go Pro",
    highlight: false,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur dark:border-gray-800 dark:bg-gray-950/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900 dark:text-white">CareerPilot</span>
            <span className="rounded bg-blue-600 px-1 text-[10px] font-bold text-white">AI</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
            <a href="#features" className="hover:text-blue-600">Features</a>
            <a href="#pricing" className="hover:text-blue-600">Pricing</a>
            <a href="#stats" className="hover:text-blue-600">Results</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-sm text-gray-600 hover:text-blue-600 dark:text-gray-400">Login</Link>
            <Link href="/dashboard" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden px-6 py-24 text-center">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900" />
        <div className="mx-auto max-w-4xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
            <Star className="h-3 w-3" /> Trusted by 10,000+ job seekers in India
          </div>
          <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white md:text-6xl">
            Land Your Dream Job{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">3x Faster</span>
          </h1>
          <p className="mb-10 text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            AI-powered platform that optimizes your resume, LinkedIn, Naukri profile, matches you to jobs, and prepares you for interviews — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard" className="flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 text-lg font-semibold text-white hover:bg-blue-700 shadow-lg shadow-blue-200 dark:shadow-blue-900">
              Start For Free <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/dashboard" className="rounded-xl border border-gray-300 px-8 py-4 text-lg font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-900">
              See Demo
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            {["No credit card required", "Free forever plan", "Setup in 2 minutes"].map((t) => (
              <span key={t} className="flex items-center gap-1"><CheckCircle className="h-4 w-4 text-green-500" /> {t}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="stats" className="bg-blue-600 py-16">
        <div className="mx-auto max-w-5xl px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-4xl font-extrabold">{s.value}</div>
              <div className="mt-1 text-blue-100 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Everything You Need to Get Hired</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">13 AI-powered modules covering every step of your job search journey.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="rounded-xl border border-gray-200 p-6 hover:border-blue-300 hover:shadow-md transition-all dark:border-gray-700 dark:hover:border-blue-600">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/30">
                  <f.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">{f.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-24 px-6 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Simple, Transparent Pricing</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">Start free, upgrade when you need more power.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div key={plan.name} className={`rounded-2xl p-8 ${plan.highlight ? "bg-blue-600 text-white shadow-2xl shadow-blue-200 dark:shadow-blue-900 scale-105" : "bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700"}`}>
                <div className={`text-sm font-semibold mb-2 ${plan.highlight ? "text-blue-100" : "text-gray-500 dark:text-gray-400"}`}>{plan.name}</div>
                <div className={`text-4xl font-extrabold mb-1 ${plan.highlight ? "text-white" : "text-gray-900 dark:text-white"}`}>{plan.price}</div>
                <div className={`text-sm mb-6 ${plan.highlight ? "text-blue-100" : "text-gray-500 dark:text-gray-400"}`}>{plan.period}</div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-center gap-2 text-sm ${plan.highlight ? "text-blue-50" : "text-gray-600 dark:text-gray-400"}`}>
                      <CheckCircle className={`h-4 w-4 ${plan.highlight ? "text-blue-200" : "text-green-500"}`} /> {f}
                    </li>
                  ))}
                </ul>
                <Link href="/dashboard" className={`block w-full rounded-xl py-3 text-center font-semibold ${plan.highlight ? "bg-white text-blue-600 hover:bg-blue-50" : "bg-blue-600 text-white hover:bg-blue-700"}`}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200 py-12 px-6 dark:border-gray-800">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600">
              <Zap className="h-3 w-3 text-white" />
            </div>
            <span className="font-bold text-gray-900 dark:text-white">CareerPilot AI</span>
          </div>
          <p className="text-sm text-gray-500">© 2026 CareerPilot AI. Built for India&apos;s job seekers.</p>
        </div>
      </footer>
    </div>
  );
}
