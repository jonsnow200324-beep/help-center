import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const connectSteps = [
  {
    num: 1,
    icon: "🧩",
    title: "Install the 360airo Chrome Extension",
    desc: "LinkedIn semi-automation tasks are executed via the 360airo Chrome Extension. Install it first before adding your LinkedIn account.",
    action: {
      label: "Install 360airo Chrome Extension",
    },
    note: "Ensure Chrome is logged into the correct LinkedIn account before proceeding. The extension uses the active LinkedIn session in your browser to execute tasks.",
    noteType: "warning" as const,
  },
  {
    num: 2,
    icon: "⚙️",
    title: "Navigate to LinkedIn Settings",
    desc: "In 360airo, navigate to the LinkedIn Accounts settings panel.",
    path: ["Settings", "LinkedIn Accounts"],
  },
  {
    num: 3,
    icon: "➕",
    title: "Add Your LinkedIn Account",
    desc: "Click Add LinkedIn Account and fill in the required details:",
    fields: [
      { label: "LinkedIn URL",  value: "Your LinkedIn profile URL" },
      { label: "Login Country", value: "The country from which you use this LinkedIn account" },
      { label: "Account Owner", value: "Select the 360airo team member who owns this account" },
    ],
    note: "The Login Country should match where you regularly access this LinkedIn account. A mismatch may trigger LinkedIn's security checks.",
    noteType: "info" as const,
  },
  {
    num: 4,
    icon: "🎯",
    title: 'Click "Continue Without Automations"',
    desc: 'On the final setup screen, click "Continue Without Automations". This adds your LinkedIn account in semi-automation (Co-Pilot) mode only — no full automation will be enabled, which means no risk of LinkedIn flagging automated activity.',
    note: "Semi-automation mode is the safest way to run LinkedIn outreach. All actions are executed manually by you via the task manager — 360airo only handles the scheduling and sequencing.",
    noteType: "info" as const,
  },
];

const campaignSteps = [
  {
    num: 1,
    icon: "📋",
    title: "Create a New Drip Campaign",
    desc: "In 360airo, click Create New Campaign and select Drip Campaign. LinkedIn semi-automation steps are added inside the sequence builder of a drip campaign.",
  },
  {
    num: 2,
    icon: "👥",
    title: "Add Prospects",
    desc: "Import or select the prospects you want to reach in this campaign. Include LinkedIn URLs in your prospect records — this is required for LinkedIn task steps to work correctly.",
  },
  {
    num: 3,
    icon: "🔗",
    title: "Build Your LinkedIn Sequence Using Manual Steps",
    desc: "In the Content step of the campaign builder, add LinkedIn touchpoints to your sequence using Manual Steps. Available manual LinkedIn step types include:",
    bullets: [
      "Manual Connection Request — task prompts you to send a personalised connection request",
      "Manual Profile View — task prompts you to visit the prospect's LinkedIn profile",
      "Manual Message — task prompts you to send a direct message to a connected prospect",
      "Manual InMail — task prompts you to send an InMail (requires LinkedIn Premium)",
    ],
    note: "Select Manual Steps — not Auto steps — when building a semi-automation sequence. Auto steps trigger full automation, which requires the $29/account add-on.",
    noteType: "warning" as const,
  },
  {
    num: 4,
    icon: "🚀",
    title: "Launch and Execute Tasks via the Tasks Page",
    desc: "Save your sequence and launch the campaign. As prospects move through the sequence and reach a LinkedIn manual step, 360airo creates a task for you in the Multichannel Tasks section. Execute each task when you are ready.",
  },
];

const executionSteps = [
  {
    num: 1,
    icon: "📋",
    title: "Navigate to Multichannel Tasks",
    desc: "In 360airo, go to the Multichannel Tasks section. All pending LinkedIn semi-automation tasks across all your campaigns are listed here — sorted by due date.",
    path: ["Tasks", "Multichannel Tasks"],
  },
  {
    num: 2,
    icon: "🔗",
    title: "Execute Actions via the Chrome Extension",
    desc: "Click on a task to open it. The 360airo Chrome Extension will open the prospect's LinkedIn profile directly. Complete the LinkedIn action manually — send the connection request, message, or InMail — then mark the task as done in 360airo.",
    note: "Complete tasks in a timely manner to keep your campaign sequence on schedule. Tasks remain available until completed — they do not expire — but delays will push back subsequent steps for that prospect.",
    noteType: "info" as const,
  },
];

