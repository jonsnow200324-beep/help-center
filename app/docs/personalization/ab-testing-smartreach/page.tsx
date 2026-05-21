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
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const learnCards: LearnCard[] = [
  {
    icon: "🧪",
    title: "A/B Testing",
    desc: "Learn what A/B testing is in 360airo, how to set it up inside a campaign, how to create and configure variants, and how to analyse results to identify the best-performing version of your outreach.",
    href: "/docs/campaigns/ab-testing",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    borderColor: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
  },
  {
    icon: "⏸️",
    title: "Pause Variants in A/B Testing",
    desc: "Learn how to pause one or more variants in an active A/B test in 360airo — without stopping the entire campaign — so you can control which variants continue sending while you review performance.",
    href: "/docs/campaigns/ab-testing/pause-variants",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    borderColor: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Run Multichannel Daily Task",  href: "/docs/tasks/run-daily-task" },
  { label: "Manage Multichannel Tasks",    href: "/docs/tasks/manage-multichannel-tasks" },
  { label: "Multichannel Campaign Setup",  href: "/docs/campaigns/multichannel-setup" },
  { label: "Campaign Reports",             href: "/docs/reports/campaign-reports" },
];

// ─── Page component ────────────────────────────────────────────────────────────

export default function ABTestingPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">A/B Testing</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-purple-200
            dark:from-blue-900/40 dark:to-purple-800/40 text-2xl">
            🧪
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            A/B Testing in 360airo
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how and where to set up A/B testing in 360airo, how to create and manage variants
          inside a campaign, and how to pause variants while keeping the rest of your test running.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is A/B Testing */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What is A/B Testing?
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            A/B testing in 360airo lets you send different versions of your outreach — such as
            different subject lines, email body copy, or call-to-action wording — to separate
            segments of your prospect list within the same campaign. By comparing open rates,
            reply rates, and conversions across variants, you can identify which message resonates
            best and optimise future campaigns accordingly.
          </p>

          {/* Key benefit tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {[
              { icon: "📈", label: "Improve Reply Rates",    desc: "Test subject lines, openers, and CTAs to find what drives the most replies.",    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" },
              { icon: "🎯", label: "Data-Driven Decisions",  desc: "Base future campaign strategy on real engagement data — not assumptions.",        badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300" },
              { icon: "⏸️", label: "Pause Underperformers", desc: "Pause low-performing variants mid-campaign without stopping the whole test.",     badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300" },
            ].map((tile) => (
              <div
                key={tile.label}
                className="flex flex-col items-center gap-2 p-4 rounded-xl text-center
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40"
              >
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-xl ${tile.badge}`}>
                  {tile.icon}
                </span>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{tile.label}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{tile.desc}</p>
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
            Select a topic below to dive into the full documentation for that area of A/B testing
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
                    group-hover:translate-x-0.5
                    ${card.badge.includes("blue")
                      ? "text-blue-400 dark:text-blue-500"
                      : "text-purple-400 dark:text-purple-500"
                    }`}
                  />
                </div>
                {/* Card body */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40 rounded-b-xl">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {card.desc}
                  </p>
                  <span className={`inline-flex items-center gap-1 mt-3 text-xs font-semibold
                    transition-colors ${card.badge.includes("blue")
                      ? "text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300"
                      : "text-purple-600 dark:text-purple-400 group-hover:text-purple-700 dark:group-hover:text-purple-300"
                    }`}>
                    Read article
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Quick tips */}
        <section className="mb-10" id="tips">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            A/B Testing Best Practices
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {[
              { icon: "1️⃣", tip: "Test one variable at a time",     desc: "Change only the subject line, or only the opening line — not both. Testing multiple variables simultaneously makes it impossible to know which change drove the result." },
              { icon: "2️⃣", tip: "Use a large enough sample size",   desc: "A/B tests need sufficient prospects per variant to produce statistically meaningful results. Avoid drawing conclusions from very small groups." },
              { icon: "3️⃣", tip: "Let tests run long enough",        desc: "Give each variant enough time to accumulate opens and replies before comparing. Pausing too early can lead to misleading conclusions." },
              { icon: "4️⃣", tip: "Pause — don't delete — variants",  desc: "If a variant is clearly underperforming, pause it rather than deleting it. Pausing preserves the data and allows you to resume the variant later if needed." },
              { icon: "5️⃣", tip: "Apply learnings to future campaigns", desc: "Use winning variants as the baseline for your next campaign. Over time, iterative A/B testing compounds into significantly higher engagement rates." },
            ].map((row, i, arr) => (
              <div
                key={row.tip}
                className={`flex items-start gap-4 px-5 py-4
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < arr.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
              >
                <span className="text-lg flex-shrink-0">{row.icon}</span>
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-0.5">
                    {row.tip}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {row.desc}
                  </p>
                </div>
              </div>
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
            href="/docs/tasks/run-daily-task"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Run Multichannel Daily Task
          </Link>
          <Link
            href="/docs/campaigns/ab-testing"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            A/B Testing (detailed) <ChevronRight className="w-4 h-4" />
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
            { href: "#overview", label: "🧪 What is A/B Testing?" },
            { href: "#learn",    label: "📖 Learn About (2 articles)" },
            { href: "#tips",     label: "💡 Best Practices (5)" },
            { href: "#related",  label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400"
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
                  border ${card.borderColor} ${card.headerBg}
                  hover:shadow-sm`}
              >
                <span className="text-sm">{card.icon}</span>
                <span className={`text-xs font-medium ${
                  card.badge.includes("blue")
                    ? "text-blue-700 dark:text-blue-300"
                    : "text-purple-700 dark:text-purple-300"
                }`}>
                  {card.title}
                </span>
                <ChevronRight className={`w-3 h-3 ml-auto flex-shrink-0 ${
                  card.badge.includes("blue")
                    ? "text-blue-400 dark:text-blue-500"
                    : "text-purple-400 dark:text-purple-500"
                }`} />
              </Link>
            ))}
          </div>
        </div>

        {/* Best practices quick-list */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Best Practices
          </p>
          <div className="space-y-1.5">
            {[
              "Test one variable at a time",
              "Use a large enough sample size",
              "Let tests run long enough",
              "Pause — don't delete — variants",
              "Apply learnings to future campaigns",
            ].map((tip, i) => (
              <div
                key={tip}
                className="flex items-start gap-2 py-1 px-2"
              >
                <span className="text-xs text-slate-400 dark:text-slate-500 font-mono flex-shrink-0">
                  {i + 1}.
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                  {tip}
                </span>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}