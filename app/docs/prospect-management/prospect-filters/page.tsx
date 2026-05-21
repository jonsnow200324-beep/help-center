import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type LegacyFilter = { icon: string; label: string };
type FilterOption = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
  example: string;
};
type UseCase = { icon: string; label: string; condition1: string; condition2: string };
type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const legacyFilters: LegacyFilter[] = [
  { icon: "📬", label: "Email Opened" },
  { icon: "↩️", label: "Replied" },
  { icon: "📭", label: "Opened but Not Replied" },
  { icon: "👁️", label: "Not Opened" },
  { icon: "🚫", label: "Not Sent" },
];

const filterOptions: FilterOption[] = [
  {
    num: 1,
    icon: "🏷️",
    title: "Filter by prospect field value",
    desc: "Select any column from your prospect data — such as company, job title, location, or any custom field — and filter your list based on a specific value in that field.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    accentText: "text-violet-700 dark:text-violet-300",
    example: 'Company = "Acme Corp"',
  },
  {
    num: 2,
    icon: "📊",
    title: "Filter by prospect status",
    desc: "Filter by any prospect status value — Email Opened, Replied, Opened but Not Replied, Not Opened, Not Sent, Do Not Contact, and more — to instantly segment prospects by their engagement level.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    accentText: "text-blue-700 dark:text-blue-300",
    example: 'Status = "Opened but Not Replied"',
  },
  {
    num: 3,
    icon: "➕",
    title: "Combine multiple conditions",
    desc: "Stack two or more conditions together to build complex, highly targeted filters. Each condition can mix field values and status values — giving you complete control over which prospects are shown.",
    badge: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    accentText: "text-emerald-700 dark:text-emerald-300",
    example: 'Status = "Opened but Not Replied" AND Company = "Acme Corp"',
  },
];

