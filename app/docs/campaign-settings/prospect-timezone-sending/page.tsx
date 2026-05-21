import Link from "next/link";
import { ChevronRight } from "lucide-react";

const setupSteps = [
  {
    step: "01",
    icon: "🗺️",
    title: "Navigate to Your Campaign",
    items: [
      "Go to your campaign dashboard in 360airo.",
      "Select the campaign you want to configure timezone-based sending for.",
      "Click on the Settings tab within the campaign.",
    ],
  },
  {
    step: "02",
    icon: "⏱️",
    title: "Find Schedule Settings",
    items: [
      "In the left sidebar of Campaign Settings, click on Schedule.",
      "Look for the option labelled 'Schedule time with respect to prospect's timezone' and enable it.",
    ],
  },
  {
    step: "03",
    icon: "🌍",
    title: "Configure Fallback Timezone",
    items: [
      "Locate the Fallback Time Zone field in the schedule settings.",
      "Click the dropdown menu and select your preferred fallback timezone.",
      "This timezone will apply to any prospects who do not have a timezone or country field set in their profile.",
    ],
  },
];

const navPath = [
  "Campaign Dashboard",
  "Settings Tab",
  "Schedule (Sidebar)",
  "Prospect Timezone Toggle",
  "Fallback Time Zone",
  "Save",
];

const benefits = [
  {
    category: "📈 Improved Engagement",
    color: "border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10",
    headingColor: "text-green-700 dark:text-green-300",
    items: [
      { icon: "👁️", title: "Higher Open Rates", desc: "Emails arrive when prospects are actively checking their inboxes." },
      { icon: "💬", title: "Better Response Rates", desc: "Messages reach prospects during their business hours." },
      { icon: "📬", title: "Enhanced Deliverability", desc: "Appropriate timing signals to mail servers that your emails are expected." },
    ],
  },
  {
    category: "🤝 Professional Outreach",
    color: "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-600/10",
    headingColor: "text-blue-700 dark:text-blue-300",
    items: [
      { icon: "🎯", title: "Personalized Approach", desc: "Shows respect for prospects' schedules and local working hours." },
      { icon: "🌐", title: "Global Campaign Management", desc: "Handle prospects across multiple timezones automatically — no manual work." },
      { icon: "🔁", title: "Consistent Timing", desc: "Maintain a regular sending schedule relative to each prospect's location." },
    ],
  },
  {
    category: "⚙️ Operational Advantages",
    color: "border-purple-200 dark:border-purple-500/30 bg-purple-50 dark:bg-purple-500/10",
    headingColor: "text-purple-700 dark:text-purple-300",
    items: [
      { icon: "⏳", title: "Time Savings", desc: "Automate scheduling across different timezones without manual calculations." },
      { icon: "✅", title: "Reduced Errors", desc: "Eliminate the risk of accidentally sending at 3 AM in a prospect's timezone." },
      { icon: "📊", title: "Data-Driven Insights", desc: "Learn optimal sending times for different regions over time." },
      { icon: "🏆", title: "Competitive Edge", desc: "Stand out from competitors who send emails without timezone awareness." },
    ],
  },
];

const howItWorks = [
  {
    icon: "📁",
    title: "Timezone from Uploaded Data",
    desc: "If your prospect list includes a timezone field, 360airo uses it directly to schedule emails.",
    badge: "timezone field",
    badgeColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
  },
  {
    icon: "🌍",
    title: "Calculated from Country",
    desc: "If no timezone is set but a country field exists, 360airo calculates the prospect's timezone from their country.",
    badge: "country field",
    badgeColor: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  },
  {
    icon: "⚙️",
    title: "Fallback Timezone",
    desc: "If neither timezone nor country is available, 360airo falls back to the campaign's configured Fallback Timezone.",
    badge: "fallback",
    badgeColor: "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300",
  },
];

const stepTypes = [
  {
    type: "Automated Steps",
    examples: "Auto Email, LinkedIn Steps",
    behavior: "360airo ensures messages are sent within the configured time window in the prospect's timezone.",
    icon: "🤖",
    color: "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-600/10",
    badgeColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
  },
  {
    type: "Manual Steps",
    examples: "Calls, Manual Email, Manual LinkedIn Tasks",
    behavior: "Tasks are created and queued during the prospect's business hours for you to action manually.",
    icon: "✋",
    color: "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10",
    badgeColor: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
  },
];

