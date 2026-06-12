"use client";
import { Bell, Moon, Sun, Search, User } from "lucide-react";
import { useState } from "react";
import Badge from "@/components/ui/Badge";

export default function TopNav({ title }: { title?: string }) {
  const [dark, setDark] = useState(false);

  const toggleDark = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6 dark:border-gray-700 dark:bg-gray-900">
      <div className="flex items-center gap-4">
        {title && <h1 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h1>}
        <div className="hidden items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 md:flex dark:border-gray-700 dark:bg-gray-800">
          <Search className="h-4 w-4 text-gray-400" />
          <input placeholder="Search..." className="w-48 bg-transparent text-sm text-gray-600 outline-none dark:text-gray-300" />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={toggleDark} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
        <div className="relative">
          <button className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
            <Bell className="h-4 w-4" />
          </button>
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
        </div>
        <div className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white text-sm font-semibold">
            A
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-gray-900 dark:text-white">Alex Johnson</p>
            <div className="flex items-center gap-1">
              <Badge variant="info" className="text-[10px]">Free Plan</Badge>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
