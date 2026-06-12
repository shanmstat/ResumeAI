"use client";
import TopNav from "@/components/layout/TopNav";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import ScoreRing from "@/components/ui/ScoreRing";
import ProgressBar from "@/components/ui/ProgressBar";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { mockMetrics, mockApplications } from "@/lib/mockData";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";
import { ArrowUpRight, Briefcase, Calendar, TrendingUp, Upload, Sparkles, ChevronRight } from "lucide-react";
import Link from "next/link";

const radarData = [
  { subject: "Resume", value: mockMetrics.resumeStrength },
  { subject: "ATS", value: mockMetrics.atsScore },
  { subject: "LinkedIn", value: mockMetrics.linkedinScore },
  { subject: "Naukri", value: mockMetrics.naukriScore },
  { subject: "Interview", value: 60 },
  { subject: "Skills", value: mockMetrics.skillGapScore },
];

const appTrendData = [
  { month: "Jan", applications: 2, interviews: 0 },
  { month: "Feb", applications: 4, interviews: 1 },
  { month: "Mar", applications: 6, interviews: 2 },
  { month: "Apr", applications: 8, interviews: 2 },
  { month: "May", applications: 14, interviews: 4 },
  { month: "Jun", applications: 24, interviews: 6 },
];

const statusColors: Record<string, string> = {
  applied: "default",
  interview: "info",
  shortlisted: "warning",
  offered: "success",
  rejected: "danger",
};

const quickActions = [
  { label: "Upload Resume", icon: Upload, href: "/ats-analyzer", color: "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" },
  { label: "Match a Job", icon: Sparkles, href: "/job-match", color: "bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" },
  { label: "Prep Interview", icon: Calendar, href: "/interview-prep", color: "bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400" },
  { label: "Career Roadmap", icon: TrendingUp, href: "/career-roadmap", color: "bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400" },
];

export default function DashboardPage() {
  const { applicationStats } = mockMetrics;

  return (
    <div className="flex flex-col">
      <TopNav title="Dashboard" />
      <div className="p-6 space-y-6">

        {/* Welcome Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold mb-1">Welcome back, Alex! 👋</h2>
              <p className="text-blue-100">Your profile is 68% complete. Complete it to get 3x more recruiter calls.</p>
            </div>
            <div className="flex gap-3">
              <Link href="/resume-builder">
                <Button variant="secondary" size="sm" className="bg-white text-blue-600 hover:bg-blue-50">
                  Complete Profile <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
          <div className="mt-4">
            <ProgressBar value={68} showValue={false} color="blue" className="[&>div:last-child]:bg-white/50 [&>div:first-child]:bg-white/20" />
          </div>
        </div>

        {/* Score Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {[
            { label: "ATS Score", score: mockMetrics.atsScore },
            { label: "Resume", score: mockMetrics.resumeStrength },
            { label: "LinkedIn", score: mockMetrics.linkedinScore },
            { label: "Naukri", score: mockMetrics.naukriScore },
            { label: "Visibility", score: mockMetrics.recruiterVisibility },
            { label: "Job Match", score: mockMetrics.jobMatchScore },
            { label: "Skill Gap", score: mockMetrics.skillGapScore },
          ].map((item) => (
            <Card key={item.label} className="flex flex-col items-center py-4">
              <ScoreRing score={item.score} size="sm" />
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 text-center">{item.label}</p>
            </Card>
          ))}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Applications", value: applicationStats.total, icon: Briefcase, color: "text-blue-600 bg-blue-50 dark:bg-blue-900/30" },
            { label: "Interviews", value: applicationStats.interviews, icon: Calendar, color: "text-purple-600 bg-purple-50 dark:bg-purple-900/30" },
            { label: "Offers", value: applicationStats.offers, icon: TrendingUp, color: "text-green-600 bg-green-50 dark:bg-green-900/30" },
            { label: "Rejected", value: applicationStats.rejected, icon: ArrowUpRight, color: "text-red-600 bg-red-50 dark:bg-red-900/30" },
          ].map((stat) => (
            <Card key={stat.label}>
              <div className="flex items-center gap-3">
                <div className={`rounded-lg p-2 ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Radar Chart */}
          <Card>
            <CardTitle className="mb-1">Profile Strength Radar</CardTitle>
            <CardDescription className="mb-4">Across all career dimensions</CardDescription>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "#6b7280" }} />
                <Radar name="Score" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          </Card>

          {/* Application Trend */}
          <Card className="lg:col-span-2">
            <CardTitle className="mb-1">Application Activity</CardTitle>
            <CardDescription className="mb-4">Applications vs. Interviews over time</CardDescription>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={appTrendData}>
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="applications" stroke="#3b82f6" fill="#dbeafe" strokeWidth={2} />
                <Area type="monotone" dataKey="interviews" stroke="#8b5cf6" fill="#ede9fe" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <Card>
            <CardTitle className="mb-4">Quick Actions</CardTitle>
            <div className="space-y-3">
              {quickActions.map((action) => (
                <Link key={action.label} href={action.href} className="flex items-center gap-3 rounded-lg p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <div className={`rounded-lg p-2 ${action.color}`}>
                    <action.icon className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{action.label}</span>
                  <ChevronRight className="ml-auto h-4 w-4 text-gray-400" />
                </Link>
              ))}
            </div>
          </Card>

          {/* Recent Applications */}
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <CardTitle>Recent Applications</CardTitle>
              <Link href="/job-tracker" className="text-sm text-blue-600 hover:underline">View all</Link>
            </div>
            <div className="space-y-3">
              {mockApplications.slice(0, 4).map((app) => (
                <div key={app.id} className="flex items-center gap-3 rounded-lg p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700 font-semibold text-sm text-gray-600 dark:text-gray-300">
                    {app.company[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{app.role}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{app.company} · {app.appliedDate}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge variant={statusColors[app.status] as "default"}>{app.status}</Badge>
                    {app.matchScore && <span className="text-xs text-gray-500">{app.matchScore}% match</span>}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Score Breakdown */}
        <Card>
          <CardTitle className="mb-1">Profile Score Breakdown</CardTitle>
          <CardDescription className="mb-6">Detailed view of your career profile strength</CardDescription>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { label: "ATS Compatibility", value: mockMetrics.atsScore },
              { label: "Resume Writing Quality", value: mockMetrics.resumeStrength },
              { label: "LinkedIn Profile Strength", value: mockMetrics.linkedinScore },
              { label: "Naukri Optimization", value: mockMetrics.naukriScore },
              { label: "Recruiter Visibility", value: mockMetrics.recruiterVisibility },
              { label: "Job Description Match", value: mockMetrics.jobMatchScore },
            ].map((item) => (
              <ProgressBar key={item.label} label={item.label} value={item.value} />
            ))}
          </div>
        </Card>

      </div>
    </div>
  );
}
