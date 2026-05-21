import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type TaskStatus = {
  icon: string;
  label: string;
  desc: string;
  badge: string;
  borderColor: string;
  bg: string;
};

type TaskCategory = {
  icon: string;
  label: string;
  badge: string;
};

type TaskTab = {
  label: string;
  desc: string;
  badge: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const taskTabs: TaskTab[] = [
  { label: "Today",     desc: "Tasks due today",                              badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" },
  { label: "Upcoming",  desc: "Tasks scheduled for future dates",             badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300" },
  { label: "Due",       desc: "Overdue tasks that were not completed",        badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300" },
  { label: "Completed", desc: "Tasks that have been marked as done",          badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300" },
  { label: "Skipped",   desc: "Tasks that were skipped",                      badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300" },
  { label: "Snoozed",   desc: "Tasks postponed — will reappear after snooze", badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300" },
  { label: "Archived",  desc: "Tasks that have been archived",                badge: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300" },
];

const taskCategories: TaskCategory[] = [
  { icon: "📧", label: "Email",        badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" },
  { icon: "🔗", label: "LinkedIn",     badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300" },
  { icon: "💬", label: "SMS",          badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300" },
  { icon: "🟢", label: "WhatsApp",     badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300" },
  { icon: "📞", label: "Calling",      badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300" },
  { icon: "📋", label: "General Task", badge: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300" },
];

const taskStatuses: TaskStatus[] = [
  {
    icon: "✅",
    label: "Mark Task Complete",
    desc: "Marks the existing task as done. The campaign sequence is considered complete for this prospect — no further steps will be triggered.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    borderColor: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
  },
  {
    icon: "▶️",
    label: "Done and Proceed",
    desc: "Marks the existing task as done and automatically starts the next task in the prospect's sequence. Use this to keep the sequence moving forward after completing the activity.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    borderColor: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
  },
  {
    icon: "⏭️",
    label: "Skip",
    desc: "Marks the existing task as skipped and automatically starts the next task in the sequence. Use this when you want to bypass a specific step without stopping the prospect's progression.",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    borderColor: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
  },
  {
    icon: "💤",
    label: "Snooze",
    desc: "Marks the existing task as snoozed. The task will reappear in your task list once the snooze period has ended. Use this when you need to defer a task temporarily.",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    borderColor: "border-purple-200 dark:border-purple-500/30",
    bg: "bg-purple-50 dark:bg-purple-500/10",
  },
  {
    icon: "🗑️",
    label: "Delete",
    desc: "Permanently deletes the existing task. The task will be removed from the task list and cannot be recovered. The prospect's sequence will not advance.",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    borderColor: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
  },
];

const steps = [
  {
    num: 1,
    icon: "📋",
    title: "Open the Task Manager",
    desc: 'Click on the Tasks tab in the left-hand sidebar of your 360airo dashboard.',
  },
  {
    num: 2,
    icon: "🗂️",
    title: "Navigate to Your Tasks",
    desc: 'You will see tasks categorised by status tabs: Today, Upcoming, Due, Completed, Skipped, Snoozed, and Archived. By default, you will land on the Today tab. Use the channel filter to switch between Email, LinkedIn, SMS, WhatsApp, Calling, General Task, or All.',
  },
  {
    num: 3,
    icon: "👤",
    title: "Select the Assignee",
    desc: 'Choose the assignee from the dropdown list of available team members to view tasks assigned to a specific user.',
  },
  {
    num: 4,
    icon: "☑️",
    title: "Select Tasks to Run",
    desc: 'Choose tasks one by one or select multiple tasks at once using the checkboxes. Then click Run or Run Selected Tasks to begin execution.',
  },
  {
    num: 5,
    icon: "🪟",
    title: "Tasks Open in Pop-up",
    desc: 'The selected tasks will open one by one in a new pop-up window via the 360airo Chrome Extension. Complete each activity as prompted.',
  },
  {
    num: 6,
    icon: "🔁",
    title: "Repeat for All Channel Types",
    desc: 'Follow the same process for all task types — LinkedIn outreach, email sending, WhatsApp messaging, calling tasks, and general tasks.',
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Manage Multichannel Tasks",  href: "/docs/tasks/manage-multichannel-tasks" },
  { label: "A/B Testing in 360airo",     href: "/docs/campaigns/ab-testing" },
  { label: "Call Disposition Agent",     href: "/docs/calling/call-dispositions" },
  { label: "Call Recording",            href: "/docs/calling/call-recording" },
];

// ─── Page component ────────────────────────────────────────────────────────────

export default function RunMultichannelDailyTaskPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/tasks" className="hover:text-blue-500 dark:hover:text-blue-400">Tasks</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Run Multichannel Daily Task</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-green-100 to-teal-200
            dark:from-green-900/40 dark:to-teal-800/40 text-2xl">
            ▶️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Run Multichannel Daily Task
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          A step-by-step guide to running LinkedIn, email, WhatsApp, calling, and other
          multichannel tasks manually in 360airo — with full task status management options.
        </p>
        <div className="flex items-center gap-2 text-xs mb-3 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        {/* Extension badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold mb-8
          bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300
          border border-blue-200 dark:border-blue-500/30">
          🧩 Requires the 360airo Chrome Extension
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Run a Multichannel Task Manually
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these steps to manually execute multichannel tasks from the 360airo Task Manager.
          </p>

          <div className="space-y-3">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className={`flex items-start gap-4 p-5 rounded-xl border
                  border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0
                    ? "bg-white dark:bg-slate-800/40"
                    : "bg-slate-50 dark:bg-slate-800/20"
                  }`}
              >
                {/* Step number */}
                <div className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center
                  bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300
                  text-sm font-mono font-bold">
                  {step.num}
                </div>
                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-lg">{step.icon}</span>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {step.title}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Extension note */}
          <div className="mt-4 flex items-start gap-3 p-4 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-lg flex-shrink-0">🧩</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              <strong>Chrome Extension required.</strong> Tasks opened via Run will launch in a
              pop-up powered by the 360airo Multichannel Chrome Extension. Ensure the extension is
              installed and active in Chrome before running tasks.
            </p>
          </div>
        </section>

        {/* Task tabs */}
        <section className="mb-10" id="task-tabs">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Task Status Tabs
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The Task Manager organises all tasks into 7 status tabs. By default, you land on the
            <strong className="text-slate-700 dark:text-slate-300"> Today</strong> tab showing all
            tasks due for the current day.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {taskTabs.map((tab, i) => (
              <div
                key={tab.label}
                className={`flex items-start gap-3 p-3.5 rounded-xl border
                  border-slate-200 dark:border-slate-700/60
                  ${i === 0
                    ? "bg-blue-50/60 dark:bg-blue-500/5"
                    : "bg-slate-50 dark:bg-slate-800/30"
                  }`}
              >
                <span className={`flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-bold ${tab.badge}`}>
                  {tab.label}
                  {i === 0 && (
                    <span className="ml-1 text-xs font-normal opacity-70">(default)</span>
                  )}
                </span>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 mt-0.5">
                  {tab.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Channel types */}
        <section className="mb-10" id="channels">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Channel Task Categories
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            Within each status tab, use the channel filter to view tasks for a specific outreach
            channel. <strong className="text-slate-700 dark:text-slate-300">All</strong> is the
            default selection.
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {/* All pill */}
            <div className="flex flex-col items-center gap-2 p-3 rounded-xl text-center
              border border-slate-300 dark:border-slate-600
              bg-slate-100 dark:bg-slate-800">
              <span className="w-9 h-9 rounded-lg flex items-center justify-center text-xl
                bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                🗂️
              </span>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">All</p>
              <span className="text-xs text-slate-400 dark:text-slate-500">Default</span>
            </div>
            {/* Channel tiles */}
            {taskCategories.map((ch) => (
              <div
                key={ch.label}
                className="flex flex-col items-center gap-2 p-3 rounded-xl text-center
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40"
              >
                <span className={`w-9 h-9 rounded-lg flex items-center justify-center text-xl ${ch.badge}`}>
                  {ch.icon}
                </span>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                  {ch.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Task status options */}
        <section className="mb-10" id="status-options">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Task Status Options
          </h2>
          <p className="text-sm mb-2 text-slate-500 dark:text-slate-400">
            Even when completing a task manually, you must update the task status in 360airo to
            ensure the prospect's sequence progresses correctly. There are 5 status options
            available for each task.
          </p>

          {/* Important note */}
          <div className="flex items-start gap-3 p-4 rounded-xl mb-5
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-lg flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              <strong>Important:</strong> If a task is completed manually (outside 360airo), you
              must still update the task status inside the platform. Without updating the status,
              the prospect's sequence will not advance and the activity will not be logged.
            </p>
          </div>

          {/* Status cards */}
          <div className="space-y-3">
            {taskStatuses.map((status, i) => (
              <div
                key={status.label}
                className={`flex items-start gap-4 p-4 rounded-xl border ${status.borderColor} ${status.bg}`}
              >
                {/* Index + icon */}
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center
                    text-xs font-mono font-bold ${status.badge}`}>
                    {String.fromCharCode(105 + i) /* i, ii, iii... */}
                  </span>
                  <span className="text-xl">{status.icon}</span>
                </div>
                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${status.badge}`}>
                      {status.label}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {status.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick reference table */}
        <section className="mb-10" id="quick-ref">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Status Options — Quick Reference
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {/* Table header */}
            <div className="grid grid-cols-3 gap-0 px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Status Option</p>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Task State</p>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Sequence Advances?</p>
            </div>
            {/* Table rows */}
            {[
              { label: "Mark Task Complete", state: "Done",    advances: "No — sequence ends",     advBadge: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400" },
              { label: "Done and Proceed",   state: "Done",    advances: "Yes — next step starts",  advBadge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300" },
              { label: "Skip",               state: "Skipped", advances: "Yes — next step starts",  advBadge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300" },
              { label: "Snooze",             state: "Snoozed", advances: "No — reappears later",    advBadge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300" },
              { label: "Delete",             state: "Deleted", advances: "No — task removed",       advBadge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300" },
            ].map((row, i, arr) => (
              <div
                key={row.label}
                className={`grid grid-cols-3 gap-0 px-5 py-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < arr.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
              >
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 self-center">
                  {row.label}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 self-center">{row.state}</p>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full self-center w-fit ${row.advBadge}`}>
                  {row.advances}
                </span>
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
                  hover:border-green-400/30 dark:hover:border-green-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-green-600 dark:group-hover:text-green-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-green-600 dark:group-hover:text-green-400" />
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
            href="/docs/tasks/manage-multichannel-tasks"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Manage Multichannel Tasks
          </Link>
          <Link
            href="/docs/campaigns/ab-testing"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            A/B Testing in 360airo <ChevronRight className="w-4 h-4" />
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
            { href: "#steps",          label: "▶️ Run Task Manually (6 Steps)" },
            { href: "#task-tabs",      label: "🗂️ Task Status Tabs (7)" },
            { href: "#channels",       label: "📡 Channel Categories" },
            { href: "#status-options", label: "⚙️ Status Options (5)" },
            { href: "#quick-ref",      label: "📊 Quick Reference Table" },
            { href: "#related",        label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-green-600 dark:hover:text-green-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Status options quick-ref in sidebar */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Status Options
          </p>
          <div className="space-y-1.5">
            {taskStatuses.map((s) => (
              <a
                key={s.label}
                href="#status-options"
                className="flex items-center gap-2 py-1.5 px-2 rounded-lg transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-green-600 dark:hover:text-green-400
                  hover:bg-green-50 dark:hover:bg-green-500/10"
              >
                <span className="text-sm">{s.icon}</span>
                <span className="text-xs">{s.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Extension reminder */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="p-3 rounded-lg border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <p className="text-xs font-bold text-blue-700 dark:text-blue-300 mb-0.5">🧩 Requires</p>
            <p className="text-xs text-blue-700 dark:text-blue-300">
              360airo Chrome Extension for task pop-up execution
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}