import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const automationTypes = [
  {
    type: "Full Automation",
    icon: "⚡",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    borderAccent: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    title: "LinkedIn Automations",
    subtitle: "Fully automate your LinkedIn outreach",
    desc: "Run LinkedIn actions hands-free as part of your 360airo sequences. Connection requests, profile views, and follow-up messages are sent automatically on a schedule — no manual intervention required.",
    actions: [
      { icon: "👤", label: "View Profile",            desc: "Automatically view a prospect's LinkedIn profile to increase visibility before sending a connection request." },
      { icon: "🤝", label: "Send Connection Request", desc: "Automatically send a personalised connection request to prospects in your sequence." },
      { icon: "💬", label: "Send Message",            desc: "Automatically send a direct LinkedIn message to 1st-degree connections in your sequence." },
      { icon: "📧", label: "Send InMail",             desc: "Automatically send LinkedIn InMails to prospects you are not yet connected with." },
    ],
    cta: "View Full Automation Guide",
    tag: "Hands-Free",
    tagColor: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
  },
  {
    type: "Semi-Automation",
    icon: "🎯",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    borderAccent: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
    title: "LinkedIn Semi-Automations",
    subtitle: "Task-based semi-automated approach",
    desc: "360airo creates LinkedIn tasks in your to-do list and notifies you when action is needed. You review each task and complete the LinkedIn action manually — giving you full control while eliminating the need to manually track who to contact and when.",
    actions: [
      { icon: "📋", label: "Task Creation",        desc: "360airo auto-generates LinkedIn tasks at the right sequence step and adds them to your task list." },
      { icon: "🔔", label: "Smart Reminders",      desc: "Get notified when a LinkedIn task is due so you never miss a follow-up window." },
      { icon: "✅", label: "One-Click Completion", desc: "Open the prospect's LinkedIn profile directly from the task and mark it done in 360airo after completing." },
      { icon: "📊", label: "Task Tracking",        desc: "Track pending, completed, and skipped LinkedIn tasks across all your campaigns in one view." },
    ],
    cta: "View Semi-Automation Guide",
    tag: "Manual Control",
    tagColor: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
  },
];

const benefits = [
  { icon: "⏱️", title: "Save Hours of Manual Work",    desc: "Replace repetitive LinkedIn tasks with automated or task-driven workflows that run within your 360airo sequences." },
  { icon: "🔗", title: "True Multichannel Sequences",  desc: "Combine LinkedIn actions (views, connects, messages) with cold emails in a single 360airo sequence for coordinated, multi-touchpoint outreach." },
  { icon: "👁️", title: "Increase Prospect Visibility", desc: "Profile views and connection requests sent before your email increases name recognition and response rates." },
  { icon: "📈", title: "Higher Response Rates",        desc: "Prospects who see your LinkedIn profile and receive a connection request are significantly more likely to reply to your cold email." },
  { icon: "🎛️", title: "Flexible Control Level",       desc: "Choose full automation for scale or semi-automation for high-value accounts where personal review is preferred." },
  { icon: "📊", title: "Unified Reporting",            desc: "Track LinkedIn actions, email opens, and reply rates for every prospect in one unified 360airo campaign dashboard." },
];

const comparisonRows = [
  { feature: "Who executes the action",      full: "360airo (automated)",    semi: "You (manually via task)" },
  { feature: "LinkedIn connection requests", full: "✅ Automated",           semi: "✅ Task-prompted" },
  { feature: "Profile views",                full: "✅ Automated",           semi: "✅ Task-prompted" },
  { feature: "Direct messages",              full: "✅ Automated",           semi: "✅ Task-prompted" },
  { feature: "InMails",                      full: "✅ Automated",           semi: "✅ Task-prompted" },
  { feature: "Best for",                     full: "High-volume outreach",   semi: "High-value accounts" },
  { feature: "LinkedIn account safety",      full: "Follow daily limits",    semi: "Fully manual — no risk" },
  { feature: "Personalisation level",        full: "Variable (token-based)", semi: "Full (manual review)" },
];

// ─── AutomationCard ───────────────────────────────────────────────────────────

