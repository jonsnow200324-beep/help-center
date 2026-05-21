"use client";
import ThemeToggle from "@/components/ThemeToggle";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 h-14 z-50 flex items-center justify-between px-6
      bg-white dark:bg-slate-900
      border-b border-slate-200 dark:border-slate-800">

      {/* Left: Logo + Nav Links */}
      <div className="flex items-center gap-6">
        <span className="font-bold text-blue-600 text-lg">360airo</span>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/docs/about"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-600 text-white font-medium text-xs">
            📋 Help Centre
          </Link>
          <Link href="/docs/apis"
            className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors text-sm">
            &lt;/&gt; 360airo APIs
          </Link>
          <Link href="/docs/changelog"
            className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors text-sm">
            🔔 Changelog
          </Link>
        </nav>
      </div>

      {/* Right: Search + Theme Toggle */}
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm
          text-slate-500 dark:text-slate-400
          border border-slate-200 dark:border-slate-700
          hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
          🔍 Search
          <kbd className="text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 rounded">
            CTRL K
          </kbd>
        </button>
        <ThemeToggle />
      </div>
    </header>
  );
}
