import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ReportType = {
  id: string;
  icon: string;
  title: string;
  desc: string;
  highlights: string[];
  style: string;
  badge: string;
  border: string;
  bg: string;
  headerBg: string;
  tag: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const reportTypes: ReportType[] = [
  {
    id: "prospect",
    icon: "👤",
    title: "Prospect Report",
    desc: "Gives a detailed breakdown of the total prospects in your 360airo account. Hover over the bars in the chart to understand daily activity including emails sent, opens, and responses.",
    highlights: [
      "Daily activity chart — emails sent, opens, replies per day",
      "Account-wide prospect count with active/inactive breakdown",
      "Hoverable bar chart for day-by-day engagement detail",
    ],
    style: "text-blue-700 dark:text-blue-300",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    tag: "Account-Wide",
  },
  {
    id: "team-leaderboard",
    icon: "🏆",
    title: "Team Leaderboard Report",
    desc: "Shows detailed stats for all team members under a single 360airo account. Highly valuable for agencies tracking individual team member performance — with detailed prospect assignment and engagement data per member.",
    highlights: [
      "Per-member performance stats — opens, replies, prospects assigned",
      "Leaderboard ranking across all team members in the account",
      "Ideal for agencies and teams managing multiple senders",
    ],
    style: "text-amber-700 dark:text-amber-300",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    tag: "Team / Agency",
  },
  {
    id: "templates",
    icon: "📝",
    title: "Templates Report",
    desc: "Gives overall statistics for all email templates created under your account. Tracks open rates, reply rates, and click rates per template — helping you identify which templates drive the best conversions and which need improvement.",
    highlights: [
      "Per-template open rate, reply rate, and click rate",
      "Identify high-converting templates to reuse across campaigns",
      "Spot low-performing templates and refine them for future sends",
    ],
    style: "text-violet-700 dark:text-violet-300",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    tag: "Content Optimisation",
  },
  {
    id: "prospect-lists",
    icon: "📋",
    title: "Prospect Lists Report",
    desc: "360airo allows you to assign list names to the prospects you upload. These named lists can be tracked in reports, enabling you to compare performance across lists from different lead providers and evaluate lead quality over time.",
    highlights: [
      "Track performance per named prospect list",
      "Compare lead quality across multiple lead-providing agencies",
      "Evaluate open rates, replies, and bounces per uploaded list",
    ],
    style: "text-teal-700 dark:text-teal-300",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-500/30",
    bg: "bg-teal-50 dark:bg-teal-500/10",
    headerBg: "bg-teal-50 dark:bg-teal-500/10",
    tag: "Lead Quality",
  },
  {
    id: "link-clicks",
    icon: "🔗",
    title: "Link Clicks Report",
    desc: "Shows the total count of link clicks from your email content. Available in both campaign-based and account-based reports. Also tracks clicks on links in your email signature — such as your website or LinkedIn — if a prospect clicks them.",
    highlights: [
      "Total click count per link across all campaign emails",
      "Available in both campaign-level and account-level reports",
      "Tracks signature links (website, LinkedIn, calendar) as well as body links",
    ],
    style: "text-orange-700 dark:text-orange-300",
    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
    border: "border-orange-200 dark:border-orange-500/30",
    bg: "bg-orange-50 dark:bg-orange-500/10",
    headerBg: "bg-orange-50 dark:bg-orange-500/10",
    tag: "Campaign + Account",
  },
  {
    id: "best-time",
    icon: "⏰",
    title: "Best Time to Send Report",
    desc: "Provides a detailed hour-by-hour mapping of email engagement throughout the day. Points out the optimal time windows to keep campaigns running for maximum open and reply rates.",
    highlights: [
      "Hour-by-hour engagement heatmap across all campaign sends",
      "Identify peak engagement windows for opens and replies",
      "Optimise campaign send schedules based on real engagement data",
    ],
    style: "text-green-700 dark:text-green-300",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    headerBg: "bg-green-50 dark:bg-green-500/10",
    tag: "Send Optimisation",
  },
  {
    id: "prospect-category",
    icon: "🏷️",
    title: "Prospect Category Report",
    desc: "When you categorise prospects under labels such as Interested, Not Interested, Automatic Reply, or custom categories, 360airo generates a breakdown report of how prospects are distributed across these categories.",
    highlights: [
      "Category breakdown — Interested, Not Interested, Auto-reply, and custom labels",
      "Understand the quality of responses across all campaigns",
      "Track how prospect categories shift over the life of a campaign",
    ],
    style: "text-pink-700 dark:text-pink-300",
    badge: "bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300",
    border: "border-pink-200 dark:border-pink-500/30",
    bg: "bg-pink-50 dark:bg-pink-500/10",
    headerBg: "bg-pink-50 dark:bg-pink-500/10",
    tag: "Response Quality",
  },
  {
    id: "click-tracking",
    icon: "🖱️",
    title: "Click Tracking Report",
    desc: "Gives detailed date-stamped information about which specific prospects clicked certain links from your email content — showing you exactly who clicked, which link, and when.",
    highlights: [
      "Date-stamped click log — prospect name, link clicked, timestamp",
      "Identify the most engaged prospects by their link click behaviour",
      "Use click data to prioritise follow-up with high-intent prospects",
    ],
    style: "text-indigo-700 dark:text-indigo-300",
    badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    border: "border-indigo-200 dark:border-indigo-500/30",
    bg: "bg-indigo-50 dark:bg-indigo-500/10",
    headerBg: "bg-indigo-50 dark:bg-indigo-500/10",
    tag: "Prospect Intent",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Email Reports",           href: "/docs/reports/email-reports" },
  { label: "Multichannel Reports",    href: "/docs/reports/multichannel" },
  { label: "Campaign and Account Based Reports", href: "/docs/reports/campaign-and-account" },
  { label: "Progress Bar",            href: "/docs/reports/progress-bar" },
  { label: "Track Email Opens and Clicks", href: "/docs/reports/track-opens-clicks" },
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

// ─── Page Component ────────────────────────────────────────────────────────────

export default function TypesOfCampaignReportsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/reports" className="hover:text-blue-500 dark:hover:text-blue-400">Reports</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Types of Campaign Reports</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-violet-100 to-indigo-200
            dark:from-violet-900/40 dark:to-indigo-800/40 text-2xl">
            📈
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Types of Campaign Reports
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Explore all 8 detailed reporting types available in 360airo. Track
          prospects, teams, templates, links, timing, and performance analytics
          to optimise every aspect of your cold email campaigns.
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
            360airo provides transparent and detailed reporting across 8 report
            types — giving you deep analytics on user performance, team activity,
            template effectiveness, link engagement, and the best times to run
            your campaigns.
          </p>

          {/* All 8 report types grid — index cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
            {reportTypes.map((rt) => (
              <a key={rt.id} href={`#${rt.id}`}
                className={`group flex flex-col items-center gap-1.5 p-3 rounded-xl border
                  text-center transition-all hover:shadow-md ${rt.border} ${rt.bg}`}>
                <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                  text-xl flex-shrink-0 ${rt.badge}`}>
                  {rt.icon}
                </span>
                <p className={`text-xs font-bold leading-tight line-clamp-2 ${rt.style}`}>
                  {rt.title}
                </p>
                <span className={`text-xs px-1.5 py-0.5 rounded-full border font-medium
                  ${rt.badge} ${rt.border}`}>
                  {rt.tag}
                </span>
              </a>
            ))}
          </div>

          <NoteBlock
            noteType="info"
            note="360airo provides very transparent and detailed reporting. All 8 report types below give you granular analytics of user, team, and campaign performance — use them together for a complete picture of your outreach."
          />
        </section>

        {/* Individual Report Type Sections */}
        {reportTypes.map((rt, i) => (
          <section key={rt.id} className="mb-8" id={rt.id}>

            {/* Section header */}
            <div className={`flex items-center gap-3 p-4 rounded-t-xl
              border-t border-x ${rt.border} ${rt.headerBg}`}>
              <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                text-xl flex-shrink-0 ${rt.badge}`}>
                {rt.icon}
              </span>
              <div className="flex-1 min-w-0">
                <h2 className={`text-base font-bold ${rt.style}`}>{rt.title}</h2>
              </div>
              <span className={`ml-auto flex-shrink-0 text-xs font-semibold px-2 py-0.5
                rounded-full border ${rt.badge} ${rt.border}`}>
                {rt.tag}
              </span>
            </div>

            {/* Section body */}
            <div className={`rounded-b-xl overflow-hidden border-b border-x
              ${rt.border}
              ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>

              {/* Description */}
              <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700/40">
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {rt.desc}
                </p>
              </div>

              {/* Highlights */}
              <div className="px-5 py-4">
                <p className={`text-xs font-bold mb-3 ${rt.style}`}>
                  What you can see
                </p>
                <div className="space-y-2">
                  {rt.highlights.map((h, hi) => (
                    <div key={h}
                      className="flex items-start gap-2.5 text-xs leading-relaxed
                        text-slate-600 dark:text-slate-400">
                      <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center
                        justify-center text-xs font-bold mt-0.5 ${rt.badge}`}>
                        {hi + 1}
                      </span>
                      {h}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* Summary table */}
        <section className="mb-10" id="summary">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            All 8 Report Types at a Glance
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">📋</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                360airo Campaign Report Types
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/40
                    border-b border-slate-200 dark:border-slate-700/60">
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400">Report</th>
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400">Category</th>
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400">Primary Use</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { icon: "👤", label: "Prospect Report",          tag: "Account-Wide",        use: "Daily sends, opens, and replies per day" },
                    { icon: "🏆", label: "Team Leaderboard",         tag: "Team / Agency",       use: "Per-member performance and prospect assignment" },
                    { icon: "📝", label: "Templates Report",         tag: "Content Optimisation", use: "Template open, reply, and click rates" },
                    { icon: "📋", label: "Prospect Lists Report",    tag: "Lead Quality",        use: "Performance by named prospect list / lead source" },
                    { icon: "🔗", label: "Link Clicks Report",       tag: "Campaign + Account",  use: "Total link click counts including signatures" },
                    { icon: "⏰", label: "Best Time to Send",        tag: "Send Optimisation",   use: "Hour-by-hour engagement heatmap" },
                    { icon: "🏷️", label: "Prospect Category Report", tag: "Response Quality",    use: "Category breakdown — Interested, Auto-reply, etc." },
                    { icon: "🖱️", label: "Click Tracking Report",   tag: "Prospect Intent",     use: "Date-stamped log of who clicked which link" },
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
                        {row.tag}
                      </td>
                      <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">
                        {row.use}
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
                icon: "📧",
                title: "Email Reports",
                desc: "Configure 360airo to send automated campaign progress reports to up to 3 team email addresses from Settings → Email Reports",
                href: "/docs/reports/email-reports",
                badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
                chevron: "text-blue-400 dark:text-blue-500",
              },
              {
                icon: "📡",
                title: "Multichannel Reports",
                desc: "Track performance across LinkedIn, email, and other channels in 360airo's multichannel outreach report view",
                href: "/docs/reports/multichannel",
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
            href="/docs/reports/email-reports"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Email Reports
          </Link>
          <Link
            href="/docs/reports/multichannel"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Multichannel Reports <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",  label: "📈 Overview" },
            ...reportTypes.map((rt) => ({ href: `#${rt.id}`, label: `${rt.icon} ${rt.title}` })),
            { href: "#summary",   label: "📋 All 8 at a Glance" },
            { href: "#learn",     label: "📖 Learn About" },
            { href: "#related",   label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-violet-600 dark:hover:text-violet-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* All 8 report types quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            All 8 Report Types
          </p>
          <div className="space-y-1.5">
            {reportTypes.map((rt) => (
              <a key={rt.id} href={`#${rt.id}`}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${rt.border} ${rt.bg}`}>
                <span className="text-sm flex-shrink-0">{rt.icon}</span>
                <span className={`text-xs font-medium line-clamp-1 ${rt.style}`}>
                  {rt.title}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Tip */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">💡</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Use the Templates Report to find high-converting email templates and
              the Best Time to Send Report to schedule campaigns at peak engagement
              windows.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">🏆</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              The Team Leaderboard Report is especially valuable for agencies
              tracking performance across multiple senders in one account.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-indigo-200 dark:border-indigo-500/30
            bg-indigo-50 dark:bg-indigo-500/10">
            <span className="text-sm flex-shrink-0">🖱️</span>
            <p className="text-xs leading-relaxed text-indigo-700 dark:text-indigo-300">
              The Click Tracking Report provides date-stamped individual click logs —
              use it to prioritise follow-up with high-intent prospects.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}