import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const keyFeatures = [
  {
    num: 1,
    icon: "⚡",
    title: "Power Dialer",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    borderColor: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    desc: "A focused dialing mode that helps sales reps quickly work through their daily assigned cold calls without distraction. The Power Dialer automatically queues up the next prospect as soon as the current call ends — keeping your team in a flow state and maximising the number of dials completed per session.",
    useCases: [
      "High-volume cold calling campaigns where speed matters",
      "Sales reps working through a daily task list assigned by a manager",
      "Teams that want to minimise time between calls and maximise connect rates",
    ],
  },
  {
    num: 2,
    icon: "📝",
    title: "Campaign Call Script",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    borderColor: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
    desc: "Attach a call script to any calling campaign in 360airo. The script is displayed on-screen during the call so your reps always have the right talking points, objection handlers, and pitch structure in front of them — without needing to memorise anything.",
    useCases: [
      "Onboarding new sales reps who need structured guidance",
      "Running A/B tests on different pitch angles across campaigns",
      "Ensuring brand-consistent messaging across your entire calling team",
    ],
  },
  {
    num: 3,
    icon: "📲",
    title: "Call Forwarding",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    borderColor: "border-green-200 dark:border-green-500/30",
    headerBg: "bg-green-50 dark:bg-green-500/10",
    desc: "Seamlessly redirect incoming calls to any mobile number of your choice. When prospects call back after receiving a voicemail or missed call, 360airo forwards the call to your phone so you never miss a callback — even when you are away from your desk.",
    useCases: [
      "Reps who work remotely or travel frequently",
      "After-hours callback coverage",
      "Team leads who want calls routed to the right person automatically",
    ],
  },
  {
    num: 4,
    icon: "🪪",
    title: "Personalised Caller ID",
    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
    borderColor: "border-orange-200 dark:border-orange-500/30",
    headerBg: "bg-orange-50 dark:bg-orange-500/10",
    desc: "Display a personalised calling number to prospects instead of the 360airo app dialer number. Use a local number that matches the prospect's area code to increase answer rates, or display your business number to build brand recognition.",
    useCases: [
      "Increasing answer rates by displaying a local number",
      "Maintaining a consistent business identity across outbound calls",
      "Running geo-targeted calling campaigns with region-specific numbers",
    ],
  },
  {
    num: 5,
    icon: "🎙️",
    title: "Call Recording",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    borderColor: "border-red-200 dark:border-red-500/30",
    headerBg: "bg-red-50 dark:bg-red-500/10",
    desc: "Record all calls made through 360airo automatically. Recordings are stored and accessible from the campaign dashboard for self-review, quality assurance, and manager coaching. Listen back to calls to identify what is working and where to improve.",
    useCases: [
      "Sales coaching and performance review sessions",
      "Dispute resolution and compliance documentation",
      "Identifying winning call patterns and objection-handling techniques",
    ],
  },
  {
    num: 6,
    icon: "📊",
    title: "Call Sentiment",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    borderColor: "border-teal-200 dark:border-teal-500/30",
    headerBg: "bg-teal-50 dark:bg-teal-500/10",
    desc: "Categorise call dispositions with tagged sentiment labels — positive, neutral, or negative. Over time, call sentiment data builds a clear picture of how your calling campaigns are performing and where prospects are dropping off in the conversation.",
    useCases: [
      "Tracking the health of a calling campaign over time",
      "Identifying which prospect segments respond positively to outreach",
      "Generating sentiment reports for sales managers and team leads",
    ],
  },
  {
    num: 7,
    icon: "🎧",
    title: "Listen, Barge-in & Whisper",
    badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    borderColor: "border-indigo-200 dark:border-indigo-500/30",
    headerBg: "bg-indigo-50 dark:bg-indigo-500/10",
    desc: "Manage call quality in real time with three supervision modes: Listen silently to a live call without anyone knowing, Whisper coaching tips to your rep that only they can hear, or Barge-in and join the call directly to handle objections or close a deal.",
    modes: [
      { label: "Listen",   icon: "👂", desc: "Silently monitor a live call. Neither the rep nor the prospect hears you." },
      { label: "Whisper",  icon: "🤫", desc: "Speak to your rep during the call. Only your rep hears you — the prospect does not." },
      { label: "Barge-in", icon: "🔊", desc: "Join the call as a participant. All three parties can hear each other." },
    ],
    useCases: [
      "Real-time coaching for new or underperforming reps",
      "Stepping in to handle a tough objection or close a high-value deal",
      "Quality assurance monitoring across your calling team",
    ],
  },
  {
    num: 8,
    icon: "🗂️",
    title: "Call Task Manager",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    borderColor: "border-amber-200 dark:border-amber-500/30",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    desc: "Manage and supervise all calling tasks from a centralised task manager in 360airo. Get timely reminders for upcoming calls, snooze tasks you are not ready for, or reschedule calls to a better time — all without losing track of any prospect.",
    useCases: [
      "Sales managers overseeing a team's daily calling workload",
      "Reps who need structured reminders to follow up on callbacks",
      "Campaigns with a mix of cold calls and scheduled follow-up calls",
    ],
  },
];