const useCases: UseCase[] = [
  {
    icon: "🎯",
    label: "Follow up with warm prospects at a specific company",
    condition1: 'Status = "Opened but Not Replied"',
    condition2: 'Company = "Target Corp"',
  },
  {
    icon: "🚫",
    label: "Exclude do-not-contact prospects in a region",
    condition1: 'Status = "Do Not Contact"',
    condition2: 'Country = "United States"',
  },
  {
    icon: "📈",
    label: "Find senior prospects who have not yet been contacted",
    condition1: 'Job Title contains "Director"',
    condition2: 'Status = "Not Sent"',
  },
  {
    icon: "📬",
    label: "Identify replied prospects from a specific campaign",
    condition1: 'Status = "Replied"',
    condition2: 'Campaign = "Q2 Outreach"',
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Duplicate Prospect Detection",  href: "/docs/prospects/duplicate-detection" },
  { label: "Prospect History / Timeline",   href: "/docs/prospects/history-timeline" },
  { label: "Prospect Category",             href: "/docs/prospects/categories" },
  { label: "Add Timezone to CSV File",      href: "/docs/prospects/csv-timezone" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function NoteBlock({
  note,
  noteType,
}: {
  note: string;
  noteType: "info" | "warning" | "success";
}) {
  const styles = {
    info:    { border: "border-blue-200 dark:border-blue-500/30",   bg: "bg-blue-50 dark:bg-blue-500/10",   text: "text-blue-700 dark:text-blue-300",   icon: "💡" },
    warning: { border: "border-amber-200 dark:border-amber-500/30", bg: "bg-amber-50 dark:bg-amber-500/10", text: "text-amber-700 dark:text-amber-300", icon: "⚠️" },
    success: { border: "border-green-200 dark:border-green-500/30", bg: "bg-green-50 dark:bg-green-500/10", text: "text-green-700 dark:text-green-300", icon: "✅" },
  };
  const s = styles[noteType];
  return (
    <div className={`flex items-start gap-2 p-3 rounded-lg border ${s.border} ${s.bg}`}>
      <span className="text-sm flex-shrink-0">{s.icon}</span>
      <p className={`text-xs leading-relaxed ${s.text}`}>{note}</p>
    </div>
  );
}

// ─── Page component ────────────────────────────────────────────────────────────

export default function ProspectFiltersPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/prospects" className="hover:text-blue-500 dark:hover:text-blue-400">Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Prospect Filters</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-violet-100 to-blue-200
            dark:from-violet-900/40 dark:to-blue-800/40 text-2xl">
            🔎
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Prospect Filters
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Filter prospects using multiple conditions in 360airo. Use the advanced filtering
          system to handle complex prospect segmentation and management across your cold email
          campaigns.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What was there before */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            About Prospect Filters
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            360airo has always allowed you to filter prospects by their status and search by
            typing a keyword into the grid at the top of the Prospects page. While this system
            was intuitive for basic use, we received significant demand for a more robust
            filtering system that supports <strong className="text-slate-700 dark:text-slate-300">
            filtering by two or more conditions simultaneously</strong>.
          </p>

          {/* Legacy filters */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60 mb-5">
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                📋 Original status filters (still available)
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40">
              <div className="flex flex-wrap gap-2">
                {legacyFilters.map((f) => (
                  <span
                    key={f.label}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs
                      font-medium border border-slate-200 dark:border-slate-700/60
                      bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                  >
                    <span>{f.icon}</span>
                    {f.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* New system callout */}
          <div className="rounded-xl overflow-hidden border border-violet-200 dark:border-violet-500/30">
            <div className="px-5 py-3 bg-violet-50 dark:bg-violet-500/10
              border-b border-violet-200 dark:border-violet-500/30">
              <p className="text-xs font-bold text-violet-700 dark:text-violet-300">
                ✨ New in 360airo — Advanced Multi-Condition Filtering
              </p>
            </div>
            <div className="px-5 py-5 bg-white dark:bg-slate-800/40 space-y-2">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                360airo's new advanced filtering system lets you select any prospect field value
                or any prospect status field value and combine them into multiple conditions —
                giving you the ability to build highly targeted, complex filters for your
                prospect lists.
              </p>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                You can now filter by <strong className="text-slate-800 dark:text-slate-200">
                field values</strong> (like company, job title, or custom fields),{" "}
                <strong className="text-slate-800 dark:text-slate-200">status values</strong>{" "}
                (like Opened, Replied, Not Sent), and stack multiple conditions together using
                AND logic to narrow your results exactly.
              </p>
            </div>
          </div>
        </section>

        {/* 3 filter options */}
        <section className="mb-10" id="filter-options">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            The 3 Filtering Options
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo's advanced prospect filter works on three core options. You can use any
            one on its own, or combine all three into a single multi-condition filter.
          </p>

          <div className="space-y-4">
            {filterOptions.map((opt) => (
              <div
                key={opt.num}
                className={`rounded-xl overflow-hidden border ${opt.border}`}
              >
                {/* Option header */}
                <div className={`flex items-center gap-4 px-5 py-4
                  border-b ${opt.border} ${opt.bg}`}>
                  <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold ${opt.badge}`}>
                    {opt.num}
                  </div>
                  <span className="text-xl">{opt.icon}</span>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {opt.title}
                  </p>
                </div>
                {/* Option body */}
                <div className="px-5 py-4 space-y-3 bg-white dark:bg-slate-800/40">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {opt.desc}
                  </p>
                  {/* Example */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex-shrink-0">
                      Example:
                    </span>
                    <code className={`text-xs font-mono px-2.5 py-1 rounded-lg border
                      ${opt.border} ${opt.bg} ${opt.accentText}`}>
                      {opt.example}
                    </code>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <NoteBlock
              note="Conditions are combined using AND logic — meaning 360airo will only show prospects that match ALL of the conditions you set. The more conditions you add, the more targeted your filtered list will be."
              noteType="info"
            />
          </div>
        </section>

        {/* Use case examples */}
        <section className="mb-10" id="examples">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Multi-Condition Filter Examples
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Here are real-world examples of how you can combine two conditions to build targeted
            prospect segments in 360airo.
          </p>

          <div className="space-y-3">
            {useCases.map((uc, i) => (
              <div
                key={uc.label}
                className={`rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60`}
              >
                {/* Use case header */}
                <div
                  className={`flex items-center gap-3 px-5 py-3
                    border-b border-slate-200 dark:border-slate-700/60
                    ${i % 2 === 0
                      ? "bg-slate-100 dark:bg-slate-800/60"
                      : "bg-white dark:bg-slate-800/40"}`}
                >
                  <span className="text-xl flex-shrink-0">{uc.icon}</span>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {uc.label}
                  </p>
                </div>
                {/* Conditions */}
                <div
                  className={`px-5 py-4
                    ${i % 2 === 0
                      ? "bg-white dark:bg-slate-800/30"
                      : "bg-slate-50 dark:bg-slate-800/20"}`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <code className="text-xs font-mono px-2.5 py-1 rounded-lg
                      border border-violet-200 dark:border-violet-500/30
                      bg-violet-50 dark:bg-violet-500/10
                      text-violet-700 dark:text-violet-300">
                      {uc.condition1}
                    </code>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full
                      text-xs font-bold
                      bg-emerald-100 dark:bg-emerald-500/20
                      text-emerald-700 dark:text-emerald-300
                      border border-emerald-200 dark:border-emerald-500/30">
                      AND
                    </span>
                    <code className="text-xs font-mono px-2.5 py-1 rounded-lg
                      border border-blue-200 dark:border-blue-500/30
                      bg-blue-50 dark:bg-blue-500/10
                      text-blue-700 dark:text-blue-300">
                      {uc.condition2}
                    </code>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <NoteBlock
              note="You are not limited to two conditions. You can add as many conditions as needed to build the exact segment you want — each additional condition further narrows your results."
              noteType="success"
            />
          </div>
        </section>

        {/* Field vs Status quick ref */}
        <section className="mb-10" id="field-types">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Filter by Field vs Filter by Status
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {/* Header row */}
            <div className="grid grid-cols-2 divide-x divide-slate-200 dark:divide-slate-700/60
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <div className="flex items-center gap-2 px-5 py-3">
                <span className="text-lg">🏷️</span>
                <p className="text-xs font-bold text-violet-700 dark:text-violet-300">
                  Prospect Field Values
                </p>
              </div>
              <div className="flex items-center gap-2 px-5 py-3">
                <span className="text-lg">📊</span>
                <p className="text-xs font-bold text-blue-700 dark:text-blue-300">
                  Prospect Status Values
                </p>
              </div>
            </div>
            {/* Content row */}
            <div className="grid grid-cols-2 divide-x divide-slate-200 dark:divide-slate-700/60
              bg-white dark:bg-slate-800/40">
              <div className="px-5 py-4">
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 leading-relaxed">
                  Any column from your prospect data, including:
                </p>
                <div className="space-y-1.5">
                  {[
                    "First name / Last name",
                    "Email address",
                    "Company name",
                    "Job title",
                    "Country / Location",
                    "Custom fields",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0
                        bg-violet-400 dark:bg-violet-500" />
                      <span className="text-xs text-slate-600 dark:text-slate-400">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="px-5 py-4">
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 leading-relaxed">
                  Any engagement or delivery status, including:
                </p>
                <div className="space-y-1.5">
                  {[
                    "Email Opened",
                    "Replied",
                    "Opened but Not Replied",
                    "Not Opened",
                    "Not Sent",
                    "Do Not Contact",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0
                        bg-blue-400 dark:bg-blue-500" />
                      <span className="text-xs text-slate-600 dark:text-slate-400">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Learn About */}
        <section className="mb-10" id="learn">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Learn About
          </h2>
          <div className="space-y-3">
            {[
              {
                icon: "🔍",
                title: "Duplicate Prospect Detection",
                desc: "Manage and merge duplicate contacts during CSV uploads to maintain a clean, accurate prospect list",
                href: "/docs/prospects/duplicate-detection",
                badge: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300",
                border: "border-rose-200 dark:border-rose-500/30",
                bg: "bg-rose-50 dark:bg-rose-500/10",
                chevron: "text-rose-400 dark:text-rose-500",
              },
              {
                icon: "📜",
                title: "Prospect History / Timeline",
                desc: "View a full activity timeline for any prospect — see every email sent, opened, clicked, and replied to across all campaigns",
                href: "/docs/prospects/history-timeline",
                badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
                border: "border-violet-200 dark:border-violet-500/30",
                bg: "bg-violet-50 dark:bg-violet-500/10",
                chevron: "text-violet-400 dark:text-violet-500",
              },
            ].map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className={`group flex items-center justify-between p-4 rounded-xl
                  transition-all border ${card.border} ${card.bg} hover:shadow-md`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${card.badge}`}>
                    {card.icon}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-0.5">
                      {card.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{card.desc}</p>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform
                  group-hover:translate-x-0.5 ${card.chevron}`} />
              </Link>
            ))}
          </div>
        </section>

        {/* Related Articles */}
        <section className="mb-10" id="related">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Related Articles
          </h2>
          <div className="space-y-3">
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center justify-between p-4 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-violet-400/30 dark:hover:border-violet-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-violet-600 dark:group-hover:text-violet-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-violet-600 dark:group-hover:text-violet-400" />
              </Link>
            ))}
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 mb-8 flex items-center justify-between
          border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500">Did this page help you?</p>
          <div className="flex gap-3">
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-600
              text-slate-600 dark:text-slate-400
              hover:border-green-500 hover:text-green-600 dark:hover:text-green-400">
              👍 Yes
            </button>
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-600
              text-slate-600 dark:text-slate-400
              hover:border-red-500 hover:text-red-600 dark:hover:text-red-400">
              👎 No
            </button>
          </div>
        </div>

        {/* Prev / Next */}
        <div className="flex items-center justify-between">
          <Link
            href="/docs/prospects/duplicate-detection"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Duplicate Prospect Detection
          </Link>
          <Link
            href="/docs/prospects/history-timeline"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Prospect History / Timeline <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-1.5">
          {[
            { href: "#overview",       label: "🔎 About Filters" },
            { href: "#filter-options", label: "⚙️ 3 Filter Options" },
            { href: "#examples",       label: "🎯 Multi-Condition Examples" },
            { href: "#field-types",    label: "🏷️ Field vs Status" },
            { href: "#learn",          label: "📖 Learn About" },
            { href: "#related",        label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-violet-600 dark:hover:text-violet-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 3 options quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Filter Options
          </p>
          <div className="space-y-2">
            {filterOptions.map((opt) => (
              <a
                key={opt.num}
                href="#filter-options"
                className={`flex items-center gap-2 py-2 px-2 rounded-lg transition-colors
                  border ${opt.border} ${opt.bg} hover:shadow-sm`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center
                  text-xs font-bold flex-shrink-0 ${opt.badge}`}>
                  {opt.num}
                </span>
                <span className="text-lg flex-shrink-0">{opt.icon}</span>
                <span className={`text-xs font-medium leading-snug line-clamp-2 ${opt.accentText}`}>
                  {opt.title.replace("Filter by ", "").replace("Combine ", "Combine ")}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* AND logic note */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Logic
          </p>
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">➕</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              Conditions are combined with <strong>AND</strong> logic — prospects must match
              ALL conditions to appear in results.
            </p>
          </div>
        </div>

        {/* Status filter quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Status Values
          </p>
          <div className="flex flex-wrap gap-1.5">
            {legacyFilters.map((f) => (
              <span
                key={f.label}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs
                  font-medium border border-blue-200 dark:border-blue-500/30
                  bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300"
              >
                {f.icon} {f.label}
              </span>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}