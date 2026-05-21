import Link from "next/link";
import { ChevronRight } from "lucide-react";

const enableSteps = [
  {
    step: "01",
    icon: "📂",
    title: "Go to Additional Settings",
    items: [
      "Navigate to your Campaign in 360airo.",
      "Click on Campaign Settings.",
      "Scroll to and click on Additional Settings.",
    ],
  },
  {
    step: "02",
    icon: "👁️",
    title: "Enable Open Tracking",
    items: [
      "Find the Enable Open Tracking toggle field.",
      "Click the toggle to turn it on — it will turn blue when active.",
      "Open tracking records every time a prospect opens your email.",
    ],
  },
  {
    step: "03",
    icon: "🖱️",
    title: "Enable Click Tracking",
    items: [
      "Find the Enable Click Tracking toggle field directly below.",
      "Click the toggle to turn it on — it will turn blue when active.",
      "Click tracking records every time a prospect clicks a link in your email.",
    ],
  },
  {
    step: "04",
    icon: "💾",
    title: "Save Your Settings",
    items: [
      "Click the Save button to apply both tracking settings to the campaign.",
      "Open and click tracking will now be active for all emails sent in this campaign.",
    ],
  },
];

const filterSteps = [
  {
    step: "01",
    icon: "📋",
    title: "Open Your Campaign",
    items: ["Click on the Campaign you wish to track in your 360airo dashboard."],
  },
  {
    step: "02",
    icon: "👥",
    title: "Go to the Prospects Tab",
    items: ["Inside the campaign, navigate to the Prospects tab."],
  },
  {
    step: "03",
    icon: "🔍",
    title: "Open the Filter Panel",
    items: ["Click on the Filter button at the top-left corner of the Prospects tab."],
  },
  {
    step: "04",
    icon: "➕",
    title: "Add a Condition & Filter",
    items: [
      "Click Add Condition.",
      "Search and select from the available filter fields to segment prospects by engagement.",
      "You can filter for a specific campaign or across all campaigns at once.",
      "Prospects matching your condition will populate automatically.",
    ],
  },
];

