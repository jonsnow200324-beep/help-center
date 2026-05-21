"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";
import SearchBar, { type SearchBarHandle } from "@/components/SearchBar";

export default function Header() {
  const searchRef = useRef<SearchBarHandle>(null);

  // Global Ctrl+K / Cmd+K → focus the embedded SearchBar
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-6 shadow-sm
      bg-blue-600 dark:bg-slate-900
      border-b border-blue-700 dark:border-slate-800">

      {/* ── Left: Logo + Nav ── */}
      <div className="flex items-center gap-6 flex-shrink-0">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
            <Image
              src="/Logo.png"
              alt="360airo logo"
              width={32}
              height={32}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-white font-semibold text-sm hidden md:block">360airo</span>
        </Link>

        <nav className="flex items-center gap-1">
          <Link
            href="/docs/about"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium
              text-white bg-white/20 dark:bg-blue-600/80 hover:bg-white/30 dark:hover:bg-blue-600
              transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <span className="hidden sm:block">Help Centre</span>
          </Link>
        </nav>
      </div>

      {/* ── Right: SearchBar embedded + Theme toggle ── */}
      <div className="flex items-center gap-3 flex-1 justify-end ml-6">
        {/* SearchBar takes available space up to a max */}
        <div className="w-full max-w-sm lg:max-w-md xl:max-w-lg">
          <SearchBar ref={searchRef} />
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}