const setupLinks = [
  {
    icon: "⚙️",
    title: "Calling Setup",
    desc: "Configure your calling number, caller ID, and account settings in 360airo before making your first call.",
    href: "/docs/calling/calling-number-setup",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    step: "Start here",
  },
  {
    icon: "📞",
    title: "Making Calls Through 360airo",
    desc: "Step-by-step guide to making calls from the 360airo platform using the Chrome Extension Power Dialer.",
    href: "/docs/calling/making-calls",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    step: "Then this",
  },
  {
    icon: "🎛️",
    title: "Other Calling Functionalities",
    desc: "Deep-dive guides for call recording, sentiment tagging, call forwarding, Listen/Whisper/Barge-in, and the Call Task Manager.",
    href: "/docs/calling/other-calling-functionalities",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    step: "Advanced",
  },
  {
    icon: "❓",
    title: "Calling FAQs",
    desc: "Answers to the most common questions about 360airo calling — number types, recording consent, supported countries, and more.",
    href: "/docs/calling/calling-faqs",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    step: "Reference",
  },
];

const relatedLinks = [
  { label: "Calling Setup",                               href: "/docs/calling/calling-number-setup" },
  { label: "Making Calls Through 360airo",                href: "/docs/calling/making-calls" },
  { label: "Other Calling Functionalities",               href: "/docs/calling/other-calling-functionalities" },
  { label: "Calling FAQs",                                href: "/docs/calling/calling-faqs" },
  { label: "LinkedIn Semi-Automation — Co-Pilot Guide",   href: "/docs/linkedin/linkedin-semi-automations" },
];

// ─── Page component ───────────────────────────────────────────────────────────

