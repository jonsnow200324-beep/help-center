import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ReportSection = {
  id: string;
  num: number;
  icon: string;
  title: string;
  subtitle: string;
  desc: string;
  style: string;
  badge: string;
  border: string;
  bg: string;
  headerBg: string;
  steps: string[];
  features: { icon: string; label: string; desc: string }[];
  path: string[];
  noteType: "info" | "success" | "warning";
  note: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const reportSections: ReportSection[] = [
  {
    id: "campaign",
    num: 1,
    icon: "📣",
    title: "Campaign Based Reports",
    subtitle: "Analyse performance at the individual campaign level",
    desc: "Campaign Based Reports show activity only at the campaign level — giving you a granular view of how each individual campaign is performing. Access the reporting chart and detailed analytics for templates and links used within a specific campaign.",
    style: "text-violet-700 dark:text-violet-300",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    steps: [
      "Go to Campaigns in the 360airo left sidebar",
      "Click on the specific campaign you want to analyse",
      "The first dashboard view will display the campaign reporting chart with opens, clicks, and replies",
      "Scroll down to view detailed analytics for email templates and links used across this campaign",
    ],
    features: [
      { icon: "📊", label: "Campaign Reporting Chart",   desc: "Visual chart of opens, clicks, and replies for the selected campaign" },
      { icon: "📝", label: "Template Analytics",         desc: "Detailed performance breakdown for each email template used in the sequence" },
      { icon: "🔗", label: "Link Click Analytics",       desc: "Track which links in your emails are getting clicked and by which prospects" },
    ],
    path: ["Campaigns", "Select Campaign", "Dashboard → Reporting Chart"],
    noteType: "info" as const,
    note: "Campaign Based Reports are scoped to a single campaign. To compare performance across all campaigns in your account, use Account Based Reports instead.",
  },
  {
    id: "account",
    num: 2,
    icon: "🏢",
    title: "Account Based Reports",
    subtitle: "Comprehensive analytics across all campaigns in your account",
    desc: "Account Based Reports give you a detailed reporting view of all campaigns within your 360airo account — aggregated in one place. Ideal for team leads and managers who need a high-level view of overall outreach health across every active and completed campaign.",
    style: "text-blue-700 dark:text-blue-300",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    steps: [
      "Click on Reports in the left sidebar of your 360airo dashboard",
      "The Account Based Reports view will load, showing aggregated performance across all campaigns",
      "Filter by date range, team member, or campaign type as needed",
    ],
    features: [
      { icon: "📈", label: "Aggregated Performance",     desc: "Opens, clicks, and replies aggregated across every campaign in your account" },
      { icon: "👥", label: "Team-Wide Analytics",        desc: "Compare performance across different team members and senders in one report" },
      { icon: "🗓️", label: "Date Range Filtering",       desc: "Filter account-level metrics by custom date ranges to track performance over time" },
    ],
    path: ["Left Sidebar", "Reports", "Account Based Reports View"],
    noteType: "success" as const,
    note: "Account Based Reports are accessible to all team members, but data visibility may vary based on the permissions configured in your 360airo Team Settings.",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Reports Overview",               href: "/docs/reports" },
  { label: "Progress Bar in Campaigns Page", href: "/docs/reports/progress-bar" },
  { label: "Types of Reports",               href: "/docs/reports/types" },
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

export default function CampaignAccountReportsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/reports" className="hover:text-blue-500 dark:hover:text-blue-400">Reports</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Campaign and Account Based Reports</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-violet-100 to-blue-200
            dark:from-violet-900/40 dark:to-blue-800/40 text-2xl">
            📊
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Campaign and Account Based Reports
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Generate campaign-specific and account-wide reports in 360airo. Access
          detailed analytics for individual campaigns or comprehensive account-level
          performance — all from your 360airo dashboard.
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
            In 360airo, you can generate two types of reports — Campaign Based and
            Account Based. Together they give you full visibility into your outreach
            performance at every level.
          </p>

          {/* Report type overview cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {reportSections.map((rs) => (
              <a key={rs.id} href={`#${rs.id}`}
                className={`group flex items-start gap-3 p-4 rounded-xl border
                  transition-all hover:shadow-md ${rs.border} ${rs.bg}`}>
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 mt-0.5 ${rs.badge}`}>
                  {rs.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-bold mb-1 ${rs.style}`}>{rs.title}</p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {rs.subtitle}
                  </p>
                </div>
                <ChevronRight className={`w-4 h-4 flex-shrink-0 mt-1 transition-transform
                  group-hover:translate-x-0.5 opacity-40 group-hover:opacity-100 ${rs.style}`} />
              </a>
            ))}
          </div>

          {/* Flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            {[
              { icon: "📣", label: "Campaign Report",  style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
              { icon: "➕", label: "",                  style: "" },
              { icon: "🏢", label: "Account Report",   style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "=",  label: "",                  style: "" },
              { icon: "🎯", label: "Full Visibility",  style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
            ].map((node, i) =>
              node.label === "" ? (
                <span key={i} className="text-xl font-bold text-slate-400 dark:text-slate-500">
                  {node.icon}
                </span>
              ) : (
                <div key={node.label}
                  className={`flex flex-col items-center gap-1 px-3 py-2
                    rounded-xl border ${node.style}`}>
                  <span className="text-xl">{node.icon}</span>
                  <span className="text-xs font-bold">{node.label}</span>
                </div>
              )
            )}
          </div>
        </section>

        {/* Report Sections */}
        {reportSections.map((rs, sectionIdx) => (
          <section key={rs.id} className="mb-10" id={rs.id}>

            {/* Section header */}
            <div className={`flex items-center gap-3 p-4 rounded-t-xl
              border-t border-x ${rs.border} ${rs.headerBg}`}>
              <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                text-xl flex-shrink-0 ${rs.badge}`}>
                {rs.icon}
              </span>
              <div>
                <h2 className={`text-lg font-bold ${rs.style}`}>{rs.title}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">{rs.subtitle}</p>
              </div>
              <span className={`ml-auto text-xs font-bold px-2 py-0.5
                rounded-full border ${rs.badge} ${rs.border}`}>
                Type {rs.num}
              </span>
            </div>

            {/* Section body */}
            <div className={`rounded-b-xl overflow-hidden border-b border-x
              ${rs.border} bg-white dark:bg-slate-800/30`}>

              {/* Description */}
              <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700/40">
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {rs.desc}
                </p>
              </div>

              {/* How to access */}
              <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700/40">
                <p className={`text-xs font-bold mb-3 ${rs.style}`}>
                  How to access {rs.title}
                </p>
                <div className="space-y-2">
                  {rs.steps.map((step, si) => (
                    <div key={step}
                      className="flex items-start gap-3 text-xs leading-relaxed
                        text-slate-600 dark:text-slate-400">
                      <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center
                        justify-center text-xs font-mono font-bold mt-0.5 ${rs.badge}`}>
                        {si + 1}
                      </span>
                      {step}
                    </div>
                  ))}
                </div>
                <PathBadges path={rs.path} />
              </div>

              {/* Features */}
              <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700/40">
                <p className={`text-xs font-bold mb-3 ${rs.style}`}>
                  What you can see
                </p>
                <div className="space-y-2">
                  {rs.features.map((f, fi) => (
                    <div key={f.label}
                      className={`flex items-start gap-3 p-3 rounded-lg
                        ${fi % 2 === 0
                          ? "bg-slate-50 dark:bg-slate-800/20"
                          : "bg-white dark:bg-slate-800/10"}`}>
                      <span className={`w-7 h-7 rounded-lg flex items-center justify-center
                        text-base flex-shrink-0 ${rs.badge}`}>
                        {f.icon}
                      </span>
                      <div>
                        <p className={`text-xs font-bold mb-0.5 ${rs.style}`}>{f.label}</p>
                        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                          {f.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Note */}
              <div className="px-5 py-4">
                <NoteBlock note={rs.note} noteType={rs.noteType} />
              </div>
            </div>
          </section>
        ))}

        {/* Quick access CTA */}
        <section className="mb-10" id="quickaccess">
          <div className="flex items-start gap-4 p-5 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-2xl flex-shrink-0">🚀</span>
            <div>
              <p className="text-sm font-bold text-green-700 dark:text-green-300 mb-1">
                Access your reports now
              </p>
              <p className="text-xs leading-relaxed text-green-600 dark:text-green-400 mb-3">
                Campaign Based Reports are available inside each individual campaign.
                Account Based Reports are accessible from the Reports section in your
                360airo left sidebar.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "→ Go to Campaigns",        href: "/campaigns",       style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
                  { label: "→ Go to Reports",           href: "/reports",         style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
                ].map((btn) => (
                  <Link key={btn.label} href={btn.href}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                      text-xs font-semibold border transition-all hover:shadow-sm ${btn.style}`}>
                    {btn.label}
                  </Link>
                ))}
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
                icon: "📊",
                title: "Reports Overview",
                desc: "Introduction to all 360airo reporting capabilities — campaign vs account reports, tracked metrics, and sub-guide index",
                href: "/docs/reports",
                badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
                border: "border-violet-200 dark:border-violet-500/30",
                bg: "bg-violet-50 dark:bg-violet-500/10",
                chevron: "text-violet-400 dark:text-violet-500",
              },
              {
                icon: "⏳",
                title: "Progress Bar in Campaigns Page",
                desc: "Understand the campaign progress bar — monitor how far prospects have moved through your sequence and track completion status",
                href: "/docs/reports/progress-bar",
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
            href="/docs/reports"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Reports Overview
          </Link>
          <Link
            href="/docs/reports/progress-bar"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Progress Bar <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",     label: "📊 Overview" },
            { href: "#campaign",     label: "📣 Campaign Based Reports" },
            { href: "#account",      label: "🏢 Account Based Reports" },
            { href: "#quickaccess",  label: "🚀 Quick Access" },
            { href: "#learn",        label: "📖 Learn About" },
            { href: "#related",      label: "Related Articles" },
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

        {/* Report types quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Report Types
          </p>
          <div className="space-y-1.5">
            {reportSections.map((rs) => (
              <a key={rs.id} href={`#${rs.id}`}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${rs.border} ${rs.bg}`}>
                <span className="text-base">{rs.icon}</span>
                <span className={`text-xs font-medium line-clamp-1 ${rs.style}`}>
                  {rs.title}
                </span>
                <span className={`ml-auto text-xs font-bold px-1.5 py-0.5
                  rounded-full ${rs.badge}`}>
                  {rs.num}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Access paths quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            How to Access
          </p>
          <div className="space-y-2">
            <div className="flex items-start gap-2 p-2.5 rounded-lg
              border border-violet-200 dark:border-violet-500/30
              bg-violet-50 dark:bg-violet-500/10">
              <span className="text-base flex-shrink-0">📣</span>
              <div>
                <p className="text-xs font-bold text-violet-700 dark:text-violet-300 mb-0.5">
                  Campaign Report
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Campaigns → Select Campaign → Dashboard
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2 p-2.5 rounded-lg
              border border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-500/10">
              <span className="text-base flex-shrink-0">🏢</span>
              <div>
                <p className="text-xs font-bold text-blue-700 dark:text-blue-300 mb-0.5">
                  Account Report
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Left Sidebar → Reports
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">📣</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Campaign reports include template and link click analytics for granular
              sequence optimisation.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">🏢</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Account reports are ideal for team leads tracking overall outreach
              health across all campaigns.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-sm flex-shrink-0">💡</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              Use both report types together for full visibility — granular per
              campaign and aggregate across all campaigns.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}