const comparisonRows = [
  { feature: "Who executes the action",   semi: "You (manually via task)",      full: "360airo (automated)" },
  { feature: "LinkedIn account risk",     semi: "Minimal — fully manual",       full: "Low — subject to daily limits" },
  { feature: "Personalisation level",     semi: "Full — review before sending", full: "Token-based" },
  { feature: "Available on trial",        semi: "✅ Yes",                        full: "❌ No" },
  { feature: "Add-on cost",               semi: "None (included in plan)",      full: "$29 / LinkedIn account / month" },
  { feature: "Best for",                  semi: "High-value, careful outreach", full: "High-volume, hands-free outreach" },
  { feature: "LinkedIn Premium required", semi: "Only for InMails",             full: "Only for InMails" },
  { feature: "Task tracking",             semi: "✅ Full task dashboard",        full: "✅ Campaign dashboard" },
];

const faqs = [
  {
    q: "How is semi-automation different from full automation?",
    a: "Semi-automation requires you to manually approve and execute each LinkedIn task via the 360airo Chrome Extension. Full automation runs all LinkedIn actions hands-free on a schedule. Semi-automation gives you full control over every touchpoint and carries zero risk of LinkedIn flagging automated activity.",
  },
  {
    q: "Do I need LinkedIn Premium for semi-automation?",
    a: "LinkedIn Premium is only required if you want to send InMails. All other semi-automation actions — profile views, connection requests, and direct messages — work with a free LinkedIn account.",
  },
  {
    q: "What happens if I do not complete tasks immediately?",
    a: "Tasks remain available in the Multichannel Tasks section until you complete them — they do not expire. However, completing tasks in a timely manner ensures your campaign sequence flows as intended and your follow-up steps trigger on schedule.",
  },
  {
    q: "What plan includes LinkedIn manual (semi-automation) tasks?",
    a: "LinkedIn semi-automation tasks are included in all 360airo Sales Engagement plans at no extra cost. If you want to upgrade to full automation (hands-free), there is a $29/month add-on per LinkedIn account.",
  },
  {
    q: "Can I run semi-automation on a trial account?",
    a: "Yes. LinkedIn semi-automation is available on trial accounts, making it a great way to experience 360airo's multichannel outreach before upgrading to a paid plan.",
  },
  {
    q: "Can I mix manual and auto LinkedIn steps in the same campaign?",
    a: "Yes. You can combine manual (semi-automation) and auto (full automation) LinkedIn steps in the same sequence. For example, use a manual connection request for high-value prospects and auto profile views for broader outreach — all within one campaign.",
  },
  {
    q: "How many LinkedIn accounts can I add for semi-automation?",
    a: "You can add as many LinkedIn accounts for semi-automation as needed — there is no per-account add-on cost for semi-automation. Each team member can have their own LinkedIn account connected in Co-Pilot mode.",
  },
];

// ─── Types ────────────────────────────────────────────────────────────────────

type NoteType = "info" | "warning";

type Step = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  path?: string[];
  fields?: { label: string; value: string }[];
  bullets?: string[];
  action?: { label: string };
  note?: string;
  noteType?: NoteType;
};

// ─── StepCard ─────────────────────────────────────────────────────────────────

