import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type TaskType = {
  icon: string;
  label: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const taskTypes: TaskType[] = [
  {
    icon: "✉️",
    label: "Manual Email",
    desc: "Create a manual email task to draft and send a personalised follow-up email to the prospect outside of the automated sequence — ideal for high-priority or warm replies.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    accentText: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "📞",
    label: "Calling",
    desc: "Create a call task to remind yourself or a team member to phone the prospect directly. Calling tasks are perfect for hot leads who have replied positively and are ready for a conversation.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    accentText: "text-green-700 dark:text-green-300",
  },
  {
    icon: "💼",
    label: "LinkedIn",
    desc: "Create a LinkedIn outreach task to connect with, message, or engage the prospect on LinkedIn — extending your outreach beyond email for a true multichannel touch.",
    badge: "bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300",
    border: "border-sky-200 dark:border-sky-500/30",
    bg: "bg-sky-50 dark:bg-sky-500/10",
    accentText: "text-sky-700 dark:text-sky-300",
  },
  {
    icon: "💬",
    label: "WhatsApp",
    desc: "Create a WhatsApp task to follow up with the prospect via messaging. WhatsApp tasks are ideal for markets where messaging apps are the preferred communication channel.",
    badge: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    accentText: "text-emerald-700 dark:text-emerald-300",
  },
];

const taskSteps = [
  {
    num: 1,
    icon: "➕",
    title: "Click the plus icon in the email section",
    desc: "Inside the 360airo Shared Inbox, open the prospect's email conversation. Click the plus ( + ) icon located in the email section of the conversation panel to begin creating a new task.",
    note: "The plus icon is located directly within the conversation view — you do not need to navigate away from the inbox or open a separate task manager to create a follow-up task.",
    noteType: "info" as const,
  },
  {
    num: 2,
    icon: "📋",
    title: "Choose your task type from the pop-up",
    desc: "Once you click the plus icon, the Task Creation pop-up will open. From here you can select the type of task you want to create — Manual Email, Calling, LinkedIn, or WhatsApp. Fill in the relevant task details and confirm to save the task.",
    note: "Tasks created from the inbox are linked directly to the prospect's conversation thread — giving you and your team full context when the task is actioned.",
    noteType: "success" as const,
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Sentiment Analysis",      href: "/docs/campaigns/reply-sentiment" },
  { label: "Campaign Inbox",          href: "/docs/campaigns/inbox" },
  { label: "Assign Tags to Prospects", href: "/docs/prospects/tags" },
  { label: "Prospect History / Timeline", href: "/docs/prospects/history-timeline" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function NoteBlock({
  note,
  noteType,
}: {
  note: string;
  noteType: "info" | "warning" | "success";
}) {
  const styles = {
    info:    { border: "border-blue-200 dark:border-blue-500/30",   bg: "bg-blue-50 dark:bg-blue-500/10",   text: "text-blue-700 dark:text-blue-300",   icon: "💡" },
    warning: { border: "border-amber-200 dark:border-amber-500/30", bg: "bg-amber-50 dark:bg-amber-500/10", text: "text-amber-700 dark:text-amber-300", icon: "⚠️" },
    success: { border: "border-green-200 dark:border-green-500/30", bg: "bg-green-50 dark:bg-green-500/10", text: "text-green-700 dark:text-green-300", icon: "✅" },
  };
  const s = styles[noteType];
  return (
    <div className={`flex items-start gap-2 p-3 rounded-lg border ${s.border} ${s.bg}`}>
      <span className="text-sm flex-shrink-0">{s.icon}</span>
      <p className={`text-xs leading-relaxed ${s.text}`}>{note}</p>
    </div>
  );
}

// ─── Page component ────────────────────────────────────────────────────────────

export default function TaskCreationFromInboxPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Task Creation from Inbox</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-orange-100 to-amber-200
            dark:from-orange-900/40 dark:to-amber-800/40 text-2xl">
            ✅
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Task Creation from Inbox
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Create tasks directly from your 360airo Shared Inbox. Quickly assign Manual Email,
          Calling, LinkedIn, or WhatsApp follow-ups for seamless multichannel prospect
          management — without leaving the conversation.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Is Task Creation from Inbox?
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            360airo lets you create follow-up tasks directly from a prospect's reply inside
            the Shared Inbox. Instead of switching to a separate task manager or noting
            follow-ups manually, you can assign a Manual Email, Calling, LinkedIn, or
            WhatsApp task in seconds — right from the conversation thread where the reply
            arrived. This keeps your team's actions organised, contextual, and always linked
            to the right prospect.
          </p>

          {/* 4 task type overview banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
            {taskTypes.map((t) => (
              <div
                key={t.label}
                className={`flex flex-col items-center gap-2 p-3 rounded-xl text-center
                  border ${t.border} ${t.bg}`}
              >
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 ${t.badge}`}>
                  {t.icon}
                </span>
                <p className={`text-xs font-bold ${t.accentText}`}>{t.label}</p>
              </div>
            ))}
          </div>

          <NoteBlock
            note="Tasks created from the Shared Inbox are instantly linked to the prospect's conversation — your team always has full context when the task appears in their task queue."
            noteType="info"
          />
        </section>

        {/* Task types */}
        <section className="mb-10" id="task-types">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Task Types Available
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            When you click the plus icon in the 360airo Shared Inbox, you can choose from
            four task types — each designed for a different follow-up channel.
          </p>

          <div className="space-y-3">
            {taskTypes.map((task) => (
              <div
                key={task.label}
                className={`rounded-xl overflow-hidden border ${task.border}`}
              >
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${task.border} ${task.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${task.badge}`}>
                    {task.icon}
                  </span>
                  <p className={`text-sm font-bold ${task.accentText}`}>{task.label}</p>
                </div>
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {task.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Create a Task from the Inbox
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Creating a follow-up task from the 360airo Shared Inbox takes just two steps.
          </p>

          {/* Navigation path */}
          <div className="flex items-start gap-3 p-4 rounded-xl mb-6
            border border-orange-200 dark:border-orange-500/30
            bg-orange-50 dark:bg-orange-500/10">
            <span className="text-lg flex-shrink-0">🗂️</span>
            <div>
              <p className="text-xs font-bold text-orange-700 dark:text-orange-300 mb-1.5">
                Navigation path
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  "Shared Inbox",
                  "Open Conversation",
                  "Click + Icon",
                  "Select Task Type",
                  "Confirm ✓",
                ].map((seg, i, arr) => (
                  <span key={seg} className="flex items-center gap-1.5">
                    <code
                      className={`text-xs font-mono px-2 py-0.5 rounded ${
                        i === arr.length - 1
                          ? "bg-orange-200 dark:bg-orange-500/30 text-orange-800 dark:text-orange-200 font-bold"
                          : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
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
            </div>
          </div>

          {/* Step cards */}
          <div className="space-y-4">
            {taskSteps.map((step, i) => (
              <div
                key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div
                  className={`flex items-start gap-4 px-5 py-4
                    border-b border-slate-200 dark:border-slate-700/60
                    ${i % 2 === 0
                      ? "bg-slate-100 dark:bg-slate-800/60"
                      : "bg-white dark:bg-slate-800/40"}`}
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold mt-0.5
                    bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300">
                    {step.num}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{step.icon}</span>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {step.title}
                    </p>
                  </div>
                </div>
                <div
                  className={`px-5 py-4 space-y-3
                    ${i % 2 === 0
                      ? "bg-white dark:bg-slate-800/30"
                      : "bg-slate-50 dark:bg-slate-800/20"}`}
                >
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                  {step.note && (
                    <NoteBlock note={step.note} noteType={step.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why use it */}
        <section className="mb-10" id="why">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Why Create Tasks Directly from the Inbox?
          </h2>
          <div className="rounded-xl overflow-hidden border border-orange-200 dark:border-orange-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-orange-200 dark:border-orange-500/30
              bg-orange-50 dark:bg-orange-500/10">
              <span className="text-xl">⚡</span>
              <p className="text-sm font-bold text-orange-700 dark:text-orange-300">
                Faster follow-ups, zero context switching
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                When a prospect replies to your campaign, the window to act is narrow.
                Creating a follow-up task from inside the conversation ensures that no reply
                gets lost in a to-do list that's disconnected from the actual thread.
                Every task you create from the inbox stays attached to the prospect — giving
                you and your team the full reply context when the task is due.
              </p>
              <div className="space-y-2">
                {[
                  { icon: "⚡", text: "Create tasks in two clicks without leaving the inbox view" },
                  { icon: "🔗", text: "Every task is linked to the prospect's conversation thread for full context" },
                  { icon: "📣", text: "Cover all follow-up channels — email, call, LinkedIn, and WhatsApp — from one place" },
                  { icon: "👥", text: "Assign tasks to any team member directly from the task creation pop-up" },
                  { icon: "📋", text: "Tasks appear in your team's task queue alongside all other 360airo tasks — no separate tool needed" },
                ].map((item) => (
                  <div key={item.text} className="flex items-start gap-3 text-xs
                    leading-relaxed text-slate-600 dark:text-slate-400">
                    <span className="flex-shrink-0 text-base -mt-0.5">{item.icon}</span>
                    {item.text}
                  </div>
                ))}
              </div>
              <NoteBlock
                note="Using inbox tasks keeps your entire follow-up workflow inside 360airo — no need for a separate CRM task tool, sticky notes, or third-party reminder apps."
                noteType="success"
              />
            </div>
          </div>
        </section>

        {/* Learn About */}
        <section className="mb-10" id="learn">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Learn About
          </h2>
          <div className="space-y-3">
            {[
              {
                icon: "💬",
                title: "Sentiment Analysis",
                desc: "Tag prospect replies as Positive, Objection, Referral, Do Not Contact, or Other — and use sentiment data to improve your outreach strategy",
                href: "/docs/campaigns/reply-sentiment",
                badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
                border: "border-purple-200 dark:border-purple-500/30",
                bg: "bg-purple-50 dark:bg-purple-500/10",
                chevron: "text-purple-400 dark:text-purple-500",
              },
              {
                icon: "📥",
                title: "Campaign Inbox",
                desc: "Manage all prospect replies from every campaign in one unified inbox — the home of task creation, sentiment tagging, AI replies, and multi-mailbox communication",
                href: "/docs/campaigns/inbox",
                badge: "bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300",
                border: "border-sky-200 dark:border-sky-500/30",
                bg: "bg-sky-50 dark:bg-sky-500/10",
                chevron: "text-sky-400 dark:text-sky-500",
              },
            ].map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className={`group flex items-center justify-between p-4 rounded-xl
                  transition-all border ${card.border} ${card.bg} hover:shadow-md`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${card.badge}`}>
                    {card.icon}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-0.5">
                      {card.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{card.desc}</p>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform
                  group-hover:translate-x-0.5 ${card.chevron}`} />
              </Link>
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
                  hover:border-orange-400/30 dark:hover:border-orange-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-orange-600 dark:group-hover:text-orange-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-orange-600 dark:group-hover:text-orange-400" />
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
            href="/docs/campaigns/reply-sentiment"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Sentiment Analysis
          </Link>
          <Link
            href="/docs/campaigns/inbox"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Campaign Inbox <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",    label: "✅ What Is It?" },
            { href: "#task-types",  label: "📋 Task Types (4)" },
            { href: "#steps",       label: "⚡ Steps (2)" },
            { href: "#why",         label: "🎯 Why Use It?" },
            { href: "#learn",       label: "📖 Learn About" },
            { href: "#related",     label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-orange-600 dark:hover:text-orange-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Task types quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Task Types
          </p>
          <div className="space-y-1.5">
            {taskTypes.map((t) => (
              <a
                key={t.label}
                href="#task-types"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg
                  transition-colors border ${t.border} ${t.bg} hover:shadow-sm`}
              >
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center
                  text-base flex-shrink-0 ${t.badge}`}>
                  {t.icon}
                </span>
                <span className={`text-xs font-medium ${t.accentText}`}>{t.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Steps quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Steps
          </p>
          <div className="space-y-1.5">
            {taskSteps.map((step) => (
              <a
                key={step.num}
                href="#steps"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-orange-600 dark:hover:text-orange-400"
              >
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-bold
                  bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300">
                  {step.num}
                </span>
                <span className="flex-shrink-0">{step.icon}</span>
                <span className="line-clamp-1 leading-snug">
                  {step.title.length > 24 ? step.title.slice(0, 24) + "…" : step.title}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Navigation path */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Navigation Path
          </p>
          <div className="space-y-1.5">
            {[
              "Shared Inbox",
              "Open Conversation",
              "Click + Icon",
              "Select Task Type",
              "Confirm ✓",
            ].map((seg, i, arr) => (
              <div key={seg} className="flex items-center gap-1.5">
                {i > 0 && (
                  <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                )}
                <code
                  className={`text-xs font-mono px-2 py-0.5 rounded ${
                    i === arr.length - 1
                      ? "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 font-bold"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {seg}
                </code>
              </div>
            ))}
          </div>
        </div>

        {/* Key note */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-orange-200 dark:border-orange-500/30
            bg-orange-50 dark:bg-orange-500/10">
            <span className="text-sm flex-shrink-0">⚡</span>
            <p className="text-xs leading-relaxed text-orange-700 dark:text-orange-300">
              Two clicks from any reply — create a call, email, LinkedIn, or WhatsApp task without leaving the inbox.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}