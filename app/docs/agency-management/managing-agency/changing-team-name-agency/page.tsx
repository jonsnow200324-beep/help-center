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
    desc: "Log in to your 360airo agency account. Navigate to Settings in the left sidebar, then click Agency Settings to open the agency management panel.",
    path: ["360airo Dashboard", "Settings", "Agency Settings"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 2,
    icon: "🛠️",
    title: "Select the Team and Click Manage",
    desc: "Inside Agency Settings, you will see a list of all the client teams in your agency account. Find the team whose name you want to change and click the Manage button next to it.",
    path: ["Agency Settings", "Select Team", "Manage"],
    noteType: "info" as const,
    note: "All client teams you have created in your 360airo agency account are listed here. Each team has its own Manage button — you can rename any team from this panel.",
  },
  {
    num: 3,
    icon: "✏️",
    title: "Click the Edit Icon Next to Team Name",
    desc: 'After clicking Manage, you will be directed to the team management page. Click the Edit (✏️) icon displayed in front of the "Team Name" field to make the name editable — update the name and save your changes.',
    path: ["Team Management Page", "Team Name", "Edit ✏️", "Save ✓"],
    noteType: "success" as const,
    note: "The team name is updated instantly across your entire 360airo agency account — the new name will be reflected in the All Teams dropdown, the agency dashboard, and all team management views.",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Switching Between Teams",   href: "/docs/agency/switching-teams" },
  { label: "Agency Team Permissions",   href: "/docs/agency/agency-team-permissions" },
  { label: "Managing Agency",           href: "/docs/agency/managing-agency" },
  { label: "Adding a New Client",       href: "/docs/agency/adding-client" },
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

export default function ChangingTeamNameAgencyPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/agency" className="hover:text-blue-500 dark:hover:text-blue-400">Agency</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Changing Team Name (Agency)</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-orange-100 to-amber-200
            dark:from-orange-900/40 dark:to-amber-800/40 text-2xl">
            ✏️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Changing Team Name (Agency)
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Rename client teams in your 360airo agency account. Edit team names
          through Agency Settings for better organisation and management of
          your client workspaces.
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
            In 360airo, you can rename any client team in your agency account at
            any time. This is useful when a client rebrands, when you want to
            keep your agency dashboard organised, or when an existing team name
            no longer reflects the work being done. The rename takes effect
            instantly across your entire agency account.
          </p>

          {/* Flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40 mb-5">
            {[
              { icon: "⚙️", label: "Agency Settings",  style: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600" },
              { icon: "🛠️", label: "Manage Team",      style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "✏️", label: "Edit Team Name",   style: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30" },
              { icon: "✅", label: "Name Updated",     style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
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
            note="Renaming a team in 360airo does not affect any campaigns, prospects, email accounts, or settings within that team — only the display name changes."
          />
        </section>

        {/* Setup Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Change a Team Name
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these 3 steps to rename any client team in your 360airo
            agency account.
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
                    bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300">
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
                The new team name is now active across your entire 360airo
                agency account — visible in the All Teams dropdown, the agency
                dashboard, and all user management views.
              </p>
            </div>
          </div>
        </section>

        {/* Where the name appears */}
        <section className="mb-10" id="where">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Where the Updated Name Appears
          </h2>
          <div className="rounded-xl overflow-hidden border border-amber-200 dark:border-amber-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-amber-200 dark:border-amber-500/30
              bg-amber-50 dark:bg-amber-500/10">
              <span className="text-xl">📍</span>
              <p className="text-sm font-bold text-amber-700 dark:text-amber-300">
                Team name updated instantly in all these locations
              </p>
            </div>
            <div className="divide-y divide-amber-100 dark:divide-amber-500/20">
              {[
                {
                  icon: "🔽",
                  label: "All Teams Dropdown",
                  desc: 'The top-left "All Teams" switcher dropdown immediately reflects the new team name — visible to all agency members during team switching.',
                  bg: "bg-white dark:bg-slate-800/30",
                },
                {
                  icon: "🏢",
                  label: "Agency Dashboard",
                  desc: "The agency overview dashboard updates the client account card to show the new team name alongside their campaign performance metrics.",
                  bg: "bg-amber-50/50 dark:bg-amber-500/5",
                },
                {
                  icon: "👥",
                  label: "User Management Panel",
                  desc: "Inside Agency Settings → User Management, the team list shows the updated name for that client — used for all Manage and invite actions.",
                  bg: "bg-white dark:bg-slate-800/30",
                },
                {
                  icon: "📧",
                  label: "Team Member Views",
                  desc: "Any team members or clients invited to this team will see the new team name in their own 360airo account — in their team switcher and workspace header.",
                  bg: "bg-amber-50/50 dark:bg-amber-500/5",
                },
              ].map((item) => (
                <div key={item.label}
                  className={`flex items-start gap-4 px-5 py-3 ${item.bg}`}>
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 mt-0.5
                    bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300">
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
          <div className="mt-3">
            <NoteBlock
              noteType="success"
              note="Renaming a team is instant and non-destructive — no campaigns, sequences, prospects, email accounts, or team member access are affected by the name change."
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
                  hover:border-orange-400/30 dark:hover:border-orange-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-orange-600 dark:group-hover:text-orange-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-orange-600 dark:group-hover:text-orange-400" />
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
            href="/docs/agency/switching-teams"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Switching Between Teams
          </Link>
          <Link
            href="/docs/agency/agency-team-permissions"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Agency Team Permissions <ChevronRight className="w-4 h-4" />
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
            { href: "#steps",    label: "⚙️ Rename Steps (3)" },
            { href: "#where",    label: "📍 Where Name Appears" },
            { href: "#related",  label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-orange-600 dark:hover:text-orange-400">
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
                  hover:text-orange-600 dark:hover:text-orange-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300">
                  {step.num}
                </span>
                <span className="line-clamp-1">{step.icon} {step.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Where name appears quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Name Appears In
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "🔽", label: "All Teams Dropdown" },
              { icon: "🏢", label: "Agency Dashboard" },
              { icon: "👥", label: "User Management" },
              { icon: "📧", label: "Team Member Views" },
            ].map((loc) => (
              <a key={loc.label} href="#where"
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm
                  border-amber-200 dark:border-amber-500/30
                  bg-amber-50 dark:bg-amber-500/10">
                <span className="text-base">{loc.icon}</span>
                <span className="text-xs font-medium text-amber-700 dark:text-amber-300">
                  {loc.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-sm flex-shrink-0">✅</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              Renaming is instant and non-destructive — no campaigns,
              prospects, or access are affected by the name change.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">📍</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              The new name appears in the All Teams dropdown, agency
              dashboard, user management, and all team member views.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-orange-200 dark:border-orange-500/30
            bg-orange-50 dark:bg-orange-500/10">
            <span className="text-sm flex-shrink-0">✏️</span>
            <p className="text-xs leading-relaxed text-orange-700 dark:text-orange-300">
              Click the Edit icon (✏️) directly in front of the Team Name
              field on the team management page to rename it.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}