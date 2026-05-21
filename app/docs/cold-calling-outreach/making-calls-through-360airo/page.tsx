import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type NoteType = "info" | "warning";

type Step = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  path?: string[];
  bullets?: string[];
  actions?: { label: string; icon: string; color: string; desc: string }[];
  sentiments?: { label: string; icon: string; color: string; desc: string }[];
  note?: string;
  noteType?: NoteType;
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const campaignCallSteps: Step[] = [
  {
    num: 1,
    icon: "📋",
    title: "Create a Calling Step in Your Campaign",
    desc: "In 360airo, set up a calling step inside your campaign sequence. You can add a call step to an existing multichannel campaign alongside email and LinkedIn steps, or create a calling-only campaign.",
    bullets: [
      "Go to Campaigns → Create New Campaign or open an existing campaign",
      "In the sequence builder, click Add Step and select Call as the step type",
      "Configure the call step — set the delay from the previous step, add a call script, and assign the step to the appropriate team member",
      "Save the sequence and launch the campaign",
    ],
    note: "You can create a pure calling campaign (call steps only) or a multichannel campaign that includes call steps alongside email and LinkedIn touchpoints. Both approaches are fully supported in 360airo.",
    noteType: "info",
  },
  {
    num: 2,
    icon: "✅",
    title: "Go to Tasks and Run the Call Task",
    desc: "After launching the campaign, navigate to the Tasks section in 360airo. Select the prospects whose call tasks are due and click Run Task to begin the calling session.",
    path: ["Tasks", "Multichannel Tasks"],
    bullets: [
      "Filter tasks by campaign, date, or assigned rep to find the call tasks you want to work through",
      "Select one or multiple prospects from the task list",
      'Click "Run Task" to initiate the Power Dialer session',
    ],
    note: "You can run call tasks one at a time or batch multiple prospects into a Power Dialer session. The Power Dialer automatically queues the next prospect as soon as the previous call ends.",
    noteType: "info",
  },
  {
    num: 3,
    icon: "🧩",
    title: "The 360airo Extension Opens — Make the Call",
    desc: 'Once you click "Run Task", the 360airo Chrome Extension pops up automatically with the prospect\'s details, call script, and dialer ready. The call is placed directly through the extension.',
    bullets: [
      "The extension displays the prospect's name, company, and any relevant details from their record",
      "Your assigned call script is shown on-screen so you can follow along during the call",
      "Click the dial button to place the call — the extension handles the connection",
      "You can continue running tasks from within the extension without returning to the main 360airo interface",
    ],
    note: "Keep the 360airo Chrome Extension active and your browser open during calling sessions. Closing the browser tab or extension during a call may interrupt the session.",
    noteType: "warning",
  },
  {
    num: 4,
    icon: "🎯",
    title: "Select Post-Call Actions",
    desc: "After the call ends, the extension prompts you to log the outcome. Select the appropriate action based on how the call went:",
    actions: [
      { label: "Answered — Interested",     icon: "✅", color: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",     desc: "Prospect answered and showed interest. Move to next step or mark for follow-up." },
      { label: "Answered — Not Interested", icon: "❌", color: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",             desc: "Prospect answered but declined. Mark as not interested and remove from campaign." },
      { label: "Left Voicemail",            icon: "📨", color: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",     desc: "No answer — left a voicemail. Continue to next sequence step." },
      { label: "No Answer",                 icon: "📵", color: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400",        desc: "No answer, no voicemail. Schedule a callback or continue sequence." },
      { label: "Wrong Number",              icon: "🔢", color: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300", desc: "Incorrect number on file. Update the prospect record." },
      { label: "Scheduled Callback",        icon: "📅", color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",        desc: "Prospect asked to be called back at a specific time. Creates a callback task." },
    ],
  },
  {
    num: 5,
    icon: "📊",
    title: "Choose a Response Sentiment",
    desc: "After logging the call action, assign a sentiment to the call disposition. Sentiment data builds up over time across your campaigns and gives you clear insights into how your calling outreach is performing.",
    sentiments: [
      { label: "Positive", icon: "😊", color: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300", desc: "Prospect was receptive, showed interest, or agreed to a next step." },
      { label: "Neutral",  icon: "😐", color: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400",    desc: "Call was inconclusive — prospect was polite but non-committal." },
      { label: "Negative", icon: "😞", color: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",         desc: "Prospect was uninterested, dismissive, or asked to be removed." },
    ],
    note: "Sentiment tags feed directly into 360airo's campaign reports. Use the reports to identify which prospect segments, industries, or time slots produce the most positive call outcomes — and optimise your future campaigns accordingly.",
    noteType: "info",
  },
];

const manualCallSteps: Step[] = [
  {
    num: 1,
    icon: "🧩",
    title: "Launch the Extension and Create a Manual Call Task",
    desc: "Open the 360airo Chrome Extension from your browser toolbar. From the extension, create a manual calling task for the prospect you want to call.",
    bullets: [
      "Click the 360airo Extension icon in your Chrome toolbar to open it",
      "Search for the prospect by name or email — make sure the prospect is already added to your 360airo account before attempting a manual call",
      'Click "Create Call Task" for the prospect and confirm the call task',
    ],
    note: "The prospect must exist in your 360airo account before you can place a manual call. If the prospect is not yet in your account, add them first via Prospects → Add Prospect or by importing a CSV.",
    noteType: "warning",
  },
  {
    num: 2,
    icon: "📞",
    title: "Continue with the Standard Calling Steps",
    desc: "Once the manual call task is created, the extension loads the prospect's details and dialer — follow the same steps as a campaign call from Step 3 onwards:",
    bullets: [
      "The extension displays the prospect's details and any notes on their record",
      "Place the call via the extension dialer",
      "After the call, log the post-call action (answered, voicemail, no answer, etc.)",
      "Assign a call sentiment (positive, neutral, negative)",
      "The call and its outcome are recorded in 360airo against the prospect's record",
    ],
    note: "Manual calls are logged in 360airo just like campaign calls — call duration, recording (if enabled), post-call action, and sentiment are all saved to the prospect's activity timeline.",
    noteType: "info",
  },
];

const relatedLinks = [
  { label: "Other Calling Functionalities",    href: "/docs/calling/other-calling-functionalities" },
  { label: "Calling Setup",                    href: "/docs/calling/calling-number-setup" },
  { label: "Calling FAQs",                     href: "/docs/calling/calling-faqs" },
  { label: "Calling Overview",                 href: "/docs/calling" },
];

// ─── StepCard ─────────────────────────────────────────────────────────────────

function StepCard({ s, accent = "blue" }: { s: Step; accent?: "blue" | "indigo" }) {
  const accentStyles = {
    blue: {
      iconBg:   "bg-blue-100 dark:bg-blue-500/20",
      iconText: "text-blue-700 dark:text-blue-300",
      check:    "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    },
    indigo: {
      iconBg:   "bg-indigo-100 dark:bg-indigo-500/20",
      iconText: "text-indigo-700 dark:text-indigo-300",
      check:    "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    },
  };
  const a = accentStyles[accent];

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">

      {/* Header */}
      <div className="flex items-center gap-4 px-5 py-3
        bg-slate-100 dark:bg-slate-800/60
        border-b border-slate-200 dark:border-slate-700/60">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0 ${a.iconBg}`}>
          {s.icon}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
            Step {String(s.num).padStart(2, "0")}
          </span>
          <h4 className="font-semibold text-sm text-slate-900 dark:text-white">{s.title}</h4>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 py-4 bg-white dark:bg-slate-800/20 space-y-3">
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>

        {/* Nav path */}
        {s.path && (
          <div className="flex flex-wrap items-center gap-1.5">
            {s.path.map((seg, i, arr) => (
              <span key={seg} className="flex items-center gap-1.5">
                <code className={`text-xs font-mono px-2 py-1 rounded ${
                  i === arr.length - 1
                    ? "bg-green-100 dark:bg-green-500/20 text-green-800 dark:text-green-200 font-bold"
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
        )}

        {/* Bullets */}
        {s.bullets && (
          <ul className="space-y-1.5">
            {s.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className={`flex-shrink-0 mt-0.5 w-4 h-4 rounded-full text-xs font-bold
                  flex items-center justify-center ${a.check}`}>
                  ✓
                </span>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{b}</p>
              </li>
            ))}
          </ul>
        )}

        {/* Post-call actions grid */}
        {s.actions && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {s.actions.map((action) => (
              <div key={action.label}
                className="flex items-start gap-2.5 p-3 rounded-lg
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0 ${action.color}`}>
                  {action.icon}
                </span>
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
        )}

        {/* Sentiment cards */}
        {s.sentiments && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            {s.sentiments.map((sent) => (
              <div key={sent.label}
                className={`p-3 rounded-lg border text-center ${
                  sent.label === "Positive"
                    ? "border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10"
                    : sent.label === "Negative"
                    ? "border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10"
                    : "border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
                }`}>
                <span className="text-2xl block mb-1">{sent.icon}</span>
                <p className={`text-xs font-bold mb-1 ${
                  sent.label === "Positive"
                    ? "text-green-700 dark:text-green-300"
                    : sent.label === "Negative"
                    ? "text-red-700 dark:text-red-300"
                    : "text-slate-600 dark:text-slate-400"
                }`}>
                  {sent.label}
                </p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {sent.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Note */}
        {s.note && (
          <div className={`flex items-start gap-2 p-3 rounded-lg border ${
            s.noteType === "warning"
              ? "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10"
              : "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10"
          }`}>
            <span className="text-sm flex-shrink-0">
              {s.noteType === "warning" ? "⚠️" : "💡"}
            </span>
            <p className={`text-xs leading-relaxed ${
              s.noteType === "warning"
                ? "text-amber-700 dark:text-amber-300"
                : "text-blue-700 dark:text-blue-300"
            }`}>
              {s.note}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Progress Tracker ─────────────────────────────────────────────────────────

function ProgressTracker({
  steps,
  accent = "blue",
}: {
  steps: Step[];
  accent?: "blue" | "indigo";
}) {
  const pill = accent === "blue"
    ? "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300"
    : "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300";

  return (
    <div className="flex items-center gap-1 mb-6 overflow-x-auto pb-1">
      {steps.map((s, i) => (
        <div key={s.num} className="flex items-center gap-1 flex-shrink-0">
          <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full ${pill}`}>
            <span className="text-xs font-mono font-bold">{s.num}</span>
            <span className="text-xs hidden sm:block">{s.icon}</span>
          </div>
          {i < steps.length - 1 && (
            <div className="w-6 h-px bg-slate-300 dark:bg-slate-600 flex-shrink-0" />
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────

export default function MakingCallsPage() {
  return (
    <div className="flex bg-white dark:bg-slate-900 min-h-screen transition-colors duration-200">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-8 flex-wrap
          text-slate-500 dark:text-slate-400">
          <Link href="/"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/docs"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            Docs
          </Link>
          <span>/</span>
          <Link href="/docs/calling"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            Calling
          </Link>
          <span>/</span>
          <span className="text-slate-400 dark:text-slate-500">Making Calls</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl text-2xl
            bg-gradient-to-br from-blue-100 to-indigo-200
            dark:from-blue-900/40 dark:to-indigo-800/40">
            📞
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Making Calls Through 360airo
          </h1>
        </div>

        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Place calls to prospects directly from 360airo using the Power Dialer Chrome Extension.
          Create calling steps in your campaign sequences or make manual calls — both methods use
          the same extension-powered dialer.
        </p>

        <div className="flex items-center gap-4 mb-8 flex-wrap">
          <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Updated April 2026
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10
            text-blue-700 dark:text-blue-300 text-xs font-bold">
            📞 Chrome Extension · Power Dialer · 5-step process
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Extension prerequisite banner */}
        <div className="flex items-start gap-4 p-5 rounded-xl mb-10
          border border-green-200 dark:border-green-500/30
          bg-green-50 dark:bg-green-500/10">
          <span className="text-2xl flex-shrink-0">🧩</span>
          <div className="flex-1">
            <p className="text-sm font-bold text-green-700 dark:text-green-300 mb-1">
              360airo Chrome Extension Required
            </p>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300 mb-3">
              All calls in 360airo are placed via the Chrome Extension. Make sure you have it
              installed and active in your browser before proceeding. If you have not installed
              it yet, download it first.
            </p>
            <Link
              href="https://chromewebstore.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5
                rounded-lg transition-all bg-green-600 hover:bg-green-700 text-white"
            >
              Download 360airo Chrome Extension
              <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Two calling methods overview */}
        <section className="mb-8" id="overview">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Two Ways to Call in 360airo
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-2">
            {[
              {
                icon: "📋",
                title: "Campaign Calls",
                desc: "Create call steps inside a multichannel or calling-only campaign sequence. Tasks are auto-generated when prospects reach the call step and are executed via the Power Dialer.",
                badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
                href: "#campaign-calls",
              },
              {
                icon: "🤙",
                title: "Manual Calls",
                desc: "Call any prospect directly from the 360airo extension without them being part of a campaign. Create an ad-hoc call task and dial immediately.",
                badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
                border: "border-indigo-200 dark:border-indigo-500/30",
                bg: "bg-indigo-50 dark:bg-indigo-500/10",
                href: "#manual-calls",
              },
            ].map((method) => (
              <a key={method.title} href={method.href}
                className={`group p-4 rounded-xl border transition-all
                  hover:shadow-md ${method.border} ${method.bg}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0 ${method.badge}`}>
                    {method.icon}
                  </span>
                  <p className="text-sm font-bold text-slate-900 dark:text-white
                    group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {method.title}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {method.desc}
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* Campaign Calls */}
        <section className="mb-10" id="campaign-calls">
          <div className="flex items-center gap-3 mb-2">
            <span className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0
              bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
              📋
            </span>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Campaign Calls
            </h2>
          </div>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400 ml-11">
            Set up and run call tasks from within a 360airo campaign sequence in five steps.
          </p>

          <ProgressTracker steps={campaignCallSteps} accent="blue" />

          <div className="space-y-3">
            {campaignCallSteps.map((s) => (
              <StepCard key={`campaign-${s.num}`} s={s} accent="blue" />
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-10">
          <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
          <span className="text-xs font-semibold uppercase tracking-widest px-2
            text-slate-400 dark:text-slate-600">
            Or
          </span>
          <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
        </div>

        {/* Manual Calls */}
        <section className="mb-10" id="manual-calls">
          <div className="flex items-center gap-3 mb-2">
            <span className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0
              bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
              🤙
            </span>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Calling a Prospect Manually
            </h2>
          </div>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400 ml-11">
            Call any prospect in your 360airo account directly from the Chrome Extension — no campaign required.
          </p>

          <ProgressTracker steps={manualCallSteps} accent="indigo" />

          <div className="space-y-3">
            {manualCallSteps.map((s) => (
              <StepCard key={`manual-${s.num}`} s={s} accent="indigo" />
            ))}
          </div>
        </section>

        {/* What gets logged */}
        <section className="mb-10" id="call-logging">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Gets Logged After Every Call
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            Whether you use a campaign call or a manual call, 360airo automatically logs the
            following data against the prospect's record and campaign dashboard:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {[
              { icon: "⏱️", label: "Call Duration",    desc: "Exact duration of the call in minutes and seconds" },
              { icon: "🎙️", label: "Call Recording",   desc: "Full audio recording (if call recording is enabled)" },
              { icon: "🎯", label: "Post-Call Action", desc: "The disposition you selected after the call ended" },
              { icon: "📊", label: "Sentiment Tag",    desc: "Positive, neutral, or negative sentiment you assigned" },
              { icon: "📅", label: "Call Timestamp",   desc: "Date and time the call was placed" },
              { icon: "👤", label: "Rep Attribution",  desc: "Which team member placed the call" },
            ].map((item) => (
              <div key={item.label}
                className="flex items-start gap-3 p-3 rounded-lg
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                <span className="text-base flex-shrink-0 mt-0.5">{item.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.desc}
                  </p>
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
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-white dark:hover:bg-slate-800"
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
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Did this page help you?
          </p>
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
          <Link href="/docs/calling/calling-number-setup"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Calling Setup
          </Link>
          <Link href="/docs/calling/other-calling-functionalities"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Other Calling Functionalities <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800
        bg-white dark:bg-slate-900 transition-colors duration-200">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#overview",       label: "Overview" },
            { href: "#campaign-calls", label: "📋 Campaign Calls (5 steps)" },
            { href: "#manual-calls",   label: "🤙 Manual Calls (2 steps)" },
            { href: "#call-logging",   label: "📊 What Gets Logged" },
            { href: "#related",        label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Campaign steps quick-list */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Campaign Call Steps
          </p>
          <ul className="space-y-1.5">
            {campaignCallSteps.map((s) => (
              <li key={s.num}>
                <a href="#campaign-calls"
                  className="flex items-center gap-2 text-xs py-0.5 transition-colors
                    text-slate-500 dark:text-slate-400
                    hover:text-blue-600 dark:hover:text-blue-400">
                  <span className="w-4 h-4 rounded-full flex items-center justify-center
                    flex-shrink-0 font-mono font-bold text-xs
                    bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                    {s.num}
                  </span>
                  <span className="line-clamp-1">{s.icon} {s.title.split(" ").slice(0, 4).join(" ")}…</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Manual steps quick-list */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Manual Call Steps
          </p>
          <ul className="space-y-1.5">
            {manualCallSteps.map((s) => (
              <li key={s.num}>
                <a href="#manual-calls"
                  className="flex items-center gap-2 text-xs py-0.5 transition-colors
                    text-slate-500 dark:text-slate-400
                    hover:text-blue-600 dark:hover:text-blue-400">
                  <span className="w-4 h-4 rounded-full flex items-center justify-center
                    flex-shrink-0 font-mono font-bold text-xs
                    bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                    {s.num}
                  </span>
                  <span className="line-clamp-1">{s.icon} {s.title.split(" ").slice(0, 4).join(" ")}…</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700 space-y-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">💡</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              The Power Dialer automatically queues your next prospect as soon as the previous call ends — no manual navigation needed.
            </p>
          </div>
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Keep the Chrome Extension and browser tab open during your entire calling session to avoid interruptions.
            </p>
          </div>
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-sm flex-shrink-0">📊</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              All call outcomes — duration, recording, sentiment, and disposition — are automatically saved to the prospect's activity timeline.
            </p>
          </div>
        </div>

      </aside>
    </div>
  );
}