import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const setupSteps = [
  {
    step: "01",
    icon: "🎙️",
    title: "Record Your Voicedrop",
    items: [
      "Use any web application or voice recorder app to record the message you want to send to prospects.",
      "Keep your message clear, concise, and professional.",
      "Recommended duration: 30–40 seconds for best engagement. Maximum allowed: 2.5 minutes.",
      "Save your recording as an MP3 or WAV file (max 10MB).",
    ],
  },
  {
    step: "02",
    icon: "📋",
    title: "Add Voicedrop to Your Campaign",
    items: [
      "If you haven't created a campaign yet, set one up first.",
      "If you already have a campaign, open it and go to Campaign Settings.",
      "Click on the Voicedrop section inside Campaign Settings.",
    ],
  },
  {
    step: "03",
    icon: "⬆️",
    title: "Upload Your Voicedrop File",
    items: [
      "In the Voicemail section, click + Add Voicedrop File.",
      "Click Select File and choose the recorded file from your device.",
      "Add a description for the Voicedrop so you can easily identify it later.",
      "Save — your Voicedrop file is now attached to the campaign.",
    ],
  },
  {
    step: "04",
    icon: "📞",
    title: "Use Voicedrop During a Calling Task",
    items: [
      "Go to the Task section in 360airo and run a calling task for a campaign that has a Voicedrop attached.",
      "Once the extension opens and you place the call, the Voicedrop option will appear on screen.",
      "Click on the Voicedrop button to open the dropdown menu.",
      "Select the pre-recorded Voicedrop you want to send — either when the prospect picks up or if it goes to auto-reply/voicemail.",
      "Click Drop Voicedrop — the call will automatically disconnect once the Voicedrop has been delivered.",
    ],
  },
];

const fileRequirements = [
  {
    icon: "📁",
    label: "Supported Formats",
    value: "MP3 & WAV",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
  },
  {
    icon: "⚖️",
    label: "Max File Size",
    value: "10 MB",
    color: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
  },
  {
    icon: "⏱️",
    label: "Max Duration",
    value: "2.5 minutes",
    color: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
  },
  {
    icon: "🎯",
    label: "Recommended Duration",
    value: "30–40 seconds",
    color: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  },
  {
    icon: "🔢",
    label: "Max per Campaign",
    value: "2 Voicedrops",
    color: "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300",
  },
];

const campaignNavPath = [
  "Campaign",
  "Campaign Settings",
  "Voicedrop",
  "+ Add Voicedrop File",
  "Select File",
  "Save",
];

const taskNavPath = [
  "Task Section",
  "Calling Task",
  "Place Call",
  "Voicedrop Button",
  "Select Recording",
  "Drop Voicedrop",
];

