import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type PermissionMethod = {
  id: string;
  icon: string;
  label: string;
  location: string;
  desc: string;
  steps: { icon: string; title: string; desc: string; path?: string[] }[];
  badge: string;
  border: string;
  bg: string;
  headerBg: string;
  style: string;
  numColor: string;
};

type PermissionScope = {
  icon: string;
  label: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  style: string;
};

type RoleCard = {
  icon: string;
  label: string;
  example: string;
  badge: string;
  border: string;
  bg: string;
  style: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const roles: RoleCard[] = [
  {
    icon: "👑",
    label: "Owner",
    example: "Full access — permissions are fixed and cannot be customised.",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "🛠️",
    label: "Admin",
    example: "Customisable — set granular access per team for each aspect.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "👤",
    label: "Member",
    example: "Customisable — restrict or expand access beyond the default.",
    badge: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300",
    border: "border-slate-200 dark:border-slate-600",
    bg: "bg-slate-50 dark:bg-slate-800/40",
    style: "text-slate-600 dark:text-slate-300",
  },
];

const permissionScopes: PermissionScope[] = [
  {
    icon: "🙋",
    label: "Owned by the Member",
    desc: "The user can only access data and resources they personally own — their own campaigns, prospects, and sequences. Other members' data is hidden.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
  {
    icon: "👥",
    label: "Owned by Everyone on the Team",
    desc: "The user can access all data and resources shared across the entire team — campaigns, prospects, sequences, and settings created by any member.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    style: "text-green-700 dark:text-green-300",
  },
];

const editMethods: PermissionMethod[] = [
  {
    id: "agency",
    icon: "⚙️",
    label: "Edit Permissions from Agency Settings",
    location: "Agency Dashboard → Settings → Agency Settings → Roles & Permissions",
    desc: "Edit role permissions across all client accounts from a central location in Agency Settings — the most efficient route when managing permissions for multiple client teams at once.",
    steps: [
      {
        icon: "🏢",
        title: "Go to Agency Dashboard → Settings → Agency Settings",
        desc: "From the agency dashboard, navigate to Settings in the left sidebar and click Agency Settings to open the agency management panel.",
        path: ["Agency Dashboard", "Settings", "Agency Settings"],
      },
      {
        icon: "🔐",
        title: "Go to Roles & Permissions",
        desc: "Inside Agency Settings, click Roles & Permissions to see all available roles and their current permission configurations for your client teams.",
        path: ["Agency Settings", "Roles & Permissions"],
      },
      {
        icon: "✏️",
        title: "Click Edit / View Permissions for the Role",
        desc: "Click the Edit / View Permissions button corresponding to the role — Owner, Admin, or Member — for which you want to customise permissions.",
        path: ["Roles & Permissions", "Select Role", "Edit / View Permissions"],
      },
      {
        icon: "🎛️",
        title: "Set Granular Access for Each Aspect",
        desc: "For each individual aspect of the account, grant the permission scope — Owned by the member or Everyone on the team. This controls exactly who can access which information in the client team.",
        path: ["Permission Aspect", "Owned by Member / Everyone", "Save ✓"],
      },
    ],
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
    numColor: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
  },
  {
    id: "team",
    icon: "👥",
    label: "Edit Permissions from Team Settings",
    location: "Settings → Team Settings → Roles & Permissions",
    desc: "Edit role permissions from directly within a client team workspace — ideal when you are already inside the team and want to adjust permissions without navigating back to agency settings.",
    steps: [
      {
        icon: "⚙️",
        title: "Go to Settings → Team Settings",
        desc: "Inside the client team workspace, navigate to Settings in the left sidebar and click Team Settings to open the team management panel.",
        path: ["Settings", "Team Settings"],
      },
      {
        icon: "🔄",
        title: "Select the Team → Go to Roles & Permissions",
        desc: "Select the team you want to configure and then click Roles & Permissions to see all role permission configurations for that specific client team.",
        path: ["Team Settings", "Select Team", "Roles & Permissions"],
      },
      {
        icon: "✏️",
        title: "Click Edit / View Permissions for the Role",
        desc: "Click the Edit / View Permissions button corresponding to the role — Admin or Member — for which you want to customise permissions.",
        path: ["Roles & Permissions", "Select Role", "Edit / View Permissions"],
      },
      {
        icon: "🎛️",
        title: "Set Granular Access for Each Aspect",
        desc: "For each individual aspect of the account, grant the permission scope — Owned by the member or Everyone on the team. This controls exactly who can access which information in that specific team.",
        path: ["Permission Aspect", "Owned by Member / Everyone", "Save ✓"],
      },
    ],
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
    numColor: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
  },
];

const permissionAspects = [
  { icon: "📧", label: "Campaigns",       desc: "Control who can view, create, edit, or delete campaigns" },
  { icon: "👤", label: "Prospects",       desc: "Control who can view, import, edit, or delete prospects" },
  { icon: "🔗", label: "Sequences",       desc: "Control who can view, create, edit, or delete sequences" },
  { icon: "📬", label: "Email Accounts",  desc: "Control who can view, connect, or manage email accounts" },
  { icon: "📊", label: "Reports",         desc: "Control who can view or export analytics and reports" },
  { icon: "⚙️", label: "Settings",        desc: "Control who can edit team settings and configurations" },
];

const relatedLinks: RelatedLink[] = [
  { label: "Edit Role of a Member",    href: "/docs/agency/edit-member-role" },
  { label: "Change Subscription Plan", href: "/docs/billing/change-subscription-plan" },
  { label: "Roles & Permissions",      href: "/docs/team/roles-permissions" },
  { label: "Agency Team Permissions",  href: "/docs/agency/agency-team-permissions" },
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

export default function EditRolePermissionsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/agency" className="hover:text-blue-500 dark:hover:text-blue-400">Agency</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Edit Role Permissions</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-green-200
            dark:from-blue-900/40 dark:to-green-800/40 text-2xl">
            🎛️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Edit Role Permissions
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Customise role permissions in your 360airo account. Set granular
          access controls for Owner, Admin, and Member roles — defining exactly
          who can access which information within each client team.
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
            Once you have assigned a role to a team member in 360airo, you can
            customise the permissions given to that role as per your
            requirements. 360airo gives you extreme granularity in this aspect
            — you can set different permissions for each role, and for each
            individual aspect of the account.
          </p>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            Just like{" "}
            <Link href="/docs/agency/edit-member-role"
              className="text-blue-600 dark:text-blue-400 underline underline-offset-2
                hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
              editing a member's role
            </Link>
            , editing permissions can also be done from two different locations
            — Agency Settings (agency-wide) or Team Settings (per-team context).
          </p>

          {/* 3 roles overview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {roles.map((r) => (
              <div key={r.label}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl
                  border text-center ${r.border} ${r.bg}`}>
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 ${r.badge}`}>
                  {r.icon}
                </span>
                <p className={`text-xs font-bold ${r.style}`}>{r.label}</p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {r.example}
                </p>
              </div>
            ))}
          </div>

          <NoteBlock
            noteType="info"
            note="360airo gives you extreme granularity in permission control — you can define different permission scopes for each role across every individual aspect of the account, per client team."
          />
        </section>

        {/* Permission scopes */}
        <section className="mb-10" id="scopes">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Permission Scopes
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            For each individual aspect of a client account, you can set one of
            two permission scopes — controlling exactly who can see and interact
            with that data inside the team.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
            {permissionScopes.map((scope) => (
              <div key={scope.label}
                className={`rounded-xl overflow-hidden border ${scope.border}`}>
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${scope.border} ${scope.bg}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${scope.badge}`}>
                    {scope.icon}
                  </span>
                  <p className={`text-xs font-bold ${scope.style}`}>{scope.label}</p>
                </div>
                <div className="px-5 py-3 bg-white dark:bg-slate-800/30">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {scope.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Permission aspects grid */}
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-3">
            Account aspects you can configure permissions for:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {permissionAspects.map((aspect) => (
              <div key={aspect.label}
                className="flex items-start gap-2 p-3 rounded-lg border
                  border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                <span className="text-base flex-shrink-0">{aspect.icon}</span>
                <div>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                    {aspect.label}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">
                    {aspect.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2 edit methods */}
        <section className="mb-10" id="methods">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            2 Ways to Edit Role Permissions
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Choose the method that fits where you are working — agency-wide
            from Agency Settings, or contextually from within a specific client
            team. Both methods follow the same 4-step flow.
          </p>

          <div className="space-y-8">
            {editMethods.map((method) => (
              <div key={method.id}
                className={`rounded-xl overflow-hidden border ${method.border}`}>

                {/* Method header */}
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${method.border} ${method.headerBg}`}>
                  <span className={`w-10 h-10 rounded-lg flex items-center justify-center
                    text-2xl flex-shrink-0 ${method.badge}`}>
                    {method.icon}
                  </span>
                  <div>
                    <p className={`text-sm font-bold ${method.style}`}>
                      {method.label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      📍 {method.location}
                    </p>
                  </div>
                </div>

                {/* Method desc */}
                <div className="px-5 pt-4 pb-2 bg-white dark:bg-slate-800/30">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {method.desc}
                  </p>
                </div>

                {/* Steps */}
                <div className="px-5 pb-5 space-y-3 bg-white dark:bg-slate-800/30">
                  <p className={`text-xs font-bold mt-3 ${method.style}`}>Steps</p>
                  <div className="space-y-3">
                    {method.steps.map((step, si) => (
                      <div key={step.title}
                        className={`rounded-lg overflow-hidden border ${method.border}`}>
                        <div className={`flex items-center gap-3 px-4 py-2.5
                          border-b ${method.border} ${method.bg}`}>
                          <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center
                            justify-center text-xs font-mono font-bold ${method.numColor}`}>
                            {si + 1}
                          </span>
                          <span className="text-base flex-shrink-0">{step.icon}</span>
                          <p className={`text-xs font-bold ${method.style}`}>{step.title}</p>
                        </div>
                        <div className="px-4 py-3 space-y-2 bg-white dark:bg-slate-800/20">
                          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                            {step.desc}
                          </p>
                          {step.path && <PathBadges path={step.path} />}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3">
                    <NoteBlock
                      noteType="success"
                      note={`Permissions updated via ${method.id === "agency" ? "Agency Settings" : "Team Settings"} — all members with this role in the client team immediately inherit the updated access controls.`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Which method */}
        <section className="mb-10" id="which">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Which Method Should You Use?
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">🤔</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Choose the location that matches your current workflow
              </p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700/40">
              {[
                {
                  icon: "⚙️",
                  label: "Use Agency Settings",
                  when: "When configuring permissions across multiple client teams in one session — the central hub for all agency-wide role and permission management.",
                  badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                  bg: "bg-white dark:bg-slate-800/30",
                },
                {
                  icon: "👥",
                  label: "Use Team Settings",
                  when: "When you are already inside a specific client's workspace — adjust that team's role permissions without leaving the client context.",
                  badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
                  bg: "bg-slate-50 dark:bg-slate-800/20",
                },
              ].map((item) => (
                <div key={item.label}
                  className={`flex items-start gap-4 px-5 py-3 ${item.bg}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 mt-0.5 ${item.badge}`}>
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {item.when}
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
            href="/docs/agency/edit-member-role"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Edit Role of a Member
          </Link>
          <Link
            href="/docs/billing/change-subscription-plan"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Change Subscription Plan <ChevronRight className="w-4 h-4" />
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
            { href: "#overview", label: "🎛️ Overview" },
            { href: "#scopes",   label: "🔐 Permission Scopes" },
            { href: "#methods",  label: "⚙️ 2 Edit Methods" },
            { href: "#which",    label: "🤔 Which to Use?" },
            { href: "#related",  label: "Related Articles" },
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

        {/* 3 roles quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            3 Roles
          </p>
          <div className="space-y-1.5">
            {roles.map((r) => (
              <a key={r.label} href="#overview"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${r.border} ${r.bg}`}>
                <span className="text-base flex-shrink-0">{r.icon}</span>
                <span className={`text-xs font-bold ${r.style}`}>{r.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Permission scope pills */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Permission Scopes
          </p>
          <div className="space-y-1.5">
            {permissionScopes.map((scope) => (
              <a key={scope.label} href="#scopes"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${scope.border} ${scope.bg}`}>
                <span className="text-base flex-shrink-0">{scope.icon}</span>
                <span className={`text-xs font-bold leading-tight ${scope.style}`}>
                  {scope.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* 2 methods quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Edit Methods
          </p>
          <div className="space-y-1.5">
            {editMethods.map((m) => (
              <a key={m.id} href="#methods"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${m.border} ${m.bg}`}>
                <span className="text-base flex-shrink-0">{m.icon}</span>
                <span className={`text-xs font-bold ${m.style}`}>
                  {m.id === "agency" ? "Agency Settings" : "Team Settings"}
                </span>
                <span className="ml-auto text-xs opacity-60 text-slate-500 dark:text-slate-400">
                  4 steps
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Aspect quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Configurable Aspects
          </p>
          <div className="flex flex-wrap gap-1.5">
            {permissionAspects.map((a) => (
              <a key={a.label} href="#scopes"
                className="flex items-center gap-1 px-2 py-1 rounded-md border text-xs
                  transition-all border-slate-200 dark:border-slate-700
                  bg-slate-50 dark:bg-slate-800/40
                  text-slate-600 dark:text-slate-400
                  hover:border-blue-300 dark:hover:border-blue-500/40
                  hover:text-blue-600 dark:hover:text-blue-400">
                <span>{a.icon}</span>
                <span className="font-medium">{a.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">🎛️</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              360airo gives extreme granularity — set different scopes for
              each role across every individual account aspect.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">👑</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Owner permissions are fixed and cannot be customised — only
              Admin and Member permissions are editable.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-sm flex-shrink-0">⚡</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              Permission changes take effect immediately — all members with
              that role inherit updated access controls instantly.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}