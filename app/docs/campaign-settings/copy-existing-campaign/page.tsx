import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const steps = [
  {
    step: "01",
    icon: "⋮",
    title: "Click the Three Dots Menu",
    items: [
      "Go to your Campaigns list in 360airo.",
      "Find the campaign you want to duplicate.",
      "Click the three dots (⋮) icon next to that campaign name.",
      "A dropdown menu will appear with available actions for that campaign.",
    ],
  },
  {
    step: "02",
    icon: "📋",
    title: "Select Create Duplicate Campaign",
    items: [
      "From the dropdown menu, click on Create Duplicate Campaign.",
    ],
  },
  {
    step: "03",
    icon: "✅",
    title: "Confirm the Duplication",
    items: [
      "A confirmation popup will appear asking you to confirm.",
      "Click Create Duplicate Campaign again in the popup to proceed.",
      "A new campaign will be created immediately with the same settings and sequence as the original.",
    ],
  },
];

const whatIsCopied = [
  { icon: "✅", label: "Campaign Settings", desc: "Sending schedule, timezone, tracking settings, unsubscribe options, holiday calendars, content settings — all carried over.", copied: true },
  { icon: "✅", label: "Email Sequences",   desc: "All email steps, subject lines, body content, follow-up delays, and merge tags are duplicated exactly.", copied: true },
  { icon: "✅", label: "Voicedrop Files",   desc: "Any Voicedrop recordings attached to the original campaign are included in the duplicate.", copied: true },
  { icon: "❌", label: "Prospects",         desc: "Prospects from the original campaign are NOT assigned to the new campaign. You must add prospects to the duplicate separately.", copied: false },
];

const useCases = [
  {
    icon: "🌍",
    title: "Target a New Region",
    desc: "Duplicate a campaign to run the same sequence for a different geographic audience — just swap the prospect list and adjust the sending timezone.",
  },
  {
    icon: "🧪",
    title: "A/B Test Subject Lines",
    desc: "Copy an existing campaign and tweak the subject lines or email copy in the duplicate to test what resonates better with your audience.",
  },
  {
    icon: "👥",
    title: "Run for a Different Segment",
    desc: "Use the same high-performing sequence for a new industry or persona — duplicate the campaign and upload a fresh prospect list.",
  },
  {
    icon: "🔄",
    title: "Reuse Seasonal Campaigns",
    desc: "Duplicate a campaign from a previous quarter to reuse the sequence structure without rebuilding from scratch each time.",
  },
];

