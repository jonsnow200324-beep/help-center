import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const disableSteps = [
  {
    step: "01",
    icon: "📂",
    title: "Open Your Campaign",
    items: [
      "From the Campaigns section in 360airo, click on the campaign for which you want to disable open tracking.",
    ],
  },
  {
    step: "02",
    icon: "⚙️",
    title: "Go to Channel Set Up",
    items: [
      "Inside the campaign, click on the Channel Set Up tab.",
    ],
  },
  {
    step: "03",
    icon: "🎛️",
    title: "Select Additional Settings",
    items: [
      "In the left-hand section of the Channel Set Up view, click on the Additional Settings tab.",
    ],
  },
  {
    step: "04",
    icon: "🔘",
    title: "Toggle Open Tracking Off",
    items: [
      "Locate the Open Tracking toggle in the Additional Settings panel.",
      "Switch the toggle to the Off position.",
      "Your campaign will no longer send tracking pixels in outgoing emails.",
    ],
  },
];

const impactCards = [
  {
    icon: "🚩",
    title: "Gmail Flags Tracking Pixels",
    desc: "As of August 2024, Gmail flags any email containing a tracking pixel — displaying a warning banner to the recipient. This affects all open tracking methods globally.",
    color: "border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10",
    textColor: "text-red-700 dark:text-red-300",
  },
  {
    icon: "📬",
    title: "Deliverability Impact",
    desc: "Flagged emails are more likely to be routed to spam. A warning banner visible to recipients damages trust and reduces the likelihood of engagement.",
    color: "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10",
    textColor: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "🌍",
    title: "Global Rollout",
    desc: "The policy has already been implemented for many users and has fully rolled out to all Gmail and Google Workspace accounts. Any user with open tracking enabled is at risk.",
    color: "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10",
    textColor: "text-blue-700 dark:text-blue-300",
  },
];

const alternativeMetrics = [
  {
    icon: "💬",
    label: "Reply Rate",
    desc: "The most reliable signal of genuine engagement — if a prospect replies, the email was read.",
    badge: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  },
  {
    icon: "🔗",
    label: "Click-Through Rate",
    desc: "Track link clicks in your emails to measure prospect interest without relying on tracking pixels.",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
  },
  {
    icon: "📅",
    label: "Meeting Bookings",
    desc: "Downstream conversions like booked calls are a stronger signal than open data ever was.",
    badge: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
  },
];



// ─── Component ───────────────────────────────────────────────────────────────

