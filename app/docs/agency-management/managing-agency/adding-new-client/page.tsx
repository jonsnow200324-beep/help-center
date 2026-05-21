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

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const setupSteps: SetupStep[] = [
  {
    num: 1,
    icon: "⚙️",
    title: "Go to Settings → Agency Settings",
    desc: "Log in to your 360airo agency account. Navigate to Settings in the left sidebar, then click on Agency Settings to open the agency management panel.",
    path: ["360airo Dashboard", "Settings", "Agency Settings"],
    noteType: "info" as const,
    note: "When you log in to a 360airo agency account, you will land on the agency dashboard — the central hub from which you can manage all your client accounts without logging out.",
  },
  {
    num: 2,
    icon: "👥",
    title: "Go to User Management → Create New Team",
    desc: 'Inside Agency Settings, click on User Management. Then click the "Create New Team" button to begin creating a new client workspace under your agency account.',
    path: ["Agency Settings", "User Management", "Create New Team"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 3,
    icon: "🏷️",
    title: "Name Your Client and Click Create",
    desc: 'Give a name to your new client — this will be the name of their team workspace inside your 360airo agency account. Then click "Create" to finalise the new client account.',
    path: ["Enter Client Name", "Create ✓"],
    noteType: "success" as const,
    note: "Your new client account is created instantly. You can now manage it yourself, invite a team member to manage it on your behalf, or invite the client directly so they can monitor their own campaign progress.",
  },
];

const afterCreateOptions = [
  {
    icon: "🧑‍💼",
    label: "Manage It Yourself",
    desc: "Switch into the new client account from your agency dashboard and manage their campaigns, prospects, and email sequences directly.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "👥",
    label: "Invite a Team Member",
    desc: "Assign a team member from your agency to manage this client's account — give them the appropriate role and permissions for their level of access.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
  {
    icon: "🤝",
    label: "Invite the Client",
    desc: "Invite your client directly to join their team workspace so they can log in and monitor the progress of their own campaigns at any time.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    style: "text-green-700 dark:text-green-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Managing Agency",                                  href: "/docs/agency/managing-agency" },
  { label: "Inviting Team Members to Manage a Client's Campaign", href: "/docs/agency/inviting-team-members" },
  { label: "Switching Between Teams",                          href: "/docs/agency/switching-teams" },
  { label: "Roles & Permissions",                              href: "/docs/team/roles-permissions" },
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

export default function AddingClientPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/agency" className="hover:text-blue-500 dark:hover:text-blue-400">Agency</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Adding a New Client</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-green-100 to-blue-200
            dark:from-green-900/40 dark:to-blue-800/40 text-2xl">
            ➕
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Adding a New Client to Your Agency Account
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Add clients to your 360airo agency account. Create new client team
          workspaces and manage multiple accounts from one centralised agency
          dashboard — without logging in and out.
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
          <p className="text-sm leading-relaxed mb-2 text-slate-500 dark:text-slate-400">
            360airo gives you the ability to manage all your client accounts
            from a single agency account. You can add all your clients to this
            account and switch between their workspaces without having to log in
            and out multiple times.
          </p>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            Whenever you log in to your 360airo agency account, you will land on
            the agency dashboard — the central hub from which you can manage,
            monitor, and switch between all your client accounts instantly.
          </p>

          {/* Flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40 mb-5">
            {[
              { icon: "⚙️", label: "Agency Settings",   style: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600" },
              { icon: "👥", label: "User Management",   style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "➕", label: "Create New Team",   style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
              { icon: "🏷️", label: "Name & Create",    style: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-500/30" },
              { icon: "✅", label: "Client Ready",      style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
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

          <NoteBlock
            noteType="info"
            note="You can add multiple client accounts during your free 14-day 360airo trial — no paid plan required to test the full agency dashboard and multi-client management workflow."
          />
        </section>

        {/* Setup Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Add a New Client
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these 3 simple steps to create a new client workspace inside
            your 360airo agency account.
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
                    bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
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

          {/* Voila completion banner */}
          <div className="mt-5 flex items-center gap-3 p-4 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-2xl flex-shrink-0">🎉</span>
            <div>
              <p className="text-sm font-bold text-green-700 dark:text-green-300 mb-0.5">
                New client created!
              </p>
              <p className="text-xs leading-relaxed text-green-600 dark:text-green-400">
                Your new client workspace is ready inside your 360airo agency
                account. You can manage it yourself, assign it to a team member,
                or invite the client directly to monitor their campaigns.
              </p>
            </div>
          </div>
        </section>

        {/* After creating — 3 options */}
        <section className="mb-10" id="after-create">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What to Do After Creating a Client
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Once you have created a new client account, you have 3 ways to
            manage and give access to their 360airo workspace.
          </p>

          <div className="space-y-3 mb-5">
            {afterCreateOptions.map((opt, i) => (
              <div key={opt.label}
                className={`rounded-xl overflow-hidden border ${opt.border}`}>
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${opt.border} ${opt.bg}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 ${opt.badge}`}>
                    {opt.icon}
                  </span>
                  <p className={`text-sm font-bold ${opt.style}`}>
                    {opt.label}
                  </p>
                </div>
                <div className={`px-5 py-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {opt.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA to inviting team members */}
          <Link
            href="/docs/agency/inviting-team-members"
            className="group flex items-center justify-between p-4 rounded-xl
              transition-all border border-violet-200 dark:border-violet-500/30
              bg-violet-50 dark:bg-violet-500/10 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg flex items-center justify-center text-xl
                bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300">
                👥
              </span>
              <div>
                <p className="text-sm font-bold text-violet-700 dark:text-violet-300 mb-0.5">
                  Inviting Team Members to Manage a Client's Campaign
                </p>
                <p className="text-xs text-violet-600 dark:text-violet-400">
                  Learn how to invite team members or your client directly to
                  this new team workspace
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 flex-shrink-0 transition-transform
              group-hover:translate-x-0.5 text-violet-400 dark:text-violet-500" />
          </Link>
        </section>

        {/* Agency dashboard callout */}
        <section className="mb-10" id="dashboard">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Managing Clients from the Agency Dashboard
          </h2>
          <div className="rounded-xl overflow-hidden border border-blue-200 dark:border-blue-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-500/10">
              <span className="text-xl">🏢</span>
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300">
                Your 360airo agency dashboard
              </p>
            </div>
            <div className="divide-y divide-blue-100 dark:divide-blue-500/20">
              {[
                {
                  icon: "🔄",
                  label: "Switch Between Clients Instantly",
                  desc: "Use the team switcher to jump between any client workspace — no logout needed. Each client's campaigns and data are fully isolated.",
                  bg: "bg-white dark:bg-slate-800/30",
                },
                {
                  icon: "👁️",
                  label: "View All Client Performance at Once",
                  desc: "The agency dashboard gives you a bird's-eye view of all client campaigns — open rates, replies, and campaign health across every account.",
                  bg: "bg-blue-50/50 dark:bg-blue-500/5",
                },
                {
                  icon: "📊",
                  label: "Drill Into Any Client in Detail",
                  desc: "Click into any client account to see their full campaign progress — sequences, step performance, prospect engagement, and send analytics.",
                  bg: "bg-white dark:bg-slate-800/30",
                },
              ].map((item) => (
                <div key={item.label}
                  className={`flex items-start gap-4 px-5 py-3 ${item.bg}`}>
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 mt-0.5
                    bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>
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
            href="/docs/agency/managing-agency"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Managing Agency
          </Link>
          <Link
            href="/docs/agency/inviting-team-members"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Inviting Team Members <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",     label: "🏢 Overview" },
            { href: "#steps",        label: "⚙️ Create Steps (3)" },
            { href: "#after-create", label: "✅ After Creating" },
            { href: "#dashboard",    label: "📊 Agency Dashboard" },
            { href: "#related",      label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-green-600 dark:hover:text-green-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 3 steps quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            3 Create Steps
          </p>
          <div className="space-y-1.5">
            {setupSteps.map((step) => (
              <a key={step.num} href="#steps"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-green-600 dark:hover:text-green-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
                  {step.num}
                </span>
                <span className="line-clamp-1">{step.icon} {step.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* After creating quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            After Creating
          </p>
          <div className="space-y-1.5">
            {afterCreateOptions.map((opt) => (
              <a key={opt.label} href="#after-create"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${opt.border} ${opt.bg}`}>
                <span className="text-base flex-shrink-0">{opt.icon}</span>
                <span className={`text-xs font-bold ${opt.style}`}>{opt.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Dashboard features */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Dashboard Features
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "🔄", label: "Switch Clients",    style: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-500/30" },
              { icon: "👁️", label: "All Client View",   style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "📊", label: "Campaign Detail",   style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
            ].map((f) => (
              <div key={f.label}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border ${f.style}`}>
                <span className="text-base">{f.icon}</span>
                <span className="text-xs font-medium">{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-sm flex-shrink-0">⭐</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              Add multiple clients during your free 14-day trial — no paid
              plan required to explore agency features.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">👥</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              After creating a client, invite a team member or the client
              themselves to manage their workspace.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-teal-200 dark:border-teal-500/30
            bg-teal-50 dark:bg-teal-500/10">
            <span className="text-sm flex-shrink-0">🔄</span>
            <p className="text-xs leading-relaxed text-teal-700 dark:text-teal-300">
              Switch between client accounts instantly from the agency
              dashboard — no logout needed.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}