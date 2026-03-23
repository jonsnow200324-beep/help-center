"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="search-glow flex items-center gap-3 w-full max-w-2xl bg-slate-800 border border-slate-600 rounded-xl px-5 py-3.5 transition-all hover:border-slate-500"
    >
      <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search help articles, guides, and documentation..."
        className="flex-1 bg-transparent text-white placeholder:text-slate-400 text-base outline-none"
        autoComplete="off"
      />
      {query && (
        <button type="submit" className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
          Search
        </button>
      )}
    </form>
  );
}
