import Link from "next/link";
import { ChevronRight } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: "📂",
    title: "Open Campaign Settings",
    items: [
      "Select your campaign from the Campaigns tab in 360airo.",
      "Navigate to the Campaign Settings tab within the campaign.",
    ],
    tip: null,
  },
  {
    step: "02",
    icon: "⏰",
    title: "Set Your Sending Window (From & Till)",
    items: [
      "Under the scheduling section, select the From time — the earliest time 360airo will start sending emails to your prospects.",
      "Select the Till time — the latest time 360airo will send emails within a day.",
      "Emails will only be dispatched within this time window, regardless of when they are queued.",
    ],
    tip: null,
  },
  {
    step: "03",
    icon: "🌍",
    title: "Configure Time Zone (Prospect vs. Fallback)",
    items: [
      "If you provided a country or time zone for each prospect when uploading or adding them, 360airo will automatically send emails in the prospect's local time zone.",
      "If no time zone is provided for a prospect, 360airo will use the Fallback Time Zone configured in your campaign settings.",
      "Set your Fallback Time Zone to match your primary target market for best results.",
    ],
    tip: {
      text: "Including a country or time zone field in your prospect list ensures emails arrive during business hours in each recipient's local time — significantly improving open rates.",
    },
  },
  {
    step: "04",
    icon: "📅",
    title: "Select Sending Days & Save",
    items: [
      "Toggle on or off the days of the week on which you want 360airo to send campaign emails.",
      "By default, Saturday and Sunday are turned off — most cold email campaigns perform best on weekdays.",
      "Click Save to apply your schedule settings to the campaign.",
    ],
    tip: null,
  },
];

const weekdays = [
  { day: "Mon", on: true },
  { day: "Tue", on: true },
  { day: "Wed", on: true },
  { day: "Thu", on: true },
  { day: "Fri", on: true },
  { day: "Sat", on: false },
  { day: "Sun", on: false },
];

const tips = [
  {
    icon: "📈",
    title: "Best Sending Window",
    desc: "Tuesday–Thursday between 9 AM–11 AM in the recipient's local time consistently produce the highest open and reply rates for cold email.",
  },
  {
    icon: "🌍",
    title: "Always Set a Fallback Time Zone",
    desc: "Ensure your Fallback Time Zone is configured before launching. Any prospects without a time zone will use this as their default sending time.",
  },
  {
    icon: "📅",
    title: "Avoid Weekends by Default",
    desc: "Saturday and Sunday are off by default for a reason — B2B cold emails sent on weekends get significantly lower open rates. Keep weekends off unless targeting a specific audience.",
  },
];

const tocItems = [
  { href: "#overview",       label: "Overview" },
  { href: "#steps",          label: "How to Schedule" },
  { href: "#default-days",   label: "Default Sending Days" },
  { href: "#timezone-flow",  label: "Time Zone Detection" },
  { href: "#best-practices", label: "Best Practices" },
];

export default function ScheduleEmailDeliveryPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaign-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Campaign Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Schedule Email Delivery</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Schedule Email Delivery
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to schedule email campaign timings in 360airo. Set optimal sending windows,
          configure time zones, and select sending days for better engagement.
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
            360airo&apos;s email scheduling feature lets you control exactly <strong>when</strong>{" "}
            your campaign emails are delivered — ensuring they land in prospects&apos; inboxes
            during business hours, in their local time zone, on the days most likely to get a
            response.
          </p>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            How to Schedule Your Campaign
          </h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                {/* Header */}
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

                {/* Body */}
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-2">
                  {s.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item}
                      </p>
                    </div>
                  ))}

                  {s.tip !== null && (
                    <div className="mt-3 flex items-start gap-2 p-3 rounded-lg border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-600/10">
                      <span className="flex-shrink-0 text-base">💡</span>
                      <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-200">
                        {s.tip.text}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Default Day Selector Visual */}
        <section className="mb-10" id="default-days">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Default Sending Days
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            By default, 360airo sends emails Monday through Friday. Weekends are turned off. You
            can change this anytime in your campaign settings.
          </p>
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <div className="flex items-center gap-2 flex-wrap">
              {weekdays.map((w) => (
                <div
                  key={w.day}
                  className={`flex flex-col items-center gap-1.5 w-12 py-3 rounded-xl border transition-all ${
                    w.on
                      ? "border-green-300 dark:border-green-500/40 bg-green-50 dark:bg-green-500/10"
                      : "border-slate-200 dark:border-slate-700/60 bg-slate-100 dark:bg-slate-800/40 opacity-50"
                  }`}
                >
                  <span
                    className={`text-xs font-bold ${
                      w.on
                        ? "text-green-700 dark:text-green-300"
                        : "text-slate-400 dark:text-slate-600"
                    }`}
                  >
                    {w.day}
                  </span>
                  <div
                    className={`w-4 h-4 rounded-full flex items-center justify-center ${
                      w.on ? "bg-green-500 dark:bg-green-400" : "bg-slate-300 dark:bg-slate-600"
                    }`}
                  >
                    {w.on ? (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs mt-3 text-slate-400 dark:text-slate-500">
              ✅ Active &nbsp;•&nbsp; ❌ Inactive by default
            </p>
          </div>
        </section>

        {/* Time zone flow */}
        <section className="mb-10" id="timezone-flow">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            How Time Zone Detection Works
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {[
              {
                condition: "Prospect has country / time zone set",
                result: "Email sent in prospect's local time zone",
                icon: "🌍",
                color: "bg-green-50 dark:bg-green-500/10 border-b border-green-200 dark:border-green-500/30",
                badge: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
                badgeLabel: "Prospect TZ",
              },
              {
                condition: "Prospect has no time zone set",
                result: "Email sent using the campaign's Fallback Time Zone",
                icon: "⚙️",
                color: "bg-slate-50 dark:bg-slate-800/20",
                badge: "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300",
                badgeLabel: "Fallback TZ",
              },
            ].map((row) => (
              <div key={row.condition} className={`flex items-center gap-4 px-5 py-4 ${row.color}`}>
                <span className="text-2xl flex-shrink-0">{row.icon}</span>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-0.5">
                    Condition
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{row.condition}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-0.5">
                    Result
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{row.result}</p>
                </div>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full flex-shrink-0 ${row.badge}`}>
                  {row.badgeLabel}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Best Practice Tips */}
        <section className="mb-10" id="best-practices">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Scheduling Best Practices
          </h2>
          <div className="space-y-3">
            {tips.map((tip) => (
              <div
                key={tip.title}
                className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              >
                <span className="text-2xl flex-shrink-0">{tip.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {tip.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {tip.desc}
                  </p>
                </div>
              </div>
            ))}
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