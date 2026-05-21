import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ProspectStatus = {
  id: string;
  icon: string;
  label: string;
  desc: string;
  actionable: boolean;
  actionLabel?: string;
  actionHref?: string;
  style: string;
  badge: string;
  border: string;
  bg: string;
};

type ProgressQuestion = {
  icon: string;
  q: string;
  answer: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const progressQuestions: ProgressQuestion[] = [
  {
    icon: "📉",
    q: "Which campaigns are running out of prospects?",
    answer: "Monitor the Not Started count — a low number means few prospects are left to receive emails.",
  },
  {
    icon: "⚠️",
    q: "Which campaigns have high email error rates?",
    answer: "Check the Invalid Emails and Missing Merge-Tags counts to identify campaigns with blocked or failing emails.",
  },
  {
    icon: "📤",
    q: "How many prospects have been sent emails from the campaign?",
    answer: "The Started and Completed counts together show you how many prospects have received at least one email.",
  },
];

const prospectStatuses: ProspectStatus[] = [
  {
    id: "not-started",
    icon: "⏳",
    label: "Not Started",
    desc: "These prospects have not yet been sent any emails from the campaign. They are queued and waiting for the campaign to reach them.",
    actionable: false,
    style: "text-slate-700 dark:text-slate-300",
    badge: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300",
    border: "border-slate-200 dark:border-slate-700/60",
    bg: "bg-slate-50 dark:bg-slate-800/40",
  },
  {
    id: "started",
    icon: "▶️",
    label: "Started",
    desc: "These prospects have been sent some emails from the campaign, but are yet to receive all emails (including follow-ups), and have not replied back either.",
    actionable: false,
    style: "text-blue-700 dark:text-blue-300",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
  },
  {
    id: "completed",
    icon: "✅",
    label: "Completed",
    desc: "The campaign is over for these prospects. They have either replied back, or have been sent all emails and still haven't responded after 3 days of the last follow-up email.",
    actionable: false,
    style: "text-green-700 dark:text-green-300",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
  },
  {
    id: "missing-merge-tags",
    icon: "🔖",
    label: "Missing Merge-Tags",
    desc: 'Emails have been blocked for these prospects because they are missing a merge-tag field used in the campaign emails. For example, if you are using "Hi {{first_name}}" but have not provided the First Name field for a prospect, 360airo will not send emails to them.',
    actionable: true,
    actionLabel: "Click the Missing Merge-Tags link in the progress bar popup to add the missing fields for each affected prospect.",
    style: "text-amber-700 dark:text-amber-300",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
  },
  {
    id: "invalid-emails",
    icon: "❌",
    label: "Invalid Emails",
    desc: "These prospects failed the email validation check and will not be sent any emails from the campaign. Review and correct their email addresses to include them in outreach.",
    actionable: false,
    style: "text-red-700 dark:text-red-300",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
  },
  {
    id: "opted-out",
    icon: "🚫",
    label: "Opted-Out",
    desc: "If you have enabled the unsubscribe link for the campaign, prospects who have clicked unsubscribe will be counted here. They will not receive any further emails from this campaign.",
    actionable: false,
    style: "text-orange-700 dark:text-orange-300",
    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
    border: "border-orange-200 dark:border-orange-500/30",
    bg: "bg-orange-50 dark:bg-orange-500/10",
  },
  {
    id: "do-not-contact",
    icon: "🛑",
    label: "Do Not Contact",
    desc: "Prospects who have been categorised as Do Not Contact by you. They will not be sent any emails from this campaign.",
    actionable: false,
    style: "text-rose-700 dark:text-rose-300",
    badge: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300",
    border: "border-rose-200 dark:border-rose-500/30",
    bg: "bg-rose-50 dark:bg-rose-500/10",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Campaign and Account Based Reports", href: "/docs/reports/campaign-and-account" },
  { label: "Track Email Opens and Clicks",        href: "/docs/features/track-opens-clicks" },
  { label: "Types of Reports",                    href: "/docs/reports/types" },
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

// ─── Status colour legend for the mock progress bar ───────────────────────────

const progressBarSegments = [
  { label: "Not Started",       pct: 20, color: "bg-slate-300 dark:bg-slate-600" },
  { label: "Started",           pct: 35, color: "bg-blue-400 dark:bg-blue-500" },
  { label: "Completed",         pct: 28, color: "bg-green-400 dark:bg-green-500" },
  { label: "Missing Tags",      pct:  5, color: "bg-amber-400 dark:bg-amber-500" },
  { label: "Invalid",           pct:  4, color: "bg-red-400 dark:bg-red-500" },
  { label: "Opted-Out",         pct:  4, color: "bg-orange-400 dark:bg-orange-500" },
  { label: "DNC",               pct:  4, color: "bg-rose-400 dark:bg-rose-500" },
];

// ─── Page Component ────────────────────────────────────────────────────────────

export default function ProgressBarPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/reports" className="hover:text-blue-500 dark:hover:text-blue-400">Reports</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Progress Bar</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-green-200
            dark:from-blue-900/40 dark:to-green-800/40 text-2xl">
            ⏳
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Progress Bar
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Track campaign progress with the 360airo progress bar. Monitor prospect
          status, email errors, completion rates, and campaign performance at a
          glance — all from the Campaigns page.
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
            At 360airo, we want to help you manage a large number of campaigns
            efficiently. The progress bar on the Campaigns page gives you a peek
            into the progress of each campaign at a glance — showing the overall
            status of all currently assigned prospects.
          </p>

          {/* Mock progress bar visual */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60 mb-5">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">📊</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Example Campaign Progress Bar
              </p>
            </div>
            <div className="px-5 py-5 bg-white dark:bg-slate-800/30 space-y-3">
              {/* Bar */}
              <div className="flex h-4 rounded-full overflow-hidden w-full gap-0.5">
                {progressBarSegments.map((seg) => (
                  <div
                    key={seg.label}
                    className={`${seg.color} transition-all`}
                    style={{ width: `${seg.pct}%` }}
                    title={`${seg.label}: ${seg.pct}%`}
                  />
                ))}
              </div>
              {/* Legend */}
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2">
                {progressBarSegments.map((seg) => (
                  <div key={seg.label} className="flex items-center gap-1.5">
                    <span className={`w-3 h-3 rounded-sm flex-shrink-0 ${seg.color}`} />
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {seg.label} ({seg.pct}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* What it helps answer */}
          <p className="text-sm font-semibold mb-3 text-slate-700 dark:text-slate-300">
            The progress bar helps you quickly answer questions such as:
          </p>
          <div className="space-y-2 mb-5">
            {progressQuestions.map((pq) => (
              <div key={pq.q}
                className="flex items-start gap-3 p-3 rounded-xl
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                <span className="flex-shrink-0 text-lg -mt-0.5">{pq.icon}</span>
                <div>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                    {pq.q}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {pq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <NoteBlock
            noteType="info"
            note="The progress bar is visible on the Campaigns page in 360airo. Click any coloured segment or status label in the progress bar popup to filter and view the prospects in that specific status."
          />
        </section>

        {/* Prospect Statuses */}
        <section className="mb-10" id="statuses">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Prospect Status Definitions
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Each segment of the progress bar represents a prospect status. Here is a
            detailed description of every status shown in the progress bar.
          </p>

          <div className="space-y-3">
            {prospectStatuses.map((ps, i) => (
              <div key={ps.id}
                className="rounded-xl overflow-hidden border"
                style={{ borderColor: undefined }}
              >
                {/* Status header */}
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${ps.border} ${ps.bg}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 ${ps.badge}`}>
                    {ps.icon}
                  </span>
                  <p className={`text-sm font-bold ${ps.style}`}>{ps.label}</p>
                  {ps.actionable && (
                    <span className="ml-auto text-xs font-semibold px-2 py-0.5
                      rounded-full border border-amber-300 dark:border-amber-500/50
                      bg-amber-100 dark:bg-amber-500/20
                      text-amber-700 dark:text-amber-300">
                      ⚡ Action Required
                    </span>
                  )}
                </div>

                {/* Status body */}
                <div className={`px-5 py-4 space-y-2
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {ps.desc}
                  </p>
                  {ps.actionable && ps.actionLabel && (
                    <div className="flex items-start gap-2 p-2.5 rounded-lg
                      border border-amber-200 dark:border-amber-500/30
                      bg-amber-50 dark:bg-amber-500/10">
                      <span className="text-sm flex-shrink-0">🔧</span>
                      <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
                        <span className="font-bold">How to fix: </span>
                        {ps.actionLabel}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Status summary table */}
        <section className="mb-10" id="summary">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Status Quick Reference
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">📋</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                All 7 Progress Bar Statuses
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/40
                    border-b border-slate-200 dark:border-slate-700/60">
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400">Status</th>
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400">Emails Sent?</th>
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400">Action Needed?</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { icon: "⏳", label: "Not Started",        sent: "No",  action: "None — awaiting send" },
                    { icon: "▶️", label: "Started",             sent: "Some", action: "None — in progress" },
                    { icon: "✅", label: "Completed",           sent: "All", action: "None — campaign finished" },
                    { icon: "🔖", label: "Missing Merge-Tags",  sent: "Blocked", action: "⚡ Add missing fields" },
                    { icon: "❌", label: "Invalid Emails",      sent: "No",  action: "⚡ Fix email addresses" },
                    { icon: "🚫", label: "Opted-Out",           sent: "Stopped", action: "None — unsubscribed" },
                    { icon: "🛑", label: "Do Not Contact",      sent: "No",  action: "None — DNC set by you" },
                  ].map((row, i) => (
                    <tr key={row.label}
                      className={`border-b border-slate-200 dark:border-slate-700/60
                        ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                      <td className="px-4 py-2.5">
                        <span className="flex items-center gap-2">
                          <span>{row.icon}</span>
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {row.label}
                          </span>
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">
                        {row.sent}
                      </td>
                      <td className="px-4 py-2.5">
                        <span className={`${
                          row.action.startsWith("⚡")
                            ? "text-amber-600 dark:text-amber-400 font-semibold"
                            : "text-slate-500 dark:text-slate-400"
                        }`}>
                          {row.action}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
                icon: "📊",
                title: "Campaign and Account Based Reports",
                desc: "Access detailed campaign-level and account-wide analytics — opens, clicks, replies, and engagement metrics for all your 360airo campaigns",
                href: "/docs/reports/campaign-and-account",
                badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
                border: "border-violet-200 dark:border-violet-500/30",
                bg: "bg-violet-50 dark:bg-violet-500/10",
                chevron: "text-violet-400 dark:text-violet-500",
              },
              {
                icon: "👁️",
                title: "Track Email Opens and Clicks",
                desc: "Understand how 360airo tracks email opens and link clicks — pixel tracking, click tracking, and how metrics appear in your campaign reports",
                href: "/docs/features/track-opens-clicks",
                badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
                chevron: "text-blue-400 dark:text-blue-500",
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
            href="/docs/reports/campaign-and-account"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Campaign & Account Reports
          </Link>
          <Link
            href="/docs/features/track-opens-clicks"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Track Opens & Clicks <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",   label: "⏳ Overview" },
            { href: "#statuses",   label: "🏷️ Status Definitions (7)" },
            { href: "#summary",    label: "📋 Quick Reference Table" },
            { href: "#learn",      label: "📖 Learn About" },
            { href: "#related",    label: "Related Articles" },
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

        {/* All 7 statuses quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            All 7 Statuses
          </p>
          <div className="space-y-1.5">
            {prospectStatuses.map((ps) => (
              <a key={ps.id} href={`#statuses`}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${ps.border} ${ps.bg}`}>
                <span className="text-sm flex-shrink-0">{ps.icon}</span>
                <span className={`text-xs font-medium line-clamp-1 ${ps.style}`}>
                  {ps.label}
                </span>
                {ps.actionable && (
                  <span className="ml-auto text-xs flex-shrink-0
                    text-amber-600 dark:text-amber-400 font-bold">
                    ⚡
                  </span>
                )}
              </a>
            ))}
          </div>
        </div>

        {/* Actionable statuses callout */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚡</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              <span className="font-bold">Missing Merge-Tags</span> is the only
              status requiring action — click the link in the popup to fix affected
              prospects.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">💡</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Click any coloured segment in the progress bar to filter and view
              prospects in that specific status.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-sm flex-shrink-0">✅</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              Completed prospects have either replied or been sent all emails with
              no response for 3 days after the last follow-up.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}