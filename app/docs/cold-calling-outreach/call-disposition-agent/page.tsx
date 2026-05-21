import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const dispositionGroups = [
  {
    id: "positive",
    icon: "✅",
    title: "Positive",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    borderColor: "border-green-200 dark:border-green-500/30",
    headerBg: "bg-green-50 dark:bg-green-500/10",
    campaignBehaviour: "Campaign pauses for this prospect — interested leads don't need continued outreach.",
    dispositions: [
      "Connected: Interested — Demo Set",
      "Connected: Interested — Meeting Set",
      "Connected: Interested — Send Info",
      "Connected: Callback Requested",
      "Connected: Referred to Someone Else",
      "Connected: Speak to Sales Qualified",
    ],
  },
  {
    id: "follow-up",
    icon: "🔄",
    title: "Follow Up Needed",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    borderColor: "border-amber-200 dark:border-amber-500/30",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    campaignBehaviour: "Campaign continues for this prospect — scheduled follow-ups remain active.",
    dispositions: [
      "No Answer — No Message",
      "Voicemail Left",
      "Gatekeeper — Information Passed",
      "Call Failed / Technical Error",
    ],
  },
  {
    id: "negative",
    icon: "🚫",
    title: "Negative",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    borderColor: "border-red-200 dark:border-red-500/30",
    headerBg: "bg-red-50 dark:bg-red-500/10",
    campaignBehaviour: "Campaign pauses for this prospect — uninterested or invalid contacts are removed from outreach.",
    dispositions: [
      "Connected: Not Interested — General Objection",
      "Connected: Not Interested — No Budget",
      "Connected: Not Interested — No Need / Bad Fit",
      "Connected: Not Interested — Not Decision Maker",
      "Connected: Not Interested — Timing Issues",
      "Connected: Not Interested — Using Competitor",
      "Connected: Do Not Call Request",
      "Connected: Hung Up / Refused to Talk",
      "Connected: Wrong Number",
      "Gatekeeper — Access Denied",
    ],
  },
];

const totalDispositions = dispositionGroups.reduce((acc, g) => acc + g.dispositions.length, 0);

const assignmentMethods = [
  {
    icon: "🧩",
    title: "Via the 360airo Chrome Extension",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    borderColor: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    desc: "When you complete a call through the Power Dialer in the 360airo Chrome Extension, the extension automatically prompts you to select a disposition before you can move to the next prospect.",
    steps: [
      "Complete the call through the 360airo Chrome Extension Power Dialer",
      "The extension displays the disposition selector immediately after the call ends",
      "Select the appropriate disposition from the list",
      "The disposition is saved and the campaign behaviour (pause or continue) is applied automatically",
    ],
    note: "Selecting a disposition is mandatory — you cannot proceed to the next call task without assigning one.",
    noteType: "warning" as const,
  },
  {
    icon: "👤",
    title: "Via the Prospect Pop-out",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    borderColor: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
    desc: "When making a call from a prospect's pop-out panel in 360airo, the disposition selector appears inline within the pop-out after the call ends.",
    steps: [
      "Open a prospect's pop-out panel from anywhere in 360airo",
      "Initiate and complete the call from the pop-out dialer",
      "The disposition selector appears in the pop-out after the call ends",
      "Choose the appropriate disposition to log the call outcome",
    ],
    note: "Dispositions assigned via the prospect pop-out are recorded in the same way as extension dispositions and trigger the same campaign behaviour.",
    noteType: "info" as const,
  },
];

const campaignBehaviours = [
  {
    icon: "⏸️",
    title: "Positive Dispositions",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    behaviour: "Campaign PAUSES for this prospect",
    reason: "The prospect has shown interest. Continued automated outreach would be inappropriate — a human follow-up is now required.",
  },
  {
    icon: "▶️",
    title: "Follow Up Needed",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    behaviour: "Campaign CONTINUES for this prospect",
    reason: "The call was inconclusive. The prospect has not been reached or has not responded — scheduled follow-up steps remain active.",
  },
  {
    icon: "⏹️",
    title: "Negative Dispositions",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    behaviour: "Campaign PAUSES for this prospect",
    reason: "The prospect is not interested, invalid, or has requested no further contact. Continued outreach would damage sender reputation and violate compliance.",
  },
];

