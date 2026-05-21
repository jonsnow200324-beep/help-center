import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type AutoCategory = {
  icon: string;
  label: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
};

type Method = {
  num: number;
  icon: string;
  title: string;
  badge: string;
  badgeLabel: string;
  border: string;
  headerBg: string;
  accentBg: string;
  accentText: string;
  desc: string;
  bullets: string[];
  path: string[];
  note: string;
  noteType: "info" | "warning" | "success";
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const autoCategories: AutoCategory[] = [
  {
    icon: "🚫",
    label: "Do Not Contact",
    desc: "Prospect has asked to be removed or unsubscribed from your outreach.",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
  },
  {
    icon: "🤖",
    label: "Auto-reply",
    desc: "An automated reply was detected — not a genuine response from the prospect.",
    badge: "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300",
    border: "border-slate-200 dark:border-slate-700/60",
    bg: "bg-slate-50 dark:bg-slate-800/40",
  },
  {
    icon: "🗓️",
    label: "Out of Office",
    desc: "The prospect is temporarily away and their OOO auto-reply was detected.",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
  },
  {
    icon: "↗️",
    label: "Forwarded",
    desc: "The prospect forwarded your email to someone else — may indicate interest.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
  },
  {
    icon: "❌",
    label: "Delivery Failed",
    desc: "The email could not be delivered — the address may be invalid or inactive.",
    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
    border: "border-orange-200 dark:border-orange-500/30",
    bg: "bg-orange-50 dark:bg-orange-500/10",
  },
];

const methods: Method[] = [
  {
    num: 1,
    icon: "📥",
    title: "Change category from the Shared Inbox",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    badgeLabel: "Method 1 — Shared Inbox",
    border: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    accentBg: "bg-blue-100 dark:bg-blue-500/20",
    accentText: "text-blue-700 dark:text-blue-300",
    desc: "Use this method when you are already reviewing replies inside the 360airo Shared Inbox. You can change a prospect's category directly from the conversation view without leaving the inbox.",
    bullets: [
      "Go to the Shared Inbox from the main navigation",
      "Click on the email conversation for the prospect whose category you want to change",
      "In the right-hand prospect detail panel, locate the Prospect Category field",
      "Click on the current category to open the dropdown",
      "Select the new category — the change is saved immediately",
    ],
    path: ["Shared Inbox", "Open Conversation", "Right Panel", "Prospect Category", "Select New Category"],
    note: "Changing the category from the Inbox is the fastest method when you are triaging replies — you don't need to leave the conversation to make the update.",
    noteType: "success",
  },
  {
    num: 2,
    icon: "👥",
    title: "Change category from the Prospects page",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    badgeLabel: "Method 2 — Prospects Page",
    border: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
    accentBg: "bg-purple-100 dark:bg-purple-500/20",
    accentText: "text-purple-700 dark:text-purple-300",
    desc: "Use this method when you want to review and update prospect categories in bulk from the Prospects page — without needing to open individual email conversations.",
    bullets: [
      "Go to the Prospects page from the main navigation",
      "Find the prospect whose category you want to update",
      "Click on the prospect's email address to open their profile",
      "Locate the Prospect Category field in the prospect detail view",
      "Click on the field and select the new category from the dropdown",
      "The category is updated and saved immediately",
    ],
    path: ["Prospects", "Click Prospect Email", "Prospect Category Field", "Select New Category"],
    note: "Use the Prospects page method when you need to review and update categories for multiple prospects one after another — it gives you a broader view of your prospect list.",
    noteType: "info",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Using Workflow Automation",        href: "/docs/automation/workflows" },
  { label: "Add Timezone to CSV File",         href: "/docs/prospects/csv-timezone" },
  { label: "Missing Merge Tags",               href: "/docs/campaigns/merge-tags/missing" },
  { label: "Campaigns FAQ",                    href: "/docs/campaigns/faq" },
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

function PathBadges({ path }: { path: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              i === arr.length - 1
                ? "bg-teal-200 dark:bg-teal-500/30 text-teal-800 dark:text-teal-200 font-bold"
                : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
            }`}
          >
            {seg}
          </code>
          {i < arr.length - 1 && (
            <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
          )}
        </span>
      ))}
    </div>
  );
}

// ─── Page component ────────────────────────────────────────────────────────────

export default function ProspectCategoryPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/prospects" className="hover:text-blue-500 dark:hover:text-blue-400">Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Prospect Category</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-teal-100 to-green-200
            dark:from-teal-900/40 dark:to-green-800/40 text-2xl">
            🏷️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Prospect Category
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to manually change prospect categories in 360airo. Manage prospect
          classifications for better cold email campaign organisation and inbox triage.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Automatic categorisation */}
        <section className="mb-10" id="auto-categories">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Automatic Prospect Categorisation
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            When a prospect replies to your emails, 360airo automatically categorises them based
            on the type of reply received. This helps you instantly understand the state of each
            conversation without reading every message manually. The following categories are
            assigned automatically:
          </p>

          {/* Auto-category cards */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60 mb-4">
            {autoCategories.map((cat, i, arr) => (
              <div
                key={cat.label}
                className={`flex items-start gap-4 px-5 py-4
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < arr.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
              >
                <span className={`w-9 h-9 rounded-xl flex items-center justify-center
                  text-xl flex-shrink-0 ${cat.badge}`}>
                  {cat.icon}
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      {cat.label}
                    </p>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium
                      border ${cat.border} ${cat.badge}`}>
                      Auto
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {cat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <NoteBlock
            note="Automatic categorisation happens in real time as replies arrive. You can always override any automatically assigned category manually using either of the two methods below."
            noteType="info"
          />
        </section>

        {/* Two methods */}
        <section className="mb-10" id="methods">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Manually Change a Prospect's Category
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            There are two ways to manually change a prospect's category in 360airo. Both methods
            update the category immediately — choose the one that fits your current workflow.
          </p>

          {/* Method chooser */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60 mb-6">
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Which method should I use?
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0
              sm:divide-x divide-slate-200 dark:divide-slate-700/60">
              {[
                {
                  icon: "📥",
                  label: "Method 1 — Shared Inbox",
                  when: "You are triaging replies in the Shared Inbox and want to update without leaving the conversation",
                  badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                  bg: "bg-blue-50/50 dark:bg-blue-500/5",
                },
                {
                  icon: "👥",
                  label: "Method 2 — Prospects Page",
                  when: "You want to review and update categories across multiple prospects from the Prospects list",
                  badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
                  bg: "bg-purple-50/50 dark:bg-purple-500/5",
                },
              ].map((m) => (
                <div key={m.label} className={`flex items-start gap-3 p-4 ${m.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${m.badge}`}>
                    {m.icon}
                  </span>
                  <div>
                    <p className={`text-xs font-bold mb-1 ${
                      m.badge.split(" ").filter(c =>
                        c.startsWith("text-") || c.startsWith("dark:text-")
                      ).join(" ")
                    }`}>
                      {m.label}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {m.when}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Method cards */}
          <div className="space-y-6">
            {methods.map((method) => (
              <div
                key={method.num}
                className={`rounded-xl overflow-hidden border ${method.border}`}
              >
                {/* Method header */}
                <div className={`flex items-center gap-4 px-5 py-4
                  border-b ${method.border} ${method.headerBg}`}>
                  <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold
                    ${method.accentBg} ${method.accentText}`}>
                    {method.num}
                  </div>
                  <span className="text-xl">{method.icon}</span>
                  <div className="flex-1">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold
                      border ${method.border} ${method.badge} mb-1`}>
                      {method.badgeLabel}
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {method.title}
                    </p>
                  </div>
                </div>

                {/* Method body */}
                <div className="px-5 py-4 space-y-4 bg-white dark:bg-slate-800/40">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {method.desc}
                  </p>

                  {/* Steps */}
                  <ul className="space-y-2 ml-1">
                    {method.bullets.map((b, i) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 text-xs leading-relaxed
                          text-slate-500 dark:text-slate-400"
                      >
                        <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center
                          justify-center text-xs font-bold mt-0.5
                          ${method.accentBg} ${method.accentText}`}>
                          {i + 1}
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>

                  {/* Path badges */}
                  <div className="flex items-start gap-3 p-3 rounded-lg
                    border border-teal-200 dark:border-teal-500/30
                    bg-teal-50 dark:bg-teal-500/10">
                    <span className="text-sm flex-shrink-0">🗂️</span>
                    <div>
                      <p className="text-xs font-bold text-teal-700 dark:text-teal-300 mb-1.5">
                        Navigation path
                      </p>
                      <PathBadges path={method.path} />
                    </div>
                  </div>

                  <NoteBlock note={method.note} noteType={method.noteType} />
                </div>
              </div>
            ))}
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
                icon: "⚙️",
                title: "Using Workflow Automation",
                desc: "Automatically trigger actions based on prospect behaviour — like adding them to a new campaign when they open an email",
                href: "/docs/automation/workflows",
                badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
                border: "border-indigo-200 dark:border-indigo-500/30",
                bg: "bg-indigo-50 dark:bg-indigo-500/10",
                chevron: "text-indigo-400 dark:text-indigo-500",
              },
              {
                icon: "🌍",
                title: "Add Timezone to CSV File",
                desc: "Format your prospect CSV to include timezone data so 360airo sends emails at the right local time for each prospect",
                href: "/docs/prospects/csv-timezone",
                badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                border: "border-teal-200 dark:border-teal-500/30",
                bg: "bg-teal-50 dark:bg-teal-500/10",
                chevron: "text-teal-400 dark:text-teal-500",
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
                  hover:border-teal-400/30 dark:hover:border-teal-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-teal-600 dark:group-hover:text-teal-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-teal-600 dark:group-hover:text-teal-400" />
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
            href="/docs/automation/workflows"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Workflow Automation
          </Link>
          <Link
            href="/docs/prospects/csv-timezone"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Add Timezone to CSV <ChevronRight className="w-4 h-4" />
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
            { href: "#auto-categories", label: "🏷️ Auto Categories (5)" },
            { href: "#methods",         label: "✏️ Manual Change (2 methods)" },
            { href: "#learn",           label: "📖 Learn About" },
            { href: "#related",         label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-teal-600 dark:hover:text-teal-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Auto categories quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Auto Categories
          </p>
          <div className="space-y-1.5">
            {autoCategories.map((cat) => (
              <div
                key={cat.label}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg
                  border ${cat.border} ${cat.bg}`}
              >
                <span className="text-base flex-shrink-0">{cat.icon}</span>
                <span className={`text-xs font-medium ${
                  cat.badge.split(" ").filter(c =>
                    c.startsWith("text-") || c.startsWith("dark:text-")
                  ).join(" ")
                }`}>
                  {cat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Method quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Change Methods
          </p>
          <div className="space-y-2">
            {methods.map((m) => (
              <a
                key={m.num}
                href="#methods"
                className={`flex items-center gap-2 py-2 px-2 rounded-lg transition-colors
                  border ${m.border} ${m.headerBg} hover:shadow-sm`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center
                  text-xs font-bold flex-shrink-0 ${m.accentBg} ${m.accentText}`}>
                  {m.num}
                </span>
                <span className="text-lg flex-shrink-0">{m.icon}</span>
                <span className={`text-xs font-medium leading-snug ${m.accentText}`}>
                  {m.badgeLabel.replace("Method 1 — ", "").replace("Method 2 — ", "")}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Key note */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Key Note
          </p>
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">💡</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Auto categories can always be overridden manually using either method.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}