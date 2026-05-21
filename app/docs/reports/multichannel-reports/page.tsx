import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type SetupStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  path?: string[];
  noteType?: "info" | "warning" | "success";
  note?: string;
};

type Channel = {
  icon: string;
  label: string;
  desc: string;
  status: "available" | "development";
  style: string;
  badge: string;
  border: string;
  bg: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const setupSteps: SetupStep[] = [
  {
    num: 1,
    icon: "📊",
    title: "Navigate to Reports",
    desc: 'Go to the Reports section in the 360airo left sidebar to open the main reporting dashboard.',
    path: ["360airo Dashboard", "Reports"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 2,
    icon: "✅",
    title: "Click on Tasks",
    desc: 'Inside the Reports section, click on Tasks to access the multichannel task reporting page.',
    path: ["Reports", "Tasks"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 3,
    icon: "🏆",
    title: "View Top 5 Contributors",
    desc: "On the task reporting page, you will find detailed insights on the top 5 contributors — ranked by task assignments and completions across your team.",
    path: ["Tasks", "Top 5 Contributors"],
    noteType: "info" as const,
    note: "Top contributors are ranked by the number of tasks assigned to them and the number of tasks they have completed — giving you a clear view of team workload distribution and individual output.",
  },
  {
    num: 4,
    icon: "📡",
    title: "View Channel Task Status",
    desc: "Review the status of completed tasks broken down by outreach channel. Each channel shows task completion rates and activity volumes for a comprehensive view of your multichannel outreach efforts.",
    path: ["Tasks", "Channel Breakdown", "Completed Status"],
    noteType: "success" as const,
    note: "Channel task statuses update in real time as team members complete tasks — giving you an always-current view of multichannel outreach activity.",
  },
];

const channels: Channel[] = [
  {
    icon: "📧",
    label: "Email",
    desc: "Track completed email tasks — including manual email sends, follow-up tasks, and email-based outreach steps assigned to team members.",
    status: "available",
    style: "text-blue-700 dark:text-blue-300",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
  },
  {
    icon: "💼",
    label: "LinkedIn",
    desc: "Monitor LinkedIn task completions — connection requests, InMails, profile visits, and message tasks across all team members.",
    status: "available",
    style: "text-indigo-700 dark:text-indigo-300",
    badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    border: "border-indigo-200 dark:border-indigo-500/30",
    bg: "bg-indigo-50 dark:bg-indigo-500/10",
  },
  {
    icon: "💬",
    label: "WhatsApp",
    desc: "Track WhatsApp outreach task completions — message sends, follow-ups, and WhatsApp-based prospect engagement tasks.",
    status: "available",
    style: "text-green-700 dark:text-green-300",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
  },
  {
    icon: "📋",
    label: "General Tasks",
    desc: "View completions for manual general tasks — calls, research, CRM updates, and any custom outreach tasks assigned within 360airo campaigns.",
    status: "available",
    style: "text-violet-700 dark:text-violet-300",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
  },
  {
    icon: "📱",
    label: "SMS",
    desc: "SMS task tracking is currently under development and will be available in a future 360airo update. All other channel task statuses are fully available now.",
    status: "development",
    style: "text-slate-500 dark:text-slate-400",
    badge: "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400",
    border: "border-slate-200 dark:border-slate-700/60",
    bg: "bg-slate-50 dark:bg-slate-800/40",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Types of Campaign Reports", href: "/docs/reports/types" },
  { label: "360airo LeadFinder",        href: "/docs/features/leadfinder" },
  { label: "Campaign and Account Based Reports", href: "/docs/reports/campaign-and-account" },
  { label: "Email Reports",             href: "/docs/reports/email-reports" },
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

function PathBadges({ path }: { path: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 mt-2">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code className={`text-xs font-mono px-2 py-0.5 rounded ${
            i === arr.length - 1
              ? "bg-green-200 dark:bg-green-500/30 text-green-800 dark:text-green-200 font-bold"
              : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
          }`}>
            {seg}
          </code>
          {i < arr.length - 1 && (
            <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
          )}
        </span>
      ))}
    </div>
  );
}

// ─── Page Component ────────────────────────────────────────────────────────────

export default function MultichannelReportsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/reports" className="hover:text-blue-500 dark:hover:text-blue-400">Reports</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Multichannel Reports</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-100 to-green-200
            dark:from-indigo-900/40 dark:to-green-800/40 text-2xl">
            📡
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Multichannel Reports
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Access comprehensive task reporting for multichannel outreach in 360airo.
          Track LinkedIn, Email, WhatsApp, and General Task performance — and
          monitor top team contributors — all from the Reports → Tasks view.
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
            Overview
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            360airo's Multichannel Reports give you comprehensive visibility into
            task performance across every outreach channel in your campaigns.
            View top contributor rankings and channel-by-channel task completion
            status — all in one place under Reports → Tasks.
          </p>

          {/* Channel overview cards */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-5">
            {channels.map((ch) => (
              <a key={ch.label} href="#channels"
                className={`group flex flex-col items-center gap-1.5 p-3 rounded-xl border
                  text-center transition-all hover:shadow-md ${ch.border} ${ch.bg}`}>
                <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                  text-xl flex-shrink-0 ${ch.badge}`}>
                  {ch.icon}
                </span>
                <p className={`text-xs font-bold leading-tight ${ch.style}`}>
                  {ch.label}
                </p>
                {ch.status === "development" ? (
                  <span className="text-xs px-1.5 py-0.5 rounded-full border font-medium
                    bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400
                    border-slate-200 dark:border-slate-600">
                    🔧 Coming Soon
                  </span>
                ) : (
                  <span className="text-xs px-1.5 py-0.5 rounded-full border font-medium
                    bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300
                    border-green-200 dark:border-green-500/30">
                    ✅ Available
                  </span>
                )}
              </a>
            ))}
          </div>

          {/* Flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            {[
              { icon: "📊", label: "Reports",          style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
              { icon: "✅", label: "Tasks",             style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "🏆", label: "Top 5 Contributors", style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "📡", label: "Channel Breakdown", style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
            ].map((node, i, arr) => (
              <div key={node.label} className="flex items-center gap-2">
                <div className={`flex flex-col items-center gap-1 px-3 py-2
                  rounded-xl border ${node.style}`}>
                  <span className="text-xl">{node.icon}</span>
                  <span className="text-xs font-bold text-center leading-tight">
                    {node.label}
                  </span>
                </div>
                {i < arr.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Setup Steps */}
        <section className="mb-10" id="setup">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Access Multichannel Reports
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these 4 steps to access and interpret the multichannel task
            reports in 360airo.
          </p>

          <div className="space-y-4">
            {setupSteps.map((step, i) => (
              <div key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">

                {/* Step header */}
                <div className={`flex items-center gap-4 px-5 py-4
                  border-b border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0 ? "bg-slate-100 dark:bg-slate-800/60" : "bg-white dark:bg-slate-800/40"}`}>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold
                    bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                    {step.num}
                  </div>
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-lg flex-shrink-0">{step.icon}</span>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {step.title}
                    </p>
                  </div>
                </div>

                {/* Step body */}
                <div className={`px-5 py-4 space-y-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                  {step.path && <PathBadges path={step.path} />}
                  {step.noteType && step.note && (
                    <NoteBlock note={step.note} noteType={step.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Top 5 contributors */}
        <section className="mb-10" id="contributors">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Top 5 Contributors
          </h2>
          <div className="rounded-xl overflow-hidden border border-amber-200 dark:border-amber-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-amber-200 dark:border-amber-500/30
              bg-amber-50 dark:bg-amber-500/10">
              <span className="text-xl">🏆</span>
              <p className="text-sm font-bold text-amber-700 dark:text-amber-300">
                Task Assignment and Completion Leaderboard
              </p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700/40">
              {[
                { rank: 1, medal: "🥇", label: "Top Contributor",  desc: "Highest number of tasks assigned and completed across all channels" },
                { rank: 2, medal: "🥈", label: "2nd Contributor",  desc: "Second highest overall task assignment and completion volume" },
                { rank: 3, medal: "🥉", label: "3rd Contributor",  desc: "Third in total task assignments completed across outreach channels" },
                { rank: 4, medal: "4️⃣",  label: "4th Contributor", desc: "Fourth ranked team member by task completion volume" },
                { rank: 5, medal: "5️⃣",  label: "5th Contributor", desc: "Fifth ranked — useful for spotting workload imbalances across the team" },
              ].map((r, i) => (
                <div key={r.rank}
                  className={`flex items-start gap-4 px-5 py-3
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <span className="text-xl flex-shrink-0 mt-0.5">{r.medal}</span>
                  <div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                      {r.label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {r.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3">
            <NoteBlock
              noteType="info"
              note="The Top 5 Contributors leaderboard helps managers and team leads identify high performers, spot uneven workload distribution, and recognise team members who are driving the most outreach activity."
            />
          </div>
        </section>

        {/* Channels */}
        <section className="mb-10" id="channels">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Supported Outreach Channels
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The task reporting page shows completed task status broken down
            across the following outreach channels.
          </p>

          <div className="space-y-3">
            {channels.map((ch, i) => (
              <div key={ch.label}
                className={`rounded-xl overflow-hidden border ${ch.border}`}>

                {/* Channel header */}
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${ch.border} ${ch.bg}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 ${ch.badge}`}>
                    {ch.icon}
                  </span>
                  <p className={`text-sm font-bold ${ch.style}`}>{ch.label}</p>
                  <span className="ml-auto">
                    {ch.status === "development" ? (
                      <span className="text-xs px-2 py-0.5 rounded-full border font-semibold
                        bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400
                        border-slate-200 dark:border-slate-600">
                        🔧 Under Development
                      </span>
                    ) : (
                      <span className="text-xs px-2 py-0.5 rounded-full border font-semibold
                        bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300
                        border-green-200 dark:border-green-500/30">
                        ✅ Available
                      </span>
                    )}
                  </span>
                </div>

                {/* Channel body */}
                <div className={`px-5 py-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {ch.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <NoteBlock
              noteType="warning"
              note="SMS task tracking is currently under development in 360airo. Email, LinkedIn, WhatsApp, and General Tasks are fully available now. SMS reporting will be announced when released."
            />
          </div>
        </section>

        {/* Channel status summary table */}
        <section className="mb-10" id="summary">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Channel Availability Summary
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">📋</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Multichannel Task Reporting — Channel Status
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/40
                    border-b border-slate-200 dark:border-slate-700/60">
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400">Channel</th>
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400">Task Types Tracked</th>
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { icon: "📧", label: "Email",          tasks: "Manual sends, follow-ups, email steps",        status: "✅ Available" },
                    { icon: "💼", label: "LinkedIn",       tasks: "Connection requests, InMails, messages",        status: "✅ Available" },
                    { icon: "💬", label: "WhatsApp",       tasks: "Message sends, follow-ups, engagement tasks",   status: "✅ Available" },
                    { icon: "📋", label: "General Tasks",  tasks: "Calls, research, CRM updates, custom tasks",    status: "✅ Available" },
                    { icon: "📱", label: "SMS",            tasks: "SMS message tasks",                             status: "🔧 Under Development" },
                  ].map((row, i) => (
                    <tr key={row.label}
                      className={`border-b border-slate-200 dark:border-slate-700/60
                        ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                      <td className="px-4 py-2.5">
                        <span className="flex items-center gap-2">
                          <span>{row.icon}</span>
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {row.label}
                          </span>
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">
                        {row.tasks}
                      </td>
                      <td className="px-4 py-2.5">
                        <span className={`font-semibold ${
                          row.status.startsWith("✅")
                            ? "text-green-600 dark:text-green-400"
                            : "text-slate-500 dark:text-slate-400"
                        }`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
                icon: "📈",
                title: "Types of Campaign Reports",
                desc: "Explore all 8 detailed 360airo report types — prospect, team leaderboard, templates, prospect lists, link clicks, best time to send, category, and click tracking",
                href: "/docs/reports/types",
                badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
                border: "border-violet-200 dark:border-violet-500/30",
                bg: "bg-violet-50 dark:bg-violet-500/10",
                chevron: "text-violet-400 dark:text-violet-500",
              },
              {
                icon: "🔍",
                title: "360airo LeadFinder",
                desc: "Discover and import high-quality leads directly into 360airo campaigns — built-in lead discovery and prospecting inside your 360airo account",
                href: "/docs/features/leadfinder",
                badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
                chevron: "text-blue-400 dark:text-blue-500",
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
          <Link
            href="/docs/reports/types"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Types of Campaign Reports
          </Link>
          <Link
            href="/docs/features/leadfinder"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            360airo LeadFinder <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",      label: "📡 Overview" },
            { href: "#setup",         label: "⚙️ Access Steps (4)" },
            { href: "#contributors",  label: "🏆 Top 5 Contributors" },
            { href: "#channels",      label: "📡 Supported Channels (5)" },
            { href: "#summary",       label: "📋 Channel Availability" },
            { href: "#learn",         label: "📖 Learn About" },
            { href: "#related",       label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-indigo-600 dark:hover:text-indigo-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Channel quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Channels
          </p>
          <div className="space-y-1.5">
            {channels.map((ch) => (
              <a key={ch.label} href="#channels"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${ch.border} ${ch.bg}`}>
                <span className="text-sm flex-shrink-0">{ch.icon}</span>
                <span className={`text-xs font-medium line-clamp-1 ${ch.style}`}>
                  {ch.label}
                </span>
                <span className="ml-auto text-xs flex-shrink-0">
                  {ch.status === "development" ? "🔧" : "✅"}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Steps quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            4 Access Steps
          </p>
          <div className="space-y-1.5">
            {setupSteps.map((step) => (
              <a key={step.num} href="#setup"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-indigo-600 dark:hover:text-indigo-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                  {step.num}
                </span>
                <span className="line-clamp-1">{step.icon} {step.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">🏆</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              The Top 5 Contributors leaderboard helps identify workload imbalances
              and recognise high-performing team members.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-sm flex-shrink-0">✅</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              Email, LinkedIn, WhatsApp, and General Tasks are fully available now.
              SMS reporting is coming soon.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-indigo-200 dark:border-indigo-500/30
            bg-indigo-50 dark:bg-indigo-500/10">
            <span className="text-sm flex-shrink-0">📡</span>
            <p className="text-xs leading-relaxed text-indigo-700 dark:text-indigo-300">
              Access via Reports → Tasks for a full breakdown of all channel task
              completions and contributor rankings.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}