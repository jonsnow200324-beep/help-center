import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const throttlingFactors = [
  {
    icon: "📮",
    title: "Email Provider Guidelines",
    desc: "Each ESP (Gmail, Outlook, Yahoo, etc.) enforces its own daily sending limits and rate policies. 360airo respects these limits automatically to prevent your account from being flagged or suspended.",
  },
  {
    icon: "🔥",
    title: "Inbox Warmup Status",
    desc: "A newly created or recently warmed inbox has a lower safe sending threshold. 360airo factors in your inbox's current warmup stage to ensure sending volumes stay within safe boundaries.",
  },
  {
    icon: "📊",
    title: "Daily Sending Limits Per Channel",
    desc: "The daily sending cap you define under each email channel in 360airo acts as the ceiling. The throttling engine distributes sends throughout the day, never exceeding this limit.",
  },
];

const configSteps = [
  {
    step: "01",
    icon: "⚙️",
    title: "Go to Settings → Email Account",
    items: [
      "Click on Settings in the 360airo sidebar.",
      "Navigate to Email Account.",
      "Select the specific email ID you want to configure throttling for.",
    ],
  },
  {
    step: "02",
    icon: "📧",
    title: "Open Email Settings",
    items: [
      "Click on the Email Account tab.",
      "Scroll to the Email Settings section.",
    ],
  },
  {
    step: "03",
    icon: "🔢",
    title: "Set Your Daily Sending Limit",
    items: [
      "Enter your preferred number of emails per day.",
      "For new or cold inboxes, start with 20–30 emails/day.",
      "For warmed-up inboxes with an established reputation, 50–60 emails/day is safe.",
      "Click Save to apply the settings.",
    ],
  },
  {
    step: "04",
    icon: "🤖",
    title: "360airo Auto-Distributes Throughout the Day",
    items: [
      "Once set, 360airo's throttling engine takes over.",
      "Emails are spaced out across your sending window — no two emails go out simultaneously.",
      "The send pattern mimics natural human behaviour to maximise inbox placement.",
    ],
  },
];

const sendingLimits = [
  {
    stage: "Brand New Inbox",
    range: "10–20 emails/day",
    badge: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300",
    dot: "bg-red-400",
    note: "Zero sending history — start extremely conservatively.",
  },
  {
    stage: "New Inbox (1–2 weeks old)",
    range: "20–30 emails/day",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    dot: "bg-amber-400",
    note: "Building initial reputation — increase slowly.",
  },
  {
    stage: "Partially Warmed (2–4 weeks)",
    range: "30–50 emails/day",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    dot: "bg-blue-400",
    note: "Monitor bounce and spam rates closely.",
  },
  {
    stage: "Fully Warmed Inbox",
    range: "50–60 emails/day",
    badge: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
    dot: "bg-green-400",
    note: "Established reputation — safe to send at full capacity.",
  },
];

const bestPractices = [
  {
    icon: "🐢",
    tip: "Start slow and ramp up gradually",
    desc: "Begin at 20–30 emails/day even if your inbox feels ready. Sudden high-volume sending from any inbox — even a warmed one — can trigger ESP suspicion. Increase the limit by 10–15 emails/day every week.",
  },
  {
    icon: "📬",
    tip: "Use multiple email channels to scale",
    desc: "Instead of pushing one inbox to its limit, distribute your sending across multiple email accounts using 360airo's inbox rotation. This keeps each individual inbox well within safe thresholds while scaling your total output.",
  },
  {
    icon: "📈",
    tip: "Monitor open, reply, and bounce rates",
    desc: "A sudden drop in open rates or spike in bounces is an early warning sign that your throttling settings are too aggressive. Review your campaign analytics weekly and adjust daily limits accordingly.",
  },
  {
    icon: "⏰",
    tip: "Align sending windows with prospect time zones",
    desc: "Configure your campaign sending hours to match when your prospects are most likely to be at their desks. 360airo's auto-distribution works best when your sending window is set to business hours.",
  },
];

// ─── Throttle visualiser data ─────────────────────────────────────────────────