const filterConditions = [
  { label: "Has Opened",       color: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",   desc: "Prospects who opened at least one email" },
  { label: "Has Not Opened",   color: "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300",      desc: "Prospects who haven't opened any email yet" },
  { label: "Has Clicked",      color: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",       desc: "Prospects who clicked a link in your email" },
  { label: "Has Not Clicked",  color: "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300",      desc: "Prospects who haven't clicked any link" },
  { label: "Has Been Sent",    color: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300", desc: "Prospects who have been sent at least one email" },
  { label: "Has Not Been Sent", color: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300", desc: "Prospects who haven't received an email yet" },
];

const enableNavPath = [
  "Campaign",
  "Campaign Settings",
  "Additional Settings",
  "Open Tracking Toggle",
  "Click Tracking Toggle",
  "Save",
];

const filterNavPath = [
  "Campaign",
  "Prospects Tab",
  "Filter",
  "Add Condition",
  "Select Field",
  "View Results",
];

const useCases = [
  {
    icon: "📈",
    title: "Identify Warm Prospects",
    desc: "Filter for 'Has Opened' or 'Has Clicked' to find prospects who are showing interest — prioritise these for a personalised follow-up.",
  },
  {
    icon: "🔁",
    title: "Re-Engage Cold Prospects",
    desc: "Filter for 'Has Not Opened' after several emails to identify unresponsive prospects who may need a different subject line or approach.",
  },
  {
    icon: "📊",
    title: "Measure Campaign Effectiveness",
    desc: "Compare open rates and click rates across campaigns to understand which subject lines and content resonate best with your audience.",
  },
  {
    icon: "🎯",
    title: "Build Targeted Follow-Up Lists",
    desc: "Export filtered prospect lists (e.g. 'Has Clicked but Has Not Replied') to create highly targeted follow-up sequences.",
  },
];

const tocItems = [
  { href: "#overview",        label: "Overview" },
  { href: "#what-you-track",  label: "What You Can Track" },
  { href: "#enable-tracking", label: "Enable Tracking" },
  { href: "#toggle-visual",   label: "Toggle States" },
  { href: "#view-prospects",  label: "View Tracked Prospects" },
  { href: "#use-cases",       label: "What To Do With Data" },
  { href: "#bot-note",        label: "🤖 Bot Opens Note" },
];

export default function TrackOpensClicksPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaign-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Campaign Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Track Opens / Clicks</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Track Opens / Clicks
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to enable email open and click tracking in 360airo campaigns. Track prospect
          engagement and analyse campaign performance to improve your outreach.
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
            Understanding how your email campaigns perform is essential to improving your cold
            outreach. Tracking email opens and link clicks gives you direct insight into prospect
            engagement — letting you identify who is interested, refine your messaging, and
            prioritise your follow-ups effectively.
          </p>
        </section>

        {/* What you can track */}
        <section className="mb-10" id="what-you-track">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                icon: "👁️",
                label: "Open Tracking",
                badge: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
                desc: "Records every time a prospect opens one of your campaign emails. Powered by a 1×1 tracking pixel embedded in the email.",
              },
              {
                icon: "🖱️",
                label: "Click Tracking",
                badge: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
                desc: "Records every time a prospect clicks a link in your email. Links are wrapped with a tracking redirect when click tracking is enabled.",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              >
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full inline-block mb-1 ${item.badge}`}>
                    {item.label}
                  </span>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Enable tracking steps */}
        <section className="mb-10" id="enable-tracking">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Enable Open &amp; Click Tracking
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            Tracking is configured per campaign in Additional Settings.
          </p>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5 border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {enableNavPath.map((seg, i) => (
                <span key={`enable-${seg}-${i}`} className="flex items-center gap-1.5">
                  <code
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      i === enableNavPath.length - 1
                        ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {seg}
                  </code>
                  {i < enableNavPath.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {enableSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div className="flex items-center gap-4 px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0 bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      {s.step}
                    </span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{s.title}</h3>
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

        {/* Toggle state visual */}
        <section className="mb-10" id="toggle-visual">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Toggle States at a Glance
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Additional Settings — Tracking Toggles
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {[
                { label: "Enable Open Tracking",  icon: "👁️" },
                { label: "Enable Click Tracking", icon: "🖱️" },
              ].map((toggle) => (
                <div
                  key={toggle.label}
                  className="flex items-center justify-between px-5 py-4 bg-slate-50 dark:bg-slate-800/20"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{toggle.icon}</span>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {toggle.label}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                      <div className="w-10 h-5 rounded-full bg-slate-300 dark:bg-slate-600 flex items-center px-0.5">
                        <div className="w-4 h-4 rounded-full bg-white shadow-sm" />
                      </div>
                      <span className="text-xs text-slate-400 dark:text-slate-500">Off</span>
                    </div>
                    <span className="text-slate-300 dark:text-slate-600">→</span>
                    <div className="flex items-center gap-1.5">
                      <div className="w-10 h-5 rounded-full bg-blue-500 flex items-center justify-end px-0.5">
                        <div className="w-4 h-4 rounded-full bg-white shadow-sm" />
                      </div>
                      <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                        On (Blue)
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* View tracked prospects */}
        <section className="mb-10" id="view-prospects">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to View Which Prospects Opened or Clicked
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            Use the Prospects tab filter to segment and surface prospects by their engagement status.
          </p>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5 border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {filterNavPath.map((seg, i) => (
                <span key={`filter-${seg}-${i}`} className="flex items-center gap-1.5">
                  <code
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      i === filterNavPath.length - 1
                        ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {seg}
                  </code>
                  {i < filterNavPath.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4 mb-6">
            {filterSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div className="flex items-center gap-4 px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0 bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      {s.step}
                    </span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{s.title}</h3>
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

          {/* Filter conditions reference */}
          <h3 className="text-base font-semibold mb-3 text-slate-900 dark:text-white">
            Available Filter Conditions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {filterConditions.map((f) => (
              <div
                key={f.label}
                className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              >
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0 ${f.color}`}>
                  {f.label}
                </span>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs mt-3 text-slate-400 dark:text-slate-500">
            All filter conditions can be applied to a <strong>specific campaign</strong> or{" "}
            <strong>across all campaigns</strong> simultaneously.
          </p>
        </section>

        {/* Use cases */}
        <section className="mb-10" id="use-cases">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What You Can Do With Tracking Data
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

        {/* Bot opens note */}
        <section className="mb-10" id="bot-note">
          <div className="p-5 rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              🤖 Note on Bot Opens &amp; Inflated Tracking
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              Some email security services automatically open emails or click links to scan for spam
              or malware. This can cause inflated open and click rates in 360airo that do not
              reflect real prospect engagement. If you notice unusually high open rates with no
              replies, bot activity from the recipient&apos;s mail server may be the cause.
            </p>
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

      {/* TOC */}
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