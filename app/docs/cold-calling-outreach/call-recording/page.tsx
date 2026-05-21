import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const howItWorks = [
  {
    icon: "🎙️",
    title: "Automatic Recording",
    desc: "Calls are recorded by default when you make calls through 360airo. No manual action is needed — every call is captured from the moment it connects.",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
  },
  {
    icon: "⚙️",
    title: "Access Settings",
    desc: "Navigate to Settings to enable or disable call recording at any time. Recording can be toggled on or off per phone number in your account.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
  },
  {
    icon: "📂",
    title: "Find Recordings",
    desc: "View all recorded calls in the Calls section of your 360airo dashboard, or access them directly from a prospect's activity timeline.",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
  },
  {
    icon: "▶️",
    title: "Review and Download",
    desc: "Play back any recording directly in the dashboard. Download recordings as audio files for training, coaching, or compliance review.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
  },
];

const accessMethods = [
  {
    icon: "📋",
    title: "From the Tasks Section",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    borderColor: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    path: ["Tasks", "Task History", "Select Calls", "Click a Prospect"],
    steps: [
      "Navigate to Tasks in the 360airo sidebar",
      "Open Task History and filter by the Calls task type",
      "Select a prospect from the list to open their call history",
      "Click on any call entry to play back the recording",
    ],
  },
  {
    icon: "🔍",
    title: "Via Prospect Filters",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    borderColor: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
    path: ["Prospects", "Filter: Has Call Recording", "Open Prospect"],
    steps: [
      "Go to the Prospects section in 360airo",
      'Use the filter panel and select "Has Call Recording" as a filter condition',
      "The list will show only prospects who have at least one recorded call",
      "Open any prospect's record to access their call recordings",
    ],
  },
  {
    icon: "👤",
    title: "From the Prospect Pop-out",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    borderColor: "border-green-200 dark:border-green-500/30",
    headerBg: "bg-green-50 dark:bg-green-500/10",
    path: ["Any Prospect", "Open Pop-out", "Activity Timeline", "Call Recording"],
    steps: [
      "Click on any prospect anywhere in 360airo to open their pop-out panel",
      "Navigate to the Activity Timeline tab in the pop-out",
      "Scroll to any call entry in the timeline",
      "Click the play button to listen to the recording inline",
    ],
  },
];

const faqs = [
  {
    q: "Are calls recorded automatically?",
    a: "Yes. Call recording is enabled by default when making calls through 360airo. Every call is captured without any manual action — unless you have disabled recording in your Phone Numbers settings.",
  },
  {
    q: "Can I disable call recording?",
    a: "Yes. You can turn off call recording at any time from Settings → Phone Numbers. Click the edit icon on the relevant phone number, toggle off Enable Recording, and save. You can re-enable it at any time.",
  },
  {
    q: "How long are recordings stored?",
    a: "Recordings are available for as long as your 360airo subscription is active and the prospect has not been deleted from your account. Deleting a prospect permanently removes their associated recordings.",
  },
  {
    q: "Can I share recordings with team members?",
    a: "Yes. You can download any recording as an audio file and share it with team members via email, Slack, or any file sharing tool. Downloaded recordings can also be used in training libraries and onboarding resources.",
  },
  {
    q: "What audio quality can I expect?",
    a: "Call recording quality depends on the connection strength and call clarity at the time of the conversation. A stable internet connection on both ends will produce the best recording quality.",
  },
  {
    q: "Which plans include call recording?",
    a: "Call recording is available on all 360airo Sales Engagement plans. If you are on a plan that does not include calling, call recording will not be available. Contact support to confirm which features are included in your current plan.",
  },
];

const relatedLinks = [
  { label: "Countries with No Calling Restrictions",   href: "/docs/calling/countries-no-restrictions" },
  { label: "Call Disposition Agent",                   href: "/docs/calling/call-dispositions" },
  { label: "Other Calling Functionalities",            href: "/docs/calling/other-calling-functionalities" },
  { label: "Making Calls Through 360airo",             href: "/docs/calling/making-calls" },
];

// ─── Page component ───────────────────────────────────────────────────────────

