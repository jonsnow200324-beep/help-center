import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const listenWhisperBargeModes = [
  {
    icon: "👂",
    title: "Listen",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    borderColor: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    who: "Admin or team member",
    whoHears: "Admin hears everything. Rep and prospect hear nothing extra.",
    desc: "Silently monitor any live call being made by a team member in 360airo. Neither the rep placing the call nor the prospect they are speaking with is aware that anyone is listening. Use this for passive quality assurance and performance monitoring without interrupting the conversation.",
    useCases: [
      "Quality assurance monitoring across your calling team",
      "Evaluating new hires during their first cold calling sessions",
      "Managers reviewing call quality without interrupting the rep's flow",
    ],
  },
  {
    icon: "🤫",
    title: "Whisper",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    borderColor: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
    who: "Admin or team member",
    whoHears: "Rep hears the whisper. Prospect does not.",
    desc: "Provide real-time coaching and guidance to the rep on a live call without the prospect hearing a word. The rep can hear your tips, objection handlers, or suggested responses and adjust their pitch mid-call — making it feel natural to the prospect.",
    useCases: [
      "Coaching new reps through difficult objections in real time",
      "Feeding the rep a specific data point or offer that may close the deal",
      "Guiding reps through an unfamiliar use case or technical question",
    ],
  },
  {
    icon: "🔊",
    title: "Barge-in",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    borderColor: "border-green-200 dark:border-green-500/30",
    headerBg: "bg-green-50 dark:bg-green-500/10",
    who: "Admin or team member",
    whoHears: "All three parties — admin, rep, and prospect — hear each other.",
    desc: "Join a live call as an active participant. All three parties — the admin, the rep, and the prospect — can hear each other. Use barge-in when a conversation needs direct escalation, when a senior voice can close the deal, or when the rep needs immediate hands-on support.",
    useCases: [
      "Stepping in to handle a tough objection the rep cannot overcome",
      "Bringing a senior closer or subject matter expert into a high-value call",
      "Taking over the call from a struggling rep without hanging up and calling back",
    ],
  },
];

const howToAccessSteps = [
  { step: "Settings",      desc: "Open 360airo and navigate to the main Settings panel" },
  { step: "Team Settings", desc: "Under Settings, click Team Settings" },
  { step: "User Management", desc: "Navigate to User Management to see a list of all team members" },
  { step: "Click the Icons", desc: "Next to any team member who is on an active call, click the 👂 Listen, 🤫 Whisper, or 🔊 Barge-in icon to activate the respective mode" },
];

const recordingSteps = [
  {
    num: 1,
    icon: "🧩",
    desc: "Open the 360airo Chrome Extension from your browser toolbar by clicking the extension icon.",
  },
  {
    num: 2,
    icon: "☰",
    desc: 'Click the hamburger menu icon (☰) in the top-right corner of the extension panel to open the extension settings.',
  },
  {
    num: 3,
    icon: "🔧",
    desc: 'Click "Enable Devices" from the settings menu.',
  },
  {
    num: 4,
    icon: "🎙️",
    desc: 'Toggle on "Enable Recording" to activate call recording for all calls made through this browser session.',
  },
];

const recordingBenefits = [
  { icon: "🎓", title: "Sales Coaching",         desc: "Review recordings with reps to identify what is working and where to improve pitch, tone, and objection handling." },
  { icon: "📋", title: "Quality Assurance",       desc: "Managers can audit calls for compliance, messaging consistency, and customer experience quality." },
  { icon: "🔍", title: "Pattern Recognition",     desc: "Identify winning call patterns — what top performers say, how they structure the conversation, and what closes deals." },
  { icon: "⚖️", title: "Dispute Resolution",      desc: "Recordings serve as an accurate reference in cases of customer disputes or compliance audits." },
  { icon: "📊", title: "Campaign Optimisation",   desc: "Use call recordings alongside sentiment data to understand which campaigns, scripts, and prospect segments perform best." },
  { icon: "🗣️", title: "Onboarding New Reps",     desc: "Let new reps listen to recorded calls from top performers as part of their onboarding and ramp-up process." },
];