const tocItems = [
  { href: "#overview",          label: "What is Voicedrop?" },
  { href: "#file-requirements", label: "File Requirements" },
  { href: "#setup-steps",       label: "How to Set Up" },
  { href: "#calling-task-flow", label: "Call Flow" },
  { href: "#availability-note", label: "💡 When It's Visible" },
  { href: "#recording-tips",    label: "Recording Tips" },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function VoicedropPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaign-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Campaign Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Voicedrop</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Voicedrop
        </h1>
        <p className="text-base leading-relaxed mb-4 text-slate-600 dark:text-slate-400">
          Boost prospect engagement with 360airo&apos;s Voicedrop feature. Leave pre-recorded
          voicemail messages for prospects during calling tasks — ensuring your message is heard
          even when calls go unanswered.
        </p>

        {/* Beta badge */}
        <div className="flex items-center gap-3 mb-8">
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300 border border-purple-200 dark:border-purple-500/30">
            🧪 Beta Feature
          </span>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Voicedrop is currently in beta. Contact our{" "}
            <a href="mailto:support@360airo.com" className="text-blue-500 hover:underline">
              support team
            </a>{" "}
            if you need access.
          </p>
        </div>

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
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What is Voicedrop?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Voicedrop lets you upload pre-recorded voice messages to your 360airo campaigns. When
            running a calling task, you can drop a voicemail directly into a prospect&apos;s
            voicemail inbox — without waiting for them to pick up or the call to ring out. It saves
            time, ensures message consistency, and significantly improves the chances of a callback.
          </p>
        </section>

        {/* File requirements */}
        <section className="mb-10" id="file-requirements">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Voicedrop File Requirements
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {fileRequirements.map((req) => (
              <div
                key={req.label}
                className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              >
                <span className="text-xl flex-shrink-0">{req.icon}</span>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">{req.label}</p>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${req.color}`}>
                    {req.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs mt-3 text-slate-400 dark:text-slate-500">
            You can add up to <strong>2 Voicedrops per campaign</strong>. If you need to add a
            new one and have already reached the limit, delete an existing Voicedrop first.
          </p>
        </section>

        {/* Steps */}
        <section className="mb-10" id="setup-steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Set Up and Use Voicedrop
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these four steps to record, upload, and drop a voicemail to a prospect.
          </p>

          {/* Upload nav path */}
          <div className="p-4 rounded-xl mb-5 border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Upload navigation path:
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {campaignNavPath.map((seg, i) => (
                <span key={`campaign-${seg}-${i}`} className="flex items-center gap-1.5">
                  <code
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      i === campaignNavPath.length - 1
                        ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {seg}
                  </code>
                  {i < campaignNavPath.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>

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

        {/* Calling task nav path */}
        <section className="mb-10" id="calling-task-flow">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Voicedrop Flow During a Call
          </h2>

          <div className="p-4 rounded-xl mb-5 border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Calling task navigation path:
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {taskNavPath.map((seg, i) => (
                <span key={`task-${seg}-${i}`} className="flex items-center gap-1.5">
                  <code
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      i === taskNavPath.length - 1
                        ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {seg}
                  </code>
                  {i < taskNavPath.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Call flow visual */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Step-by-Step Call Flow
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {[
                { icon: "📋", label: "Go to Task Section",              sub: "Open a calling task for a campaign that has Voicedrop attached." },
                { icon: "📱", label: "Extension Opens & Call Placed",    sub: "The 360airo dialler extension opens. Place the call to the prospect." },
                { icon: "🎙️", label: "Voicedrop Button Appears",        sub: "Once the call is placed, the Voicedrop option becomes visible on screen." },
                { icon: "🔽", label: "Click Voicedrop → Open Dropdown", sub: "Click on the button to reveal a dropdown of your uploaded Voicedrop recordings." },
                { icon: "✅", label: "Select & Drop Voicedrop",          sub: "Choose the recording and click 'Drop Voicedrop' — works on live pick-up or auto-reply/voicemail." },
                { icon: "🔌", label: "Call Auto-Disconnects",            sub: "360airo automatically disconnects the call once the Voicedrop has been delivered." },
              ].map((row, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-4 px-5 py-3 ${
                    i % 2 === 0
                      ? "bg-slate-50 dark:bg-slate-800/20"
                      : "bg-white dark:bg-slate-800/40"
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0 mt-0.5 bg-slate-200 dark:bg-slate-700">
                    {row.icon}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                      {row.label}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {row.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Availability note */}
        <section className="mb-10" id="availability-note">
          <div className="p-5 rounded-xl border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-600/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              💡 When Is the Voicedrop Option Visible?
            </h3>
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              The Voicedrop button will <strong>only appear</strong> during calling tasks for
              campaigns that have a Voicedrop file uploaded. If you don&apos;t see the button,
              make sure you have added a Voicedrop file to the campaign in Campaign Settings →
              Voicedrop.
            </p>
          </div>
        </section>

        {/* Tips for recording */}
        <section className="mb-10" id="recording-tips">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Tips for a Great Voicedrop Recording
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {[
                { icon: "⏱️", tip: "Keep it under 40 seconds",          desc: "Voicemails longer than 40 seconds see significantly lower callback rates. Get to the point quickly." },
                { icon: "🗣️", tip: "Speak naturally and confidently",   desc: "Avoid reading from a script word-for-word — it sounds robotic. Practice a few takes before your final recording." },
                { icon: "📣", tip: "State your name and company early", desc: "Prospects decide within the first 5 seconds whether to keep listening. Lead with who you are." },
                { icon: "🎯", tip: "End with a clear call to action",   desc: "Tell the prospect exactly what to do next — call back, reply to your email, or visit a URL." },
                { icon: "🔇", tip: "Record in a quiet environment",     desc: "Background noise makes voicemails sound unprofessional. Use a headset or external microphone if possible." },
              ].map((t, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-4 px-5 py-3 ${
                    i % 2 === 0
                      ? "bg-slate-50 dark:bg-slate-800/20"
                      : "bg-white dark:bg-slate-800/40"
                  }`}
                >
                  <span className="text-xl flex-shrink-0 mt-0.5">{t.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                      {t.tip}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {t.desc}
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