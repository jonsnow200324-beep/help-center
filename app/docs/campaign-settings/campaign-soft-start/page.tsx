import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const whySpamReasons = [
  {
    icon: "📊",
    title: "Sudden Volume Spike",
    desc: "ESPs monitor sending volume from every domain and email address. A sudden spike from a new or dormant address is treated as suspicious activity.",
  },
  {
    icon: "🆕",
    title: "New Domain or Email Address",
    desc: "A brand new domain with no sending history has zero reputation. Sending high volumes immediately triggers spam classification.",
  },
  {
    icon: "🤖",
    title: "ESP Spam Detection Algorithms",
    desc: "Email service providers like Gmail, Outlook, and Yahoo use volume patterns as a primary signal to identify spammers. High volume + no reputation = spam.",
  },
];

const softStartSteps = [
  {
    step: "01",
    icon: "🚀",
    title: "Create or Open a Campaign",
    items: [
      "Go to your Campaigns in 360airo.",
      "Create a new campaign or open an existing one that hasn't been started yet.",
      "Complete all your campaign settings, sequences, and prospect list before starting.",
    ],
  },
  {
    step: "02",
    icon: "🔆",
    title: "Choose to Start with Soft-Start",
    items: [
      "When you are ready to launch the campaign, click the Start Campaign button.",
      "You will be given the choice to start the campaign with a Soft-Start.",
      "Select the Soft-Start option to proceed to the configuration screen.",
    ],
  },
  {
    step: "03",
    icon: "⚙️",
    title: "Configure Your Soft-Start Settings",
    items: [
      "Set the number of days you want the Soft-Start period to last.",
      "Set the number of emails you want to send on Day 1 of the campaign.",
      "360airo recommends starting with 5 emails on Day 1 — a default value is pre-filled.",
      "We recommend a longer Soft-Start period and a lower starting number for best deliverability results.",
    ],
  },
  {
    step: "04",
    icon: "📈",
    title: "360airo Gradually Ramps Up Sending",
    items: [
      "On Day 1, 360airo sends the number of emails you configured (e.g. 5).",
      "Each subsequent day, the algorithm increases the count randomly to a slightly higher number.",
      "By the final day of your Soft-Start period, 360airo reaches the maximum daily sending limit you set for the campaign.",
      "From that point forward, the campaign continues at full sending capacity.",
    ],
  },
];

const softStartExample = [
  { day: "Day 1",  emails: 5,   width: "5%",   highlight: false },
  { day: "Day 2",  emails: 7,   width: "7%",   highlight: false },
  { day: "Day 3",  emails: 12,  width: "12%",  highlight: false },
  { day: "Day 4",  emails: 19,  width: "19%",  highlight: false },
  { day: "Day 5",  emails: 27,  width: "27%",  highlight: false },
  { day: "Day 6",  emails: 38,  width: "38%",  highlight: false },
  { day: "Day 7",  emails: 52,  width: "52%",  highlight: false },
  { day: "Day 8",  emails: 67,  width: "67%",  highlight: false },
  { day: "Day 9",  emails: 83,  width: "83%",  highlight: false },
  { day: "Day 10", emails: 100, width: "100%", highlight: true  },
];

const recommendations = [
  {
    icon: "📅",
    label: "Soft-Start Duration",
    rec: "10–14 days",
    note: "Longer is always safer for new domains.",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
  },
  {
    icon: "📨",
    label: "Starting Email Count (Day 1)",
    rec: "5 emails",
    note: "360airo pre-fills this as the default.",
    color: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  },
  {
    icon: "🔢",
    label: "Max Daily Sending Limit",
    rec: "≤ 100 emails",
    note: "Do not exceed 100 during the Soft-Start period.",
    color: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
  },
  {
    icon: "📬",
    label: "Best For",
    rec: "New domains & new email IDs",
    note: "Also recommended for dormant addresses.",
    color: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
  },
];

const whenToUseRows = [
  {
    icon: "🆕",
    label: "Newly registered domain",
    desc: "Any campaign being sent from a domain registered within the last 30 days.",
  },
  {
    icon: "📧",
    label: "New email address on an existing domain",
    desc: "Even if your domain is established, a brand new email address on it starts with no sending history.",
  },
  {
    icon: "💤",
    label: "Dormant email address",
    desc: "An address that hasn't sent emails in 60+ days has a weakened reputation and should be treated like a new address.",
  },
  {
    icon: "🌍",
    label: "Expanding to a new region or audience",
    desc: "If you are sending to a new geographic audience or industry segment for the first time, use Soft-Start to build trust with that ESP ecosystem.",
  },
];