const relatedLinks = [
  { label: "Making Calls Through 360airo",              href: "/docs/calling/making-calls" },
  { label: "Calling Setup",                             href: "/docs/calling/calling-number-setup" },
  { label: "Countries with No Calling Restrictions",    href: "/docs/calling/countries-no-restrictions" },
  { label: "Calling FAQs",                              href: "/docs/calling/calling-faqs" },
];

// ─── Page component ───────────────────────────────────────────────────────────

export default function OtherCallingFunctionalitiesPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/calling" className="hover:text-blue-500 dark:hover:text-blue-400">Calling</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Other Calling Functionalities</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-200
            dark:from-indigo-900/40 dark:to-purple-800/40 text-2xl">
            🎧
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Other Calling Functionalities
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Use advanced 360airo calling features — Listen, Whisper, Barge-in, and Call Recording — to enhance team collaboration, real-time coaching, and campaign quality across your cold calling operations.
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
            Building strong customer connections through calls takes more than just dialing — it requires coaching, quality assurance, and the ability to step in when a deal needs support. 360airo's advanced calling features give managers and team leads the tools to monitor live calls, guide reps in real time, and capture every conversation for review and continuous improvement.
          </p>

          {/* Features overview pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { label: "Listen",         icon: "👂", color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" },
              { label: "Whisper",        icon: "🤫", color: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300" },
              { label: "Barge-in",       icon: "🔊", color: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300" },
              { label: "Call Recording", icon: "🎙️", color: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300" },
            ].map((pill) => (
              <span key={pill.label}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${pill.color}`}>
                {pill.icon} {pill.label}
              </span>
            ))}
          </div>
        </section>

        {/* Listen, Whisper & Barge-in */}
        <section className="mb-10" id="listen-whisper-barge">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Listen, Whisper & Barge-in
          </h2>
          <p className="text-sm mb-2 text-slate-500 dark:text-slate-400">
            When a team member is on an active call in 360airo, account admins and other authorised team members can monitor and interact with the call in three different modes.
          </p>

          {/* Who hears what summary table */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60 mb-6">
            <div className="grid grid-cols-3 bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              {["Mode", "Who Can Hear the Admin", "Use When"].map((h) => (
                <div key={h} className="px-4 py-3 border-r border-slate-200 dark:border-slate-700/60 last:border-0">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{h}</p>
                </div>
              ))}
            </div>
            {[
              { mode: "👂 Listen",   who: "Nobody — silent monitoring",          when: "QA audits, passive performance review" },
              { mode: "🤫 Whisper",  who: "Rep only — prospect cannot hear",     when: "Real-time coaching, objection handling" },
              { mode: "🔊 Barge-in", who: "Everyone — rep and prospect both",    when: "Escalation, closing support, takeover" },
            ].map((row, i) => (
              <div key={row.mode}
                className={`grid grid-cols-3 border-b border-slate-200 dark:border-slate-700/60 last:border-0
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                <div className="px-4 py-3 border-r border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{row.mode}</p>
                </div>
                <div className="px-4 py-3 border-r border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs text-slate-600 dark:text-slate-400">{row.who}</p>
                </div>
                <div className="px-4 py-3">
                  <p className="text-xs text-slate-600 dark:text-slate-400">{row.when}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Mode detail cards */}
          <div className="space-y-4">
            {listenWhisperBargeModes.map((mode) => (
              <div key={mode.title}
                className={`rounded-xl overflow-hidden border ${mode.borderColor}`}>
                {/* Header */}
                <div className={`flex items-center gap-4 px-5 py-4 ${mode.headerBg} border-b ${mode.borderColor}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${mode.badge}`}>
                    {mode.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">{mode.title}</h3>
                    <p className={`text-xs mt-0.5 font-medium ${mode.badge.includes("blue") ? "text-blue-600 dark:text-blue-400" : mode.badge.includes("purple") ? "text-purple-600 dark:text-purple-400" : "text-green-600 dark:text-green-400"}`}>
                      Who hears the admin: {mode.whoHears}
                    </p>
                  </div>
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${mode.badge}`}>
                    {mode.who}
                  </span>
                </div>

                {/* Body */}
                <div className="px-5 py-5 bg-slate-50 dark:bg-slate-800/20 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{mode.desc}</p>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
                      Best Used For
                    </p>
                    <ul className="space-y-1.5">
                      {mode.useCases.map((uc, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className={`flex-shrink-0 mt-0.5 w-4 h-4 rounded-full text-xs font-bold
                            flex items-center justify-center ${mode.badge}`}>
                            ✓
                          </span>
                          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{uc}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How to access Listen/Whisper/Barge */}
        <section className="mb-10" id="how-to-access">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Access Listen, Whisper & Barge-in
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            These controls are available to account admins and authorised team members from the User Management panel in 360airo settings — but only when a team member is actively on a call.
          </p>

          {/* Nav path */}
          <div className="flex flex-wrap items-center gap-1.5 mb-5">
            {["Settings", "Team Settings", "User Management", "Click Icons"].map((seg, i, arr) => (
              <span key={seg} className="flex items-center gap-1.5">
                <code className={`text-xs font-mono px-2 py-1 rounded
                  ${i === arr.length - 1
                    ? "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 font-bold"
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

          {/* Step-by-step */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {howToAccessSteps.map((item, i) => (
              <div
                key={item.step}
                className={`flex items-start gap-4 px-5 py-4
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < howToAccessSteps.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
              >
                <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center
                  bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300
                  text-xs font-mono font-bold">
                  {i + 1}
                </div>
                <div>
                  <code className="text-xs font-mono font-bold
                    bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300
                    px-1.5 py-0.5 rounded mb-1 inline-block">
                    {item.step}
                  </code>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Icon reference */}
          <div className="mt-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">
              Icon Reference in User Management
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                { icon: "👂", label: "Listen icon",    color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",     desc: "Click to silently monitor the active call" },
                { icon: "🤫", label: "Whisper icon",   color: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300", desc: "Click to whisper to the rep only" },
                { icon: "🔊", label: "Barge-in icon",  color: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",  desc: "Click to join the call as a participant" },
              ].map((item) => (
                <div key={item.label}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg border
                    border-slate-200 dark:border-slate-700/60
                    bg-white dark:bg-slate-800/40">
                  <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-base ${item.color}`}>
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{item.label}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Admin note */}
          <div className="mt-4 flex items-start gap-2 p-3 rounded-lg border
            border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Listen, Whisper, and Barge-in icons only appear next to team members who are actively on a live call at that moment. If no call is in progress, the icons will not be visible. Only account admins and users with the appropriate team permissions can access these controls.
            </p>
          </div>
        </section>

        {/* Call Recording */}
        <section className="mb-10" id="call-recording">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Call Recording
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo provides the option to record all calls made through the platform. Recordings are stored against each prospect's record and are accessible from the campaign dashboard for coaching, review, and compliance purposes.
          </p>

          {/* How to enable */}
          <div className="rounded-xl overflow-hidden border border-red-200 dark:border-red-500/30 mb-6">
            <div className="px-5 py-3 bg-red-50 dark:bg-red-500/10
              border-b border-red-200 dark:border-red-500/30">
              <div className="flex items-center gap-2">
                <span className="text-base">🎙️</span>
                <p className="text-xs font-semibold text-red-700 dark:text-red-300 uppercase tracking-widest">
                  How to Enable Call Recording
                </p>
              </div>
            </div>
            <div className="bg-red-50/40 dark:bg-red-500/5">
              {/* Nav path */}
              <div className="px-5 pt-4 pb-2 flex flex-wrap items-center gap-1.5">
                {["Open Extension", "Hamburger Menu ☰", "Enable Devices", "Enable Recording"].map((seg, i, arr) => (
                  <span key={seg} className="flex items-center gap-1.5">
                    <code className={`text-xs font-mono px-2 py-1 rounded
                      ${i === arr.length - 1
                        ? "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 font-bold"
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

              {/* Steps */}
              <div className="px-5 pb-5">
                <div className="space-y-2 mt-3">
                  {recordingSteps.map((step, i) => (
                    <div key={step.num}
                      className={`flex items-start gap-4 px-4 py-3 rounded-lg
                        ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-red-50/60 dark:bg-red-500/5"}
                        border border-red-100 dark:border-red-500/20`}>
                      <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center
                        bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300
                        text-xs font-mono font-bold">
                        {step.num}
                      </div>
                      <div className="flex items-center gap-3 flex-1">
                        <span className="text-lg flex-shrink-0">{step.icon}</span>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Legal compliance notice */}
          <div className="flex items-start gap-3 p-4 rounded-xl mb-6
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-lg flex-shrink-0">⚖️</span>
            <div>
              <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 mb-1">
                Legal Compliance — Call Recording Consent
              </p>
              <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
                Call recording laws vary by country and region. In many jurisdictions — including parts of the United States, the European Union, and Australia — you are required by law to inform all parties on a call that the conversation is being recorded before recording begins. It is your responsibility to comply with applicable recording consent laws in the countries where you operate. 360airo records calls at your direction — you are responsible for obtaining any required consent.
              </p>
              <Link href="/docs/calling/countries-no-restrictions"
                className="inline-flex items-center gap-1 mt-2 text-xs font-medium
                  text-amber-700 dark:text-amber-400 hover:underline">
                View countries with no calling restrictions →
              </Link>
            </div>
          </div>

          {/* Recording benefits */}
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">
              Why Record Calls
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {recordingBenefits.map((benefit) => (
                <div key={benefit.title}
                  className="flex items-start gap-3 p-3 rounded-lg
                    border border-slate-200 dark:border-slate-700/60
                    bg-slate-50 dark:bg-slate-800/40">
                  <span className="text-base flex-shrink-0">{benefit.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-0.5">{benefit.title}</p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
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
                  hover:border-indigo-400/30 dark:hover:border-indigo-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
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
          <Link href="/docs/calling/making-calls"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Making Calls Through 360airo
          </Link>
          <Link href="/docs/calling/countries-no-restrictions"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Countries with No Calling Restrictions <ChevronRight className="w-4 h-4" />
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
            { href: "#intro",                label: "Overview" },
            { href: "#listen-whisper-barge", label: "🎧 Listen, Whisper & Barge-in" },
            { href: "#how-to-access",        label: "⚙️ How to Access" },
            { href: "#call-recording",       label: "🎙️ Call Recording" },
            { href: "#related",              label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Quick mode reference in sidebar */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Mode Quick Reference
          </p>
          <div className="space-y-2">
            {[
              { icon: "👂", label: "Listen",    note: "Silent — nobody hears you",          color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" },
              { icon: "🤫", label: "Whisper",   note: "Rep only hears you",                 color: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300" },
              { icon: "🔊", label: "Barge-in",  note: "Everyone hears you",                 color: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300" },
              { icon: "🎙️", label: "Recording", note: "Saved to prospect record",           color: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300" },
            ].map((item) => (
              <div key={item.label}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className={`w-5 h-5 rounded flex items-center justify-center text-xs ${item.color}`}>
                    {item.icon}
                  </span>
                  <p className={`text-xs font-bold ${item.color.includes("blue") ? "text-blue-700 dark:text-blue-300" : item.color.includes("purple") ? "text-purple-700 dark:text-purple-300" : item.color.includes("green") ? "text-green-700 dark:text-green-300" : "text-red-700 dark:text-red-300"}`}>
                    {item.label}
                  </p>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 ml-6">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}