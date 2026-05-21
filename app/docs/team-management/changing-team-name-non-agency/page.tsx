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
    title: "Go to Settings → Team Settings",
    desc: "Log in to your 360airo account and navigate to Settings in the left sidebar. Then click on Team Settings to open the team management panel.",
    path: ["360airo Dashboard", "Settings", "Team Settings"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 2,
    icon: "👥",
    title: "Go to User Management and Select Your Team",
    desc: 'Inside Team Settings, click on "User Management". Use the team dropdown to select the team whose name you want to change.',
    path: ["Team Settings", "User Management", "Team Dropdown", "Select Team"],
    noteType: "info" as const,
    note: "If you manage multiple teams under your 360airo account, make sure to select the correct team from the dropdown before proceeding — each team name is managed independently.",
  },
  {
    num: 3,
    icon: "✏️",
    title: 'Click "Edit" Next to Team Name',
    desc: 'After selecting the team, locate the "Team Name" field on the dashboard. Click the "Edit" button directly in front of the Team Name field, update the name, and save your changes.',
    path: ["User Management Dashboard", "Team Name", "Edit ✓"],
    noteType: "success" as const,
    note: "Your updated team name will be reflected immediately across your 360airo account — in Team Settings, the Team Leaderboard Report, and all team member views.",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Adding Members to Your Team", href: "/docs/team/adding-members" },
  { label: "Roles and Permissions",       href: "/docs/team/roles-permissions" },
  { label: "Managing Teams",              href: "/docs/team/managing-teams" },
  { label: "360airo LeadFinder",          href: "/docs/features/leadfinder" },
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

export default function ChangingTeamNamePage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/team" className="hover:text-blue-500 dark:hover:text-blue-400">Team</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Changing Team Name</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-teal-100 to-blue-200
            dark:from-teal-900/40 dark:to-blue-800/40 text-2xl">
            ✏️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Changing Team Name
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Rename your team in 360airo Team Settings. Update team names through
          User Management for better organisation and identification across
          your account.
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
            You can change the name of any team in your 360airo account at any
            time. Team names are managed individually — if you have multiple
            teams, each can be renamed independently via the team dropdown in
            User Management.
          </p>

          {/* Where it appears callout */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {[
              {
                icon: "⚙️",
                label: "Team Settings",
                desc: "Updated team name is reflected immediately in Team Settings across your account.",
                badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                border: "border-teal-200 dark:border-teal-500/30",
                bg: "bg-teal-50 dark:bg-teal-500/10",
                style: "text-teal-700 dark:text-teal-300",
              },
              {
                icon: "🏆",
                label: "Leaderboard Report",
                desc: "The new name shows in Team Leaderboard Reports for accurate performance tracking.",
                badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
                border: "border-amber-200 dark:border-amber-500/30",
                bg: "bg-amber-50 dark:bg-amber-500/10",
                style: "text-amber-700 dark:text-amber-300",
              },
              {
                icon: "👥",
                label: "Member Views",
                desc: "All team members immediately see the updated name in their 360airo account view.",
                badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
                style: "text-blue-700 dark:text-blue-300",
              },
            ].map((item) => (
              <div key={item.label}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl
                  border text-center ${item.border} ${item.bg}`}>
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 ${item.badge}`}>
                  {item.icon}
                </span>
                <p className={`text-xs font-bold ${item.style}`}>{item.label}</p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            {[
              { icon: "⚙️", label: "Team Settings",     style: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600" },
              { icon: "👥", label: "User Management",   style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "🔽", label: "Select Team",       style: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-500/30" },
              { icon: "✏️", label: "Edit Team Name",    style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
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
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Change Your Team Name
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these 3 simple steps to rename a team in your 360airo account.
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
                    bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300">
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

          {/* Completion banner */}
          <div className="mt-5 flex items-center gap-3 p-4 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-xl flex-shrink-0">🎉</span>
            <div>
              <p className="text-sm font-bold text-green-700 dark:text-green-300 mb-0.5">
                Team name updated!
              </p>
              <p className="text-xs leading-relaxed text-green-600 dark:text-green-400">
                Your new team name is now reflected immediately across Team
                Settings, the Team Leaderboard Report, and all member views
                in your 360airo account.
              </p>
            </div>
          </div>
        </section>

        {/* Who can rename */}
        <section className="mb-10" id="permissions">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Who Can Rename a Team?
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">🔐</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Role access for changing team name
              </p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700/40">
              {[
                {
                  icon: "👑",
                  role: "Owner",
                  access: "✅ Can rename any team",
                  badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
                  accessStyle: "text-green-600 dark:text-green-400 font-semibold",
                  bg: "bg-white dark:bg-slate-800/30",
                },
                {
                  icon: "🛠️",
                  role: "Admin",
                  access: "✅ Can rename teams they manage",
                  badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                  accessStyle: "text-green-600 dark:text-green-400 font-semibold",
                  bg: "bg-slate-50 dark:bg-slate-800/20",
                },
                {
                  icon: "👤",
                  role: "Team Member",
                  access: "❌ Cannot rename teams",
                  badge: "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400",
                  accessStyle: "text-red-500 dark:text-red-400 font-semibold",
                  bg: "bg-white dark:bg-slate-800/30",
                },
              ].map((row) => (
                <div key={row.role}
                  className={`flex items-center gap-4 px-5 py-3 ${row.bg}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 ${row.badge}`}>
                    {row.icon}
                  </span>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300 w-28 flex-shrink-0">
                    {row.role}
                  </p>
                  <p className={`text-xs ${row.accessStyle}`}>{row.access}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3">
            <NoteBlock
              noteType="info"
              note="If you do not see the Edit button next to the Team Name field, your current role may not have permission to rename teams. Contact your account Owner or Admin to update your role."
            />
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
                icon: "➕",
                title: "Adding Members to Your Team",
                desc: "Invite new team members to your 360airo account, assign roles, and manage pending invitations from Team Settings → User Management",
                href: "/docs/team/adding-members",
                badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
                chevron: "text-blue-400 dark:text-blue-500",
              },
              {
                icon: "🔐",
                title: "Roles and Permissions",
                desc: "Full breakdown of what Owner, Admin, and Team Member roles can access and manage across campaigns, reports, billing, and team settings in 360airo",
                href: "/docs/team/roles-permissions",
                badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
                border: "border-violet-200 dark:border-violet-500/30",
                bg: "bg-violet-50 dark:bg-violet-500/10",
                chevron: "text-violet-400 dark:text-violet-500",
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
                  hover:border-teal-400/30 dark:hover:border-teal-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-teal-600 dark:group-hover:text-teal-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-teal-600 dark:group-hover:text-teal-400" />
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
            href="/docs/team/adding-members"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Adding Members
          </Link>
          <Link
            href="/docs/team/roles-permissions"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Roles & Permissions <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",    label: "✏️ Overview" },
            { href: "#steps",       label: "⚙️ Rename Steps (3)" },
            { href: "#permissions", label: "🔐 Who Can Rename?" },
            { href: "#learn",       label: "📖 Learn About" },
            { href: "#related",     label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-teal-600 dark:hover:text-teal-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 3 steps quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            3 Rename Steps
          </p>
          <div className="space-y-1.5">
            {setupSteps.map((step) => (
              <a key={step.num} href="#steps"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-teal-600 dark:hover:text-teal-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300">
                  {step.num}
                </span>
                <span className="line-clamp-1">{step.icon} {step.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Role access quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Role Access
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "👑", role: "Owner",       access: "✅", style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "🛠️", role: "Admin",       access: "✅", style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "👤", role: "Team Member", access: "❌", style: "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-600" },
            ].map((r) => (
              <div key={r.role}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border ${r.style}`}>
                <span className="text-base flex-shrink-0">{r.icon}</span>
                <span className="text-xs font-bold flex-1">{r.role}</span>
                <span className="text-xs">{r.access}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Where name appears */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Name Updates In
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "⚙️", label: "Team Settings" },
              { icon: "🏆", label: "Leaderboard Report" },
              { icon: "👥", label: "Member Views" },
            ].map((item) => (
              <div key={item.label}
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  border-teal-200 dark:border-teal-500/30
                  bg-teal-50 dark:bg-teal-500/10">
                <span className="text-base">{item.icon}</span>
                <span className="text-xs font-medium text-teal-700 dark:text-teal-300">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-teal-200 dark:border-teal-500/30
            bg-teal-50 dark:bg-teal-500/10">
            <span className="text-sm flex-shrink-0">✏️</span>
            <p className="text-xs leading-relaxed text-teal-700 dark:text-teal-300">
              Team name changes are reflected instantly across all views —
              no refresh or re-login required.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">🔽</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              If you manage multiple teams, use the team dropdown in User
              Management to select the correct team before editing.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              No Edit button visible? Your role may not have rename permission —
              contact your account Owner or Admin.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}