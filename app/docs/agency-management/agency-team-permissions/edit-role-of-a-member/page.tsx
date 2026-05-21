import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type EditMethod = {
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

type RoleCard = {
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

const roles: RoleCard[] = [
  {
    icon: "👑",
    label: "Owner",
    desc: "Full access to everything — billing, roles, campaigns, settings, and team management. Cannot be restricted.",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "🛠️",
    label: "Admin",
    desc: "Full access except billing and editing other users' roles. Permissions can be customised per team.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "👤",
    label: "Member",
    desc: "Access limited to their own account by default. Cannot view or edit other members' campaigns or prospects.",
    badge: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300",
    border: "border-slate-200 dark:border-slate-600",
    bg: "bg-slate-50 dark:bg-slate-800/40",
    style: "text-slate-600 dark:text-slate-300",
  },
];

const editMethods: EditMethod[] = [
  {
    id: "agency",
    icon: "⚙️",
    label: "Edit Role from Agency Settings",
    location: "Settings → Agency Settings → User Management",
    desc: "Edit any team member's role across any client account directly from Agency Settings — the central location for all agency-wide user and team management in 360airo.",
    steps: [
      {
        icon: "⚙️",
        title: "Go to Settings → Agency Settings",
        desc: "Navigate to Settings in the left sidebar and click Agency Settings to open the agency management panel.",
        path: ["360airo Dashboard", "Settings", "Agency Settings"],
      },
      {
        icon: "🛠️",
        title: "Go to User Management → Click Manage",
        desc: "Under User Management, locate the specific client account for which you want to change a team member's role. Click the Manage button for that client.",
        path: ["Agency Settings", "User Management", "Select Client", "Manage"],
      },
      {
        icon: "✏️",
        title: "Select the Team Member → Click Edit Role",
        desc: "On the client management screen, find the team member whose role you want to change and click the Edit Role button next to their name.",
        path: ["Client Management Page", "Select Member", "Edit Role"],
      },
      {
        icon: "💾",
        title: "Assign New Role → Click Save Changes",
        desc: "On the role assignment screen, select the new role you want to assign to that member — Owner, Admin, or Member — then click Save Changes to apply.",
        path: ["Assign Role", "Owner / Admin / Member", "Save Changes ✓"],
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
    label: "Edit Role from Team Settings",
    location: "Switch Team → Settings → Team Settings → User Management",
    desc: "You can also edit a team member's role from directly within the client's team — useful when you are already inside the client workspace and want to adjust roles without navigating back to agency settings.",
    steps: [
      {
        icon: "🔄",
        title: "Switch to the Client's Team",
        desc: "Use the All Teams dropdown in the top-left corner to switch into the specific client team whose member's role you want to edit.",
        path: ["All Teams Dropdown", "Select Client Team"],
      },
      {
        icon: "⚙️",
        title: "Go to Settings → Team Settings",
        desc: "Inside the client workspace, navigate to Settings in the left sidebar and click Team Settings.",
        path: ["Settings", "Team Settings"],
      },
      {
        icon: "👥",
        title: "Go to User Management",
        desc: "Inside Team Settings, click User Management to see all members assigned to this client team.",
        path: ["Team Settings", "User Management"],
      },
      {
        icon: "✏️",
        title: "Select the Member → Click Edit Role",
        desc: "Find the team member whose role you want to edit and click the Edit Role button next to their name.",
        path: ["User Management", "Select Member", "Edit Role"],
      },
      {
        icon: "💾",
        title: "Assign New Role → Click Save Changes",
        desc: "Select the appropriate new role for that team member — Owner, Admin, or Member — then click Save Changes to apply the update.",
        path: ["Assign Role", "Owner / Admin / Member", "Save Changes ✓"],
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

const relatedLinks: RelatedLink[] = [
  { label: "Enable / Disable Teams",    href: "/docs/agency/enable-disable-teams" },
  { label: "Edit Role Permissions",     href: "/docs/agency/edit-role-permissions" },
  { label: "Roles & Permissions",       href: "/docs/team/roles-permissions" },
  { label: "Managing Agency",           href: "/docs/agency/managing-agency" },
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

export default function EditRoleMemberPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/agency" className="hover:text-blue-500 dark:hover:text-blue-400">Agency</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Edit Role of a Member</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-violet-200
            dark:from-blue-900/40 dark:to-violet-800/40 text-2xl">
            ✏️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Edit Role of a Member
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Change team member roles in your 360airo agency account. Assign Owner,
          Admin, or Member roles from either Agency Settings or directly within
          the client's team workspace.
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
            Each team member assigned to a client in 360airo needs a role.
            360airo has 3 default roles — Owner, Admin, and Member — and for
            each role you can define different permissions, giving people
            access and control over different aspects of the account.
          </p>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            You can edit a member's role in two ways — from Agency Settings
            (agency-wide control) or from directly within the client's team
            workspace (contextual control). Both routes lead to the same
            Save Changes action.
          </p>

          {/* 3 roles grid */}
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
                  {r.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Roles CTA */}
          <Link
            href="/docs/team/roles-permissions"
            className="group flex items-center justify-between p-4 rounded-xl mb-5
              transition-all border border-amber-200 dark:border-amber-500/30
              bg-amber-50 dark:bg-amber-500/10 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg flex items-center justify-center text-xl
                bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300">
                🔐
              </span>
              <div>
                <p className="text-sm font-bold text-amber-700 dark:text-amber-300 mb-0.5">
                  Roles & Permissions
                </p>
                <p className="text-xs text-amber-600 dark:text-amber-400">
                  Learn about default permissions for each role and how to
                  customise them per client team in 360airo
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 flex-shrink-0 transition-transform
              group-hover:translate-x-0.5 text-amber-400 dark:text-amber-500" />
          </Link>

          <NoteBlock
            noteType="info"
            note="Role changes in 360airo take effect immediately — the team member's access level is updated as soon as you click Save Changes, with no re-login required."
          />
        </section>

        {/* 2 edit methods */}
        <section className="mb-10" id="methods">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            2 Ways to Edit a Member's Role
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Choose the method that fits where you are working in 360airo —
            agency-wide from Agency Settings, or contextually from within the
            client's team.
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
                <div className={`px-5 pt-4 pb-2 bg-white dark:bg-slate-800/30`}>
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
                        {/* Step header */}
                        <div className={`flex items-center gap-3 px-4 py-2.5
                          border-b ${method.border} ${method.bg}`}>
                          <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center
                            justify-center text-xs font-mono font-bold ${method.numColor}`}>
                            {si + 1}
                          </span>
                          <span className="text-base flex-shrink-0">{step.icon}</span>
                          <p className={`text-xs font-bold ${method.style}`}>{step.title}</p>
                        </div>
                        {/* Step body */}
                        <div className="px-4 py-3 space-y-2 bg-white dark:bg-slate-800/20">
                          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                            {step.desc}
                          </p>
                          {step.path && <PathBadges path={step.path} />}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Completion note per method */}
                  <div className="mt-3">
                    <NoteBlock
                      noteType="success"
                      note={`Role updated via ${method.id === "agency" ? "Agency Settings" : "Team Settings"} — the change takes effect immediately across the client's 360airo workspace.`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Which method to use */}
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
                Choose the method that matches where you are working
              </p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700/40">
              {[
                {
                  icon: "⚙️",
                  label: "Use Agency Settings",
                  when: "When you need to edit roles across multiple clients in one session — the central hub for all agency-wide user management.",
                  badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                  bg: "bg-white dark:bg-slate-800/30",
                },
                {
                  icon: "👥",
                  label: "Use Team Settings",
                  when: "When you are already inside a specific client's team workspace — edit the role without leaving the client context.",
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
            href="/docs/agency/enable-disable-teams"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Enable / Disable Teams
          </Link>
          <Link
            href="/docs/agency/edit-role-permissions"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Edit Role Permissions <ChevronRight className="w-4 h-4" />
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
            { href: "#overview", label: "✏️ Overview" },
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
                  {m.id === "agency" ? "4 steps" : "5 steps"}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Steps count quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Step Counts
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "⚙️", label: "Agency Settings",  steps: "4 steps", style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "👥", label: "Team Settings",    steps: "5 steps", style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
            ].map((s) => (
              <div key={s.label}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border ${s.style}`}>
                <span className="text-base">{s.icon}</span>
                <span className="text-xs font-medium">{s.label}</span>
                <span className="ml-auto text-xs font-bold opacity-70">{s.steps}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">⚡</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Role changes take effect immediately — no re-login required
              for the team member after Save Changes.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">👑</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Only Owner permissions are fixed — Admin and Member
              permissions can be customised per client team.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">🔐</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Read the Roles & Permissions guide to understand what each
              role can access before assigning.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}