"use client";
import { useState } from "react";
import TopNav from "@/components/layout/TopNav";
import Card, { CardTitle } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { mockApplications } from "@/lib/mockData";
import { Plus, Search, Filter, Calendar, ExternalLink } from "lucide-react";
import { JobApplication } from "@/lib/types";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const columns: { status: JobApplication["status"]; label: string; color: string }[] = [
  { status: "applied", label: "Applied", color: "bg-blue-500" },
  { status: "shortlisted", label: "Shortlisted", color: "bg-yellow-500" },
  { status: "interview", label: "Interview", color: "bg-purple-500" },
  { status: "offered", label: "Offered", color: "bg-green-500" },
  { status: "rejected", label: "Rejected", color: "bg-red-500" },
];

const statusColors: Record<string, string> = {
  applied: "default",
  interview: "info",
  shortlisted: "warning",
  offered: "success",
  rejected: "danger",
};

const pieData = columns.map((col) => ({
  name: col.label,
  value: mockApplications.filter((a) => a.status === col.status).length,
  fill: ["#3b82f6", "#eab308", "#8b5cf6", "#22c55e", "#ef4444"][columns.indexOf(col)],
}));

export default function JobTrackerPage() {
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");
  const [search, setSearch] = useState("");

  const filtered = mockApplications.filter((a) =>
    a.company.toLowerCase().includes(search.toLowerCase()) ||
    a.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col">
      <TopNav title="Job Application Tracker" />
      <div className="p-6 space-y-6">

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {columns.map((col) => {
            const count = mockApplications.filter((a) => a.status === col.status).length;
            return (
              <Card key={col.status} className="text-center py-4">
                <div className={`mx-auto mb-2 h-2 w-12 rounded-full ${col.color}`} />
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{count}</p>
                <p className="text-xs text-gray-500">{col.label}</p>
              </Card>
            );
          })}
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-3 items-center justify-between">
          <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-800">
            <Search className="h-4 w-4 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search company or role..."
              className="w-48 bg-transparent text-sm text-gray-600 outline-none dark:text-gray-300"
            />
          </div>
          <div className="flex gap-2">
            <Button variant={viewMode === "kanban" ? "primary" : "outline"} size="sm" onClick={() => setViewMode("kanban")}>Kanban</Button>
            <Button variant={viewMode === "list" ? "primary" : "outline"} size="sm" onClick={() => setViewMode("list")}>List</Button>
            <Button size="sm"><Plus className="h-4 w-4" /> Add Application</Button>
          </div>
        </div>

        {viewMode === "kanban" ? (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 overflow-x-auto">
            {columns.map((col) => {
              const apps = filtered.filter((a) => a.status === col.status);
              return (
                <div key={col.status} className="min-w-[180px]">
                  <div className="mb-3 flex items-center gap-2">
                    <div className={`h-2.5 w-2.5 rounded-full ${col.color}`} />
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{col.label}</span>
                    <span className="ml-auto rounded-full bg-gray-100 dark:bg-gray-700 px-2 py-0.5 text-xs text-gray-600 dark:text-gray-400">{apps.length}</span>
                  </div>
                  <div className="space-y-3">
                    {apps.map((app) => (
                      <Card key={app.id} className="p-4 cursor-pointer hover:shadow-md transition-shadow">
                        <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700 text-sm font-semibold text-gray-600 dark:text-gray-300">
                          {app.company[0]}
                        </div>
                        <p className="font-medium text-sm text-gray-900 dark:text-white leading-tight">{app.role}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{app.company}</p>
                        {app.matchScore && (
                          <div className="mt-2 text-xs text-green-600 dark:text-green-400 font-medium">{app.matchScore}% match</div>
                        )}
                        {app.nextAction && (
                          <div className="mt-2 flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400">
                            <Calendar className="h-3 w-3" /> {app.nextAction}
                          </div>
                        )}
                        <p className="mt-2 text-xs text-gray-400">{app.appliedDate}</p>
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700 text-left">
                    {["Company", "Role", "Status", "Match", "Applied Date", "Next Action"].map((h) => (
                      <th key={h} className="pb-3 pr-4 font-medium text-gray-500 dark:text-gray-400">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {filtered.map((app) => (
                    <tr key={app.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                      <td className="py-3 pr-4 font-medium text-gray-900 dark:text-white">{app.company}</td>
                      <td className="py-3 pr-4 text-gray-600 dark:text-gray-400">{app.role}</td>
                      <td className="py-3 pr-4">
                        <Badge variant={statusColors[app.status] as "default"}>{app.status}</Badge>
                      </td>
                      <td className="py-3 pr-4 text-green-600 dark:text-green-400">{app.matchScore ? `${app.matchScore}%` : "–"}</td>
                      <td className="py-3 pr-4 text-gray-500">{app.appliedDate}</td>
                      <td className="py-3 text-blue-600 dark:text-blue-400 text-xs">{app.nextAction || "–"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* Funnel Chart */}
        <Card>
          <CardTitle className="mb-4">Application Funnel</CardTitle>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, value }) => `${name}: ${value}`} labelLine>
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