const bulkVsThrottled = [
  { time: "9:00 AM",  bulk: 60, throttled: 6 },
  { time: "9:30 AM",  bulk: 0,  throttled: 6 },
  { time: "10:00 AM", bulk: 0,  throttled: 6 },
  { time: "10:30 AM", bulk: 0,  throttled: 6 },
  { time: "11:00 AM", bulk: 0,  throttled: 6 },
  { time: "11:30 AM", bulk: 0,  throttled: 6 },
  { time: "12:00 PM", bulk: 0,  throttled: 6 },
  { time: "12:30 PM", bulk: 0,  throttled: 6 },
  { time: "1:00 PM",  bulk: 0,  throttled: 6 },
  { time: "1:30 PM",  bulk: 0,  throttled: 6 },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function EmailThrottlingPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-accounts" className="hover:text-blue-500 dark:hover:text-blue-400">Email Accounts</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Email Throttling</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Email Throttling
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how 360airo's email throttling works, how to configure your daily sending limits,
          and how to build a strong sender reputation that keeps your emails landing in inboxes —
          not spam folders.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is throttling */}
        <section className="mb-10" id="what-is-throttling">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What is Email Throttling?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            360airo sends emails one at a time — exactly like a human would. Unlike bulk sending
            tools that fire off hundreds of emails simultaneously, 360airo's throttling engine
            spaces out each send throughout your campaign's active window. This human-like sending
            pattern avoids triggering spam filters and keeps your sender reputation strong over time.
          </p>
        </section>

        {/* Human vs bulk visual */}
        <section className="mb-10" id="human-vs-bulk">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Bulk Sending vs. Throttled Sending
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="grid grid-cols-2 divide-x divide-slate-200 dark:divide-slate-700/60">

              {/* Bulk */}
              <div>
                <div className="px-4 py-3 bg-red-50 dark:bg-red-500/10 border-b border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs font-bold text-red-600 dark:text-red-400">
                    ❌ Bulk Tool (All at once)
                  </p>
                </div>
                <div className="p-4 space-y-2 bg-white dark:bg-slate-900 min-h-48">
                  {bulkVsThrottled.map((row) => (
                    <div key={row.time} className="flex items-center gap-2">
                      <span className="text-xs font-mono w-16 flex-shrink-0 text-slate-400 dark:text-slate-600">
                        {row.time}
                      </span>
                      <div className="flex-1 h-3 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                        {row.bulk > 0 && (
                          <div className="h-full rounded-full bg-red-400 dark:bg-red-500" style={{ width: "100%" }} />
                        )}
                      </div>
                      <span className="text-xs w-10 text-right text-slate-400 dark:text-slate-500">
                        {row.bulk > 0 ? `${row.bulk}` : "—"}
                      </span>
                    </div>
                  ))}
                  <p className="text-xs text-red-500 dark:text-red-400 pt-2">
                    All 60 emails sent at 9:00 AM → ESP flags as spam
                  </p>
                </div>
              </div>

              {/* Throttled */}
              <div>
                <div className="px-4 py-3 bg-green-50 dark:bg-green-500/10 border-b border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs font-bold text-green-600 dark:text-green-400">
                    ✅ 360airo Throttled (Spaced out)
                  </p>
                </div>
                <div className="p-4 space-y-2 bg-white dark:bg-slate-900 min-h-48">
                  {bulkVsThrottled.map((row) => (
                    <div key={row.time} className="flex items-center gap-2">
                      <span className="text-xs font-mono w-16 flex-shrink-0 text-slate-400 dark:text-slate-600">
                        {row.time}
                      </span>
                      <div className="flex-1 h-3 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                        <div className="h-full rounded-full bg-green-400 dark:bg-green-500" style={{ width: "10%" }} />
                      </div>
                      <span className="text-xs w-10 text-right text-slate-400 dark:text-slate-500">
                        {row.throttled}
                      </span>
                    </div>
                  ))}
                  <p className="text-xs text-green-600 dark:text-green-400 pt-2">
                    60 emails distributed across 5 hours → inbox placement ✓
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* How 360airo handles throttling */}
        <section className="mb-10" id="how-it-works">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            How 360airo Handles Email Throttling
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo's throttling engine automatically manages your sending pace based on three key factors:
          </p>
          <div className="space-y-3">
            {throttlingFactors.map((f) => (
              <div key={f.title} className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
                <span className="text-2xl flex-shrink-0">{f.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{f.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Config steps */}
        <section className="mb-10" id="configure-throttling">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Configuring Throttling Settings
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Set your daily sending limits per email account from the Email Settings panel.
          </p>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5 border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {["Settings", "Email Account", "Select Email ID", "Email Settings", "Set Daily Limit", "Save"].map((seg, i, arr) => (
                <span key={seg} className="flex items-center gap-1.5">
                  <code className={`text-xs font-mono px-2 py-1 rounded ${
                    i === arr.length - 1
                      ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                  }`}>
                    {seg}
                  </code>
                  {i < arr.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {configSteps.map((s) => (
              <div key={s.step} className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-4 px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0 bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">{s.step}</span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{s.title}</h3>
                  </div>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-2">
                  {s.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sending limits by warmup stage */}
        <section className="mb-10" id="sending-limits">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Recommended Daily Limits by Warmup Stage
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {sendingLimits.map((row, i) => (
                <div
                  key={row.stage}
                  className={`flex items-center gap-4 px-5 py-4 ${
                    i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"
                  }`}
                >
                  <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${row.dot}`} />
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{row.stage}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{row.note}</p>
                  </div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${row.badge}`}>
                    {row.range}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Best practices */}
        <section className="mb-10" id="best-practices">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Best Practices for Email Throttling
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {bestPractices.map((t, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-4 px-5 py-4 ${
                    i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"
                  }`}
                >
                  <span className="text-xl flex-shrink-0 mt-0.5">{t.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-0.5">{t.tip}</p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Important note */}
        <section className="mb-10" id="important-note">
          <div className="p-5 rounded-xl border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              💡 Throttling + Inbox Rotation = Maximum Scale
            </h3>
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              Throttling controls the pace from a single inbox. To safely scale your outreach
              volume, pair throttling with 360airo's inbox rotation — distribute sends across
              multiple email accounts so each individual inbox stays well within its daily safe
              limit while your total daily reach multiplies.
            </p>
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 mb-8 flex items-center justify-between border-t border-slate-200 dark:border-slate-700">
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
          {[
            { href: "#what-is-throttling",   label: "What is Email Throttling?" },
            { href: "#human-vs-bulk",         label: "Bulk vs. Throttled Sending" },
            { href: "#how-it-works",          label: "How 360airo Handles It" },
            { href: "#configure-throttling",  label: "Configuring Settings" },
            { href: "#sending-limits",        label: "Limits by Warmup Stage" },
            { href: "#best-practices",        label: "Best Practices" },
            { href: "#important-note",        label: "💡 Throttling + Rotation" },
          ].map((item) => (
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