import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type FAQ = {
  q: string;
  a: string;
  note?: string;
  noteType?: "warning" | "info";
};

type FAQGroup = {
  id: string;
  icon: string;
  title: string;
  badge: string;
  borderColor: string;
  headerBg: string;
  faqs: FAQ[];
};

type RelatedLink = { label: string; href: string };

type FeatureCard = {
  icon: string;
  title: string;
  desc: string;
  badge: string;
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const featureCards: FeatureCard[] = [
  {
    icon: "📋",
    title: "Structured Daily Tasks",
    desc: "All tasks for each channel are grouped into dedicated trays — LinkedIn Connection Requests, Calls, Messages, and more — so you can work through each channel in focused batches.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
  },
  {
    icon: "📝",
    title: "Notes & Preset Content",
    desc: "Every task shows any notes added to the prospect plus the preset content to be sent. You can edit the content for each prospect before marking the task as Done.",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
  },
  {
    icon: "⏰",
    title: "Due Dates & Priority",
    desc: "Each task can have a due date and a priority level set. Tasks can be sorted and completed based on date and priority to ensure the most important outreach happens first.",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
  },
  {
    icon: "🔗",
    title: "Sequence Progression",
    desc: "A prospect's sequence will not advance until scheduled tasks are explicitly marked as Done. This ensures no step is skipped and every touchpoint is intentional.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
  },
];

const faqGroups: FAQGroup[] = [
  {
    id: "linkedin",
    icon: "🔗",
    title: "LinkedIn Outreach",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    borderColor: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    faqs: [
      {
        q: "Do I need a LinkedIn profile to use multichannel outreach?",
        a: "A LinkedIn profile is required to use 360airo's LinkedIn outreach features. However, LinkedIn is not required for other outreach channels — emails, SMS, WhatsApp messages, and calls all work independently without a LinkedIn account.",
      },
      {
        q: "Do I need a Sales Navigator account to use multichannel outreach?",
        a: "No. You can use 360airo's LinkedIn outreach features with a free LinkedIn account or any paid LinkedIn plan. Sales Navigator is not a requirement.",
      },
      {
        q: "How many LinkedIn connection requests can I send per week?",
        a: "You can send 20–25 connection requests daily and approximately 100 per week. If your account has a strong Social Selling Index (SSI) score and is an established account, you may be able to send up to 200 invitations per week.",
        note: "These limits are set by LinkedIn and can be changed by LinkedIn at any time. Always stay within the limits of your LinkedIn subscription to avoid temporary blocks.",
        noteType: "warning",
      },
      {
        q: "What is my daily limit for LinkedIn messages and connection requests in 360airo?",
        a: "360airo recommends setting your daily limits within the bounds of your LinkedIn subscription plan. LinkedIn temporarily restricts accounts that violate their usage policies. Configure your limits in your campaign schedule settings to stay compliant.",
        note: "LinkedIn limits are enforced by LinkedIn, not 360airo. Exceeding them may result in temporary restrictions on your LinkedIn account.",
        noteType: "warning",
      },
      {
        q: "Can I use LinkedIn InMail if I don't have a Sales Navigator account?",
        a: "InMail is available on all paid LinkedIn plans — LinkedIn Premium (Essential, Pro, Business), Recruiter Lite, Sales Navigator, and others. It allows you to directly message LinkedIn members you are not connected to. Free (Basic) accounts can only message 1st-degree connections. InMail messages have a maximum character limit of 2,000.",
        note: "These limits are set by LinkedIn and can be changed by LinkedIn at any time.",
        noteType: "warning",
      },
      {
        q: "Is it possible to schedule and automate LinkedIn outreach in 360airo?",
        a: "Scheduling of LinkedIn tasks is supported in 360airo. Scheduled tasks appear as reminders on the due date and time in the Task Manager. Each activity must be manually completed by the user — this focused, manual approach ensures all tasks are done in a few minutes per session. Path: Select your 360airo campaign → Settings → Schedule → Complete the schedule setup on the next screen.",
        note: "360airo does not support full automation of LinkedIn activity. LinkedIn does not permit automated actions on their platform, and violating this can result in permanent suspension of your LinkedIn account.",
        noteType: "warning",
      },
      {
        q: "Does 360airo's LinkedIn multichannel support drip campaigns?",
        a: "Currently, 360airo's LinkedIn outreach supports sequences only. Drip campaign support for LinkedIn is under development and will be available in a future release.",
      },
    ],
  },
  {
    id: "setup",
    icon: "⚙️",
    title: "Setup & Requirements",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    borderColor: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
    faqs: [
      {
        q: "Do I need the 360airo Chrome Extension to use multichannel tasks?",
        a: "Yes. The 360airo Multichannel Chrome Extension is required to run LinkedIn, calling, and other multichannel tasks from the Task Manager. Without the extension installed and active, multichannel task execution will not be available.",
        note: "Install the 360airo Chrome Extension from the Chrome Web Store before running your first multichannel task.",
        noteType: "info",
      },
      {
        q: "What if I don't use Chrome browser?",
        a: "Chrome browser is required for 360airo's multichannel outreach features. Without Chrome, LinkedIn outreach tasks, calling tasks, and other multichannel activities in the Task Manager cannot be executed. A Chromium-based browser (such as Brave or Edge) may work, but Chrome is the officially supported browser.",
      },
    ],
  },
  {
    id: "tasks",
    icon: "📋",
    title: "Task Manager",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    borderColor: "border-green-200 dark:border-green-500/30",
    headerBg: "bg-green-50 dark:bg-green-500/10",
    faqs: [
      {
        q: "Is there a due date and priority option for tasks?",
        a: "Yes. Each multichannel outreach task in 360airo can be assigned a due date and a priority level. Tasks can be filtered and completed based on date and priority, so you always work on the most important outreach first.",
      },
      {
        q: "What happens if I mark a task as Done without completing it properly?",
        a: "Marking a task as Done in the Task Manager advances the prospect to the next step in their sequence. If a task is marked Done without the activity being completed (e.g. the message not being sent), the prospect will still move forward in the sequence. Always complete the activity before marking the task as Done.",
        note: "Sequence progression is tied to task completion status. Tasks marked Done that were not actually executed will still advance the prospect through the sequence.",
        noteType: "warning",
      },
    ],
  },
];

const totalFaqs = faqGroups.reduce((acc, g) => acc + g.faqs.length, 0);

const relatedLinks: RelatedLink[] = [
  { label: "360airo Calling FAQs",        href: "/docs/calling/calling-faqs" },
  { label: "Run Multichannel Daily Task", href: "/docs/tasks/run-daily-task" },
  { label: "Call Disposition Agent",      href: "/docs/calling/call-dispositions" },
  { label: "Call Recording",             href: "/docs/calling/call-recording" },
];

// ─── Sub-components ────────────────────────────────────────────────────────────

function NoteBlock({ note, noteType }: { note: string; noteType: "warning" | "info" }) {
  const isWarning = noteType === "warning";
  return (
    <div
      className={`ml-8 flex items-start gap-2 p-3 rounded-lg border
        ${isWarning
          ? "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10"
          : "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10"
        }`}
    >
      <span className="text-sm flex-shrink-0">{isWarning ? "⚠️" : "💡"}</span>
      <p
        className={`text-xs leading-relaxed
          ${isWarning
            ? "text-amber-700 dark:text-amber-300"
            : "text-blue-700 dark:text-blue-300"
          }`}
      >
        {note}
      </p>
    </div>
  );
}

function groupColorClass(id: string): string {
  const map: Record<string, string> = {
    linkedin: "text-blue-700 dark:text-blue-300",
    setup:    "text-purple-700 dark:text-purple-300",
    tasks:    "text-green-700 dark:text-green-300",
  };
  return map[id] ?? "text-slate-700 dark:text-slate-300";
}

// ─── Page component ────────────────────────────────────────────────────────────

export default function ManageMultichannelTasksPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/tasks" className="hover:text-blue-500 dark:hover:text-blue-400">Tasks</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Manage Multichannel Tasks</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-200
            dark:from-blue-900/40 dark:to-indigo-800/40 text-2xl">
            📋
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Manage Multichannel Tasks
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Manage your daily LinkedIn, calling, and outreach activities through the 360airo Task
          Manager — a structured workflow interface that keeps every touchpoint organised and on
          schedule.
        </p>
        <div className="flex items-center gap-2 text-xs mb-3 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        {/* Extension required badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold mb-8
          bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300
          border border-blue-200 dark:border-blue-500/30">
          🧩 Requires the 360airo Chrome Extension
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How It Works
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The 360airo Task Manager provides a structured view of every multichannel activity due
            each day. Tasks are grouped by channel type into dedicated trays — LinkedIn Connection
            Requests, Calls, Messages, and more — so you can work through each channel in focused
            batches without switching context.
          </p>

          {/* Extension install banner */}
          <div className="flex items-start gap-3 p-4 rounded-xl mb-6
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-lg flex-shrink-0">🧩</span>
            <div>
              <p className="text-xs font-bold text-blue-700 dark:text-blue-300 mb-1">
                Chrome Extension Required
              </p>
              <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300 mb-2">
                To run LinkedIn, calling, and other multichannel tasks from the Task Manager, you
                must have the 360airo Multichannel Chrome Extension installed and active in your
                Chrome browser.
              </p>
              <Link
                href="https://chrome.google.com/webstore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg
                  bg-blue-600 hover:bg-blue-700 text-white transition-colors"
              >
                Install Chrome Extension
                <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {featureCards.map((card) => (
              <div
                key={card.title}
                className="flex items-start gap-3 p-4 rounded-xl
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40"
              >
                <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                  text-lg flex-shrink-0 ${card.badge}`}>
                  {card.icon}
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                    {card.title}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Key behaviour callout */}
          <div className="flex items-start gap-3 p-4 rounded-xl
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-lg flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              <strong>Important:</strong> A prospect's sequence will not advance unless the
              scheduled task is explicitly marked as <strong>Done</strong> in the Task Manager.
              Skipping or ignoring a task without marking it will pause the prospect's sequence
              progression.
            </p>
          </div>
        </section>

        {/* How to access */}
        <section className="mb-10" id="access">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Accessing the Task Manager
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The Task Manager is accessible directly from the 360airo dashboard sidebar. Tasks are
            organised by channel type and due date.
          </p>

          {/* Steps */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60 mb-4">
            {[
              { num: 1, icon: "🏠", text: "Log in to your 360airo account and go to the dashboard." },
              { num: 2, icon: "📋", text: "Click Task Manager in the left sidebar navigation." },
              { num: 3, icon: "🗂️", text: "Tasks are grouped into trays by channel type (LinkedIn, Calls, Email, SMS, WhatsApp). Select a tray to view all tasks due for that channel." },
              { num: 4, icon: "👤", text: "Click on any task to open the prospect details, view notes, and review the preset content before completing the activity." },
              { num: 5, icon: "✅", text: "After completing the activity, mark the task as Done to advance the prospect to the next step in their sequence." },
            ].map((step, i) => (
              <div
                key={step.num}
                className={`flex items-start gap-4 px-5 py-4
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < 4 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
              >
                <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center
                  bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300
                  text-xs font-mono font-bold">
                  {step.num}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-lg flex-shrink-0">{step.icon}</span>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Scheduling path */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              📌 To schedule multichannel tasks for a campaign:
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                "Select Campaign",
                "Settings",
                "Schedule",
                "Configure Schedule",
              ].map((seg, i, arr) => (
                <span key={seg} className="flex items-center gap-1.5">
                  <code className={`text-xs font-mono px-2 py-1 rounded
                    ${i === arr.length - 1
                      ? "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 font-bold"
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
        </section>

        {/* Supported channels */}
        <section className="mb-10" id="channels">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Supported Channels
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            The 360airo Task Manager supports tasks across all multichannel outreach types.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { icon: "📧", label: "Email",                     badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",     req: "No extension needed" },
              { icon: "🔗", label: "LinkedIn Connection",        badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300", req: "Extension required" },
              { icon: "💬", label: "LinkedIn Message",           badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300", req: "Extension required" },
              { icon: "📨", label: "LinkedIn InMail",            badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300", req: "Paid LinkedIn plan" },
              { icon: "📞", label: "Calls",                      badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",   req: "Extension required" },
              { icon: "💬", label: "SMS / WhatsApp",             badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",     req: "No extension needed" },
            ].map((ch) => (
              <div
                key={ch.label}
                className="flex flex-col items-center gap-2 p-3 rounded-xl text-center
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40"
              >
                <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                  text-xl ${ch.badge}`}>
                  {ch.icon}
                </span>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {ch.label}
                </p>
                <span className="text-xs text-slate-400 dark:text-slate-500">{ch.req}</span>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-10" id="faq">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            {totalFaqs} questions across {faqGroups.length} categories — LinkedIn outreach, setup
            requirements, and task management.
          </p>

          {/* FAQ Group stat tiles */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {faqGroups.map((g) => (
              <a
                key={g.id}
                href={`#faq-${g.id}`}
                className={`group p-3 rounded-xl text-center border ${g.borderColor} ${g.headerBg}
                  transition-all hover:shadow-sm cursor-pointer`}
              >
                <span className="text-xl block mb-1">{g.icon}</span>
                <p className={`text-lg font-bold mb-0.5 ${groupColorClass(g.id)}`}>
                  {g.faqs.length}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">
                  {g.title}
                </p>
              </a>
            ))}
          </div>

          {/* FAQ groups */}
          {faqGroups.map((group) => (
            <div key={group.id} className="mb-8" id={`faq-${group.id}`}>
              {/* Group header */}
              <div
                className={`flex items-center gap-3 px-5 py-3 rounded-xl mb-4
                  border ${group.borderColor} ${group.headerBg}`}
              >
                <span className="text-xl">{group.icon}</span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex-1">
                  {group.title}
                </h3>
                <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${group.badge}`}>
                  {group.faqs.length} {group.faqs.length === 1 ? "question" : "questions"}
                </span>
              </div>

              <div className="space-y-3">
                {group.faqs.map((faq, i) => (
                  <div
                    key={i}
                    className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
                  >
                    {/* Question */}
                    <div className="flex items-start gap-3 px-5 py-4
                      bg-slate-100 dark:bg-slate-800/60
                      border-b border-slate-200 dark:border-slate-700/60">
                      <span
                        className={`flex-shrink-0 mt-0.5 w-5 h-5 rounded-full
                          flex items-center justify-center text-xs font-bold ${group.badge}`}
                      >
                        Q
                      </span>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{faq.q}</p>
                    </div>

                    {/* Answer */}
                    <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
                      <div className="flex items-start gap-3">
                        <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full
                          flex items-center justify-center text-xs font-bold
                          bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400">
                          A
                        </span>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {faq.a}
                        </p>
                      </div>
                      {faq.note && faq.noteType && (
                        <NoteBlock note={faq.note} noteType={faq.noteType} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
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
          <Link
            href="/docs/calling/calling-faqs"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Calling FAQs
          </Link>
          <Link
            href="/docs/tasks/run-daily-task"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Run Multichannel Daily Task <ChevronRight className="w-4 h-4" />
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
        <ul className="space-y-1.5">
          {[
            { href: "#overview",  label: "📋 How It Works" },
            { href: "#access",    label: "🗂️ Accessing Task Manager" },
            { href: "#channels",  label: "📡 Supported Channels" },
            { href: "#faq",       label: "❓ FAQs" },
            ...faqGroups.map((g) => ({
              href: `#faq-${g.id}`,
              label: `   ${g.icon} ${g.title} (${g.faqs.length})`,
            })),
            { href: "#related",   label: "Related Articles" },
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

        {/* FAQ category widget */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            FAQ Categories
          </p>
          <div className="space-y-1.5">
            {faqGroups.map((g) => (
              <a
                key={g.id}
                href={`#faq-${g.id}`}
                className="flex items-center justify-between py-1.5 px-2 rounded-lg transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400
                  hover:bg-blue-50 dark:hover:bg-blue-500/10"
              >
                <span className="flex items-center gap-1.5 text-xs">
                  <span>{g.icon}</span>
                  <span>{g.title}</span>
                </span>
                <span className={`text-xs font-mono font-bold px-1.5 py-0.5 rounded ${g.badge}`}>
                  {g.faqs.length}
                </span>
              </a>
            ))}
          </div>

          {/* Total */}
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between px-2 py-1.5 rounded-lg
              bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Total</span>
              <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400">
                {totalFaqs} FAQs
              </span>
            </div>
          </div>
        </div>

        {/* Extension badge */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="p-3 rounded-lg border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <p className="text-xs font-bold text-blue-700 dark:text-blue-300 mb-0.5">
              🧩 Requires
            </p>
            <p className="text-xs text-blue-700 dark:text-blue-300">
              360airo Chrome Extension for LinkedIn & calling tasks
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}