const tocItems = [
  { href: "#what-is-it",   label: "What Is It?" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#setup",        label: "Steps to Enable" },
  { href: "#nav-path",     label: "Navigation Path" },
  { href: "#benefits",     label: "Benefits" },
  { href: "#note",         label: "📌 Important Note" },
];

export default function ProspectTimezoneBasedSendingPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaign-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Campaign Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Prospect Timezone-Based Sending</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Prospect Timezone-Based Sending
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to enable timezone-based sending in 360airo to deliver cold emails at the
          optimal time for each prospect&apos;s local timezone.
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

        {/* What is it */}
        <section className="mb-10" id="what-is-it">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What Is Prospect Timezone-Based Sending?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Timezone-based sending schedules your campaign emails at optimal times based on{" "}
            <strong>each individual prospect&apos;s timezone</strong> — rather than a single global
            time. This means a prospect in New York receives your email at 9 AM EST, while a
            prospect in London receives the same campaign email at 9 AM GMT, all from a single
            campaign configuration.
          </p>
        </section>

        {/* How it works */}
        <section className="mb-10" id="how-it-works">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            How It Works
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo detects each prospect&apos;s timezone using a priority order. It checks your
            uploaded data first, then calculates from country if needed, and falls back to your
            campaign&apos;s configured Fallback Timezone as a last resort.
          </p>

          {/* Priority flow */}
          <div className="space-y-3 mb-6">
            {howItWorks.map((row, i) => (
              <div
                key={row.title}
                className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              >
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600 w-4">
                    {i + 1}
                  </span>
                  <span className="text-xl">{row.icon}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                      {row.title}
                    </h3>
                    <span className={`text-xs font-mono font-medium px-2 py-0.5 rounded-full ${row.badgeColor}`}>
                      {row.badge}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {row.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Automated vs Manual */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {stepTypes.map((s) => (
              <div key={s.type} className={`p-4 rounded-xl border ${s.color}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{s.icon}</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${s.badgeColor}`}>
                    {s.type}
                  </span>
                </div>
                <p className="text-xs font-medium mb-1 text-slate-500 dark:text-slate-400">
                  e.g. {s.examples}
                </p>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {s.behavior}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Setup Steps */}
        <section className="mb-10" id="setup">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Steps to Enable Timezone-Based Sending
          </h2>
          <div className="space-y-4">
            {setupSteps.map((s) => (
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

        {/* Navigation Path */}
        <section className="mb-10" id="nav-path">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            360airo Navigation Path
          </h2>
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Follow this path inside 360airo to reach the timezone sending settings:
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {navPath.map((segment, i) => (
                <span key={`${segment}-${i}`} className="flex items-center gap-1.5">
                  <code
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      i === navPath.length - 1
                        ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {segment}
                  </code>
                  {i < navPath.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-10" id="benefits">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Benefits of Timezone-Based Sending
          </h2>
          <div className="space-y-4">
            {benefits.map((group) => (
              <div key={group.category} className={`rounded-xl border p-5 ${group.color}`}>
                <h3 className={`font-bold text-sm mb-4 ${group.headingColor}`}>
                  {group.category}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {group.items.map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <span className="text-lg flex-shrink-0">{item.icon}</span>
                      <div>
                        <p className="font-semibold text-xs mb-0.5 text-slate-800 dark:text-slate-200">
                          {item.title}
                        </p>
                        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Important note */}
        <section className="mb-10" id="note">
          <div className="p-5 rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              📌 Important Note
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              For automated steps (e.g. auto email or LinkedIn steps), 360airo will ensure messages
              are sent <strong>within the configured time window</strong> in the prospect&apos;s
              timezone. For manual steps (e.g. calls, manual email, manual LinkedIn tasks),{" "}
              <strong>tasks will be created</strong> during the prospect&apos;s business hours for
              you to complete. Prospect timezone is sourced from the{" "}
              <code className="text-xs font-mono bg-amber-100 dark:bg-amber-900/40 px-1 py-0.5 rounded">
                timezone
              </code>{" "}
              field or calculated from the{" "}
              <code className="text-xs font-mono bg-amber-100 dark:bg-amber-900/40 px-1 py-0.5 rounded">
                country
              </code>{" "}
              field in your prospect data.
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