export default function DisableOpenTrackingPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-accounts" className="hover:text-blue-500 dark:hover:text-blue-400">Email Accounts</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Google Policy Update: Disable Open Tracking</span>
        </nav>

        {/* Urgent banner */}
        <div className="flex items-start gap-3 p-4 rounded-xl mb-6
          border border-red-300 dark:border-red-500/40
          bg-red-50 dark:bg-red-500/10">
          <span className="text-xl flex-shrink-0">🚨</span>
          <div>
            <p className="text-sm font-bold text-red-700 dark:text-red-300 mb-0.5">
              Action Required — Google Policy Update
            </p>
            <p className="text-xs leading-relaxed text-red-600 dark:text-red-400">
              Gmail now flags all emails containing tracking pixels. If you have open tracking enabled in any campaign, disable it immediately to avoid recipient-facing warning banners and spam filtering.
            </p>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Google Policy Update: Disable Open Tracking
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Gmail now flags any email containing a tracking pixel — displaying a warning banner to the recipient and impacting deliverability. Here's what changed, why it matters, and exactly how to disable open tracking in 360airo.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What changed */}
        <section className="mb-10" id="what-changed">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What is the Google Policy Update?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            As of August 2024, Gmail flags any email that contains a tracking pixel — the technology traditionally used by email platforms to detect when a recipient opens an email. This policy affects all open tracking methods globally and applies to both standard Gmail accounts and Google Workspace users.
          </p>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            When a recipient using Gmail or Google Workspace receives an email with a tracking pixel, they now see a visible warning banner inside the email. This banner signals to the recipient that the sender is tracking their activity — significantly reducing trust and engagement, and increasing the likelihood that the email is marked as spam.
          </p>
        </section>

        {/* Impact cards */}
        <section className="mb-10" id="impact">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {impactCards.map((card) => (
              <div key={card.title}
                className={`p-4 rounded-xl border ${card.color}`}>
                <span className="text-2xl block mb-2">{card.icon}</span>
                <p className={`text-xs font-bold mb-1 ${card.textColor}`}>{card.title}</p>
                <p className={`text-xs leading-relaxed ${card.textColor} opacity-90`}>{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Gmail banner mockup */}
        <section className="mb-10" id="gmail-banner">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What the Gmail Warning Banner Looks Like
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            {/* Chrome */}
            <div className="px-4 py-2 flex items-center gap-2
              bg-slate-200 dark:bg-slate-700
              border-b border-slate-300 dark:border-slate-600">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 ml-2">
                Gmail — Inbox
              </span>
            </div>

            {/* Email preview */}
            <div className="bg-white dark:bg-slate-900 p-5">
              {/* Warning banner */}
              <div className="flex items-start gap-3 p-3 rounded-lg mb-4
                border border-amber-300 dark:border-amber-500/40
                bg-amber-50 dark:bg-amber-500/10">
                <svg className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div>
                  <p className="text-xs font-semibold text-amber-800 dark:text-amber-200 mb-0.5">
                    This message contains tracking
                  </p>
                  <p className="text-xs text-amber-700 dark:text-amber-300">
                    The sender may be notified when you open this email. This email contains a tracking pixel that reports when and where you opened it.
                  </p>
                </div>
              </div>

              {/* Dummy email content */}
              <div className="space-y-2">
                <p className="text-xs text-slate-400 dark:text-slate-500">From: sender@yourdomain.com</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">To: prospect@gmail.com</p>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-2">
                  Subject: Quick question about your outreach strategy
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                  Hi [First Name], I wanted to reach out because...
                </p>
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 text-center">
            ↑ This warning banner is visible to every Gmail recipient when open tracking is enabled.
          </p>
        </section>

        {/* Solution */}
        <section className="mb-10" id="solution">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            The Solution — Disable Open Tracking
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            To avoid triggering Gmail's warning banner, disable open tracking on all your active campaigns in 360airo. Instead, monitor engagement through <strong className="text-slate-700 dark:text-slate-300">reply rates</strong> and <strong className="text-slate-700 dark:text-slate-300">click-through rates</strong> — both of which are unaffected by this policy change and are stronger indicators of genuine prospect interest.
          </p>
        </section>

        {/* How to disable */}
        <section className="mb-10" id="how-to-disable">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Disable Open Tracking in 360airo
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these steps for every active campaign in your 360airo account.
          </p>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {["Campaign", "Channel Set Up", "Additional Settings", "Open Tracking → Off"].map((seg, i, arr) => (
                <span key={seg} className="flex items-center gap-1.5">
                  <code className={`text-xs font-mono px-2 py-1 rounded
                    ${i === arr.length - 1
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
            {disableSteps.map((s) => (
              <div key={s.step} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-4 px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                    bg-slate-200 dark:bg-slate-700">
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

        {/* Toggle UI mockup */}
        <section className="mb-10" id="toggle-mockup">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            The Open Tracking Toggle
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            {/* Chrome */}
            <div className="px-4 py-2 flex items-center gap-2
              bg-slate-200 dark:bg-slate-700
              border-b border-slate-300 dark:border-slate-600">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 ml-2">
                360airo — Campaign → Channel Set Up → Additional Settings
              </span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 space-y-4">
              {/* Click tracking - enabled */}
              <div className="flex items-center justify-between p-3 rounded-lg
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <div>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Click Tracking</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Track when recipients click links in your emails</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-green-600 dark:text-green-400 font-medium">Enabled</span>
                  <div className="w-10 h-5 bg-green-500 rounded-full flex items-center justify-end px-0.5 cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full shadow" />
                  </div>
                </div>
              </div>

              {/* Open tracking - disabled */}
              <div className="flex items-center justify-between p-3 rounded-lg
                border border-red-200 dark:border-red-500/30
                bg-red-50 dark:bg-red-500/10">
                <div>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    Open Tracking
                    <span className="text-xs font-bold px-1.5 py-0.5 rounded-full
                      bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400">
                      Disable this
                    </span>
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Track when recipients open your emails using a pixel</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">Disabled</span>
                  <div className="w-10 h-5 bg-slate-300 dark:bg-slate-600 rounded-full flex items-center px-0.5 cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full shadow" />
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-400 dark:text-slate-500">
                ✅ Open Tracking is disabled. Click Tracking and Reply Rate monitoring remain active.
              </p>
            </div>
          </div>
        </section>

        {/* Alternative metrics */}
        <section className="mb-10" id="alternative-metrics">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What to Monitor Instead
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Disabling open tracking does not mean flying blind. These metrics are more reliable indicators of genuine prospect engagement — and none of them require a tracking pixel.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {alternativeMetrics.map((m) => (
              <div key={m.label} className="flex items-start gap-3 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-2xl flex-shrink-0">{m.icon}</span>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{m.label}</p>
                    <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${m.badge}`}>
                      ✓ Safe
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Action checklist */}
        <section className="mb-10" id="action-checklist">
          <div className="p-5 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-3 text-green-700 dark:text-green-200">
              ✅ Action Checklist
            </h3>
            <ul className="space-y-1.5">
              {[
                "Disable Open Tracking on all active campaigns in 360airo.",
                "Disable Open Tracking on all paused campaigns before resuming them.",
                "Switch your success metrics to reply rates and click-through rates.",
                "Do not re-enable Open Tracking for campaigns targeting Gmail or Google Workspace recipients.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-1 text-green-600 dark:text-green-400 font-bold text-xs">✓</span>
                  <p className="text-xs leading-relaxed text-green-700 dark:text-green-200">{item}</p>
                </li>
              ))}
            </ul>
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

  

      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#what-changed",          label: "What Changed?" },
            { href: "#impact",                label: "Impact Overview" },
            { href: "#gmail-banner",          label: "The Gmail Warning Banner" },
            { href: "#solution",              label: "The Solution" },
            { href: "#how-to-disable",        label: "How to Disable Open Tracking" },
            { href: "#toggle-mockup",         label: "The Toggle Interface" },
            { href: "#alternative-metrics",   label: "What to Monitor Instead" },
            { href: "#action-checklist",      label: "✅ Action Checklist" },
           
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-xs block py-0.5 transition-colors
                text-slate-500 dark:text-slate-400
                hover:text-blue-600 dark:hover:text-blue-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}