const faqs = [
  {
    q: "Can I create custom call dispositions?",
    a: "No. Call dispositions in 360airo are predefined and cannot be edited or customised. You cannot add new dispositions or rename existing ones. The full list of available dispositions covers the most common calling outcomes across B2B sales campaigns.",
  },
  {
    q: "Where can I assign call dispositions?",
    a: "You can assign dispositions in two places: via the 360airo Chrome Extension when executing call tasks through the Power Dialer, or via the prospect pop-out panel when making a call directly from a prospect's record.",
  },
  {
    q: "What happens when I assign a positive or negative disposition?",
    a: "The campaign automatically pauses for that prospect to prevent further automated outreach. Positive prospects are paused because they need a human follow-up, not continued automation. Negative prospects are paused because they are either uninterested or unsuitable for continued contact.",
  },
  {
    q: 'Do "Follow Up Needed" dispositions pause campaigns?',
    a: "No. Only positive and negative dispositions pause the campaign for a prospect. Follow Up Needed dispositions allow the campaign to continue so that scheduled follow-up steps (additional calls, emails, or LinkedIn messages) are still delivered.",
  },
  {
    q: "Can I view disposition analytics?",
    a: "Yes. Disposition reports are available in the Reports section of 360airo. Navigate to Reports → Call Reports → Call Disposition to see a full breakdown of call outcomes by disposition type, campaign, rep, and time period.",
  },
  {
    q: "Can I change a disposition after assigning it?",
    a: "Yes, but only within the first 5 minutes after assigning it. After that, the disposition is locked and cannot be updated. Make sure to select the correct disposition before moving to the next call.",
  },
];

const relatedLinks = [
  { label: "Call Recording",               href: "/docs/calling/call-recording" },
  { label: "Calling FAQs",                 href: "/docs/calling/calling-faqs" },
  { label: "Making Calls Through 360airo", href: "/docs/calling/making-calls" },
  { label: "Other Calling Functionalities", href: "/docs/calling/other-calling-functionalities" },
];

// ─── Page component ───────────────────────────────────────────────────────────