function AutomationCard({ a }: { a: typeof automationTypes[0] }) {
  return (
    <div className={`rounded-xl overflow-hidden border ${a.borderAccent}`}>
      {/* Header */}
      <div className={`px-5 py-4 ${a.headerBg} border-b ${a.borderAccent}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${a.badge}`}>
              {a.icon}
            </span>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{a.title}</h3>
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full ${a.tagColor}`}>
                  {a.tag}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{a.subtitle}</p>
            </div>
          </div>
          <span className={`text-xs font-semibold px-2 py-1 rounded-lg flex-shrink-0 ${a.badge}`}>
            {a.type}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-4">
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{a.desc}</p>

        {/* Action grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {a.actions.map((action) => (
            <div
              key={action.label}
              className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-800/40"
            >
              <span className="text-base flex-shrink-0">{action.icon}</span>
              <div>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-0.5">
                  {action.label}
                </p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {action.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA — plain button, no redirect */}
        <div
          className={`inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-lg ${
            a.type === "Full Automation"
              ? "bg-blue-600 text-white"
              : "bg-purple-600 text-white"
          }`}
        >
          {a.cta}
          <ChevronRight className="w-3 h-3" />
        </div>
      </div>
    </div>
  );
}

// ─── Page component ───────────────────────────────────────────────────────────

export default function LinkedInOutreachPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb — plain text, no links */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <span>Home</span>
          <span>/</span>
          <span>LinkedIn</span>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">LinkedIn Outreach</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/40 dark:to-blue-800/40 text-2xl">
            💼
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            LinkedIn Outreach
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Use 360airo's LinkedIn integration for full and semi-automated outreach — connect with
          prospects, view profiles, and send messages as part of a coordinated multichannel
          strategy that combines LinkedIn with cold email.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-8" id="overview">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What Are LinkedIn Automations in 360airo?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            LinkedIn automations in 360airo let you streamline your outreach by automating — or
            task-prompting — key LinkedIn actions such as sending connection requests, viewing
            profiles, and messaging prospects. This saves hours of manual work and enhances your
            multichannel outreach by running LinkedIn touches in sync with cold emails and other
            communication channels.
          </p>

          {/* Key insight banner */}
          <div className="flex items-start gap-3 p-4 rounded-xl mb-5 border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10">
            <span className="text-lg flex-shrink-0">💡</span>
            <div>
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-300 mb-1">
                Why LinkedIn + Email Together?
              </p>
              <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
                Prospects who see your LinkedIn profile and receive a connection request before
                your cold email recognise your name — dramatically increasing open rates, reply
                rates, and overall campaign performance compared to email-only outreach.
              </p>
            </div>
          </div>

          {/* Benefits grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40 space-y-1.5"
              >
                <span className="text-xl">{b.icon}</span>
                <p className="text-xs font-bold text-slate-900 dark:text-white">{b.title}</p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Automation types */}
        <section className="mb-10" id="automation-types">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Possible LinkedIn Automations
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo supports two distinct LinkedIn automation approaches. Choose the one that fits
            your outreach volume and control preferences — or use both across different campaigns.
          </p>
          <div className="space-y-4">
            {automationTypes.map((a) => (
              <AutomationCard key={a.type} a={a} />
            ))}
          </div>
        </section>

        {/* Comparison table */}
        <section className="mb-10" id="comparison">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Full Automation vs Semi-Automation
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="grid grid-cols-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
              <div className="px-4 py-3">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Feature</p>
              </div>
              <div className="px-4 py-3 border-l border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">⚡</span>
                  <p className="text-xs font-bold text-blue-700 dark:text-blue-300">Full Automation</p>
                </div>
              </div>
              <div className="px-4 py-3 border-l border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">🎯</span>
                  <p className="text-xs font-bold text-purple-700 dark:text-purple-300">Semi-Automation</p>
                </div>
              </div>
            </div>
            {comparisonRows.map((row, i) => (
              <div
                key={row.feature}
                className={`grid grid-cols-3 border-b border-slate-200 dark:border-slate-700/60 last:border-0 ${
                  i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"
                }`}
              >
                <div className="px-4 py-3">
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">{row.feature}</p>
                </div>
                <div className="px-4 py-3 border-l border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs text-slate-700 dark:text-slate-300">{row.full}</p>
                </div>
                <div className="px-4 py-3 border-l border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs text-slate-700 dark:text-slate-300">{row.semi}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Multichannel sequence flow */}
        <section className="mb-10" id="sequence-flow">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Example Multichannel Sequence in 360airo
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            A typical multichannel outreach sequence combining LinkedIn actions with cold emails looks like this:
          </p>
          <div className="space-y-2">
            {[
              { day: "Day 1",  channel: "LinkedIn", action: "View Profile",            icon: "👤", color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",    note: "Prospect sees your name in notifications" },
              { day: "Day 2",  channel: "LinkedIn", action: "Send Connection Request",  icon: "🤝", color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",    note: "Personalised connection request with intro note" },
              { day: "Day 3",  channel: "Email",    action: "Send Cold Email #1",       icon: "📧", color: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300", note: "Prospect recognises your name from LinkedIn" },
              { day: "Day 5",  channel: "LinkedIn", action: "Send LinkedIn Message",    icon: "💬", color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",    note: "Follow up on the connection or email sent" },
              { day: "Day 7",  channel: "Email",    action: "Send Cold Email #2",       icon: "📧", color: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300", note: "Second email follow-up in the thread" },
              { day: "Day 10", channel: "LinkedIn", action: "Send InMail",              icon: "📨", color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",    note: "Final LinkedIn touchpoint for non-responders" },
            ].map((step, i, arr) => (
              <div key={step.day} className="flex items-start gap-3">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${step.color}`}>
                    {step.icon}
                  </div>
                  {i < arr.length - 1 && (
                    <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 mt-1" />
                  )}
                </div>
                <div className="flex-1 flex items-start justify-between gap-4 pb-1">
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${step.color}`}>
                        {step.day}
                      </span>
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {step.action}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{step.note}</p>
                  </div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded flex-shrink-0 ${step.color}`}>
                    {step.channel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Get started CTA cards — plain divs, no redirects */}
        <section className="mb-10" id="get-started">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Get Started
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Full Automation card */}
            <div className="rounded-xl overflow-hidden border border-blue-200 dark:border-blue-500/30">
              <div className="px-5 py-4 bg-blue-50 dark:bg-blue-500/10 border-b border-blue-200 dark:border-blue-500/30">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">⚡</span>
                  <span className="text-xs font-mono font-bold bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full">
                    Full Automation
                  </span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">LinkedIn Automations</h3>
              </div>
              <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20">
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-3">
                  Set up fully automated LinkedIn actions that run hands-free as part of your 360airo sequences.
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                  Read Full Automation Guide <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Semi-Automation card */}
            <div className="rounded-xl overflow-hidden border border-purple-200 dark:border-purple-500/30">
              <div className="px-5 py-4 bg-purple-50 dark:bg-purple-500/10 border-b border-purple-200 dark:border-purple-500/30">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">🎯</span>
                  <span className="text-xs font-mono font-bold bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded-full">
                    Semi-Automation
                  </span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">LinkedIn Semi-Automations</h3>
              </div>
              <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20">
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-3">
                  Use task-based semi-automation to stay in control of every LinkedIn action while 360airo handles the scheduling.
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-purple-600 dark:text-purple-400">
                  Read Semi-Automation Guide <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>

          </div>
        </section>

        {/* Best practices callout — button only, no redirect */}
        <section className="mb-10" id="best-practices">
          <div className="flex items-start gap-4 p-5 rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10">
            <span className="text-2xl flex-shrink-0">📖</span>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                LinkedIn Outreach Best Practices
              </p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-3">
                Before setting up LinkedIn automations, review the 360airo LinkedIn best practices
                guide — covering daily sending limits, connection request limits, message
                personalisation, and account safety tips to protect your LinkedIn account health.
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-600 text-white">
                Read Best Practices Guide
                <ChevronRight className="w-3 h-3" />
              </div>
            </div>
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
            { href: "#overview",         label: "What Are LinkedIn Automations?" },
            { href: "#automation-types", label: "⚡ Automation Types" },
            { href: "#comparison",       label: "Full vs Semi — Comparison" },
            { href: "#sequence-flow",    label: "📅 Example Sequence Flow" },
            { href: "#get-started",      label: "🚀 Get Started" },
            { href: "#best-practices",   label: "📖 Best Practices" },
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