import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const features = [
  {
    icon: "📬",
    title: "Multiple Sender Email Accounts",
    desc: "In 360airo you have the flexibility to set up and manage multiple sender email accounts seamlessly — all within a single campaign. No need to split your outreach across multiple campaigns.",
    color: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    textColor: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🔌",
    title: "Multiple Email Account Integrations",
    desc: "360airo integrates with all major email service providers for inbox rotation within a single campaign — including Google Workspace, Office 365, SendGrid, Mailgun, Amazon SES, NameCheap, Rediff, and any other SMTP/IMAP-based email account.",
    color: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
    textColor: "text-purple-700 dark:text-purple-300",
  },
  {
    icon: "✏️",
    title: "Sender Information Customisation",
    desc: "360airo gives you full control to customise sender names, email addresses, and reply-to addresses for each sending account individually — so every inbox in your rotation presents exactly the identity you want.",
    color: "border-green-200 dark:border-green-500/30",
    headerBg: "bg-green-50 dark:bg-green-500/10",
    textColor: "text-green-700 dark:text-green-300",
  },
  {
    icon: "🔀",
    title: "Randomised Sending Accounts",
    desc: "360airo sends emails from your assigned sender accounts in a randomised order to prevent predictable sending patterns — reducing the risk of spam filter detection and making your outreach look more natural to email providers.",
    color: "border-amber-200 dark:border-amber-500/30",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    textColor: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "📊",
    title: "Detailed Reporting",
    desc: "Monitor and analyse the performance of each individual sender account from within 360airo — including send volume, bounce rates, and response rates. Identify which inboxes are performing best and optimise your rotation accordingly.",
    color: "border-teal-200 dark:border-teal-500/30",
    headerBg: "bg-teal-50 dark:bg-teal-500/10",
    textColor: "text-teal-700 dark:text-teal-300",
  },
  {
    icon: "⚙️",
    title: "Throttling",
    desc: "360airo includes throttling controls to manage the rate at which emails are sent from each inbox — preventing excessive sending volumes that could trigger spam filters and ensuring each account warms up and performs at a safe, sustainable pace.",
    color: "border-red-200 dark:border-red-500/30",
    headerBg: "bg-red-50 dark:bg-red-500/10",
    textColor: "text-red-700 dark:text-red-300",
  },
  {
    icon: "💬",
    title: "Unified Reply Management",
    desc: "All replies from every sender account in your rotation are collected into a single unified inbox — accessible by your entire team. No more switching between accounts to track conversations with prospects.",
    color: "border-indigo-200 dark:border-indigo-500/30",
    headerBg: "bg-indigo-50 dark:bg-indigo-500/10",
    textColor: "text-indigo-700 dark:text-indigo-300",
  },
  {
    icon: "🛡️",
    title: "SPF / DKIM / DMARC Support",
    desc: "360airo fully supports email authentication protocols — SPF (Sender Policy Framework), DKIM (DomainKeys Identified Mail), and DMARC (Domain-based Message Authentication, Reporting, and Conformance) — to enhance deliverability and protect your sender reputation across all rotating inboxes.",
    color: "border-orange-200 dark:border-orange-500/30",
    headerBg: "bg-orange-50 dark:bg-orange-500/10",
    textColor: "text-orange-700 dark:text-orange-300",
  },
  {
    icon: "🗂️",
    title: "Campaign-Level Configuration",
    desc: "In 360airo you can configure inbox rotation settings at the campaign level — giving you precise control over how sending accounts are distributed and rotated based on the specific strategy of each outreach campaign.",
    color: "border-slate-300 dark:border-slate-600/50",
    headerBg: "bg-slate-100 dark:bg-slate-800/60",
    textColor: "text-slate-700 dark:text-slate-300",
  },
];



// ─── Component ───────────────────────────────────────────────────────────────