const tocItems = [
  { href: "#what-is-soft-start", label: "What is Soft-Start?" },
  { href: "#why-spam",           label: "Why New Addresses Get Flagged" },
  { href: "#how-it-works",       label: "How It Works in 360airo" },
  { href: "#example",            label: "Soft-Start Example" },
  { href: "#recommendations",    label: "Recommended Settings" },
  { href: "#important-note",     label: "⚠️ Max Sending Limit" },
  { href: "#when-to-use",        label: "When to Use Soft-Start" },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function CampaignSoftStartPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaign-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Campaign Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Campaign Soft-Start</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Campaign Soft-Start
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Gradually ramp up your email sending volume with 360airo&apos;s Soft-Start feature.
          Build your sender reputation, avoid spam filters, and ensure your emails land in
          prospects&apos; inboxes — not their junk folders.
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

        {/* What is soft start */}
        <section className="mb-10" id="what-is-soft-start">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What is Campaign Soft-Start?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Campaign Soft-Start is a process of gradually increasing your email sending volume
            during the initial phase of a campaign. Instead of immediately sending at full
            capacity, 360airo starts with a small number of emails on Day 1 and systematically
            increases the count each day until it reaches your configured maximum — allowing your
            sender reputation to build organically over time.
          </p>
        </section>

        {/* Why spam happens */}
        <section className="mb-10" id="why-spam">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Why Do New Email Addresses Get Marked as Spam?
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Email Service Providers (ESPs) like Gmail, Outlook, and Yahoo continuously monitor
            sending patterns from every domain and email address. Here&apos;s why new senders
            get flagged:
          </p>
          <div className="space-y-3">
            {whySpamReasons.map((reason) => (
              <div
                key={reason.title}
                className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              >
                <span className="text-2xl flex-shrink-0">{reason.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {reason.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {reason.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Real scenario callout */}
          <div className="mt-4 p-5 rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⚠️ A Common Scenario
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              A sales rep sets up a new email domain, creates an address, and immediately begins
              sending 80–100 emails per day to prospects. Within two weeks, their emails stop
              arriving in inboxes entirely — Gmail and Outlook have silently marked their domain
              as a spammer. Rebuilding that reputation can take months.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="mb-10" id="how-it-works">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            How Does Soft-Start Work in 360airo?
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            When you activate Soft-Start, 360airo&apos;s algorithm takes control of the daily
            sending pace for the duration of your Soft-Start period.
          </p>

          <div className="space-y-4 mb-6">
            {softStartSteps.map((s) => (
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

        {/* Visual example */}
        <section className="mb-10" id="example">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Soft-Start Example
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Campaign max daily limit:{" "}
            <strong className="text-slate-700 dark:text-slate-300">100 emails</strong> ·
            Soft-Start days:{" "}
            <strong className="text-slate-700 dark:text-slate-300">10</strong> · Starting
            emails (Day 1):{" "}
            <strong className="text-slate-700 dark:text-slate-300">5</strong>
          </p>

          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Daily Email Volume — 10-Day Soft-Start
              </p>
            </div>
            <div className="p-4 space-y-2 bg-slate-50 dark:bg-slate-800/20">
              {softStartExample.map((row) => (
                <div key={row.day} className="flex items-center gap-3">
                  <span className="text-xs font-mono w-12 flex-shrink-0 text-slate-500 dark:text-slate-400">
                    {row.day}
                  </span>
                  <div className="flex-1 h-6 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700">
                    <div
                      className={`h-full rounded-full transition-all ${
                        row.highlight
                          ? "bg-green-500 dark:bg-green-400"
                          : "bg-blue-400 dark:bg-blue-500"
                      }`}
                      style={{ width: row.width }}
                    />
                  </div>
                  <span
                    className={`text-xs font-bold w-16 text-right flex-shrink-0 ${
                      row.highlight
                        ? "text-green-600 dark:text-green-400"
                        : "text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {row.emails} emails
                    {row.highlight && <span className="ml-1 text-green-500">✓ Max</span>}
                  </span>
                </div>
              ))}
            </div>
            <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-700/60 bg-slate-100 dark:bg-slate-800/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                💡 The exact numbers between 5 and 100 are{" "}
                <strong>randomised</strong> by 360airo&apos;s algorithm — this natural variation
                makes the sending pattern look organic to ESPs.
              </p>
            </div>
          </div>
        </section>

        {/* Recommendations */}
        <section className="mb-10" id="recommendations">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Recommended Settings
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {recommendations.map((r) => (
              <div
                key={r.label}
                className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              >
                <span className="text-2xl flex-shrink-0">{r.icon}</span>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{r.label}</p>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${r.color}`}>
                    {r.rec}
                  </span>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{r.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Important warning */}
        <section className="mb-10" id="important-note">
          <div className="p-5 rounded-xl border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10">
            <h3 className="font-semibold text-sm mb-2 text-red-600 dark:text-red-300">
              ⚠️ Important — Maximum Sending Limit During Soft-Start
            </h3>
            <p className="text-sm leading-relaxed text-red-600 dark:text-red-300">
              Do not set your campaign&apos;s maximum daily sending limit above{" "}
              <strong>100 emails</strong> during the Soft-Start period. Exceeding this threshold
              too early — even with a Soft-Start — risks triggering spam filters and undoing the
              reputation you are building. Once your Soft-Start period is complete and your domain
              has an established sending history, you can safely increase your limits.
            </p>
          </div>
        </section>

        {/* When to use */}
        <section className="mb-10" id="when-to-use">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            When Should You Use Soft-Start?
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {whenToUseRows.map((row, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-4 px-5 py-4 ${
                    i % 2 === 0
                      ? "bg-slate-50 dark:bg-slate-800/20"
                      : "bg-white dark:bg-slate-800/40"
                  }`}
                >
                  <span className="text-xl flex-shrink-0 mt-0.5">{row.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                      {row.label}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {row.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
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