import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Role = {
  id: string;
  rank: number;
  icon: string;
  label: string;
  tagline: string;
  desc: string;
  permissions: { label: string; granted: boolean }[];
  canChange: boolean;
  style: string;
  badge: string;
  border: string;
  bg: string;
  headerBg: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const roles: Role[] = [
  {
    id: "owner",
    rank: 1,
    icon: "👑",
    label: "Owner",
    tagline: "Highest role — full access to everything",
    desc: "Owner is the highest role in 360airo. An Owner has access to everything in the account — all permissions are granted by default and cannot be restricted. Typically assigned to the account creator.",
    permissions: [
      { label: "Manage Billing and Subscription",      granted: true },
      { label: "Invite and Remove Team Members",        granted: true },
      { label: "Edit Roles and Permissions for Others", granted: true },
      { label: "Create and Manage All Campaigns",       granted: true },
      { label: "View All Reports and Analytics",        granted: true },
      { label: "Manage Email Accounts and Settings",    granted: true },
      { label: "Access Team Settings",                  granted: true },
      { label: "Rename Teams",                          granted: true },
    ],
    canChange: false,
    style: "text-amber-700 dark:text-amber-300",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
  },
  {
    id: "admin",
    rank: 2,
    icon: "🛠️",
    label: "Admin",
    tagline: "Second highest role — full access except billing and role editing",
    desc: "Admin is the second highest role in 360airo. By default, an Admin can access everything in the team account except Managing Billing and Editing Roles and Permissions for other users. Admin permissions can be customised as per your requirements.",
    permissions: [
      { label: "Manage Billing and Subscription",       granted: false },
      { label: "Invite and Remove Team Members",         granted: true },
      { label: "Edit Roles and Permissions for Others",  granted: false },
      { label: "Create and Manage All Campaigns",        granted: true },
      { label: "View All Reports and Analytics",         granted: true },
      { label: "Manage Email Accounts and Settings",     granted: true },
      { label: "Access Team Settings",                   granted: true },
      { label: "Rename Teams",                           granted: true },
    ],
    canChange: true,
    style: "text-blue-700 dark:text-blue-300",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
  },
  {
    id: "member",
    rank: 3,
    icon: "👤",
    label: "Member",
    tagline: "Base role — own campaigns and prospects only",
    desc: "Member is the base role in 360airo. By default, Members can only access everything within their own account. They cannot view or edit other team members' prospects, campaigns, or any other resources they do not have explicit permission for. Member permissions can be customised as per your requirements.",
    permissions: [
      { label: "Manage Billing and Subscription",       granted: false },
      { label: "Invite and Remove Team Members",         granted: false },
      { label: "Edit Roles and Permissions for Others",  granted: false },
      { label: "Create and Manage Own Campaigns",        granted: true },
      { label: "View Own Reports and Analytics",         granted: true },
      { label: "Manage Own Email Accounts",              granted: true },
      { label: "Access Team Settings",                   granted: false },
      { label: "Rename Teams",                           granted: false },
    ],
    canChange: true,
    style: "text-slate-600 dark:text-slate-300",
    badge: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300",
    border: "border-slate-200 dark:border-slate-600",
    bg: "bg-slate-50 dark:bg-slate-800/40",
    headerBg: "bg-slate-100 dark:bg-slate-800/60",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Changing Team Name",          href: "/docs/team/changing-team-name" },
  { label: "2-Factor Authentication",     href: "/docs/security/2fa" },
  { label: "Adding Members to Your Team", href: "/docs/team/adding-members" },
  { label: "Managing Teams",              href: "/docs/team/managing-teams" },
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

export default function RolesPermissionsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/team" className="hover:text-blue-500 dark:hover:text-blue-400">Team</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Roles & Permissions</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-amber-100 to-blue-200
            dark:from-amber-900/40 dark:to-blue-800/40 text-2xl">
            🔐
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Roles & Permissions
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Understand 360airo's 3 user roles — Owner, Admin, and Member — and how
          permissions control access to campaigns, reports, billing, and team
          management across your account.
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
            360airo has 3 user roles. Permissions to access different aspects of
            the platform — owned by individual users or shared across the team —
            are controlled by granting permissions to each role. Except for Owner,
            the permissions for all other roles can be customised per your
            requirements.
          </p>

          {/* 3 role summary cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {roles.map((role) => (
              <a key={role.id} href={`#${role.id}`}
                className={`group flex flex-col items-center gap-2 p-4 rounded-xl border
                  text-center transition-all hover:shadow-md ${role.border} ${role.bg}`}>
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 ${role.badge}`}>
                  {role.icon}
                </span>
                <p className={`text-sm font-bold ${role.style}`}>{role.label}</p>
                <p className="text-xs leading-tight text-slate-500 dark:text-slate-400">
                  {role.tagline}
                </p>
                <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold
                  ${role.canChange
                    ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30"
                    : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-600"
                  }`}>
                  {role.canChange ? "✏️ Customisable" : "🔒 Fixed"}
                </span>
              </a>
            ))}
          </div>

          <NoteBlock
            noteType="info"
            note="Except for the Owner role, permissions for Admin and Member roles can be customised at any time from Team Settings → User Management → Roles & Permissions."
          />
        </section>

        {/* Full permissions comparison table */}
        <section className="mb-10" id="comparison">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Permissions at a Glance
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">📋</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Default permissions — all 3 roles
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/40
                    border-b border-slate-200 dark:border-slate-700/60">
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400 w-1/2">Permission</th>
                    <th className="px-4 py-2.5 text-center font-semibold
                      text-amber-700 dark:text-amber-300">
                      👑 Owner
                    </th>
                    <th className="px-4 py-2.5 text-center font-semibold
                      text-blue-700 dark:text-blue-300">
                      🛠️ Admin
                    </th>
                    <th className="px-4 py-2.5 text-center font-semibold
                      text-slate-600 dark:text-slate-300">
                      👤 Member
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: "Manage Billing and Subscription",       owner: true,  admin: false, member: false },
                    { label: "Invite and Remove Team Members",         owner: true,  admin: true,  member: false },
                    { label: "Edit Roles and Permissions for Others",  owner: true,  admin: false, member: false },
                    { label: "Create and Manage Campaigns",            owner: true,  admin: true,  member: true  },
                    { label: "View Reports and Analytics",             owner: true,  admin: true,  member: true  },
                    { label: "Manage Email Accounts and Settings",     owner: true,  admin: true,  member: true  },
                    { label: "Access Team Settings",                   owner: true,  admin: true,  member: false },
                    { label: "Rename Teams",                           owner: true,  admin: true,  member: false },
                  ].map((row, i) => (
                    <tr key={row.label}
                      className={`border-b border-slate-200 dark:border-slate-700/60
                        ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                      <td className="px-4 py-2.5 text-slate-600 dark:text-slate-400 font-medium">
                        {row.label}
                      </td>
                      {[row.owner, row.admin, row.member].map((granted, ci) => (
                        <td key={ci} className="px-4 py-2.5 text-center">
                          <span className={`font-bold text-sm ${
                            granted
                              ? "text-green-600 dark:text-green-400"
                              : "text-red-400 dark:text-red-500"
                          }`}>
                            {granted ? "✅" : "❌"}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-3">
            <NoteBlock
              noteType="warning"
              note="The table above shows default permissions. Admin and Member permissions can be adjusted — Owner permissions are fixed and cannot be changed."
            />
          </div>
        </section>

        {/* Individual role deep-dives */}
        {roles.map((role, i) => (
          <section key={role.id} className="mb-8" id={role.id}>

            {/* Role header */}
            <div className={`flex items-center gap-3 p-4 rounded-t-xl
              border-t border-x ${role.border} ${role.headerBg}`}>
              <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                text-2xl flex-shrink-0 ${role.badge}`}>
                {role.icon}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className={`text-base font-bold ${role.style}`}>
                    {role.rank}. {role.label}
                  </h2>
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold
                    ${role.canChange
                      ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30"
                      : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-600"
                    }`}>
                    {role.canChange ? "✏️ Customisable" : "🔒 Fixed Permissions"}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {role.tagline}
                </p>
              </div>
            </div>

            {/* Role body */}
            <div className={`rounded-b-xl overflow-hidden border-b border-x
              ${role.border}
              ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>

              {/* Description */}
              <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700/40">
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {role.desc}
                </p>
              </div>

              {/* Default permissions list */}
              <div className="px-5 py-4">
                <p className={`text-xs font-bold mb-3 ${role.style}`}>
                  Default Permissions for {role.label}
                </p>
                <div className="space-y-1.5">
                  {role.permissions.map((perm) => (
                    <div key={perm.label}
                      className="flex items-center gap-2.5 text-xs
                        text-slate-600 dark:text-slate-400">
                      <span className={`flex-shrink-0 text-sm ${
                        perm.granted
                          ? "text-green-500 dark:text-green-400"
                          : "text-red-400 dark:text-red-500"
                      }`}>
                        {perm.granted ? "✅" : "❌"}
                      </span>
                      <span className={perm.granted
                        ? "text-slate-700 dark:text-slate-300"
                        : "text-slate-400 dark:text-slate-500 line-through"}>
                        {perm.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Customisable note */}
                {role.canChange && (
                  <div className="mt-4">
                    <NoteBlock
                      noteType="info"
                      note={`Except for Owner, the permissions for the ${role.label} role can be changed as per your requirements from Team Settings → User Management → Roles & Permissions.`}
                    />
                  </div>
                )}
              </div>
            </div>
          </section>
        ))}

        {/* Learn About */}
        <section className="mb-10" id="learn">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Learn About
          </h2>
          <div className="space-y-3">
            {[
              {
                icon: "✏️",
                title: "Changing Team Name",
                desc: "Rename any team in your 360airo account from Settings → Team Settings → User Management in 3 simple steps",
                href: "/docs/team/changing-team-name",
                badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                border: "border-teal-200 dark:border-teal-500/30",
                bg: "bg-teal-50 dark:bg-teal-500/10",
                chevron: "text-teal-400 dark:text-teal-500",
              },
              {
                icon: "🔒",
                title: "2-Factor Authentication",
                desc: "Add an extra layer of security to your 360airo account with two-factor authentication — protect your campaigns and team data",
                href: "/docs/security/2fa",
                badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
                border: "border-red-200 dark:border-red-500/30",
                bg: "bg-red-50 dark:bg-red-500/10",
                chevron: "text-red-400 dark:text-red-500",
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
                  hover:border-amber-400/30 dark:hover:border-amber-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-amber-600 dark:group-hover:text-amber-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-amber-600 dark:group-hover:text-amber-400" />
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
            href="/docs/team/changing-team-name"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Changing Team Name
          </Link>
          <Link
            href="/docs/security/2fa"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            2-Factor Authentication <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",    label: "🔐 Overview" },
            { href: "#comparison",  label: "📋 Permissions Table" },
            { href: "#owner",       label: "👑 Owner" },
            { href: "#admin",       label: "🛠️ Admin" },
            { href: "#member",      label: "👤 Member" },
            { href: "#learn",       label: "📖 Learn About" },
            { href: "#related",     label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-amber-600 dark:hover:text-amber-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Role quick-nav */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            3 Roles
          </p>
          <div className="space-y-1.5">
            {roles.map((role) => (
              <a key={role.id} href={`#${role.id}`}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${role.border} ${role.bg}`}>
                <span className="text-base flex-shrink-0">{role.icon}</span>
                <span className={`text-xs font-bold flex-1 ${role.style}`}>
                  {role.label}
                </span>
                <span className={`text-xs flex-shrink-0 ${
                  role.canChange
                    ? "text-green-600 dark:text-green-400"
                    : "text-slate-400 dark:text-slate-500"
                }`}>
                  {role.canChange ? "✏️" : "🔒"}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Permission highlight quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Key Restrictions
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "💳", label: "Billing",       who: "Owner only",         style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "🔐", label: "Edit Roles",    who: "Owner only",         style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "👥", label: "Invite Members", who: "Owner + Admin",     style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "📊", label: "All Reports",   who: "Owner + Admin",      style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
            ].map((item) => (
              <div key={item.label}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border ${item.style}`}>
                <span className="text-base flex-shrink-0">{item.icon}</span>
                <span className="text-xs font-medium flex-1">{item.label}</span>
                <span className="text-xs opacity-70 text-right">{item.who}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">🔒</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Owner permissions are fixed and cannot be changed or restricted
              by any other role in 360airo.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">✏️</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Admin and Member permissions are customisable — adjust them from
              Team Settings → User Management → Roles & Permissions.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <span className="text-sm flex-shrink-0">👤</span>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Members can only access their own campaigns and prospects by default
              — they cannot view other team members' data.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}