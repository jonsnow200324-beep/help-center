"use client";

import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const router = useRouter();

  // ✅ Read from cookies
  useEffect(() => {
    const cookies = document.cookie.split(";").reduce((acc, c) => {
      const [k, v] = c.trim().split("=");
      acc[k] = v;
      return acc;
    }, {} as Record<string, string>);

    if (cookies["isLoggedIn"] === "true") {
      setIsLoggedIn(true);
      setUserEmail(cookies["userEmail"] || "");
    }
  }, []);

  // ✅ Logout clears cookies
  const handleLogout = () => {
    document.cookie = "isLoggedIn=; path=/; max-age=0";
    document.cookie = "userEmail=; path=/; max-age=0";
    setIsLoggedIn(false);
    router.push("/login");
    router.refresh();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 bg-blue-600 flex items-center justify-between px-6 shadow-lg">

      {/* Left: Logo + Nav */}
      <div className="flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <span className="text-blue-600 font-bold text-sm">A</span>
          </div>
          <span className="text-white font-semibold text-sm hidden md:block">360airo</span>
        </Link>

        <nav className="flex items-center gap-1">
          <Link href="/" className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm text-white bg-white/20 font-medium">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Help Centre
          </Link>
          <Link href="/api-docs" className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm text-white/80 hover:text-white hover:bg-white/10 transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            360airo APIs
          </Link>
          <Link href="/changelog" className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm text-white/80 hover:text-white hover:bg-white/10 transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
            </svg>
            Changelog
          </Link>
        </nav>
      </div>

      {/* Right: Search + Auth */}
      <div className="flex items-center gap-3">

        {/* Search Button */}
        <button
          onClick={() => setSearchOpen(true)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white text-sm transition-all"
        >
          <Search className="w-4 h-4" />
          <span className="hidden md:block">Search</span>
          <kbd className="hidden md:flex items-center px-1.5 py-0.5 rounded text-xs bg-white/20">
            CTRL K
          </kbd>
        </button>

        {/* Login / Logout */}
        {isLoggedIn ? (
          <div className="flex items-center gap-3">
            {/* Avatar + Name */}
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-white text-xs font-semibold">
                  {userEmail.charAt(0).toUpperCase()}
                </span>
              </div>
              <span className="text-white text-xs hidden md:block">
                {userEmail.split("@")[0]}
              </span>
            </div>
            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="px-4 py-1.5 rounded-md text-sm text-white/90 hover:text-white hover:bg-white/10 transition-all font-medium"
            >
              Log Out
            </button>
          </div>
        ) : (
          <Link
            href="/login"
            className="px-4 py-1.5 rounded-md text-sm text-white/90 hover:text-white hover:bg-white/10 transition-all font-medium"
          >
            Log In
          </Link>
        )}

        {/* Theme Toggle */}
        <button className="p-1.5 rounded-md text-white/80 hover:text-white hover:bg-white/10 transition-all">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        </button>
      </div>

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-start justify-center pt-20"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-slate-800 rounded-xl shadow-2xl border border-slate-700 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-700">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search documentation..."
                className="flex-1 bg-transparent text-white placeholder:text-slate-400 text-base outline-none"
              />
              <kbd
                className="px-2 py-1 rounded bg-slate-700 text-slate-400 text-xs cursor-pointer"
                onClick={() => setSearchOpen(false)}
              >
                ESC
              </kbd>
            </div>
            <div className="px-4 py-8 text-center text-slate-500 text-sm">
              Type to search articles, guides, and documentation...
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
