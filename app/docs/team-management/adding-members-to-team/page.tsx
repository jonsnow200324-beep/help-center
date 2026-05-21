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

type Role = {
  icon: string;
  label: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  style: string;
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
    title: "Go to User Management",
    desc: "Inside Team Settings, click on User Management to view all current team members and manage invitations.",
    path: ["Team Settings", "User Management"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 3,
    icon: "✉️",
    title: "Click Invite",
    desc: 'Click the "Invite" button to open the invitation form where you can enter your new team member\'s details.',
    path: ["User Management", "Invite"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 4,
    icon: "📝",
    title: "Enter Member Details",
    desc: "On the invitation screen, type in the team member's email address, select the role you want to assign them, and enter their First Name and Last Name.",
    path: ["Invite Form", "Email", "Role", "First Name", "Last Name"],
    noteType: "info" as const,
    note: "Choose the role carefully — Owner has full account access, Admin can manage most settings, and Team Member has access only to their own campaigns. You can always update roles later from User Management.",
  },
  {
    num: 5,
    icon: "🚀",
    title: "Click Send Invite",
    desc: 'Click "Send Invite" to dispatch the email invitation to your team member. They will receive an invitation email and must log in to 360airo using the same email address on which they received the invitation.',
    path: ["Send Invite ✓"],
    noteType: "success" as const,
    note: "Your team member must sign up and log in using the exact email address the invitation was sent to. Logging in with a different email address will not grant them access to your 360airo team account.",
  },
];

const roles: Role[] = [
  {
    icon: "👑",
    label: "Owner",
    desc: "Full account access — manages billing, all team settings, all campaigns, and all reports. Typically the account creator.",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "🛠️",
    label: "Admin",
    desc: "Can manage most settings, invite and manage team members, create and manage campaigns, and view all reports — except billing.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "👤",
    label: "Team Member",
    desc: "Access limited to their own campaigns and prospects. Cannot access account-wide settings, billing, or other team members' campaigns.",
    badge: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300",
    border: "border-slate-200 dark:border-slate-600",
    bg: "bg-slate-50 dark:bg-slate-800/40",
    style: "text-slate-600 dark:text-slate-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Managing Teams",              href: "/docs/team/managing-teams" },
  { label: "Roles and Permissions",       href: "/docs/team/roles-permissions" },
  { label: "Changing Team Name",          href: "/docs/team/changing-team-name" },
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

export default function AddingMembersPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/team" className="hover:text-blue-500 dark:hover:text-blue-400">Team</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Adding Members to Your Team</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-amber-200
            dark:from-blue-900/40 dark:to-amber-800/40 text-2xl">
            ➕
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Adding Members to Your Team
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Add team members to your 360airo account with role-based permissions.
          Send email invitations, assign roles, and manage user access for
          collaborative cold email outreach — all from Team Settings.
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
            You can invite members of your organisation to join your 360airo
            account. Each invited member is assigned a role — Owner, Admin, or
            Team Member — which controls what they can access and manage across
            campaigns, reports, and settings.
          </p>

          {/* Flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40 mb-5">
            {[
              { icon: "⚙️", label: "Team Settings",   style: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600" },
              { icon: "✉️", label: "Send Invite",      style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "🔐", label: "Assign Role",      style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
              { icon: "✅", label: "Member Joins",     style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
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
            note="Only Admins and Owners can invite new members in 360airo. Ensure you have the correct role before attempting to send team invitations from User Management."
          />
        </section>

        {/* Setup Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Invite a Team Member
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these 5 steps to invite a new member to your 360airo team account.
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
                    bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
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
                Invitation sent!
              </p>
              <p className="text-xs leading-relaxed text-green-600 dark:text-green-400">
                Your team member will receive an email invitation from 360airo.
                They must click the link in the invitation email and log in using
                the same email address the invitation was sent to.
              </p>
            </div>
          </div>
        </section>

        {/* Important note */}
        <section className="mb-10" id="important">
          <div className="flex items-start gap-3 p-5 rounded-xl
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-2xl flex-shrink-0">⚠️</span>
            <div>
              <p className="text-sm font-bold text-amber-700 dark:text-amber-300 mb-1">
                Important — Invitation Email Address
              </p>
              <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
                Your team member will receive an email invitation from 360airo and
                must log in using the <strong>exact email address</strong> on which
                they received the invitation. Logging in with a different email
                address will not grant access to your team account.
              </p>
            </div>
          </div>
        </section>

        {/* Roles section */}
        <section className="mb-10" id="roles">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            The 3 Team Roles in 360airo
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo has 3 distinct roles — Owner, Admin, and Team Member.
            Permissions to access different aspects of the platform, owned by
            individual users or shared across the team, are controlled by
            granting permissions to each role.
          </p>

          <div className="space-y-3 mb-5">
            {roles.map((role, i) => (
              <div key={role.label}
                className={`rounded-xl overflow-hidden border ${role.border}`}>
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${role.border} ${role.bg}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 ${role.badge}`}>
                    {role.icon}
                  </span>
                  <p className={`text-sm font-bold ${role.style}`}>{role.label}</p>
                </div>
                <div className={`px-5 py-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {role.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA to roles page */}
          <Link
            href="/docs/team/roles-permissions"
            className="group flex items-center justify-between p-4 rounded-xl
              transition-all border border-violet-200 dark:border-violet-500/30
              bg-violet-50 dark:bg-violet-500/10 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg flex items-center justify-center text-xl
                bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300">
                🔐
              </span>
              <div>
                <p className="text-sm font-bold text-violet-700 dark:text-violet-300 mb-0.5">
                  Roles and Permissions
                </p>
                <p className="text-xs text-violet-600 dark:text-violet-400">
                  Find everything about roles and permissions — full access control
                  breakdown for Owner, Admin, and Team Member
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 flex-shrink-0 transition-transform
              group-hover:translate-x-0.5 text-violet-400 dark:text-violet-500" />
          </Link>
        </section>

        {/* Invitation fields reference */}
        <section className="mb-10" id="fields">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Invitation Form Fields
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">📝</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Required fields when inviting a new team member
              </p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700/40">
              {[
                {
                  icon: "📧",
                  label: "Email Address",
                  required: true,
                  desc: "The email address of your team member — they must log in to 360airo using this exact address.",
                  badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                },
                {
                  icon: "🔐",
                  label: "Role",
                  required: true,
                  desc: "Select Owner, Admin, or Team Member — determines what the invited member can access and manage in 360airo.",
                  badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
                },
                {
                  icon: "👤",
                  label: "First Name",
                  required: true,
                  desc: "The first name of your team member — used to personalise their 360airo account and team display.",
                  badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
                },
                {
                  icon: "👤",
                  label: "Last Name",
                  required: true,
                  desc: "The last name of your team member — used alongside First Name for account identification.",
                  badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
                },
              ].map((field, i) => (
                <div key={field.label}
                  className={`flex items-start gap-4 px-5 py-3
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 mt-0.5 ${field.badge}`}>
                    {field.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        {field.label}
                      </p>
                      {field.required && (
                        <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold
                          bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400
                          border border-red-200 dark:border-red-500/30">
                          Required
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {field.desc}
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
            href="/docs/team/managing-teams"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Managing Teams
          </Link>
          <Link
            href="/docs/team/changing-team-name"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Changing Team Name <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",  label: "👥 Overview" },
            { href: "#steps",     label: "⚙️ Invite Steps (5)" },
            { href: "#important", label: "⚠️ Important Note" },
            { href: "#roles",     label: "🔐 3 Team Roles" },
            { href: "#fields",    label: "📝 Form Fields" },
            { href: "#related",   label: "Related Articles" },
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

        {/* 5 steps quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            5 Invite Steps
          </p>
          <div className="space-y-1.5">
            {setupSteps.map((step) => (
              <a key={step.num} href="#steps"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                  {step.num}
                </span>
                <span className="line-clamp-1">{step.icon} {step.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Roles quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            3 Roles
          </p>
          <div className="space-y-1.5">
            {roles.map((role) => (
              <a key={role.label} href="#roles"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${role.border} ${role.bg}`}>
                <span className="text-base flex-shrink-0">{role.icon}</span>
                <span className={`text-xs font-bold ${role.style}`}>{role.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Form fields quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Required Fields
          </p>
          <div className="space-y-1.5">
            {["📧 Email Address", "🔐 Role", "👤 First Name", "👤 Last Name"].map((f) => (
              <a key={f} href="#fields"
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm
                  border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/30 dark:hover:border-blue-500/30">
                <span className="text-xs text-slate-600 dark:text-slate-400">{f}</span>
                <span className="ml-auto text-xs font-semibold
                  text-red-500 dark:text-red-400">
                  Required
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Members must log in using the exact email the invitation was sent
              to — a different email will not grant access.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">👑</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Only Owners and Admins can send team invitations from
              Settings → Team Settings → User Management.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">🔐</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Read the Roles and Permissions guide for a full breakdown of
              what each role can access in 360airo.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}