"use client";
import { useState } from "react";
import TopNav from "@/components/layout/TopNav";
import Card, { CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { User, Bell, CreditCard, Shield, Palette, Crown, CheckCircle } from "lucide-react";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "subscription", label: "Subscription", icon: CreditCard },
  { id: "privacy", label: "Privacy", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="flex flex-col">
      <TopNav title="Settings" />
      <div className="p-6">
        <div className="flex flex-col md:flex-row gap-6 max-w-4xl">
          {/* Tab Sidebar */}
          <div className="md:w-48 shrink-0">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${activeTab === tab.id ? "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"}`}
                >
                  <tab.icon className="h-4 w-4" /> {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-6">
            {activeTab === "profile" && (
              <Card>
                <CardTitle className="mb-6">Profile Settings</CardTitle>
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white text-2xl font-bold">A</div>
                  <div>
                    <Button variant="outline" size="sm">Change Photo</Button>
                    <p className="text-xs text-gray-400 mt-1">JPG, PNG up to 5MB</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {[
                    { label: "Full Name", value: "Alex Johnson", type: "text" },
                    { label: "Email", value: "shanmstat@gmail.com", type: "email" },
                    { label: "Phone", value: "+91 98765 43210", type: "tel" },
                    { label: "Current Location", value: "Bangalore, Karnataka", type: "text" },
                    { label: "Current Role", value: "Data Analyst", type: "text" },
                    { label: "Years of Experience", value: "3", type: "number" },
                  ].map((field) => (
                    <div key={field.label}>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{field.label}</label>
                      <input defaultValue={field.value} type={field.type} className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300" />
                    </div>
                  ))}
                  <Button onClick={save}>
                    {saved ? <><CheckCircle className="h-4 w-4" /> Saved!</> : "Save Changes"}
                  </Button>
                </div>
              </Card>
            )}

            {activeTab === "subscription" && (
              <div className="space-y-4">
                <Card className="border-blue-200 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="info">Current Plan</Badge>
                        <span className="font-bold text-gray-900 dark:text-white">Free</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">5 AI requests/month · 1 resume template · Basic ATS score</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">₹0</p>
                      <p className="text-xs text-gray-500">forever</p>
                    </div>
                  </div>
                </Card>

                {[
                  { name: "Premium", price: "₹499/mo", features: ["Unlimited Resumes", "Naukri & LinkedIn Optimizer", "JD Matching", "Cover Letters", "20+ Templates"], color: "from-blue-500 to-purple-500" },
                  { name: "Pro", price: "₹999/mo", features: ["Everything in Premium", "AI Career Coach", "Mock Interviews", "Skill Gap Analysis", "Career Roadmaps", "Priority Support"], color: "from-purple-500 to-pink-500" },
                ].map((plan) => (
                  <Card key={plan.name} className="relative overflow-hidden">
                    <div className={`absolute top-0 right-0 h-24 w-24 -translate-y-8 translate-x-8 rounded-full bg-gradient-to-br ${plan.color} opacity-10`} />
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Crown className="h-5 w-5 text-yellow-500" />
                          <span className="font-bold text-gray-900 dark:text-white text-lg">{plan.name}</span>
                        </div>
                        <ul className="space-y-1">
                          {plan.features.map((f) => (
                            <li key={f} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <CheckCircle className="h-3.5 w-3.5 text-green-500" /> {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="text-right shrink-0 ml-4">
                        <p className="text-xl font-bold text-gray-900 dark:text-white">{plan.price}</p>
                        <Button size="sm" className="mt-2">Upgrade</Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === "notifications" && (
              <Card>
                <CardTitle className="mb-6">Notification Preferences</CardTitle>
                <div className="space-y-4">
                  {[
                    { label: "Job Application Reminders", desc: "Get reminded to follow up on applications" },
                    { label: "Profile Update Suggestions", desc: "Weekly tips to improve your profiles" },
                    { label: "New Job Matches", desc: "When new jobs match your profile" },
                    { label: "Interview Preparation Tips", desc: "Daily tips and question of the day" },
                    { label: "Recruiter Activity Alerts", desc: "When a recruiter views your profile" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{item.label}</p>
                        <p className="text-xs text-gray-500">{item.desc}</p>
                      </div>
                      <button className="relative h-6 w-11 rounded-full bg-blue-600 transition-colors">
                        <span className="absolute top-0.5 right-0.5 h-5 w-5 rounded-full bg-white shadow" />
                      </button>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {(activeTab === "privacy" || activeTab === "appearance") && (
              <Card>
                <CardTitle className="mb-2">{activeTab === "privacy" ? "Privacy & Security" : "Appearance"}</CardTitle>
                <CardDescription>These settings will be available in the full version.</CardDescription>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
