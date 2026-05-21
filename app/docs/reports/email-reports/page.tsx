import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type SetupStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  path?: string[];
  noteType?: "info" | "warning" | "success";
  note?: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const setupSteps: SetupStep[] = [
  {
    num: 1,
    icon: "⚙️",
    title: "Go to Settings",
    desc: "Log in to your 360airo account and click Settings in the left sidebar to open the account settings panel.",
    path: ["360airo Dashboard", "Settings"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 2,
    icon: "📊",
    title: "Click on Email Reports",
    desc: "Inside Settings, locate and click Email Reports from the left menu. This opens the email reporting configuration panel.",
    path: ["Settings", "Email Reports"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 3,
    icon: "✉️",
    title: "Enter Email Addresses and Update",
    desc: "Type in up to 3 email addresses to which you want 360airo to send campaign progress reports. Once entered, click Update to save your settings.",
    path: ["Email Reports", "Enter Addresses", "Update ✓"],
    noteType: "success" as const,
    note: "You can add up to 3 different email addresses — these can be any team members, managers, or stakeholders who need to stay informed about campaign progress. Click Update every time you add or change an address.",
  },
];

const reportBenefits = [
  {
    icon: "📤",
    label: "Campaign Progress Updates",
    desc: "Receive regular reports on how your active 360airo campaigns are performing — delivered straight to your inbox.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
  },
  {
    icon: "👥",
    label: "Up to 3 Recipients",
    desc: "Send reports to up to 3 different email addresses — keep your entire team or management chain in the loop automatically.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
  },
  {
    icon: "🔔",
    label: "No Manual Checking",
    desc: "Reports are sent automatically — no need to log in to 360airo to check progress for each campaign individually.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Track Email Opens and Clicks", href: "/docs/reports/track-opens-clicks" },
  { label: "Types of Campaign Reports",    href: "/docs/reports/types" },
  { label: "Campaign and Account Based Reports", href: "/docs/reports/campaign-and-account" },
  { label: "Progress Bar",                 href: "/docs/reports/progress-bar" },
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
    <div className="flex flex-wrap items-center gap-1.5 mt-2">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code className={`text-xs font-mono px-2 py-0.5 rounded ${
            i === arr.length - 1
              ? "bg-green-200 dark:bg-green-500/30 text-green-800 dark:text-green-200 font-bold"
              : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
          }`}>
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

// ─── Page Component ────────────────────────────────────────────────────────────

export default function EmailReportsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/reports" className="hover:text-blue-500 dark:hover:text-blue-400">Reports</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Email Reports</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-green-200
            dark:from-blue-900/40 dark:to-green-800/40 text-2xl">
            📧
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Email Reports
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Configure 360airo to automatically send campaign progress updates to up
          to 3 team email addresses — keeping your team and stakeholders informed
          without needing to log in.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Overview
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            You can send campaign progress reports to up to 3 different email
            addresses in your company. This is ideal for keeping managers, team
            leads, or key stakeholders automatically updated on outreach performance
            — without requiring them to log in to 360airo directly.
          </p>

          {/* Benefits grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {reportBenefits.map((b) => (
              <div key={b.label}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl
                  border text-center ${b.border} ${b.bg}`}>
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 ${b.badge}`}>
                  {b.icon}
                </span>
                <p className={`text-xs font-bold ${
                  b.badge.split(" ").filter(c =>
                    c.startsWith("text-") || c.startsWith("dark:text-")
                  ).join(" ")
                }`}>
                  {b.label}
                </p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            {[
              { icon: "🎯", label: "360airo",         style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
              { icon: "📊", label: "Campaign Data",   style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "📧", label: "Email Report",    style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
              { icon: "👥", label: "Up to 3 Inboxes", style: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-500/30" },
            ].map((node, i, arr) => (
              <div key={node.label} className="flex items-center gap-2">
                <div className={`flex flex-col items-center gap-1 px-3 py-2
                  rounded-xl border ${node.style}`}>
                  <span className="text-xl">{node.icon}</span>
                  <span className="text-xs font-bold">{node.label}</span>
                </div>
                {i < arr.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Setup Steps */}
        <section className="mb-10" id="setup">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Configure Email Reports
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these 3 simple steps to configure campaign email reports in 360airo.
          </p>

          <div className="space-y-4">
            {setupSteps.map((step, i) => (
              <div key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">

                {/* Step header */}
                <div className={`flex items-start gap-4 px-5 py-4
                  border-b border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0 ? "bg-slate-100 dark:bg-slate-800/60" : "bg-white dark:bg-slate-800/40"}`}>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold mt-0.5
                    bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                    {step.num}
                  </div>
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-lg flex-shrink-0">{step.icon}</span>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {step.title}
                    </p>
                  </div>
                </div>

                {/* Step body */}
                <div className={`px-5 py-4 space-y-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                  {step.path && <PathBadges path={step.path} />}
                  {step.noteType && step.note && (
                    <NoteBlock note={step.note} noteType={step.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Completion banner */}
          <div className="mt-5 flex items-center gap-3 p-4 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-xl flex-shrink-0">🎉</span>
            <div>
              <p className="text-sm font-bold text-green-700 dark:text-green-300 mb-0.5">
                Email reports configured!
              </p>
              <p className="text-xs leading-relaxed text-green-600 dark:text-green-400">
                360airo will now automatically send campaign progress report emails
                to all configured recipients. Return to Settings → Email Reports
                at any time to update the recipient list.
              </p>
            </div>
          </div>
        </section>

        {/* Recipient reference */}
        <section className="mb-10" id="recipients">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Recipient Configuration
          </h2>
          <div className="rounded-xl overflow-hidden border border-blue-200 dark:border-blue-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-500/10">
              <span className="text-xl">👥</span>
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300">
                Up to 3 report recipients
              </p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700/40">
              {[
                { num: 1, label: "Recipient 1", example: "you@yourcompany.com",      desc: "Primary recipient — typically the campaign owner or outreach manager" },
                { num: 2, label: "Recipient 2", example: "manager@yourcompany.com",  desc: "Secondary recipient — team lead, sales manager, or stakeholder" },
                { num: 3, label: "Recipient 3", example: "director@yourcompany.com", desc: "Optional third recipient — for escalation or executive visibility" },
              ].map((r, i) => (
                <div key={r.num}
                  className={`flex items-start gap-4 px-5 py-3
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center
                    justify-center text-xs font-bold mt-0.5
                    bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                    {r.num}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                      {r.label}
                    </p>
                    <code className="text-xs font-mono text-slate-500 dark:text-slate-400 block mb-0.5">
                      {r.example}
                    </code>
                    <p className="text-xs text-slate-400 dark:text-slate-500">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3">
            <NoteBlock
              noteType="info"
              note="Recipients do not need to have a 360airo account to receive email reports — any valid email address in your company can be added."
            />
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
                icon: "📧",
                title: "Track Email Opens and Clicks",
                desc: "Understand how 360airo tracks email opens via pixel and link clicks via URL redirects — accuracy, limitations, and best practices",
                href: "/docs/reports/track-opens-clicks",
                badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
                chevron: "text-blue-400 dark:text-blue-500",
              },
              {
                icon: "📈",
                title: "Types of Campaign Reports",
                desc: "Explore all available 360airo report types — link clicks, email templates, prospect categories, and sentiment-based breakdowns",
                href: "/docs/reports/types",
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
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-blue-600 dark:group-hover:text-blue-400" />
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
            href="/docs/reports/track-opens-clicks"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Track Opens & Clicks
          </Link>
          <Link
            href="/docs/reports/types"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Types of Reports <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",    label: "📧 Overview" },
            { href: "#setup",       label: "⚙️ Setup Steps (3)" },
            { href: "#recipients",  label: "👥 Recipient Config" },
            { href: "#learn",       label: "📖 Learn About" },
            { href: "#related",     label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Steps quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            3 Setup Steps
          </p>
          <div className="space-y-1.5">
            {setupSteps.map((step) => (
              <a key={step.num} href="#setup"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                  {step.num}
                </span>
                <span className="line-clamp-1">{step.icon} {step.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Recipient slots */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Recipient Slots
          </p>
          <div className="space-y-1.5">
            {[1, 2, 3].map((n) => (
              <div key={n}
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg
                  border border-blue-200 dark:border-blue-500/30
                  bg-blue-50 dark:bg-blue-500/10">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-bold
                  bg-blue-200 dark:bg-blue-500/30 text-blue-700 dark:text-blue-300">
                  {n}
                </span>
                <span className="text-xs font-medium text-blue-700 dark:text-blue-300">
                  Email recipient {n}{n === 3 ? " (optional)" : ""}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-sm flex-shrink-0">✅</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              Recipients do not need a 360airo account — any valid company email
              address can receive reports.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">⚙️</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              To configure, go to Settings → Email Reports → enter addresses → Update.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">🔔</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Reports are sent automatically — no manual log-in required to stay
              updated on campaign progress.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}