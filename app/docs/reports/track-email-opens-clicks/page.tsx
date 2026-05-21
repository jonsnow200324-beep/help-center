import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type TrackingMethod = {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  howItWorks: string;
  limitations: string[];
  benchmark?: string;
  accuracyNote: string;
  style: string;
  badge: string;
  border: string;
  bg: string;
  headerBg: string;
  noteType: "info" | "warning";
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const trackingMethods: TrackingMethod[] = [
  {
    id: "opens",
    icon: "👁️",
    title: "Email Open Tracking",
    subtitle: "How 360airo detects when a recipient opens your email",
    howItWorks:
      "Open tracking places a transparent 1×1 image pixel in your campaign emails. When a recipient opens the email and their email client loads images, the pixel fires a request to 360airo servers — logging the open in your campaign report.",
    limitations: [
      "Email bots and security scanners can trigger pixel loads and register false opens",
      "Many email clients (Gmail, Outlook, Apple Mail) do not automatically load images on open, meaning some real opens are never tracked",
      "Apple Mail Privacy Protection (MPP) pre-loads all emails, inflating open rates for Apple Mail recipients",
    ],
    benchmark:
      "On average, if a campaign achieves 30%+ open rates, it is considered a good result.",
    accuracyNote:
      "Open tracking is the most widely used method but is not 100% accurate. Use open rate trends directionally rather than as an absolute measure.",
    style: "text-blue-700 dark:text-blue-300",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    noteType: "info" as const,
  },
  {
    id: "clicks",
    icon: "🖱️",
    title: "Click Tracking",
    subtitle: "How 360airo tracks link clicks inside your campaign emails",
    howItWorks:
      "When click tracking is enabled for a campaign, 360airo appends tracking information to every click-through URL in the email. Each time a contact clicks a link, they are redirected through 360airo servers before being forwarded to the intended web address. That redirect is logged in your campaign report as a click.",
    limitations: [
      "Links are rewritten to a 360airo tracking domain — some email service providers flag rewritten links and may affect deliverability",
      "Security scanners and email bots pre-click links to check for malware, registering false clicks that cannot always be identified",
      "Enabling click tracking may impact your sending reputation if the tracking domain has a low trust score",
    ],
    benchmark: undefined,
    accuracyNote:
      "Click tracking is not 100% accurate. Many email inboxes use security measures that automatically follow links in emails to check for unsafe content — triggering click events that were never caused by a real human. This is a known limitation across all email outreach tools and cannot be fully solved.",
    style: "text-violet-700 dark:text-violet-300",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    noteType: "warning" as const,
  },
];

const openVsClickComparison = [
  { aspect: "Tracking method",    opens: "1×1 transparent pixel image",         clicks: "URL rewrite + redirect" },
  { aspect: "When tracked",       opens: "On image load in email client",        clicks: "On link click → 360airo redirect" },
  { aspect: "Primary limitation", opens: "Image loading disabled / bots",        clicks: "Security scanners / reputation risk" },
  { aspect: "Accuracy",           opens: "~70–80% of real opens captured",       clicks: "~85–90% but bots cause false clicks" },
  { aspect: "Benchmark",          opens: "30%+ is considered a good open rate",  clicks: "No universal benchmark — varies by niche" },
  { aspect: "Recommended use",    opens: "Directional trend analysis",           clicks: "Supplementary — not primary for sensitive flows" },
];

const relatedLinks: RelatedLink[] = [
  { label: "Progress Bar",    href: "/docs/reports/progress-bar" },
  { label: "Email Reports",   href: "/docs/reports/email-reports" },
  { label: "Types of Reports", href: "/docs/reports/types" },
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

export default function TrackEmailOpensClicksPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/reports" className="hover:text-blue-500 dark:hover:text-blue-400">Reports</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Track Email Opens and Clicks</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-violet-200
            dark:from-blue-900/40 dark:to-violet-800/40 text-2xl">
            📧
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Track Email Opens and Clicks
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          How 360airo tracks sent emails — understanding pixel-based open tracking
          and URL-redirect click tracking, their accuracy, limitations, and best
          practices for interpreting your campaign data.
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
            How 360airo Tracks a Sent Email
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            360airo uses two separate tracking mechanisms to measure prospect
            engagement with your campaign emails — pixel-based open tracking and
            URL-redirect click tracking. Both are industry-standard approaches used
            across all email outreach tools, each with known accuracy limitations.
          </p>

          {/* Overview cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {trackingMethods.map((tm) => (
              <a key={tm.id} href={`#${tm.id}`}
                className={`group flex items-start gap-3 p-4 rounded-xl border
                  transition-all hover:shadow-md ${tm.border} ${tm.bg}`}>
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 mt-0.5 ${tm.badge}`}>
                  {tm.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-bold mb-1 ${tm.style}`}>{tm.title}</p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {tm.subtitle}
                  </p>
                </div>
                <ChevronRight className={`w-4 h-4 flex-shrink-0 mt-1 transition-transform
                  group-hover:translate-x-0.5 opacity-40 group-hover:opacity-100 ${tm.style}`} />
              </a>
            ))}
          </div>

          {/* Flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            {[
              { icon: "📤", label: "Email Sent",         style: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600" },
              { icon: "👁️", label: "Pixel Fires (Open)", style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "🖱️", label: "Redirect (Click)",   style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
              { icon: "📊", label: "Campaign Report",    style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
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

        {/* Tracking Method Deep-Dives */}
        {trackingMethods.map((tm, sectionIdx) => (
          <section key={tm.id} className="mb-10" id={tm.id}>

            {/* Section header */}
            <div className={`flex items-center gap-3 p-4 rounded-t-xl
              border-t border-x ${tm.border} ${tm.headerBg}`}>
              <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                text-xl flex-shrink-0 ${tm.badge}`}>
                {tm.icon}
              </span>
              <div>
                <h2 className={`text-lg font-bold ${tm.style}`}>{tm.title}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">{tm.subtitle}</p>
              </div>
            </div>

            {/* Section body */}
            <div className={`rounded-b-xl overflow-hidden border-b border-x
              ${tm.border} bg-white dark:bg-slate-800/30`}>

              {/* How it works */}
              <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700/40">
                <p className={`text-xs font-bold mb-2 ${tm.style}`}>
                  How it works
                </p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {tm.howItWorks}
                </p>
              </div>

              {/* Limitations */}
              <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700/40">
                <p className={`text-xs font-bold mb-3 ${tm.style}`}>
                  Known limitations
                </p>
                <div className="space-y-2">
                  {tm.limitations.map((lim, li) => (
                    <div key={lim}
                      className="flex items-start gap-3 text-xs leading-relaxed
                        text-slate-600 dark:text-slate-400">
                      <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center
                        justify-center text-xs font-bold mt-0.5 ${tm.badge}`}>
                        {li + 1}
                      </span>
                      {lim}
                    </div>
                  ))}
                </div>
              </div>

              {/* Benchmark if present */}
              {tm.benchmark && (
                <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700/40">
                  <div className="flex items-start gap-3 p-3 rounded-lg
                    border border-green-200 dark:border-green-500/30
                    bg-green-50 dark:bg-green-500/10">
                    <span className="text-sm flex-shrink-0">📈</span>
                    <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
                      <span className="font-bold">Benchmark: </span>
                      {tm.benchmark}
                    </p>
                  </div>
                </div>
              )}

              {/* Accuracy note */}
              <div className="px-5 py-4">
                <NoteBlock
                  note={tm.accuracyNote}
                  noteType={tm.noteType}
                />
              </div>
            </div>
          </section>
        ))}

        {/* Comparison table */}
        <section className="mb-10" id="comparison">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Opens vs Clicks — Quick Comparison
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">⚖️</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Open Tracking vs Click Tracking
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/40
                    border-b border-slate-200 dark:border-slate-700/60">
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400 w-1/3">Aspect</th>
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-blue-600 dark:text-blue-400">
                      👁️ Open Tracking
                    </th>
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-violet-600 dark:text-violet-400">
                      🖱️ Click Tracking
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {openVsClickComparison.map((row, i) => (
                    <tr key={row.aspect}
                      className={`border-b border-slate-200 dark:border-slate-700/60
                        ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                      <td className="px-4 py-2.5 font-semibold text-slate-600 dark:text-slate-400">
                        {row.aspect}
                      </td>
                      <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">
                        {row.opens}
                      </td>
                      <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">
                        {row.clicks}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Best practices */}
        <section className="mb-10" id="best-practices">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Best Practices
          </h2>
          <div className="space-y-2">
            {[
              { icon: "📈", text: "Use open rates as a directional trend — a sudden drop signals a deliverability or subject line issue rather than an absolute count.", style: "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300" },
              { icon: "🖱️", text: "Use click data to identify which CTAs and content types resonate — but do not use it as the sole success metric for sensitive workflows.", style: "border-violet-200 dark:border-violet-500/30 bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300" },
              { icon: "💬", text: "Reply rate is the most reliable engagement signal in cold outreach — it is harder to fake and reflects genuine prospect interest.", style: "border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-300" },
              { icon: "⚠️", text: "For extremely sensitive workflows or high-reputation sending domains, consider disabling click tracking to avoid URL rewriting affecting deliverability.", style: "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300" },
            ].map((item) => (
              <div key={item.text}
                className={`flex items-start gap-3 p-3 rounded-xl border ${item.style}`}>
                <span className="text-lg flex-shrink-0 -mt-0.5">{item.icon}</span>
                <p className="text-xs leading-relaxed">{item.text}</p>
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
                icon: "⏳",
                title: "Progress Bar",
                desc: "Understand the campaign progress bar — monitor Not Started, Started, Completed, Invalid Emails, and Do Not Contact statuses at a glance",
                href: "/docs/reports/progress-bar",
                badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
                chevron: "text-blue-400 dark:text-blue-500",
              },
              {
                icon: "📊",
                title: "Email Reports",
                desc: "Detailed email-level reporting in 360airo — view per-email open rates, click rates, reply rates, and sequence step performance",
                href: "/docs/reports/email-reports",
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
            href="/docs/reports/progress-bar"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Progress Bar
          </Link>
          <Link
            href="/docs/reports/email-reports"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Email Reports <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",       label: "📧 Overview" },
            { href: "#opens",          label: "👁️ Open Tracking" },
            { href: "#clicks",         label: "🖱️ Click Tracking" },
            { href: "#comparison",     label: "⚖️ Opens vs Clicks Table" },
            { href: "#best-practices", label: "✅ Best Practices (4)" },
            { href: "#learn",          label: "📖 Learn About" },
            { href: "#related",        label: "Related Articles" },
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

        {/* Tracking methods quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Tracking Methods
          </p>
          <div className="space-y-1.5">
            {trackingMethods.map((tm) => (
              <a key={tm.id} href={`#${tm.id}`}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${tm.border} ${tm.bg}`}>
                <span className="text-base">{tm.icon}</span>
                <span className={`text-xs font-medium line-clamp-1 ${tm.style}`}>
                  {tm.title}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Accuracy notes */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Accuracy Notes
          </p>
          <div className="space-y-2">
            <div className="flex items-start gap-2 p-2.5 rounded-lg
              border border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-500/10">
              <span className="text-sm flex-shrink-0">👁️</span>
              <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
                Open tracking is not 100% accurate — bots and image-blocking email clients cause discrepancies.
              </p>
            </div>
            <div className="flex items-start gap-2 p-2.5 rounded-lg
              border border-amber-200 dark:border-amber-500/30
              bg-amber-50 dark:bg-amber-500/10">
              <span className="text-sm flex-shrink-0">🖱️</span>
              <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
                Click tracking is not 100% accurate — security scanners trigger false clicks that cannot always be filtered.
              </p>
            </div>
          </div>
        </div>

        {/* Benchmark tip */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-sm flex-shrink-0">📈</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              <span className="font-bold">30%+ open rate</span> is considered
              good for a cold email campaign.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">💬</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Reply rate is the most reliable engagement signal in cold outreach — harder to fake than opens or clicks.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}