const tocItems = [
  { href: "#overview",       label: "Overview" },
  { href: "#what-is-copied", label: "What Gets Copied?" },
  { href: "#steps",          label: "How to Duplicate" },
  { href: "#visual-flow",    label: "Duplication at a Glance" },
  { href: "#use-cases",      label: "When to Use It" },
  { href: "#next-steps",     label: "💡 After Duplicating" },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function CopyExistingCampaignPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaign-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Campaign Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Copy Existing Campaign</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Copy Existing Campaign
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to duplicate an existing campaign in 360airo. Copying a campaign carries over
          all email sequences and campaign settings — letting you spin up new campaigns in seconds
          without rebuilding from scratch.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Duplicating a campaign in 360airo creates an exact copy of all your campaign sequences
            and settings — saving you from rebuilding multi-step email sequences manually. The one
            key difference: <strong>prospects from the original campaign are not carried over</strong>{" "}
            to the duplicate. You will need to add a new prospect list to the duplicated campaign
            before launching it.
          </p>
        </section>

        {/* What is copied */}
        <section className="mb-10" id="what-is-copied">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What Gets Copied?
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="grid grid-cols-3 px-5 py-2 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Item</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 col-span-2">Details</p>
            </div>
            {whatIsCopied.map((item, i) => (
              <div
                key={item.label}
                className={`grid grid-cols-3 px-5 py-3 gap-4 items-start border-t border-slate-200 dark:border-slate-700/50 ${
                  i % 2 === 0
                    ? "bg-slate-50 dark:bg-slate-800/20"
                    : "bg-white dark:bg-slate-800/40"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm">{item.icon}</span>
                  <p
                    className={`text-xs font-semibold ${
                      item.copied
                        ? "text-slate-700 dark:text-slate-300"
                        : "text-red-500 dark:text-red-400"
                    }`}
                  >
                    {item.label}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 col-span-2">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Duplicate a Campaign
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Duplicating takes three clicks — no forms, no rebuilding.
          </p>

          <div className="space-y-4">
            {steps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div className="flex items-center gap-4 px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-lg font-bold">
                    {s.step === "01" ? "⋮" : s.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      {s.step}
                    </span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                      {s.title}
                    </h3>
                  </div>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-2">
                  {s.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Visual flow */}
        <section className="mb-10" id="visual-flow">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Duplication at a Glance
          </h2>

          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {/* Original campaign */}
            <div className="p-5 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-slate-400 dark:text-slate-500">
                Original Campaign
              </p>
              <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-bold">
                    C
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      US SaaS Outreach Q1
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">
                      5 steps · 248 prospects · Active
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500" />
                </div>
              </div>
            </div>

            {/* Arrow */}
            <div className="flex flex-col items-center py-4 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-2">
                Click ⋮ → Create Duplicate Campaign → Confirm
              </p>
              <div className="flex flex-col items-center gap-1">
                <div className="w-0.5 h-4 bg-slate-300 dark:bg-slate-600" />
                <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-slate-400 dark:border-t-slate-500" />
              </div>
            </div>

            {/* Duplicate campaign */}
            <div className="p-5 bg-slate-50 dark:bg-slate-800/40">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-slate-400 dark:text-slate-500">
                New Duplicate Campaign
              </p>
              <div className="p-3 rounded-xl border border-green-200 dark:border-green-500/30 bg-white dark:bg-slate-900">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400 text-sm font-bold">
                    C
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      Copy of US SaaS Outreach Q1
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">
                      5 steps · 0 prospects · Draft
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-1.5 p-2 rounded-lg bg-green-50 dark:bg-green-500/10 border border-green-100 dark:border-green-500/20">
                    <span className="text-xs text-green-500">✅</span>
                    <p className="text-xs text-green-700 dark:text-green-300">All 5 email steps copied</p>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 rounded-lg bg-green-50 dark:bg-green-500/10 border border-green-100 dark:border-green-500/20">
                    <span className="text-xs text-green-500">✅</span>
                    <p className="text-xs text-green-700 dark:text-green-300">All settings copied</p>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 rounded-lg col-span-2 bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20">
                    <span className="text-xs text-red-500">❌</span>
                    <p className="text-xs text-red-600 dark:text-red-400">
                      Prospects not copied — add a new prospect list before launching
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section className="mb-10" id="use-cases">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            When to Use Campaign Duplication
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {useCases.map((uc) => (
              <div
                key={uc.title}
                className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              >
                <span className="text-2xl flex-shrink-0">{uc.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {uc.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {uc.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Next steps note */}
        <section className="mb-10" id="next-steps">
          <div className="p-5 rounded-xl border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-600/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              💡 What to Do After Duplicating
            </h3>
            <ul className="space-y-1.5">
              {[
                "Add a new prospect list to the duplicate before activating it.",
                "Review and update the campaign name to reflect the new target audience or purpose.",
                "Check and adjust the sending schedule or timezone if targeting a different region.",
                "Send a test email to verify the sequence looks correct before going live.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 dark:bg-blue-500" />
                  <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-200">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <p className="text-sm text-slate-500">Did this page help you?</p>
          <div className="flex gap-3">
            <button
              type="button"
              className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-green-500 hover:text-green-600 dark:hover:text-green-400"
            >
              👍 Yes
            </button>
            <button
              type="button"
              className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400"
            >
              👎 No
            </button>
          </div>
        </div>

      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {tocItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}