function StepCard({ s, accent = "purple" }: { s: Step; accent?: "purple" | "blue" }) {
  const iconBg =
    accent === "blue"
      ? "bg-blue-100 dark:bg-blue-500/20"
      : "bg-purple-100 dark:bg-purple-500/20";

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
      {/* Header */}
      <div className="flex items-center gap-4 px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0 ${iconBg}`}>
          {s.icon}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
            Step {String(s.num).padStart(2, "0")}
          </span>
          <h4 className="font-semibold text-sm text-slate-900 dark:text-white">{s.title}</h4>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>

        {/* Action button — plain div, no redirect */}
        {s.action && (
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-purple-600 text-white">
            {s.action.label}
            <ChevronRight className="w-3 h-3" />
          </div>
        )}

        {/* Nav path */}
        {s.path && (
          <div className="flex flex-wrap items-center gap-1.5">
            {s.path.map((seg, i, arr) => (
              <span key={seg} className="flex items-center gap-1.5">
                <code
                  className={`text-xs font-mono px-2 py-1 rounded ${
                    i === arr.length - 1
                      ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {seg}
                </code>
                {i < arr.length - 1 && (
                  <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                )}
              </span>
            ))}
          </div>
        )}

        {/* Fields table */}
        {s.fields && (
          <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {s.fields.map((f, i) => (
              <div
                key={f.label}
                className={`flex items-start gap-4 px-4 py-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < s.fields!.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
              >
                <span className="text-xs font-semibold w-28 flex-shrink-0 pt-0.5 text-purple-600 dark:text-purple-400">
                  {f.label}
                </span>
                <code className="text-xs font-mono text-slate-700 dark:text-slate-300 break-all">
                  {f.value}
                </code>
              </div>
            ))}
          </div>
        )}

        {/* Bullets */}
        {s.bullets && (
          <ul className="space-y-1.5">
            {s.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="flex-shrink-0 mt-0.5 w-4 h-4 rounded-full text-xs font-bold flex items-center justify-center bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                  ✓
                </span>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{b}</p>
              </li>
            ))}
          </ul>
        )}

        {/* Note */}
        {s.note && (
          <div
            className={`flex items-start gap-2 p-3 rounded-lg border ${
              s.noteType === "warning"
                ? "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10"
                : "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10"
            }`}
          >
            <span className="text-sm flex-shrink-0">
              {s.noteType === "warning" ? "⚠️" : "💡"}
            </span>
            <p
              className={`text-xs leading-relaxed ${
                s.noteType === "warning"
                  ? "text-amber-700 dark:text-amber-300"
                  : "text-blue-700 dark:text-blue-300"
              }`}
            >
              {s.note}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Page component ───────────────────────────────────────────────────────────

export default function LinkedInSemiAutomationPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb — plain text, no links */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <span>Home</span>
          <span>/</span>
          <span>LinkedIn</span>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">LinkedIn Semi-Automation</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/40 dark:to-purple-800/40 text-2xl">
            🎯
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            LinkedIn Semi-Automation
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Run safe, personalised LinkedIn outreach with full manual control. 360airo schedules
          and organises your LinkedIn tasks — you execute each action yourself via the Chrome
          Extension, keeping your account protected while running organised multichannel campaigns.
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
            LinkedIn semi-automation — also called Co-Pilot mode — gives you the structure of an
            automated campaign without the risk of automated LinkedIn activity. 360airo queues
            LinkedIn tasks based on your sequence timing, and you execute each one manually
            through the browser extension at your own pace.
          </p>

          <div className="flex items-start gap-3 p-4 rounded-xl mb-5 border border-purple-200 dark:border-purple-500/30 bg-purple-50 dark:bg-purple-500/10">
            <span className="text-lg flex-shrink-0">💡</span>
            <div>
              <p className="text-xs font-semibold text-purple-700 dark:text-purple-300 mb-1">
                Why Choose Semi-Automation?
              </p>
              <p className="text-xs leading-relaxed text-purple-700 dark:text-purple-300">
                Semi-automation is the safest way to run LinkedIn outreach at scale. Since every
                action is performed manually by you, there is zero risk of LinkedIn detecting
                automated activity or restricting your account. It is especially recommended for
                high-value accounts, senior prospects, and users who prefer to review every
                message before it is sent.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: "🛡️", title: "Zero Automation Risk", desc: "All actions are performed manually — LinkedIn cannot detect or flag any automated behaviour." },
              { icon: "✍️", title: "Full Personalisation", desc: "Review and customise each message before sending — every prospect gets a genuinely personal touch." },
              { icon: "📋", title: "Organised Task Queue", desc: "360airo queues tasks in the right sequence order so you always know exactly who to reach out to and when." },
            ].map((b) => (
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

        {/* Plan Requirements */}
        <section className="mb-8" id="plan-requirements">
          <div className="rounded-xl overflow-hidden border border-amber-200 dark:border-amber-500/30">
            <div className="px-5 py-3 bg-amber-50 dark:bg-amber-500/10 border-b border-amber-200 dark:border-amber-500/30">
              <div className="flex items-center gap-2">
                <span className="text-base">🏷️</span>
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 uppercase tracking-widest">
                  Plan Requirements
                </p>
              </div>
            </div>
            <div className="px-5 py-5 bg-amber-50/40 dark:bg-amber-500/5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { icon: "📦", title: "Required Plan", value: "Sales Engagement plan (any tier)" },
                  { icon: "✅", title: "Trial Access",  value: "Available on trial — no payment required" },
                  { icon: "💳", title: "Add-On Cost",   value: "None — included in plan at no extra cost" },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-3 rounded-lg border border-amber-200 dark:border-amber-500/30 bg-white dark:bg-slate-800/40 space-y-1"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="text-base">{item.icon}</span>
                      <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">{item.title}</p>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-start gap-2 p-3 rounded-lg border border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10">
                <span className="text-sm flex-shrink-0">✅</span>
                <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
                  LinkedIn semi-automation is available on trial accounts — no credit card or
                  paid plan required to get started. It is a great way to experience 360airo's
                  multichannel outreach before upgrading.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Connect account steps */}
        <section className="mb-10" id="connect-account">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Add Your LinkedIn Account for Semi-Automation
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these four steps to add your LinkedIn account in Co-Pilot mode.
          </p>

          <div className="flex items-center gap-1 mb-6 overflow-x-auto pb-1">
            {connectSteps.map((s, i) => (
              <div key={s.num} className="flex items-center gap-1 flex-shrink-0">
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-purple-100 dark:bg-purple-500/20">
                  <span className="text-xs font-mono font-bold text-purple-700 dark:text-purple-300">
                    {s.num}
                  </span>
                  <span className="text-xs text-purple-700 dark:text-purple-300 hidden sm:block">
                    {s.icon}
                  </span>
                </div>
                {i < connectSteps.length - 1 && (
                  <div className="w-6 h-px bg-slate-300 dark:bg-slate-600 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>

          <div className="space-y-3">
            {connectSteps.map((s) => (
              <StepCard key={`connect-${s.num}`} s={s} accent="purple" />
            ))}
          </div>
        </section>

        {/* Set up campaign */}
        <section className="mb-10" id="create-campaign">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Set Up a LinkedIn Semi-Automation Campaign
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Build and launch a multichannel drip campaign with LinkedIn manual steps in four steps.
          </p>
          <div className="space-y-3">
            {campaignSteps.map((s) => (
              <StepCard key={`campaign-${s.num}`} s={s} accent="purple" />
            ))}
          </div>
        </section>

        {/* Executing tasks */}
        <section className="mb-10" id="execute-tasks">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Executing Semi-Automation Tasks
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Once your campaign is live, complete LinkedIn tasks from the Multichannel Tasks section as they appear.
          </p>
          <div className="space-y-3">
            {executionSteps.map((s) => (
              <StepCard key={`exec-${s.num}`} s={s} accent="purple" />
            ))}
          </div>

          <div className="mt-4 rounded-xl overflow-hidden border border-purple-200 dark:border-purple-500/30">
            <div className="px-5 py-3 bg-purple-50 dark:bg-purple-500/10 border-b border-purple-200 dark:border-purple-500/30">
              <p className="text-xs font-semibold text-purple-700 dark:text-purple-300 uppercase tracking-widest">
                🔄 Co-Pilot Task Flow
              </p>
            </div>
            <div className="px-5 py-5 bg-purple-50/40 dark:bg-purple-500/5">
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { label: "Prospect reaches LinkedIn step",   icon: "👤" },
                  { label: "360airo creates task",            icon: "📋" },
                  { label: "You receive task notification",    icon: "🔔" },
                  { label: "Open task in 360airo",            icon: "🖱️" },
                  { label: "Extension opens LinkedIn profile", icon: "🧩" },
                  { label: "Perform action manually",          icon: "✍️" },
                  { label: "Mark task complete",               icon: "✅" },
                  { label: "Next sequence step triggers",      icon: "➡️" },
                ].map((flow, i, arr) => (
                  <span key={flow.label} className="flex items-center gap-2">
                    <span className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs bg-white dark:bg-slate-800/40 border border-purple-200 dark:border-purple-500/30 text-slate-700 dark:text-slate-300">
                      <span>{flow.icon}</span>
                      <span>{flow.label}</span>
                    </span>
                    {i < arr.length - 1 && (
                      <ChevronRight className="w-3 h-3 text-purple-400 dark:text-purple-600 flex-shrink-0" />
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Semi vs Full comparison */}
        <section className="mb-10" id="comparison">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Semi-Automation vs Full Automation
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="grid grid-cols-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
              <div className="px-4 py-3">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                  Feature
                </p>
              </div>
              <div className="px-4 py-3 border-l border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">🎯</span>
                  <p className="text-xs font-bold text-purple-700 dark:text-purple-300">Semi-Automation</p>
                </div>
              </div>
              <div className="px-4 py-3 border-l border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">⚡</span>
                  <p className="text-xs font-bold text-blue-700 dark:text-blue-300">Full Automation</p>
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
                  <p className="text-xs text-slate-700 dark:text-slate-300">{row.semi}</p>
                </div>
                <div className="px-4 py-3 border-l border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs text-slate-700 dark:text-slate-300">{row.full}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Full Automation CTA — plain div, no redirect */}
          <div className="mt-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-600 text-white">
              Set Up Full Automation
              <ChevronRight className="w-3 h-3" />
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-10" id="faq">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    ❓ {item.q}
                  </p>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Support CTA — plain div, no redirect */}
        <section className="mb-10" id="support">
          <div className="flex items-start gap-4 p-5 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <span className="text-2xl flex-shrink-0">🤝</span>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Need Help?</p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-3">
                If your LinkedIn account is not connecting, tasks are not appearing, or you need
                help building a semi-automation sequence — reach out to the 360airo support team
                via in-app chat or email.
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900">
                Contact Support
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
            { href: "#intro",             label: "Overview" },
            { href: "#plan-requirements", label: "🏷️ Plan Requirements" },
            { href: "#connect-account",   label: "🎯 Connect LinkedIn Account" },
            { href: "#create-campaign",   label: "📋 Set Up Campaign" },
            { href: "#execute-tasks",     label: "✅ Execute Tasks" },
            { href: "#comparison",        label: "Semi vs Full Comparison" },
            { href: "#faq",               label: "FAQ (7 questions)" },
            { href: "#support",           label: "Need Help?" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400"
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