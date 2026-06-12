"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, FileText, Search, Briefcase,
  Mail, TrendingUp, Map, MessageSquare, Mic, ClipboardList,
  Bot, Settings, Crown, ChevronLeft, ChevronRight, Zap
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/resume-builder", icon: FileText, label: "Resume Builder" },
  { href: "/ats-analyzer", icon: Search, label: "ATS Analyzer" },
  { href: "/linkedin-optimizer", icon: Search, label: "LinkedIn Optimizer" },
  { href: "/naukri-optimizer", icon: Briefcase, label: "Naukri Optimizer" },
  { href: "/job-match", icon: Zap, label: "Job Match" },
  { href: "/cover-letter", icon: Mail, label: "Cover Letter" },
  { href: "/skill-gap", icon: TrendingUp, label: "Skill Gap" },
  { href: "/career-roadmap", icon: Map, label: "Career Roadmap" },
  { href: "/interview-prep", icon: MessageSquare, label: "Interview Prep" },
  { href: "/mock-interview", icon: Mic, label: "Mock Interview" },
  { href: "/job-tracker", icon: ClipboardList, label: "Job Tracker" },
  { href: "/ai-coach", icon: Bot, label: "AI Career Coach" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={cn(
      "flex h-screen flex-col border-r border-gray-200 bg-white transition-all duration-300 dark:border-gray-700 dark:bg-gray-900",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-gray-200 px-4 dark:border-gray-700">
        {!collapsed && (
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-gray-900 dark:text-white">CareerPilot</span>
            <span className="rounded bg-blue-600 px-1 text-[10px] font-bold text-white">AI</span>
          </Link>
        )}
        {collapsed && (
          <Link href="/dashboard" className="mx-auto">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <Zap className="h-4 w-4 text-white" />
            </div>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn("rounded-lg p-1 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800", collapsed && "mx-auto")}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto p-2">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname?.startsWith(item.href + "/");
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                      : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Upgrade Banner */}
      {!collapsed && (
        <div className="m-3 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 p-4 text-white">
          <div className="mb-1 flex items-center gap-1 text-xs font-semibold">
            <Crown className="h-3 w-3" /> PRO PLAN
          </div>
          <p className="mb-2 text-xs opacity-90">Unlock AI Coach, Mock Interviews & more</p>
          <button className="w-full rounded-lg bg-white py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-50">
            Upgrade Now
          </button>
        </div>
      )}

      {/* Settings */}
      <div className="border-t border-gray-200 p-2 dark:border-gray-700">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
          title={collapsed ? "Settings" : undefined}
        >
          <Settings className="h-4 w-4" />
          {!collapsed && <span>Settings</span>}
        </Link>
      </div>
    </aside>
  );
}