export default function CallDispositionAgentPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/calling" className="hover:text-blue-500 dark:hover:text-blue-400">Calling</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Call Disposition Agent</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-amber-100 to-orange-200
            dark:from-amber-900/40 dark:to-orange-800/40 text-2xl">
            🎯
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Call Disposition Agent
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Call dispositions in 360airo help you categorise and track the outcomes of every cold call. They provide standardised labels to record what happened during each call — enabling better follow-up planning, automated campaign behaviour, and performance analysis.
        </p>
        <div className="flex items-center gap-2 text-xs mb-3 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        {/* Plan badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold mb-8
          bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300
          border border-green-200 dark:border-green-500/30">
          ✅ Available on all Sales Engagement plans
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview stats */}
        <section className="mb-10" id="overview">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-5">
            Every call you make in 360airo requires a disposition before you can move on. Dispositions are mandatory — they ensure every call outcome is logged, campaign behaviour is triggered correctly, and your reports accurately reflect the health of your calling campaigns.
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            {dispositionGroups.map((g) => (
              <div key={g.id}
                className={`p-4 rounded-xl text-center border ${g.borderColor} ${g.headerBg}`}>
                <span className="text-2xl block mb-1">{g.icon}</span>
                <p className={`text-2xl font-bold mb-0.5
                  ${g.id === "positive" ? "text-green-700 dark:text-green-300" :
                    g.id === "follow-up" ? "text-amber-700 dark:text-amber-300" :
                    "text-red-700 dark:text-red-300"}`}>
                  {g.dispositions.length}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{g.title}</p>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="flex items-center gap-3 p-4 rounded-xl
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-xl">🎯</span>
            <p className="text-sm font-bold text-amber-700 dark:text-amber-300">
              {totalDispositions} predefined dispositions across 3 outcome categories
            </p>
          </div>
        </section>

        {/* Available dispositions */}
        <section className="mb-10" id="dispositions">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Available Call Dispositions
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            All dispositions are predefined by 360airo and cover the full range of cold calling outcomes. They cannot be edited or customised.
          </p>
          <div className="space-y-4">
            {dispositionGroups.map((group) => (
              <div key={group.id}
                className={`rounded-xl overflow-hidden border ${group.borderColor}`}>
                {/* Group header */}
                <div className={`flex items-center justify-between px-5 py-3 ${group.headerBg}
                  border-b ${group.borderColor}`}>
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{group.icon}</span>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">{group.title}</h3>
                  </div>
                  <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${group.badge}`}>
                    {group.dispositions.length} dispositions
                  </span>
                </div>

                {/* Campaign behaviour */}
                <div className={`px-5 py-2.5 border-b ${group.borderColor}
                  ${group.id === "positive" ? "bg-green-50/60 dark:bg-green-500/5" :
                    group.id === "follow-up" ? "bg-amber-50/60 dark:bg-amber-500/5" :
                    "bg-red-50/60 dark:bg-red-500/5"}`}>
                  <p className={`text-xs font-medium
                    ${group.id === "positive" ? "text-green-700 dark:text-green-300" :
                      group.id === "follow-up" ? "text-amber-700 dark:text-amber-300" :
                      "text-red-700 dark:text-red-300"}`}>
                    📌 Campaign behaviour: {group.campaignBehaviour}
                  </p>
                </div>

                {/* Disposition list */}
                <div className="p-4 bg-slate-50 dark:bg-slate-800/20">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {group.dispositions.map((d) => (
                      <div key={d}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg
                          border border-slate-200 dark:border-slate-700/60
                          bg-white dark:bg-slate-800/40">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center
                          text-xs flex-shrink-0 ${group.badge}`}>
                          {group.id === "positive" ? "✓" : group.id === "follow-up" ? "→" : "✕"}
                        </span>
                        <span className="text-xs font-medium text-slate-700 dark:text-slate-300 leading-tight">
                          {d}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Campaign behaviour */}
        <section className="mb-10" id="campaign-behaviour">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Campaign Behaviour Based on Dispositions
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo automatically adjusts campaign behaviour for each prospect based on the disposition you assign. This ensures interested leads receive human follow-up, not continued automation, and uninterested contacts are removed from the sequence immediately.
          </p>
          <div className="space-y-3">
            {campaignBehaviours.map((item) => (
              <div key={item.title}
                className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${item.badge}`}>
                  {item.icon}
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1 flex-wrap">
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{item.title}</p>
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${item.badge}`}>
                      {item.behaviour}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Assigning dispositions */}
        <section className="mb-10" id="assigning">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Assigning Call Dispositions
          </h2>
          <p className="text-sm mb-2 text-slate-500 dark:text-slate-400">
            Dispositions are automatically prompted whenever you complete a call in 360airo. Assigning a disposition is mandatory — you cannot proceed without selecting one.
          </p>

          {/* Mandatory note */}
          <div className="flex items-start gap-2 p-3 rounded-xl mb-5
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              <strong>Dispositions are mandatory.</strong> Every call in 360airo requires a disposition before you can move to the next call task or close the call session. This ensures no call outcome is left unrecorded.
            </p>
          </div>

          <div className="space-y-4">
            {assignmentMethods.map((method) => (
              <div key={method.title}
                className={`rounded-xl overflow-hidden border ${method.borderColor}`}>
                {/* Header */}
                <div className={`flex items-center gap-3 px-5 py-3 ${method.headerBg}
                  border-b ${method.borderColor}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0 ${method.badge}`}>
                    {method.icon}
                  </span>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{method.title}</h3>
                </div>
                {/* Body */}
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{method.desc}</p>
                  <ul className="space-y-1.5">
                    {method.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className={`flex-shrink-0 mt-0.5 w-4 h-4 rounded-full text-xs font-bold
                          flex items-center justify-center ${method.badge}`}>
                          {i + 1}
                        </span>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{step}</p>
                      </li>
                    ))}
                  </ul>
                  <div className={`flex items-start gap-2 p-3 rounded-lg border
                    ${method.noteType === "warning"
                      ? "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10"
                      : "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10"}`}>
                    <span className="text-sm flex-shrink-0">
                      {method.noteType === "warning" ? "⚠️" : "💡"}
                    </span>
                    <p className={`text-xs leading-relaxed
                      ${method.noteType === "warning"
                        ? "text-amber-700 dark:text-amber-300"
                        : "text-blue-700 dark:text-blue-300"}`}>
                      {method.note}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Viewing reports */}
        <section className="mb-10" id="reports">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Viewing Disposition Reports
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Access call disposition analytics through the Reports section in 360airo to understand the outcomes of your calling campaigns over time.
          </p>

          {/* Nav path */}
          <div className="flex flex-wrap items-center gap-1.5 mb-5">
            {["Reports", "Call Reports", "Call Disposition"].map((seg, i, arr) => (
              <span key={seg} className="flex items-center gap-1.5">
                <code className={`text-xs font-mono px-2 py-1 rounded
                  ${i === arr.length - 1
                    ? "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold"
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

          {/* Report steps */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60 mb-4">
            {[
              { num: 1, icon: "📊", text: "Navigate to the Reports section in the 360airo left sidebar." },
              { num: 2, icon: "📞", text: "Select Call Reports from the report type menu." },
              { num: 3, icon: "🎯", text: "Click Call Disposition to open the disposition analytics view." },
              { num: 4, icon: "📈", text: "View detailed statistics broken down by disposition type, campaign, assigned rep, and date range." },
            ].map((step, i) => (
              <div key={step.num}
                className={`flex items-start gap-4 px-5 py-4
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < 3 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}>
                <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center
                  bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300
                  text-xs font-mono font-bold">
                  {step.num}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-lg flex-shrink-0">{step.icon}</span>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{step.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* What you can see */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[
              { icon: "📊", title: "Disposition Breakdown",   desc: "See how many calls resulted in each disposition type across any campaign or date range" },
              { icon: "👤", title: "Rep Performance",         desc: "Compare disposition outcomes across team members to identify top performers" },
              { icon: "📅", title: "Trend Over Time",         desc: "Track how positive, follow-up, and negative outcomes change across your campaign timeline" },
            ].map((item) => (
              <div key={item.title}
                className="flex items-start gap-2.5 p-3 rounded-lg
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                <span className="text-base flex-shrink-0">{item.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-0.5">{item.title}</p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10" id="faq">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
                <div className="flex items-start gap-3 px-5 py-4
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <span className="text-base flex-shrink-0 mt-0.5">❓</span>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{faq.q}</p>
                </div>
                <div className="flex items-start gap-3 px-5 py-4
                  bg-slate-50 dark:bg-slate-800/20">
                  <span className="text-base flex-shrink-0 mt-0.5">💬</span>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{faq.a}</p>
                </div>
              </div>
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
                  hover:border-amber-400/30 dark:hover:border-amber-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-amber-600 dark:group-hover:text-amber-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-amber-600 dark:group-hover:text-amber-400" />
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
          <Link href="/docs/calling/call-recording"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Call Recording
          </Link>
          <Link href="/docs/calling/calling-faqs"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Calling FAQs <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",            label: "Overview" },
            { href: "#dispositions",        label: "🎯 Available Dispositions" },
            { href: "#campaign-behaviour",  label: "📌 Campaign Behaviour" },
            { href: "#assigning",           label: "✍️ Assigning Dispositions" },
            { href: "#reports",             label: "📊 Viewing Reports" },
            { href: "#faq",                 label: "❓ FAQs (6)" },
            { href: "#related",             label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-amber-600 dark:hover:text-amber-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Disposition category quick reference */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Disposition Categories
          </p>
          <div className="space-y-2">
            {dispositionGroups.map((g) => (
              <a key={g.id} href="#dispositions"
                className="flex items-center justify-between p-2 rounded-lg transition-colors
                  hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">{g.icon}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{g.title}</span>
                </div>
                <span className={`text-xs font-mono font-bold px-1.5 py-0.5 rounded ${g.badge}`}>
                  {g.dispositions.length}
                </span>
              </a>
            ))}
          </div>

          {/* Total */}
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between px-2 py-1.5 rounded-lg
              bg-amber-50 dark:bg-amber-500/10
              border border-amber-200 dark:border-amber-500/30">
              <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">Total</span>
              <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300">
                {totalDispositions} dispositions
              </span>
            </div>
          </div>
        </div>

        {/* Plan badge in sidebar */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="p-3 rounded-lg border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <p className="text-xs font-bold text-green-700 dark:text-green-300 mb-0.5">Plan Availability</p>
            <p className="text-xs text-green-700 dark:text-green-300">
              Available on all Sales Engagement plans
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}