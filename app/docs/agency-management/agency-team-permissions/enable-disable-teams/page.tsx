import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ToggleMethod = {
  num: number;
  icon: string;
  label: string;
  location: string;
  desc: string;
  steps: string[];
  badge: string;
  border: string;
  bg: string;
  headerBg: string;
  style: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const toggleMethods: ToggleMethod[] = [
  {
    num: 1,
    icon: "🏢",
    label: "Via the Agency Dashboard",
    location: "First screen after login",
    desc: "The agency dashboard is the first screen you see when you log in to your 360airo agency account. You can enable or disable any client team directly from here without navigating to settings.",
    steps: [
      "Log in to your 360airo agency account",
      "You will land on the agency dashboard showing all client accounts",
      "Locate the client account you want to enable or disable",
      "Click the toggle switch corresponding to that client account to change its status",
    ],
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    num: 2,
    icon: "⚙️",
    label: "Via Agency Settings → User Management",
    location: "Settings → Agency Settings → User Management",
    desc: "You can also enable or disable any client team from the User Management panel inside Agency Settings — useful when you are already working inside agency settings and want to toggle a team without returning to the dashboard.",
    steps: [
      "Navigate to Settings in the left sidebar",
      "Click Agency Settings to open the agency management panel",
      "Click User Management to see the list of all client teams",
      "Locate the client account you want to enable or disable",
      "Click the toggle switch corresponding to that client account to change its status",
    ],
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
];

const toggleEffects = [
  {
    icon: "🚫",
    state: "Disabled",
    label: "What happens when a team is disabled",
    items: [
      "All sending from that client account is immediately stopped",
      "Active campaigns in the client account are paused",
      "Team members assigned to that client can no longer access the workspace",
      "The client account remains in your agency dashboard — it is not deleted",
    ],
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    headerBg: "bg-red-50 dark:bg-red-500/10",
    style: "text-red-700 dark:text-red-300",
  },
  {
    icon: "✅",
    state: "Enabled",
    label: "What happens when a team is re-enabled",
    items: [
      "The client account is immediately accessible again to all assigned team members",
      "Campaigns and sending can resume from where they left off",
      "All previously configured settings, prospects, and sequences are preserved",
      "The toggle switch updates instantly — no page refresh required",
    ],
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    headerBg: "bg-green-50 dark:bg-green-500/10",
    style: "text-green-700 dark:text-green-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Changing Team Name (Agency)",  href: "/docs/agency/changing-team-name-agency" },
  { label: "Edit Role of a Member",        href: "/docs/agency/edit-member-role" },
  { label: "Managing Agency",              href: "/docs/agency/managing-agency" },
  { label: "Switching Between Teams",      href: "/docs/agency/switching-teams" },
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

// ─── Toggle Visual Component ──────────────────────────────────────────────────

function ToggleVisual({ enabled }: { enabled: boolean }) {
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border
      ${enabled
        ? "bg-green-100 dark:bg-green-500/20 border-green-300 dark:border-green-500/40"
        : "bg-slate-100 dark:bg-slate-700 border-slate-300 dark:border-slate-600"
      }`}>
      <div className={`w-8 h-4 rounded-full flex items-center px-0.5 transition-colors
        ${enabled ? "bg-green-500 dark:bg-green-400 justify-end" : "bg-slate-300 dark:bg-slate-500 justify-start"}`}>
        <div className="w-3 h-3 rounded-full bg-white shadow-sm" />
      </div>
      <span className={`text-xs font-bold
        ${enabled ? "text-green-700 dark:text-green-300" : "text-slate-500 dark:text-slate-400"}`}>
        {enabled ? "Enabled" : "Disabled"}
      </span>
    </div>
  );
}

// ─── Page Component ────────────────────────────────────────────────────────────

export default function EnableDisableTeamsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/agency" className="hover:text-blue-500 dark:hover:text-blue-400">Agency</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Enable / Disable Teams</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-green-100 to-red-200
            dark:from-green-900/40 dark:to-red-800/40 text-2xl">
            🔛
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Enable / Disable Teams
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Control client team access in your 360airo agency account. Enable or
          disable specific client teams instantly — from the agency dashboard
          or agency settings — to stop or resume sending for any client.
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
            If you want to stop sending from a specific client account in
            360airo, you can do so from two different locations in your agency
            account. Both use a simple toggle switch — no deletion, no data
            loss. A disabled team can be re-enabled at any time.
          </p>

          {/* Toggle visual demo */}
          <div className="flex items-center justify-center gap-6 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40 mb-5">
            <div className="flex flex-col items-center gap-2">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Team Active</p>
              <ToggleVisual enabled={true} />
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center
                bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400 text-lg">
                🔄
              </div>
              <p className="text-xs text-slate-400 dark:text-slate-500">Toggle</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Team Paused</p>
              <ToggleVisual enabled={false} />
            </div>
          </div>

          {/* 2-location flow */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40 mb-5">
            {[
              { icon: "🏢", label: "Agency Dashboard",   style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "or", label: "",                   style: "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-600" },
              { icon: "⚙️", label: "User Management",   style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
              { icon: "🔛", label: "Toggle Switch",      style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "✅", label: "Status Updated",    style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
            ].map((node, i, arr) => (
              <div key={`${node.icon}-${i}`} className="flex items-center gap-2">
                <div className={`flex flex-col items-center gap-1 px-3 py-2
                  rounded-xl border ${node.style}`}>
                  <span className={`${node.icon === "or" ? "text-xs font-bold" : "text-xl"}`}>
                    {node.icon}
                  </span>
                  {node.label && (
                    <span className="text-xs font-bold text-center leading-tight">
                      {node.label}
                    </span>
                  )}
                </div>
                {i < arr.length - 1 && node.icon !== "or" && arr[i + 1]?.icon !== "or" && (
                  <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>

          <NoteBlock
            noteType="warning"
            note="Disabling a client team in 360airo immediately stops all sending from that account. Inform your team or client before disabling to avoid unexpected campaign interruptions."
          />
        </section>

        {/* 2 toggle methods */}
        <section className="mb-10" id="methods">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            2 Ways to Enable / Disable a Client Team
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo gives you two locations from which you can toggle any client
            team on or off — the agency dashboard and the user management panel.
          </p>

          <div className="space-y-5">
            {toggleMethods.map((method, i) => (
              <div key={method.label}
                className={`rounded-xl overflow-hidden border ${method.border}`}>

                {/* Method header */}
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${method.border} ${method.headerBg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${method.badge}`}>
                    {method.icon}
                  </span>
                  <div>
                    <p className={`text-sm font-bold ${method.style}`}>
                      Method {method.num} — {method.label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      📍 {method.location}
                    </p>
                  </div>
                </div>

                {/* Method desc + steps */}
                <div className={`px-5 py-4 space-y-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {method.desc}
                  </p>
                  <p className={`text-xs font-bold ${method.style}`}>Steps</p>
                  <div className="space-y-2">
                    {method.steps.map((s, si) => (
                      <div key={s} className="flex items-start gap-2.5">
                        <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center
                          justify-center text-xs font-mono font-bold mt-0.5 ${method.badge}`}>
                          {si + 1}
                        </span>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {s}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Effects of toggling */}
        <section className="mb-10" id="effects">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Effects of Enabling / Disabling a Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {toggleEffects.map((effect) => (
              <div key={effect.state}
                className={`rounded-xl overflow-hidden border ${effect.border}`}>
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${effect.border} ${effect.headerBg}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 ${effect.badge}`}>
                    {effect.icon}
                  </span>
                  <div>
                    <p className={`text-xs font-bold ${effect.style}`}>
                      {effect.state}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-tight">
                      {effect.label}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3 space-y-1.5 bg-white dark:bg-slate-800/30">
                  {effect.items.map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <span className={`flex-shrink-0 text-xs mt-0.5 ${effect.style}`}>
                        {effect.state === "Disabled" ? "✕" : "✓"}
                      </span>
                      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3">
            <NoteBlock
              noteType="success"
              note="Disabling a client team is fully reversible — all campaigns, prospects, sequences, and settings are preserved exactly as they were. Re-enable the team at any time to resume."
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
            href="/docs/agency/changing-team-name-agency"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Changing Team Name (Agency)
          </Link>
          <Link
            href="/docs/agency/edit-member-role"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Edit Role of a Member <ChevronRight className="w-4 h-4" />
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
            { href: "#overview", label: "🔛 Overview" },
            { href: "#methods",  label: "🏢 2 Toggle Locations" },
            { href: "#effects",  label: "⚡ Toggle Effects" },
            { href: "#related",  label: "Related Articles" },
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

        {/* Toggle visual quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Toggle States
          </p>
          <div className="space-y-2">
            <div className="flex items-center justify-between px-2 py-1.5 rounded-lg border
              border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10">
              <span className="text-xs font-bold text-green-700 dark:text-green-300">✅ Enabled</span>
              <ToggleVisual enabled={true} />
            </div>
            <div className="flex items-center justify-between px-2 py-1.5 rounded-lg border
              border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/40">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">🚫 Disabled</span>
              <ToggleVisual enabled={false} />
            </div>
          </div>
        </div>

        {/* 2 methods quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Toggle Locations
          </p>
          <div className="space-y-1.5">
            {toggleMethods.map((m) => (
              <a key={m.label} href="#methods"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${m.border} ${m.bg}`}>
                <span className="text-base flex-shrink-0">{m.icon}</span>
                <span className={`text-xs font-bold ${m.style}`}>
                  Method {m.num}
                </span>
                <span className="ml-auto text-xs opacity-60 text-slate-500 dark:text-slate-400">
                  {m.num === 1 ? "Dashboard" : "Settings"}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Effects quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Toggle Effects
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "🚫", label: "Stops all sending",         style: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-500/30" },
              { icon: "⏸️", label: "Pauses campaigns",          style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "🔒", label: "Blocks member access",      style: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600" },
              { icon: "💾", label: "Data fully preserved",      style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
            ].map((e) => (
              <a key={e.label} href="#effects"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${e.style}`}>
                <span className="text-base flex-shrink-0">{e.icon}</span>
                <span className="text-xs font-medium">{e.label}</span>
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
              Disabling a team immediately stops all sending — inform your
              team or client before toggling off.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-sm flex-shrink-0">💾</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              Fully reversible — all data is preserved when disabled.
              Re-enable at any time to resume campaigns.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">🏢</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Toggle from the agency dashboard — no need to navigate to
              settings if you are already on the overview screen.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}