export default function InboxRotationFeaturesPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Inbox Rotation Features</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200
            dark:from-slate-800 dark:to-slate-700 text-2xl">
            ⚡
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Inbox Rotation Features
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          A complete breakdown of every Inbox Rotation feature available in 360airo — from multi-account integrations and randomised sending to unified replies, throttling, and full SPF/DKIM/DMARC authentication support.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Intro */}
        <section className="mb-10" id="intro">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            360airo's Inbox Rotation is built for teams that take cold email deliverability seriously. Below is a full feature breakdown — everything you need to run high-volume, multi-inbox campaigns that land in the primary inbox and keep your sender reputation intact.
          </p>
        </section>

        {/* Feature cards */}
        <section className="mb-10" id="features">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            All Inbox Rotation Features
          </h2>
          <div className="space-y-3">
            {features.map((f, index) => (
              <div key={f.title}
                className={`rounded-xl overflow-hidden border ${f.color}`}>
                {/* Header */}
                <div className={`flex items-center gap-4 px-5 py-3 border-b ${f.color} ${f.headerBg}`}>
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                    bg-white/60 dark:bg-slate-800/60">
                    {f.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className={`font-semibold text-sm ${f.textColor}`}>{f.title}</h3>
                  </div>
                </div>
                {/* Body */}
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Buy domains callout */}
        <section className="mb-10" id="buy-domains">
          <div className="rounded-xl overflow-hidden
            border border-green-200 dark:border-green-500/30">
            <div className="px-5 py-3
              bg-green-50 dark:bg-green-500/10
              border-b border-green-200 dark:border-green-500/30
              flex items-center gap-2">
              <span className="text-lg">🌐</span>
              <p className="text-xs font-bold text-green-700 dark:text-green-300 uppercase tracking-widest">
                Scale Your Outreach — Buy Domains & Inboxes Directly in 360airo
              </p>
            </div>
            <div className="px-5 py-5 bg-green-50/50 dark:bg-green-500/5 space-y-3">
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                You can purchase SPF, DKIM, and DMARC-approved email addresses — based on SMTP or Google Workspace — directly inside 360airo. Scale your outreach effortlessly by adding unlimited inboxes, rotating between them to boost deliverability, and managing everything from a single dashboard.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: "✅", label: "Pre-configured SPF / DKIM / DMARC" },
                  { icon: "🔄", label: "Instant inbox rotation ready" },
                  { icon: "📧", label: "SMTP & Google Workspace supported" },
                  { icon: "♾️", label: "Add unlimited inboxes" },
                ].map((badge) => (
                  <div key={badge.label}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs
                      border border-green-200 dark:border-green-500/30
                      bg-white dark:bg-slate-800/60
                      text-green-700 dark:text-green-300 font-medium">
                    <span>{badge.icon}</span>
                    <span>{badge.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Feature summary table */}
        <section className="mb-10" id="summary-table">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Feature Summary
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                360airo Inbox Rotation — All Features at a Glance
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {[
                { feature: "Max inboxes per campaign",   value: "Up to 50 email addresses",        icon: "📬" },
                { feature: "Provider integrations",      value: "Google Workspace, Office 365, SendGrid, Mailgun, Amazon SES, SMTP/IMAP", icon: "🔌" },
                { feature: "Sending order",              value: "Randomised — prevents predictable patterns", icon: "🔀" },
                { feature: "Throttling",                 value: "Per-inbox rate controls",          icon: "⚙️" },
                { feature: "Authentication",             value: "SPF, DKIM, DMARC supported",       icon: "🛡️" },
                { feature: "Reply management",           value: "Unified team inbox",               icon: "💬" },
                { feature: "Sender customisation",       value: "Name, address, reply-to per inbox", icon: "✏️" },
                { feature: "Configuration level",        value: "Per campaign",                     icon: "🗂️" },
                { feature: "Reporting",                  value: "Per-inbox send volume, bounce rate, response rate", icon: "📊" },
              ].map((row, i) => (
                <div key={row.feature}
                  className={`flex items-center gap-4 px-5 py-3
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                  <span className="text-base flex-shrink-0 w-6 text-center">{row.icon}</span>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 w-48 flex-shrink-0">
                    {row.feature}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{row.value}</p>
                </div>
              ))}
            </div>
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

   

      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#features",       label: "All Features (9)" },
            { href: "#buy-domains",    label: "🌐 Buy Domains & Inboxes" },
            { href: "#summary-table",  label: "Feature Summary Table" },
     
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-xs block py-0.5 transition-colors
                text-slate-500 dark:text-slate-400
                hover:text-blue-600 dark:hover:text-blue-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}