export default function CallRecordingPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/calling" className="hover:text-blue-500 dark:hover:text-blue-400">Calling</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Call Recording</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-red-100 to-rose-200
            dark:from-red-900/40 dark:to-rose-800/40 text-2xl">
            🎙️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Call Recording
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          360airo logs every call you make so you can track, review, and download your outbound conversations in one place — for coaching, compliance, and campaign optimisation.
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

        {/* How it works */}
        <section className="mb-10" id="how-it-works">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How It Works
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo's call recording is designed to be fully automatic — there is nothing to set up before your first call. Here is the end-to-end flow:
          </p>

          {/* Flow cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {howItWorks.map((item, i) => (
              <div key={item.title}
                className="flex items-start gap-3 p-4 rounded-xl
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0 ${item.badge}`}>
                  {item.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{item.title}</p>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Auto-recording banner */}
          <div className="flex items-start gap-3 p-4 rounded-xl
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <span className="text-lg flex-shrink-0">🎙️</span>
            <p className="text-xs leading-relaxed text-red-700 dark:text-red-300">
              <strong>Recording is on by default.</strong> Every call made through 360airo is recorded automatically from the moment the call connects — no action required. If you do not want calls recorded, disable recording in Settings before making calls.
            </p>
          </div>
        </section>

        {/* Enable / Disable */}
        <section className="mb-10" id="enable-disable">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Enable or Disable Call Recording
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Call recording is enabled by default per phone number. You can turn it off at any time and re-enable it whenever you need it.
          </p>

          {/* Nav path */}
          <div className="flex flex-wrap items-center gap-1.5 mb-5">
            {["Settings", "Phone Numbers", "Edit Icon", "Enable Recording", "Save"].map((seg, i, arr) => (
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
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60 mb-4">
            {[
              { num: 1, icon: "⚙️",  text: 'Go to Settings in your 360airo account from the left sidebar or top navigation.' },
              { num: 2, icon: "📞",  text: 'Click Phone Numbers under the Calling section of Settings.' },
              { num: 3, icon: "✏️",  text: 'Click the edit icon (pencil) next to the phone number you want to configure.' },
              { num: 4, icon: "🎙️", text: 'Toggle Enable Recording on (to record) or off (to stop recording) for that phone number.' },
              { num: 5, icon: "💾",  text: 'Click Save to apply the change. The setting takes effect immediately for all future calls made from that number.' },
            ].map((step, i) => (
              <div key={step.num}
                className={`flex items-start gap-4 px-5 py-4
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < 4 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}>
                <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center
                  bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300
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

          {/* Toggle states */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-start gap-3 p-4 rounded-xl
              border border-green-200 dark:border-green-500/30
              bg-green-50 dark:bg-green-500/10">
              <span className="text-base flex-shrink-0">✅</span>
              <div>
                <p className="text-xs font-bold text-green-700 dark:text-green-300 mb-1">
                  Enable Recording — ON
                </p>
                <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
                  All future calls from this number will be recorded automatically and stored in your 360airo dashboard.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl
              border border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <span className="text-base flex-shrink-0">⏹️</span>
              <div>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Enable Recording — OFF
                </p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Calls will still be logged with metadata (duration, disposition, sentiment) but no audio recording will be saved.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Accessing Recordings */}
        <section className="mb-10" id="access-recordings">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Accessing Your Recorded Calls
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            There are three ways to find and play back recordings in 360airo. All three methods access the same recordings — use whichever fits your workflow.
          </p>
          <div className="space-y-4">
            {accessMethods.map((method) => (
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
                  {/* Nav path */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {method.path.map((seg, i, arr) => (
                      <span key={seg} className="flex items-center gap-1.5">
                        <code className={`text-xs font-mono px-2 py-1 rounded
                          ${i === arr.length - 1
                            ? `${method.badge} font-bold`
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
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Downloading */}
        <section className="mb-10" id="download-recordings">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Downloading Recordings
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Any recorded call can be downloaded as an audio file directly from 360airo.
          </p>

          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60 mb-4">
            {[
              { num: 1, icon: "🖱️",  text: 'Navigate to the recorded call you want to download — via Task History, Prospect Filters, or the Prospect Pop-out.' },
              { num: 2, icon: "▶️",  text: 'Click on the specific call entry to open the call detail view.' },
              { num: 3, icon: "⋯",   text: 'Click the three-dot menu (⋯) next to the recording.' },
              { num: 4, icon: "⬇️",  text: 'Click Download to save the recording as an audio file to your device.' },
            ].map((step, i) => (
              <div key={step.num}
                className={`flex items-start gap-4 px-5 py-4
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < 3 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}>
                <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center
                  bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300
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

          <div className="flex items-start gap-3 p-4 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-lg flex-shrink-0">💡</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Downloaded recordings can be shared with team members, uploaded to training libraries, or used in onboarding materials for new sales reps. There is no limit on the number of recordings you can download.
            </p>
          </div>
        </section>

        {/* Legal compliance */}
        <section className="mb-10" id="compliance">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Legal Compliance
          </h2>
          <div className="flex items-start gap-3 p-4 rounded-xl
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-lg flex-shrink-0">⚖️</span>
            <div>
              <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 mb-1">
                You are responsible for recording consent
              </p>
              <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300 mb-2">
                Call recording laws vary by country and region. In many jurisdictions — including US two-party consent states (e.g. California, Florida), the European Union (GDPR), and Australia — you are legally required to inform all parties that the call is being recorded before recording begins. 360airo records calls at your direction. It is your responsibility to obtain any required consent from prospects before recording.
              </p>
              <Link href="/docs/calling/countries-no-restrictions"
                className="inline-flex items-center gap-1 text-xs font-medium
                  text-amber-700 dark:text-amber-400 hover:underline">
                View supported countries with no calling restrictions →
              </Link>
            </div>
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
                  hover:border-red-400/30 dark:hover:border-red-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-red-600 dark:group-hover:text-red-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-red-600 dark:group-hover:text-red-400" />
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
          <Link href="/docs/calling/countries-no-restrictions"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Countries with No Calling Restrictions
          </Link>
          <Link href="/docs/calling/call-dispositions"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Call Disposition Agent <ChevronRight className="w-4 h-4" />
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
            { href: "#how-it-works",        label: "🎙️ How It Works" },
            { href: "#enable-disable",      label: "⚙️ Enable / Disable Recording" },
            { href: "#access-recordings",   label: "📂 Accessing Recordings" },
            { href: "#download-recordings", label: "⬇️ Downloading Recordings" },
            { href: "#compliance",          label: "⚖️ Legal Compliance" },
            { href: "#faq",                 label: "❓ FAQs (6)" },
            { href: "#related",             label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-red-600 dark:hover:text-red-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Quick access methods reference */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            3 Ways to Access Recordings
          </p>
          <div className="space-y-2">
            {accessMethods.map((m) => (
              <a key={m.title} href="#access-recordings"
                className="flex items-center gap-2 p-2 rounded-lg text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-red-600 dark:hover:text-red-400
                  hover:bg-red-50 dark:hover:bg-red-500/10">
                <span className={`w-5 h-5 rounded flex items-center justify-center text-xs ${m.badge}`}>
                  {m.icon}
                </span>
                {m.title}
              </a>
            ))}
          </div>
        </div>

        {/* Plan availability */}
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