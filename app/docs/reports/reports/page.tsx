import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ReportType = {
  icon: string;
  title: string;
  desc: string;
  style: string;
  badge: string;
  border: string;
  bg: string;
  href: string;
};

type MetricCard = {
  icon: string;
  label: string;
  desc: string;
  style: string;
  badge: string;
};

type SubPageCard = {
  icon: string;
  title: string;
  desc: string;
  href: string;
  badge: string;
  border: string;
  bg: string;
  chevron: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const reportTypes: ReportType[] = [
  {
    icon: "📣",
    title: "Campaign Based Reports",
    desc: "Analyse performance at the individual campaign level — track how each campaign's emails perform across opens, clicks, and replies. Identify which sequences, subject lines, and follow-up steps are driving the most engagement.",
    style: "text-violet-700 dark:text-violet-300",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    href: "/docs/reports/campaign-and-account",
  },
  {
    icon: "🏢",
    title: "Account Based Reports",
    desc: "Get a high-level view of email performance across your entire 360airo account — aggregate opens, clicks, and replies spanning all campaigns. Ideal for team leads and managers tracking overall outreach health.",
    style: "text-blue-700 dark:text-blue-300",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    href: "/docs/reports/campaign-and-account",
  },
];

const trackedMetrics: MetricCard[] = [
  {
    icon: "👁️",
    label: "Opens",
    desc: "Track how many prospects open your campaign emails and which subject lines drive the highest open rates.",
    style: "text-green-700 dark:text-green-300",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
  },
  {
    icon: "🖱️",
    label: "Clicks",
    desc: "Monitor link click activity to understand which CTAs and content pieces resonate most with your prospects.",
    style: "text-orange-700 dark:text-orange-300",
    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
  },
  {
    icon: "💬",
    label: "Replies",
    desc: "Measure reply rates across campaigns and sequences to optimise your messaging for maximum prospect response.",
    style: "text-blue-700 dark:text-blue-300",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
  },
];

const subPages: SubPageCard[] = [
  {
    icon: "📊",
    title: "Campaign and Account Based Reports",
    desc: "Detailed breakdown of campaign-level and account-level performance — opens, clicks, replies, and more across all your 360airo outreach.",
    href: "/docs/reports/campaign-and-account",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    chevron: "text-violet-400 dark:text-violet-500",
  },
  {
    icon: "⏳",
    title: "Progress Bar in Campaigns Page",
    desc: "Learn how to read the campaign progress bar — track how far through a sequence your prospects are and monitor overall campaign completion status.",
    href: "/docs/reports/progress-bar",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-500/30",
    bg: "bg-teal-50 dark:bg-teal-500/10",
    chevron: "text-teal-400 dark:text-teal-500",
  },
  {
    icon: "📈",
    title: "Types of Reports",
    desc: "Explore detailed stats including link clicks, email templates, prospect categories, and sentiment breakdowns — all available report types explained.",
    href: "/docs/reports/types",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    chevron: "text-blue-400 dark:text-blue-500",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "CRM Integration FAQs",            href: "/docs/integrations/crm-faqs" },
  { label: "Campaign and Account Based Reports", href: "/docs/reports/campaign-and-account" },
  { label: "Types of Reports",                 href: "/docs/reports/types" },
  { label: "Progress Bar in Campaigns Page",   href: "/docs/reports/progress-bar" },
];

// ─── Page Component ────────────────────────────────────────────────────────────

export default function ReportsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs" className="hover:text-blue-500 dark:hover:text-blue-400">Docs</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Reports</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-violet-100 to-blue-200
            dark:from-violet-900/40 dark:to-blue-800/40 text-2xl">
            📊
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Reports
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Measure and optimise your cold outreach. 360airo reports provide campaign
          and account analytics for opens, clicks, and replies — giving you the
          data you need to boost performance and close more deals.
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
            Reports at 360airo
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            Since most sales is results-oriented, you can track how your prospects
            are engaging with your emails and try out different approaches to get
            better results. 360airo provides detailed reports to help you make
            sense of what's working and what's not.
          </p>

          {/* Metrics strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {trackedMetrics.map((m) => (
              <div key={m.label}
                className="flex flex-col items-center gap-2 p-4 rounded-xl
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40 text-center">
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 ${m.badge}`}>
                  {m.icon}
                </span>
                <p className={`text-sm font-bold ${m.style}`}>{m.label}</p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Two report types */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60 mb-5">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">📋</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Two types of reports at 360airo
              </p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700/40">
              {reportTypes.map((rt, i) => (
                <Link key={rt.title} href={rt.href}
                  className={`group flex items-start gap-4 px-5 py-4 transition-all
                    hover:bg-slate-50 dark:hover:bg-slate-800/50
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                    text-xl flex-shrink-0 mt-0.5 ${rt.badge}`}>
                    {rt.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-bold mb-1 ${rt.style}`}>{rt.title}</p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {rt.desc}
                    </p>
                  </div>
                  <ChevronRight className={`w-4 h-4 flex-shrink-0 mt-1 transition-transform
                    group-hover:translate-x-0.5 opacity-40 group-hover:opacity-100
                    ${rt.style}`} />
                </Link>
              ))}
            </div>
          </div>

          {/* Intro callout */}
          <div className="flex items-start gap-3 p-4 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-xl flex-shrink-0">💡</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              360airo allows you to report on Opens, Clicks, and Replies across a wide
              range of parameters to help you understand which campaigns and email
              steps are performing — and which need improvement.
            </p>
          </div>
        </section>

        {/* Sub-pages */}
        <section className="mb-10" id="subpages">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Explore Report Docs
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Read the detailed sub-guides below to understand all reporting
            capabilities available in 360airo.
          </p>
          <div className="space-y-3">
            {subPages.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className={`group flex items-center justify-between p-4 rounded-xl
                  transition-all border ${card.border} ${card.bg} hover:shadow-md`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-10 h-10 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${card.badge}`}>
                    {card.icon}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-0.5">
                      {card.title}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {card.desc}
                    </p>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform
                  group-hover:translate-x-0.5 ${card.chevron}`} />
              </Link>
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
                icon: "❓",
                title: "CRM Integration FAQs",
                desc: "Common questions about syncing HubSpot, Salesforce, Pipedrive, and Zoho CRM with your 360airo campaigns",
                href: "/docs/integrations/crm-faqs",
                badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
                chevron: "text-blue-400 dark:text-blue-500",
              },
              {
                icon: "📊",
                title: "Campaign and Account Based Reports",
                desc: "Deep-dive into campaign-level and account-level reporting — all your engagement metrics in one place",
                href: "/docs/reports/campaign-and-account",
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
            href="/docs/integrations/crm-faqs"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← CRM Integration FAQs
          </Link>
          <Link
            href="/docs/reports/campaign-and-account"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Campaign & Account Reports <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",  label: "📊 Reports Overview" },
            { href: "#subpages",  label: "📖 Explore Report Docs" },
            { href: "#learn",     label: "🔗 Learn About" },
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

        {/* Report types quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Report Types
          </p>
          <div className="space-y-1.5">
            {reportTypes.map((rt) => (
              <Link key={rt.title} href={rt.href}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${rt.border} ${rt.bg}`}>
                <span className="text-base">{rt.icon}</span>
                <span className={`text-xs font-medium line-clamp-1 ${rt.style}`}>
                  {rt.title}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Tracked metrics quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Tracked Metrics
          </p>
          <div className="space-y-1.5">
            {trackedMetrics.map((m) => (
              <div key={m.label}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40`}>
                <span className={`w-6 h-6 rounded flex items-center justify-center
                  text-base flex-shrink-0 ${m.badge}`}>
                  {m.icon}
                </span>
                <span className={`text-xs font-medium ${m.style}`}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sub-pages quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Report Guides
          </p>
          <div className="space-y-1.5">
            {subPages.map((sp) => (
              <Link key={sp.href} href={sp.href}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${sp.border} ${sp.bg}`}>
                <span className="text-base">{sp.icon}</span>
                <span className={`text-xs font-medium line-clamp-1 ${
                  sp.badge.split(" ").filter(c =>
                    c.startsWith("text-") || c.startsWith("dark:text-")
                  ).join(" ")
                }`}>
                  {sp.title}
                </span>
                <ChevronRight className={`w-3 h-3 ml-auto flex-shrink-0 opacity-50 ${sp.chevron}`} />
              </Link>
            ))}
          </div>
        </div>

        {/* Tip */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">📊</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Use Campaign Based Reports to optimise individual sequences and Account
              Based Reports to track overall outreach health.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-sm flex-shrink-0">💡</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              Opens, Clicks, and Replies are available across a wide range of filter
              parameters in all 360airo report types.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}