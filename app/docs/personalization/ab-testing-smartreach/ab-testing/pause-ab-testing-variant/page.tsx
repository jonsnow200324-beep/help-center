import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Step = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  bullets?: string[];
  note?: string;
  noteType?: "info" | "warning" | "success";
};

type BenefitCard = {
  icon: string;
  title: string;
  desc: string;
  badge: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const steps: Step[] = [
  {
    num: 1,
    icon: "📧",
    title: "Access Your Email Step",
    desc: "Open the campaign containing the A/B test you want to manage. Navigate to the email step that has multiple variants configured and locate the specific variant you want to pause.",
    bullets: [
      "Open your campaign from the 360airo dashboard",
      "Navigate to the email step containing your A/B test variants",
      "Identify the underperforming variant you want to pause",
    ],
  },
  {
    num: 2,
    icon: "⏸️",
    title: "Pause the Variant",
    desc: "Each variant in an A/B test has a toggle switch next to it. Click the toggle to deactivate the variant. Once toggled off, the variant will immediately stop being sent to new prospects.",
    bullets: [
      "Locate the toggle switch next to the variant you want to pause",
      "Click the toggle to deactivate the variant",
      "The variant is now paused — it will stop sending to new prospects immediately",
    ],
    note: "Pausing a variant does not delete it or its statistics. All historical data for the paused variant remains fully intact in your campaign reports.",
    noteType: "success",
  },
  {
    num: 3,
    icon: "🔀",
    title: "Automatic Prospect Redistribution",
    desc: "Once a variant is paused, 360airo automatically redistributes remaining prospects across the still-active variants. Email sending continues without any interruption to the campaign.",
    bullets: [
      "Remaining prospects are automatically moved to active variants",
      "Email sending continues uninterrupted — no manual action needed",
      "All previous statistics for the paused variant remain visible in your reports",
    ],
    note: "The campaign does not stop or pause when a variant is paused. Only that specific variant stops receiving new prospects.",
    noteType: "info",
  },
  {
    num: 4,
    icon: "▶️",
    title: "Reactivate When Needed",
    desc: "If you want to resume a paused variant — for example, after making edits or re-evaluating performance — simply toggle it back on. The variant will resume sending to new prospects in the step.",
    bullets: [
      "Click the same toggle switch next to the paused variant",
      "The variant will immediately resume sending to new prospects",
      "Prospects will again be distributed across all active variants including the reactivated one",
    ],
  },
];

const benefitCards: BenefitCard[] = [
  {
    icon: "📊",
    title: "Stats Remain Intact",
    desc: "Pausing a variant never deletes its data. All open rates, reply rates, and engagement stats for the paused variant remain fully visible in your reports for analysis.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🔀",
    title: "Seamless Redistribution",
    desc: "Remaining prospects automatically move to active variants the moment a variant is paused. The campaign continues sending without any interruption or manual intervention.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
  },
  {
    icon: "↩️",
    title: "Fully Reversible",
    desc: "Unlike deleting a variant, pausing is fully reversible. You can reactivate a paused variant at any time with a single toggle — no data is lost in the process.",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "A/B Testing — Setup & Guide",  href: "/docs/campaigns/ab-testing" },
  { label: "Merge Tags in 360airo",        href: "/docs/campaigns/merge-tags" },
  { label: "Campaign Reports",             href: "/docs/reports/campaign-reports" },
  { label: "Multichannel Campaign Setup",  href: "/docs/campaigns/multichannel-setup" },
];

// ─── Helper ────────────────────────────────────────────────────────────────────

function NoteBlock({
  note,
  noteType,
}: {
  note: string;
  noteType: "info" | "warning" | "success";
}) {
  const styles = {
    info: {
      border: "border-blue-200 dark:border-blue-500/30",
      bg: "bg-blue-50 dark:bg-blue-500/10",
      text: "text-blue-700 dark:text-blue-300",
      icon: "💡",
    },
    warning: {
      border: "border-amber-200 dark:border-amber-500/30",
      bg: "bg-amber-50 dark:bg-amber-500/10",
      text: "text-amber-700 dark:text-amber-300",
      icon: "⚠️",
    },
    success: {
      border: "border-green-200 dark:border-green-500/30",
      bg: "bg-green-50 dark:bg-green-500/10",
      text: "text-green-700 dark:text-green-300",
      icon: "✅",
    },
  };
  const s = styles[noteType];
  return (
    <div className={`flex items-start gap-2 p-3 rounded-lg border ${s.border} ${s.bg}`}>
      <span className="text-sm flex-shrink-0">{s.icon}</span>
      <p className={`text-xs leading-relaxed ${s.text}`}>{note}</p>
    </div>
  );
}

// ─── Page component ────────────────────────────────────────────────────────────

export default function PauseABVariantsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <Link href="/docs/campaigns/ab-testing" className="hover:text-blue-500 dark:hover:text-blue-400">A/B Testing</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Pause Variants</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-purple-100 to-indigo-200
            dark:from-purple-900/40 dark:to-indigo-800/40 text-2xl">
            ⏸️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Pause A/B Test Variants
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to pause underperforming A/B test variants in 360airo while keeping all your
          stats data intact — so you can make better decisions without interrupting your cold email
          campaign.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is variant pausing */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What is Variant Pausing and How It Helps
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            Variant pausing in 360airo lets you stop sending a specific A/B test variant to new
            prospects — without losing any of its historical reporting data. If a variant is
            underperforming, you can pause it immediately while the rest of the campaign continues
            running uninterrupted. All stats for the paused variant remain visible in your reports
            for ongoing analysis.
          </p>

          {/* Pause vs Delete comparison */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60 mb-5">
            {/* Header */}
            <div className="grid grid-cols-3 px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300"></p>
              <p className="text-xs font-bold text-purple-700 dark:text-purple-300 text-center">
                ⏸️ Pause Variant
              </p>
              <p className="text-xs font-bold text-red-600 dark:text-red-400 text-center">
                🗑️ Delete Variant
              </p>
            </div>
            {/* Rows */}
            {[
              { label: "Stops sending to new prospects", pause: true,  del: true  },
              { label: "Stats / data preserved",         pause: true,  del: false },
              { label: "Reversible",                     pause: true,  del: false },
              { label: "Variant renamed after action",   pause: false, del: true  },
              { label: "Campaign continues running",     pause: true,  del: true  },
            ].map((row, i, arr) => (
              <div
                key={row.label}
                className={`grid grid-cols-3 px-5 py-3 items-center
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < arr.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
              >
                <p className="text-xs text-slate-600 dark:text-slate-400">{row.label}</p>
                <p className="text-center text-sm">
                  {row.pause ? (
                    <span className="text-green-600 dark:text-green-400 font-bold">✓</span>
                  ) : (
                    <span className="text-slate-300 dark:text-slate-600 font-bold">✗</span>
                  )}
                </p>
                <p className="text-center text-sm">
                  {row.del ? (
                    <span className="text-green-600 dark:text-green-400 font-bold">✓</span>
                  ) : (
                    <span className="text-red-400 dark:text-red-500 font-bold">✗</span>
                  )}
                </p>
              </div>
            ))}
          </div>

          {/* Key benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {benefitCards.map((card) => (
              <div
                key={card.title}
                className="flex flex-col items-center gap-2 p-4 rounded-xl text-center
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40"
              >
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-xl ${card.badge}`}>
                  {card.icon}
                </span>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{card.title}</p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works — 4 steps */}
        <section className="mb-10" id="how-it-works">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How It Works
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these four steps to pause, manage, and reactivate A/B test variants in 360airo.
          </p>

          <div className="space-y-4">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                {/* Step header */}
                <div
                  className={`flex items-center gap-4 px-5 py-3
                    border-b border-slate-200 dark:border-slate-700/60
                    ${i % 2 === 0
                      ? "bg-slate-100 dark:bg-slate-800/60"
                      : "bg-white dark:bg-slate-800/40"
                    }`}
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
                    bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300
                    text-sm font-mono font-bold">
                    {step.num}
                  </div>
                  <span className="text-lg">{step.icon}</span>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {step.title}
                  </p>
                </div>
                {/* Step body */}
                <div
                  className={`px-5 py-4 space-y-3
                    ${i % 2 === 0
                      ? "bg-white dark:bg-slate-800/30"
                      : "bg-slate-50 dark:bg-slate-800/20"
                    }`}
                >
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {step.desc}
                  </p>
                  {step.bullets && (
                    <ul className="space-y-1.5 ml-2">
                      {step.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-xs leading-relaxed
                            text-slate-500 dark:text-slate-400"
                        >
                          <span className="flex-shrink-0 mt-0.5 w-4 h-4 rounded-full
                            flex items-center justify-center
                            bg-purple-100 dark:bg-purple-500/20
                            text-purple-700 dark:text-purple-300 text-xs">
                            →
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  {step.note && step.noteType && (
                    <NoteBlock note={step.note} noteType={step.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Toggle behaviour callout */}
        <section className="mb-10" id="toggle">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Toggle States at a Glance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-start gap-3 p-4 rounded-xl
              border border-green-200 dark:border-green-500/30
              bg-green-50 dark:bg-green-500/10">
              <span className="text-lg flex-shrink-0">🟢</span>
              <div>
                <p className="text-xs font-bold text-green-700 dark:text-green-300 mb-1">
                  Toggle ON — Variant Active
                </p>
                <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
                  The variant is active and will be sent to new prospects. Prospects are
                  distributed evenly across all toggled-on variants.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl
              border border-slate-200 dark:border-slate-600
              bg-slate-100 dark:bg-slate-800/40">
              <span className="text-lg flex-shrink-0">⚫</span>
              <div>
                <p className="text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Toggle OFF — Variant Paused
                </p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  The variant is paused. No new prospects will receive this variant. All
                  historical stats remain intact and visible in reports.
                </p>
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
                icon: "🧪",
                title: "A/B Testing — Setup & Guide",
                desc: "Full guide to setting up A/B tests, creating variants, and analysing results",
                href: "/docs/campaigns/ab-testing",
                badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
                chevron: "text-blue-400 dark:text-blue-500",
              },
              {
                icon: "🏷️",
                title: "Merge Tags in 360airo",
                desc: "Personalise your email variants using merge tags for names, companies, and custom fields",
                href: "/docs/campaigns/merge-tags",
                badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                border: "border-teal-200 dark:border-teal-500/30",
                bg: "bg-teal-50 dark:bg-teal-500/10",
                chevron: "text-teal-400 dark:text-teal-500",
              },
            ].map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className={`group flex items-center justify-between p-4 rounded-xl transition-all
                  border ${card.border} ${card.bg} hover:shadow-md`}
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
                  hover:border-purple-400/30 dark:hover:border-purple-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-purple-600 dark:group-hover:text-purple-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-purple-600 dark:group-hover:text-purple-400" />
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
            href="/docs/campaigns/ab-testing"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← A/B Testing
          </Link>
          <Link
            href="/docs/campaigns/merge-tags"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Merge Tags <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",     label: "⏸️ What is Variant Pausing?" },
            { href: "#how-it-works", label: "⚙️ How It Works (4 Steps)" },
            { href: "#toggle",       label: "🔘 Toggle States" },
            { href: "#learn",        label: "📖 Learn About" },
            { href: "#related",      label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-purple-600 dark:hover:text-purple-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Steps quick-list */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            4 Steps
          </p>
          <div className="space-y-1.5">
            {steps.map((s) => (
              <a
                key={s.num}
                href="#how-it-works"
                className="flex items-center gap-2 py-1.5 px-2 rounded-lg transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-purple-600 dark:hover:text-purple-400
                  hover:bg-purple-50 dark:hover:bg-purple-500/10"
              >
                <span className="w-5 h-5 rounded-full flex items-center justify-center
                  text-xs font-mono font-bold flex-shrink-0
                  bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                  {s.num}
                </span>
                <span className="text-xs leading-snug">{s.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Pause vs Delete mini-summary */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Pause vs Delete
          </p>
          <div className="space-y-2">
            <div className="flex items-start gap-2 p-2.5 rounded-lg
              border border-purple-200 dark:border-purple-500/30
              bg-purple-50 dark:bg-purple-500/10">
              <span className="text-sm flex-shrink-0">⏸️</span>
              <div>
                <p className="text-xs font-bold text-purple-700 dark:text-purple-300">Pause</p>
                <p className="text-xs text-purple-600 dark:text-purple-400">
                  Stops sending. Stats kept. Reversible.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2 p-2.5 rounded-lg
              border border-red-200 dark:border-red-500/30
              bg-red-50 dark:bg-red-500/10">
              <span className="text-sm flex-shrink-0">🗑️</span>
              <div>
                <p className="text-xs font-bold text-red-600 dark:text-red-400">Delete</p>
                <p className="text-xs text-red-500 dark:text-red-400">
                  Permanent. Stats lost. Not reversible.
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}