export default function CallingPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/calling" className="hover:text-blue-500 dark:hover:text-blue-400">Calling</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Overview</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-200
            dark:from-blue-900/40 dark:to-indigo-800/40 text-2xl">
            📞
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Calling
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Make calls directly from 360airo using the Power Dialer Chrome Extension. Manage call scripts, recordings, sentiment, and real-time coaching — all integrated into your multichannel outreach campaigns.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Intro */}
        <section className="mb-8" id="intro">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            360airo provides a fully integrated calling feature that lets your team connect with prospects directly from the platform — no separate dialer or CRM required. Using the 360airo Chrome Extension, sales reps can power through their daily call lists, follow scripts, record every conversation, and get real-time manager coaching — all within the same multichannel campaign workflow used for email and LinkedIn outreach.
          </p>

          {/* Extension CTA */}
          <div className="flex items-start gap-4 p-5 rounded-xl mb-5
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-2xl flex-shrink-0">🧩</span>
            <div className="flex-1">
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300 mb-1">
                360airo Chrome Extension Required
              </p>
              <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300 mb-3">
                All calling features in 360airo are powered by the Chrome Extension. Install it first before setting up your calling number or making your first call.
              </p>
              <Link
                href="https://chromewebstore.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all
                  bg-blue-600 hover:bg-blue-700 text-white"
              >
                Install 360airo Chrome Extension
                <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Feature pill row */}
          <div className="flex flex-wrap gap-2">
            {[
              { label: "Power Dialer",       icon: "⚡" },
              { label: "Call Scripts",       icon: "📝" },
              { label: "Call Forwarding",    icon: "📲" },
              { label: "Caller ID",          icon: "🪪" },
              { label: "Call Recording",     icon: "🎙️" },
              { label: "Call Sentiment",     icon: "📊" },
              { label: "Listen / Whisper / Barge-in", icon: "🎧" },
              { label: "Task Manager",       icon: "🗂️" },
            ].map((pill) => (
              <span key={pill.label}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold
                  bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300
                  border border-slate-200 dark:border-slate-700">
                {pill.icon} {pill.label}
              </span>
            ))}
          </div>
        </section>

        {/* Key Features */}
        <section className="mb-10" id="key-features">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Key Features
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo's calling suite includes eight features designed to improve dial rates, call quality, and team performance.
          </p>
          <div className="space-y-4">
            {keyFeatures.map((feat) => (
              <div key={feat.num}
                className={`rounded-xl overflow-hidden border ${feat.borderColor}`}>
                {/* Header */}
                <div className={`flex items-center gap-4 px-5 py-4 ${feat.headerBg} border-b ${feat.borderColor}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${feat.badge}`}>
                    {feat.icon}
                  </div>
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      {String(feat.num).padStart(2, "0")}
                    </span>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">{feat.title}</h3>
                  </div>
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${feat.badge}`}>
                    Feature
                  </span>
                </div>

                {/* Body */}
                <div className="px-5 py-5 bg-slate-50 dark:bg-slate-800/20 space-y-4">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{feat.desc}</p>

                  {/* Listen/Barge/Whisper mode cards */}
                  {"modes" in feat && feat.modes && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {feat.modes.map((mode) => (
                        <div key={mode.label}
                          className="flex items-start gap-2.5 p-3 rounded-lg
                            border border-indigo-200 dark:border-indigo-500/30
                            bg-white dark:bg-slate-800/40">
                          <span className="text-base flex-shrink-0">{mode.icon}</span>
                          <div>
                            <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-0.5">
                              {mode.label}
                            </p>
                            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                              {mode.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Use cases */}
                  {"useCases" in feat && feat.useCases && (
                    <div>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
                        Best Used For
                      </p>
                      <ul className="space-y-1.5">
                        {feat.useCases.map((uc, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className={`flex-shrink-0 mt-0.5 w-4 h-4 rounded-full text-xs font-bold
                              flex items-center justify-center ${feat.badge}`}>
                              ✓
                            </span>
                            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{uc}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Setup Guides */}
        <section className="mb-10" id="setup-guides">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Get Started with Calling
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            To set up calls for your multichannel outreach, follow the guides below in order.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {setupLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60
                  hover:border-blue-400/30 dark:hover:border-blue-500/30 transition-all"
              >
                {/* Card header */}
                <div className="flex items-center gap-3 px-4 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0 ${link.badge}`}>
                    {link.icon}
                  </span>
                  <div className="flex items-center gap-2 flex-1">
                    <p className="text-xs font-bold text-slate-900 dark:text-white
                      group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {link.title}
                    </p>
                    <span className={`ml-auto text-xs font-mono font-bold px-2 py-0.5 rounded flex-shrink-0 ${link.badge}`}>
                      {link.step}
                    </span>
                  </div>
                </div>
                {/* Card body */}
                <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/20 flex items-center justify-between gap-3">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{link.desc}</p>
                  <ChevronRight className="w-4 h-4 flex-shrink-0 text-slate-400 dark:text-slate-600
                    group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Calling in multichannel context */}
        <section className="mb-10" id="multichannel">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Calling in a Multichannel Campaign
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            Calling works best as part of a coordinated multichannel sequence — not in isolation. Here is an example of how to integrate call steps into a 360airo drip campaign alongside email and LinkedIn:
          </p>

          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60 mb-4">
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Example Multichannel Sequence
              </p>
            </div>
            <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-2">
              {[
                { day: "Day 1",  action: "Send cold email",                      channel: "Email",    icon: "📧", color: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300" },
                { day: "Day 2",  action: "LinkedIn profile view",                channel: "LinkedIn", icon: "👤", color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" },
                { day: "Day 3",  action: "LinkedIn connection request",          channel: "LinkedIn", icon: "🤝", color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" },
                { day: "Day 5",  action: "Follow-up email",                      channel: "Email",    icon: "📧", color: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300" },
                { day: "Day 7",  action: "Call task (Power Dialer)",             channel: "Call",     icon: "📞", color: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300" },
                { day: "Day 10", action: "LinkedIn message (if connected)",      channel: "LinkedIn", icon: "💬", color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" },
                { day: "Day 12", action: "Final follow-up email",                channel: "Email",    icon: "📧", color: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300" },
              ].map((step, i, arr) => (
                <div key={step.day} className="flex items-start gap-3">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm ${step.color}`}>
                      {step.icon}
                    </div>
                    {i < arr.length - 1 && (
                      <div className="w-px h-4 bg-slate-200 dark:bg-slate-700 mt-1" />
                    )}
                  </div>
                  <div className="flex items-center justify-between flex-1 pb-1 gap-4">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-mono font-bold px-1.5 py-0.5 rounded ${step.color}`}>
                        {step.day}
                      </span>
                      <p className="text-xs text-slate-700 dark:text-slate-300">{step.action}</p>
                    </div>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded flex-shrink-0 ${step.color}`}>
                      {step.channel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-lg flex-shrink-0">💡</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Placing a call step after initial email and LinkedIn touchpoints means prospects have already seen your name before you dial. This significantly increases answer rates and reduces the friction of a cold call — the prospect is no longer a complete stranger.
            </p>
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
          <Link href="/docs/linkedin/linkedin-best-practices"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← LinkedIn Best Practices
          </Link>
          <Link href="/docs/calling/calling-number-setup"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Calling Setup <ChevronRight className="w-4 h-4" />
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
        <ul className="space-y-2">
          {[
            { href: "#intro",         label: "Overview" },
            { href: "#key-features",  label: "📞 Key Features (8)" },
            { href: "#setup-guides",  label: "⚙️ Get Started" },
            { href: "#multichannel",  label: "🔗 In a Multichannel Campaign" },
            { href: "#related",       label: "Related Articles" },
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

        {/* Feature quick-list in sidebar */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Features
          </p>
          <ul className="space-y-1.5">
            {keyFeatures.map((f) => (
              <li key={f.num}>
                <a href="#key-features"
                  className="flex items-center gap-2 text-xs py-0.5 transition-colors
                    text-slate-500 dark:text-slate-400
                    hover:text-blue-600 dark:hover:text-blue-400">
                  <span>{f.icon}</span>
                  <span>{f.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}