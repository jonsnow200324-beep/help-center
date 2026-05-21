import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function TaskPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/app-section" className="hover:text-blue-500 dark:hover:text-blue-400">App Section</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Tasks</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Tasks
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn to use 360airo&apos;s task manager to execute cold email, calls, LinkedIn steps, and approve AI-generated personalized email content in one place.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>
        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="leading-relaxed text-base mb-4 text-slate-700 dark:text-slate-300">
            The tasks tab helps you stay on top of outreach activities across multiple channels like email, calls, LinkedIn, WhatsApp, and SMS. It provides a centralized view to track pending or failed tasks, monitor deadlines, and execute multichannel outreach efficiently.
          </p>
          <div className="p-4 rounded-xl
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              💡 <strong>Note:</strong> Most actions in co-pilot mode such as making calls, executing semi-automated LinkedIn steps, or approving magic content are routed through the Task Manager — making it the go-to space for managing your daily outreach activities.
            </p>
          </div>
        </section>

        {/* Managing Tasks */}
        <section className="mb-10" id="managing">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Managing Your Tasks
          </h2>
          <div className="space-y-3">
            {[
              { icon: "📊", title: "View Task Summary",   description: "Check due, completed, and failed tasks at the top of the task manager." },
              { icon: "📡", title: "Filter by Channel",   description: "Select specific channels (Email, Call, LinkedIn, WhatsApp, etc.) to narrow your view." },
              { icon: "🔍", title: "Review Task Details", description: "See prospect names, due times, assignees, and associated campaigns." },
              { icon: "▶️", title: "Execute Tasks",       description: "Click the run button to complete pending activities immediately." },
              { icon: "➕", title: "Add Manual Tasks",    description: "Create custom tasks for specific prospects outside of sequences." },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0
                  bg-slate-200 dark:bg-slate-700">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Task Status */}
        <section className="mb-10" id="task-status">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Understanding Task Status
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {[
              { icon: "⏰", label: "Due",       desc: "Pending tasks that need attention.",    color: "border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/5" },
              { icon: "✅", label: "Completed", desc: "Tasks you've marked as done.",          color: "border-green-300 dark:border-green-500/40 bg-green-50 dark:bg-green-500/5" },
              { icon: "❌", label: "Failed",    desc: "Tasks that couldn't be executed.",      color: "border-red-300 dark:border-red-500/40 bg-red-50 dark:bg-red-500/5" },
            ].map((item) => (
              <div key={item.label} className={`p-4 rounded-xl border text-center ${item.color}`}>
                <div className="text-2xl mb-2">{item.icon}</div>
                <p className="font-semibold text-sm text-slate-900 dark:text-white">{item.label}</p>
                <p className="text-xs mt-1 text-slate-500 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Task Table Info */}
          <h3 className="text-base font-semibold mb-3 text-slate-900 dark:text-white">
            Task Table Information
          </h3>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700
                  bg-slate-100 dark:bg-slate-800">
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
                    Column
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  { col: "Prospect Name", desc: "The contact associated with this task" },
                  { col: "Task Status",   desc: "Due, Completed, or Failed" },
                  { col: "Due Time",      desc: "Displayed in your local timezone" },
                  { col: "Assignee",      desc: "Team member responsible for the task" },
                  { col: "Campaign",      desc: "Associated outreach campaign" },
                  { col: "Action",        desc: "Run button to execute the task" },
                ].map((row, i) => (
                  <tr key={row.col} className={`border-b border-slate-200 dark:border-slate-700/50 ${
                    i % 2 === 0
                      ? "bg-slate-50 dark:bg-slate-800/20"
                      : "bg-white dark:bg-transparent"
                  }`}>
                    <td className="px-4 py-3 font-medium text-blue-600 dark:text-blue-400">
                      {row.col}
                    </td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                      {row.desc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 mb-8 flex items-center justify-between
          border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-500">Did this page help you?</p>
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
          <Link href="/docs/app-section/campaign-inbox"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Campaign Inbox
          </Link>
          <Link href="/docs/app-section/lead-finder"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            LeadFinder <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      {/* Table of Contents */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#overview",     label: "Overview" },
            { href: "#managing",     label: "Managing Tasks" },
            { href: "#task-status",  label: "Task Status" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-xs block py-0.5 transition-colors
                text-slate-500 dark:text-slate-400
                hover:text-blue-600 dark:hover:text-blue-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}