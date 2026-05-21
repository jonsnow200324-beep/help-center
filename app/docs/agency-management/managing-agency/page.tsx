import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type SubPageCard = {
  icon: string;
  title: string;
  desc: string;
  shortDesc: string;
  href: string;
  badge: string;
  border: string;
  bg: string;
  chevron: string;
  style: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const subPageCards: SubPageCard[] = [
  {
    icon: "➕",
    title: "Adding a New Client to Your Agency Account",
    desc: "Add new client accounts to your 360airo agency — onboard multiple clients during your free 14-day trial, set up their campaigns, and manage all client workspaces from one agency dashboard.",
    shortDesc: "Adding clients to your account",
    href: "/docs/agency/adding-client",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    chevron: "text-blue-400 dark:text-blue-500",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🔛",
    title: "Enable / Disable Teams",
    desc: "Enable or disable individual client teams from the 360airo agency dashboard and user management panel — understand the full effects of toggling team status on campaigns, members, and billing.",
    shortDesc: "Enable and disable client teams",
    href: "/docs/agency/enable-disable-teams",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    chevron: "text-green-400 dark:text-green-500",
    style: "text-green-700 dark:text-green-300",
  },
  {
    icon: "👥",
    title: "Inviting Team Members to Manage a Client's Campaign",
    desc: "Add and assign team members to different client teams in 360airo — invite collaborators to manage specific client campaigns without giving them access to your full agency account.",
    shortDesc: "Add & assign members to client teams",
    href: "/docs/agency/inviting-team-members",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    chevron: "text-violet-400 dark:text-violet-500",
    style: "text-violet-700 dark:text-violet-300",
  },
  {
    icon: "✏️",
    title: "Edit Role of a Member",
    desc: "Update and reassign the role of any team member across your 360airo client accounts — change between Owner, Admin, and Member roles to reflect evolving responsibilities.",
    shortDesc: "Edit the role of a team member",
    href: "/docs/agency/edit-member-role",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    chevron: "text-amber-400 dark:text-amber-500",
    style: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "🔐",
    title: "Edit Permissions for a Role",
    desc: "Customise what each role can access across client accounts in 360airo — granularly adjust permissions for Admin and Member roles per client team to match your agency's workflow.",
    shortDesc: "Edit permissions of a role",
    href: "/docs/agency/edit-role-permissions",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    chevron: "text-red-400 dark:text-red-500",
    style: "text-red-700 dark:text-red-300",
  },
  {
    icon: "🔄",
    title: "Switching Between Teams",
    desc: "Switch between multiple client accounts in 360airo seamlessly — no need to log out and back in. Jump between client dashboards instantly from the agency switcher.",
    shortDesc: "Switch between multiple client accounts seamlessly",
    href: "/docs/agency/switching-teams",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-500/30",
    bg: "bg-teal-50 dark:bg-teal-500/10",
    chevron: "text-teal-400 dark:text-teal-500",
    style: "text-teal-700 dark:text-teal-300",
  },
];

const agencyBenefits = [
  {
    icon: "🏢",
    label: "Multi-Client Dashboard",
    desc: "View the overall performance of all client campaigns from a single 360airo agency dashboard — no switching accounts to get the big picture.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🔄",
    label: "Seamless Team Switching",
    desc: "Jump between client accounts instantly — no logging out and back in. Access any client workspace from the 360airo agency switcher in one click.",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-500/30",
    bg: "bg-teal-50 dark:bg-teal-500/10",
    style: "text-teal-700 dark:text-teal-300",
  },
  {
    icon: "🔐",
    label: "Granular Permissions",
    desc: "Assign roles and customise permissions per client team — control exactly who can access, edit, and manage each client's campaigns and data.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "2-Factor Authentication",              href: "/docs/security/2fa" },
  { label: "Adding a New Client",                  href: "/docs/agency/adding-client" },
  { label: "Roles & Permissions",                  href: "/docs/team/roles-permissions" },
  { label: "Managing Teams",                       href: "/docs/team/managing-teams" },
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

export default function ManagingAgencyPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/agency" className="hover:text-blue-500 dark:hover:text-blue-400">Agency</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Managing Agency</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-teal-200
            dark:from-blue-900/40 dark:to-teal-800/40 text-2xl">
            🏢
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Managing Agency
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Manage multiple clients with 360airo's agency features. Access client
          campaigns, team management, permissions, and dashboard controls —
          all from one place, without ever logging out.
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
            This section covers everything you need to know about managing your
            agency in 360airo. You will learn how easy it is to manage multiple
            clients without having to log in and out of each client's account.
          </p>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            With the 360airo agency dashboard, you can see the overall performance
            of all your clients at a glance — and then drill into any individual
            client account to view their campaign progress in detail.
          </p>

          {/* 3 benefits grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {agencyBenefits.map((b) => (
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

          {/* Agency flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40 mb-5">
            {[
              { icon: "🏢", label: "Agency Dashboard",   style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "👁️", label: "All Client Overview", style: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600" },
              { icon: "🔄", label: "Switch Client",       style: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-500/30" },
              { icon: "📊", label: "Client Detail View",  style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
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
            noteType="success"
            note="You can also add multiple clients during your free 14-day 360airo trial — no paid plan required to explore the full agency dashboard and multi-client management features."
          />
        </section>

        {/* Sub-page cards — You will also learn about */}
        <section className="mb-10" id="learn-about">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            You Will Also Learn About
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Read the detailed sub-guides below to master every aspect of 360airo's
            agency management — from onboarding new clients to switching between
            their accounts seamlessly.
          </p>

          <div className="space-y-3">
            {subPageCards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className={`group flex items-center justify-between p-4 rounded-xl
                  transition-all border ${card.border} ${card.bg} hover:shadow-md`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                    text-2xl flex-shrink-0 ${card.badge}`}>
                    {card.icon}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-0.5">
                      {card.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {card.shortDesc}
                    </p>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform
                  group-hover:translate-x-0.5 ${card.chevron}`} />
              </Link>
            ))}
          </div>
        </section>

        {/* Agency workflow table */}
        <section className="mb-10" id="workflow">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Agency Workflow at a Glance
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">📋</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                6 agency management actions in 360airo
              </p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700/40">
              {subPageCards.map((card, i) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className={`group flex items-center gap-4 px-5 py-3 transition-all
                    hover:bg-slate-50 dark:hover:bg-slate-800/60
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}
                >
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 ${card.badge}`}>
                    {card.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate">
                      {card.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {card.shortDesc}
                    </p>
                  </div>
                  <ChevronRight className={`w-4 h-4 flex-shrink-0 opacity-50
                    transition-transform group-hover:translate-x-0.5 ${card.chevron}`} />
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-3">
            <NoteBlock
              noteType="info"
              note="Each sub-guide above is a standalone page with step-by-step instructions. Start with Adding a New Client if you are setting up your 360airo agency for the first time."
            />
          </div>
        </section>

        {/* Agency dashboard callout */}
        <section className="mb-10" id="dashboard">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            The 360airo Agency Dashboard
          </h2>
          <div className="rounded-xl overflow-hidden border border-blue-200 dark:border-blue-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-500/10">
              <span className="text-xl">🏢</span>
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300">
                Everything you need — one agency dashboard
              </p>
            </div>
            <div className="divide-y divide-blue-100 dark:divide-blue-500/20">
              {[
                {
                  icon: "👁️",
                  label: "Overall Client Performance",
                  desc: "See campaign metrics, open rates, reply rates, and bounce rates across all client accounts in one consolidated agency view.",
                  bg: "bg-white dark:bg-slate-800/30",
                },
                {
                  icon: "🔄",
                  label: "One-Click Client Switching",
                  desc: "Switch between any client account instantly from the agency dashboard — no logout, no separate login. Jump straight into their campaign detail view.",
                  bg: "bg-blue-50/50 dark:bg-blue-500/5",
                },
                {
                  icon: "📊",
                  label: "Per-Client Campaign Detail",
                  desc: "Once inside a client account, view their full campaign progress — sequences, prospect engagement, follow-up performance, and email sending analytics.",
                  bg: "bg-white dark:bg-slate-800/30",
                },
                {
                  icon: "👥",
                  label: "Centralised Team Management",
                  desc: "Add, assign, and manage team members across all client accounts from a single location — with role-based permissions per client team.",
                  bg: "bg-blue-50/50 dark:bg-blue-500/5",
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
            href="/docs/security/2fa"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← 2-Factor Authentication
          </Link>
          <Link
            href="/docs/agency/adding-client"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Adding a New Client <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",    label: "🏢 Overview" },
            { href: "#learn-about", label: "📖 Learn About (6)" },
            { href: "#workflow",    label: "📋 Workflow Table" },
            { href: "#dashboard",   label: "📊 Agency Dashboard" },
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

        {/* 6 sub-pages quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Agency Guides (6)
          </p>
          <div className="space-y-1.5">
            {subPageCards.map((card) => (
              <Link key={card.href} href={card.href}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${card.border} ${card.bg}`}>
                <span className="text-base flex-shrink-0">{card.icon}</span>
                <span className={`text-xs font-medium line-clamp-1 ${card.style}`}>
                  {card.title}
                </span>
                <ChevronRight className={`w-3 h-3 ml-auto flex-shrink-0 opacity-50
                  ${card.chevron}`} />
              </Link>
            ))}
          </div>
        </div>

        {/* Agency dashboard features */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Dashboard Features
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "👁️", label: "Client Overview",     style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "🔄", label: "Team Switching",       style: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-500/30" },
              { icon: "📊", label: "Campaign Detail",      style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
              { icon: "👥", label: "Team Management",      style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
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
            <span className="text-sm flex-shrink-0">🎯</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              Start with "Adding a New Client" if you are setting up your
              360airo agency account for the first time.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-teal-200 dark:border-teal-500/30
            bg-teal-50 dark:bg-teal-500/10">
            <span className="text-sm flex-shrink-0">🔄</span>
            <p className="text-xs leading-relaxed text-teal-700 dark:text-teal-300">
              Use "Switching Between Teams" to jump between client accounts
              instantly — no login or logout required.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">⭐</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Multiple clients can be added during your free 14-day trial —
              no paid plan needed to explore agency features.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}