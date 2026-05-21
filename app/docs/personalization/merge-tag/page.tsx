import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type LearnCard = {
  icon: string;
  title: string;
  desc: string;
  href: string;
  badge: string;
  borderColor: string;
  headerBg: string;
  chevron: string;
};

type RelatedLink = { label: string; href: string };

type BenefitTile = {
  icon: string;
  label: string;
  desc: string;
  badge: string;
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const learnCards: LearnCard[] = [
  {
    icon: "🏷️",
    title: "Create & Map Merge Tags",
    desc: "Learn how to create merge tags in 360airo, map them to prospect data columns, and insert them into your email subject lines and body content for dynamic personalisation at scale.",
    href: "/docs/campaigns/merge-tags/create-and-map",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    borderColor: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    chevron: "text-blue-400 dark:text-blue-500",
  },
  {
    icon: "🔀",
    title: "Conditional Merge Tags",
    desc: "Learn how to use conditional merge tags in 360airo to display different content based on a prospect's data — so your emails adapt dynamically to each recipient without manual effort.",
    href: "/docs/campaigns/merge-tags/conditional",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    borderColor: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
    chevron: "text-purple-400 dark:text-purple-500",
  },
  {
    icon: "⚠️",
    title: "Missing Merge Tags",
    desc: "Learn what happens in 360airo when a merge tag value is missing for a prospect, how to set fallback values, and how to prevent broken or incomplete personalisation in your sent emails.",
    href: "/docs/campaigns/merge-tags/missing",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    borderColor: "border-amber-200 dark:border-amber-500/30",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    chevron: "text-amber-400 dark:text-amber-500",
  },
];

const benefitTiles: BenefitTile[] = [
  {
    icon: "👤",
    label: "Personalisation at Scale",
    desc: "Address each prospect by name, company, role, or any custom field — across thousands of emails — without writing each one manually.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
  },
  {
    icon: "👁️",
    label: "Higher Open Rates",
    desc: "Personalised subject lines grab attention in a crowded inbox. A prospect's first name or company name in the subject line significantly increases open rates.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
  },
  {
    icon: "💬",
    label: "Better Reply Rates",
    desc: "Emails that feel personally written build trust and connection. Dynamic body content that references a prospect's specific context drives more replies.",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
  },
  {
    icon: "🔀",
    label: "Conditional Content",
    desc: "Show different content to different prospects based on their data — industry, role, location, or any custom field — all within the same email template.",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
  },
];

const exampleTags = [
  { tag: "{{first_name}}",   example: "Hi Sarah,",               label: "First Name" },
  { tag: "{{company}}",      example: "I noticed Acme Corp...",   label: "Company" },
  { tag: "{{job_title}}",    example: "As a VP of Sales...",      label: "Job Title" },
  { tag: "{{custom_field}}", example: "Your recent post on...",   label: "Custom Field" },
];

const relatedLinks: RelatedLink[] = [
  { label: "A/B Testing — Setup & Guide",      href: "/docs/campaigns/ab-testing" },
  { label: "Pause A/B Test Variants",          href: "/docs/campaigns/ab-testing/pause-variants" },
  { label: "Multichannel Campaign Setup",      href: "/docs/campaigns/multichannel-setup" },
  { label: "Campaign Reports",                 href: "/docs/reports/campaign-reports" },
];

// ─── Page component ────────────────────────────────────────────────────────────

export default function MergeTagsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Merge Tags</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-teal-100 to-blue-200
            dark:from-teal-900/40 dark:to-blue-800/40 text-2xl">
            🏷️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Merge Tags
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to use merge tags in 360airo to personalise cold emails at scale. Convert
          prospect data from any column into dynamic, personalised email content that grabs
          attention and builds genuine connection.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is a Merge Tag */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What is a Merge Tag?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            A merge tag in 360airo converts data from a specific column in your prospect list into
            your outreach communication. When the email is sent, the merge tag is automatically
            replaced with the corresponding value for each prospect — making your email outreach
            more personalised and dynamic. Readers appreciate this because it grabs their
            attention and builds a personal connection with your email.
          </p>

          {/* Visual example */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60 mb-5">
            {/* Header */}
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                💡 How a merge tag works
              </p>
            </div>
            {/* Flow */}
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40">
              <div className="flex flex-col sm:flex-row items-center gap-3">
                {/* Template */}
                <div className="flex-1 p-3 rounded-lg border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/30">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                    Email Template
                  </p>
                  <p className="text-xs font-mono leading-relaxed text-slate-700 dark:text-slate-300">
                    Hi{" "}
                    <span className="px-1.5 py-0.5 rounded bg-teal-100 dark:bg-teal-500/20
                      text-teal-700 dark:text-teal-300 font-bold">
                      {"{{first_name}}"}
                    </span>
                    ,<br />
                    I noticed{" "}
                    <span className="px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-500/20
                      text-blue-700 dark:text-blue-300 font-bold">
                      {"{{company}}"}
                    </span>{" "}
                    is hiring...
                  </p>
                </div>

                {/* Arrow */}
                <div className="flex items-center justify-center flex-shrink-0">
                  <ChevronRight className="w-6 h-6 text-slate-400 dark:text-slate-500
                    rotate-90 sm:rotate-0" />
                </div>

                {/* Sent email */}
                <div className="flex-1 p-3 rounded-lg border border-green-200 dark:border-green-500/30
                  bg-green-50 dark:bg-green-500/10">
                  <p className="text-xs font-bold text-green-700 dark:text-green-300 mb-1.5">
                    Sent to Prospect
                  </p>
                  <p className="text-xs font-mono leading-relaxed text-green-700 dark:text-green-300">
                    Hi{" "}
                    <span className="font-bold">Sarah</span>
                    ,<br />
                    I noticed{" "}
                    <span className="font-bold">Acme Corp</span>{" "}
                    is hiring...
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Benefit tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {benefitTiles.map((tile) => (
              <div
                key={tile.label}
                className="flex items-start gap-3 p-4 rounded-xl
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40"
              >
                <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                  text-xl flex-shrink-0 ${tile.badge}`}>
                  {tile.icon}
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                    {tile.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {tile.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Common merge tags */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Common Merge Tags
              </p>
            </div>
            {exampleTags.map((row, i, arr) => (
              <div
                key={row.tag}
                className={`grid grid-cols-3 items-center px-5 py-3 gap-4
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < arr.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
              >
                <code className="text-xs font-mono px-2 py-1 rounded
                  bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 w-fit">
                  {row.tag}
                </code>
                <p className="text-xs text-slate-500 dark:text-slate-400">{row.label}</p>
                <p className="text-xs italic text-slate-400 dark:text-slate-500">
                  e.g. {row.example}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Learn About cards */}
        <section className="mb-10" id="learn">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Learn About
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Select a topic below to dive into the full documentation for that area of merge tags
            in 360airo.
          </p>

          <div className="space-y-4">
            {learnCards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className={`group block rounded-xl border ${card.borderColor}
                  transition-all hover:shadow-md`}
              >
                {/* Card header */}
                <div className={`flex items-center gap-3 px-5 py-4 rounded-t-xl
                  border-b ${card.borderColor} ${card.headerBg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${card.badge}`}>
                    {card.icon}
                  </span>
                  <p className="text-sm font-bold text-slate-900 dark:text-white flex-1">
                    {card.title}
                  </p>
                  <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform
                    group-hover:translate-x-0.5 ${card.chevron}`} />
                </div>
                {/* Card body */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40 rounded-b-xl">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {card.desc}
                  </p>
                  <span className={`inline-flex items-center gap-1 mt-3 text-xs font-semibold
                    transition-colors ${card.chevron
                      .replace("text-", "text-")
                      .replace("dark:text-", "dark:text-")
                    }`}>
                    Read article
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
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
            href="/docs/campaigns/ab-testing/pause-variants"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Pause A/B Test Variants
          </Link>
          <Link
            href="/docs/campaigns/merge-tags/create-and-map"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Create & Map Merge Tags <ChevronRight className="w-4 h-4" />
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
            { href: "#overview", label: "🏷️ What is a Merge Tag?" },
            { href: "#learn",    label: "📖 Learn About (3 articles)" },
            { href: "#related",  label: "Related Articles" },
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

        {/* Learn About quick-links */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Learn About
          </p>
          <div className="space-y-2">
            {learnCards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className={`flex items-center gap-2 py-2 px-2 rounded-lg transition-colors
                  border ${card.borderColor} ${card.headerBg} hover:shadow-sm`}
              >
                <span className="text-sm">{card.icon}</span>
                <span className={`text-xs font-medium flex-1 leading-snug ${card.chevron
                  .replace("text-", "text-")
                  .replace("/30", "")
                  .replace("/40", "")
                }`}>
                  {card.title}
                </span>
                <ChevronRight className={`w-3 h-3 flex-shrink-0 ${card.chevron}`} />
              </Link>
            ))}
          </div>
        </div>

        {/* Common tags widget */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Common Tags
          </p>
          <div className="space-y-1.5">
            {exampleTags.map((tag) => (
              <div key={tag.tag} className="flex items-center gap-2">
                <code className="text-xs font-mono px-2 py-0.5 rounded
                  bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300">
                  {tag.tag}
                </code>
                <span className="text-xs text-slate-400 dark:text-slate-500 truncate">
                  {tag.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}