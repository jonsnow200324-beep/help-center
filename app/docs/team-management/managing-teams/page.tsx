import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type SubPageCard = {
  icon: string;
  title: string;
  desc: string;
  href: string;
  badge: string;
  border: string;
  bg: string;
  chevron: string;
  style: string;
  highlights: string[];
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const subPageCards: SubPageCard[] = [
  {
    icon: "➕",
    title: "Adding Members to Your Team",
    desc: "Invite new team members to your 360airo account — send email invitations, manage pending invites, and onboard senders, managers, and admins to your outreach team.",
    href: "/docs/team/adding-members",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    chevron: "text-blue-400 dark:text-blue-500",
    style: "text-blue-700 dark:text-blue-300",
    highlights: [
      "Send email invitations to new team members directly from Team Settings",
      "Manage pending, accepted, and declined invitations in one place",
      "Add unlimited team members depending on your 360airo plan",
    ],
  },
  {
    icon: "🔐",
    title: "Roles and Permissions",
    desc: "Understand and configure role-based access control in 360airo — assign Admin, Manager, or Member roles to control what each team member can view, edit, and manage across campaigns and settings.",
    href: "/docs/team/roles-permissions",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    chevron: "text-violet-400 dark:text-violet-500",
    style: "text-violet-700 dark:text-violet-300",
    highlights: [
      "Three role tiers — Admin, Manager, and Member — with distinct permission levels",
      "Control access to campaigns, reports, billing, and team settings per role",
      "Reassign roles at any time from Team Settings → Members",
    ],
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Adding Members to Your Team", href: "/docs/team/adding-members" },
  { label: "Roles and Permissions",       href: "/docs/team/roles-permissions" },
  { label: "360airo LeadFinder",          href: "/docs/features/leadfinder" },
  { label: "Multichannel Reports",        href: "/docs/reports/multichannel" },
];

const teamBenefits = [
  {
    icon: "👥",
    label: "Collaborative Outreach",
    desc: "Add multiple senders to your 360airo account and run coordinated cold email campaigns across your entire sales team.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🔐",
    title: "Role-Based Access",
    label: "Role-Based Access",
    desc: "Assign Admin, Manager, or Member roles to control exactly what each team member can see and do inside your 360airo account.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
  {
    icon: "📊",
    label: "Team Performance Tracking",
    desc: "Monitor individual team member performance using the Team Leaderboard Report — track task completions, prospect assignments, and engagement across all senders.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    style: "text-green-700 dark:text-green-300",
  },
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

// ─── Page Component ────────────────────────────────────────────────────────────

export default function ManagingTeamsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs" className="hover:text-blue-500 dark:hover:text-blue-400">Docs</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Managing Teams</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-violet-200
            dark:from-blue-900/40 dark:to-violet-800/40 text-2xl">
            👥
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Managing Teams
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn about adding team members and assigning them roles in 360airo.
          Manage your outreach team, control access with role-based permissions,
          and track team performance — all from Team Settings.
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
            360airo is built for teams. Whether you are a solo founder scaling
            outreach or an agency managing multiple senders, the Teams section
            gives you full control over who can access your account, what they
            can do, and how they perform.
          </p>

          {/* Benefits grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {teamBenefits.map((b) => (
              <div key={b.label}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl
                  border text-center ${b.border} ${b.bg}`}>
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 ${b.badge}`}>
                  {b.icon}
                </span>
                <p className={`text-xs font-bold ${b.style}`}>{b.label}</p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40 mb-5">
            {[
              { icon: "⚙️", label: "Team Settings",  style: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600" },
              { icon: "➕", label: "Invite Member",   style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "🔐", label: "Assign Role",     style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
              { icon: "📊", label: "Track Performance", style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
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
            note="Team management in 360airo is available from Team Settings in the left sidebar. You must have Admin permissions to invite new members or change role assignments."
          />
        </section>

        {/* Sub-page cards */}
        <section className="mb-10" id="learn-about">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Learn About
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Read the detailed sub-guides below to set up and manage your 360airo
            team — from sending your first invitation to configuring granular
            role-based permissions.
          </p>

          <div className="space-y-4">
            {subPageCards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className={`group block rounded-xl overflow-hidden border
                  transition-all hover:shadow-md ${card.border}`}
              >
                {/* Card header */}
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${card.border} ${card.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${card.badge}`}>
                    {card.icon}
                  </span>
                  <p className={`text-sm font-bold flex-1 ${card.style}`}>
                    {card.title}
                  </p>
                  <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform
                    group-hover:translate-x-0.5 ${card.chevron}`} />
                </div>

                {/* Card body */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/30 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {card.desc}
                  </p>
                  <div className="space-y-1.5">
                    {card.highlights.map((h, hi) => (
                      <div key={h}
                        className="flex items-start gap-2 text-xs leading-relaxed
                          text-slate-600 dark:text-slate-400">
                        <span className={`flex-shrink-0 w-4 h-4 rounded-full flex items-center
                          justify-center text-xs font-bold mt-0.5 ${card.badge}`}>
                          {hi + 1}
                        </span>
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Roles quick reference */}
        <section className="mb-10" id="roles">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Roles at a Glance
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">🔐</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                360airo Team Role Overview
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/40
                    border-b border-slate-200 dark:border-slate-700/60">
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400">Role</th>
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400">Access Level</th>
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400">Typical Use</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      icon: "👑",
                      role: "Admin",
                      access: "Full account access",
                      use: "Account owner, team lead — manages billing, members, and all settings",
                      badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
                    },
                    {
                      icon: "🛠️",
                      role: "Manager",
                      access: "Campaign + team management",
                      use: "Sales managers — create and manage campaigns, view all reports",
                      badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                    },
                    {
                      icon: "👤",
                      role: "Member",
                      access: "Own campaigns only",
                      use: "SDRs and senders — manage their own campaigns and prospects",
                      badge: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300",
                    },
                  ].map((row, i) => (
                    <tr key={row.role}
                      className={`border-b border-slate-200 dark:border-slate-700/60
                        ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                      <td className="px-4 py-2.5">
                        <span className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${row.badge}`}>
                            {row.icon} {row.role}
                          </span>
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">
                        {row.access}
                      </td>
                      <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">
                        {row.use}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-3">
            <NoteBlock
              noteType="success"
              note="Read the full Roles and Permissions guide to see a detailed breakdown of exactly which actions each role can perform across campaigns, reports, billing, and team settings."
            />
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
            href="/docs/features/leadfinder"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← 360airo LeadFinder
          </Link>
          <Link
            href="/docs/team/adding-members"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Adding Members <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",    label: "👥 Overview" },
            { href: "#learn-about", label: "📖 Learn About (2)" },
            { href: "#roles",       label: "🔐 Roles at a Glance" },
            { href: "#related",     label: "Related Articles" },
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

        {/* Sub-pages quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Team Guides
          </p>
          <div className="space-y-1.5">
            {subPageCards.map((card) => (
              <Link key={card.href} href={card.href}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${card.border} ${card.bg}`}>
                <span className="text-base">{card.icon}</span>
                <span className={`text-xs font-medium line-clamp-1 ${card.style}`}>
                  {card.title}
                </span>
                <ChevronRight className={`w-3 h-3 ml-auto flex-shrink-0 opacity-50
                  ${card.chevron}`} />
              </Link>
            ))}
          </div>
        </div>

        {/* Role quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Team Roles
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "👑", role: "Admin",   style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "🛠️", role: "Manager", style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "👤", role: "Member",  style: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600" },
            ].map((r) => (
              <Link key={r.role} href="/docs/team/roles-permissions"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${r.style}`}>
                <span className="text-base">{r.icon}</span>
                <span className="text-xs font-bold">{r.role}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">👑</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Only Admins can invite new members or change role assignments in
              360airo Team Settings.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">🔐</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Roles can be reassigned at any time — go to Team Settings →
              Members and update the role dropdown next to any member.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-sm flex-shrink-0">📊</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              Use the Team Leaderboard Report to track individual member
              performance across all outreach channels.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}