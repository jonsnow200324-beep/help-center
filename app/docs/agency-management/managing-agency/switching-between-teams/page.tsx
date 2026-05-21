import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type SwitchMethod = {
  icon: string;
  label: string;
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

const switchMethods: SwitchMethod[] = [
  {
    icon: "📊",
    label: "Switch via Agency Dashboard",
    desc: "From the 360airo agency dashboard, click directly on any client account card to jump straight into their campaign view.",
    steps: [
      "Log in to your 360airo agency account",
      "You will land on the agency dashboard showing all client accounts",
      "Click on any client account card to access their campaigns directly",
    ],
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🔽",
    label: "Switch via All Teams Dropdown",
    desc: 'Use the "All Teams" dropdown in the top-left corner of the screen to switch between any client account at any time — from anywhere inside 360airo.',
    steps: [
      'Go to the top-left corner of the screen and locate "All Teams"',
      "Click the downward arrow to expand the team switcher dropdown",
      "Select the client account you want to access from the list",
      "To switch to another client, expand the dropdown again and select a different client",
      'To return to the agency dashboard, select "All Teams" from the dropdown',
    ],
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-500/30",
    bg: "bg-teal-50 dark:bg-teal-500/10",
    headerBg: "bg-teal-50 dark:bg-teal-500/10",
    style: "text-teal-700 dark:text-teal-300",
  },
];

const keyFeatures = [
  {
    icon: "🔒",
    label: "Fully Isolated Client Data",
    desc: "The data of each client account remains locked to that account — completely independent of all other client accounts in your agency.",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    style: "text-red-700 dark:text-red-300",
  },
  {
    icon: "⚡",
    label: "No Login / Logout Required",
    desc: "Switch between any number of client accounts in a single session — 360airo handles the context switch instantly without re-authentication.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    style: "text-green-700 dark:text-green-300",
  },
  {
    icon: "📊",
    label: "Unified Agency Overview",
    desc: "Return to the agency dashboard at any time to see the overall performance of all client campaigns — then drill into any individual account.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Inviting Team Members to Manage a Client's Campaign", href: "/docs/agency/inviting-team-members" },
  { label: "Changing Team Name (Agency)",                         href: "/docs/agency/changing-team-name-agency" },
  { label: "Adding a New Client to Your Agency Account",          href: "/docs/agency/adding-client" },
  { label: "Managing Agency",                                     href: "/docs/agency/managing-agency" },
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

export default function SwitchingTeamsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/agency" className="hover:text-blue-500 dark:hover:text-blue-400">Agency</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Switching Between Teams</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-teal-100 to-blue-200
            dark:from-teal-900/40 dark:to-blue-800/40 text-2xl">
            🔄
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Switching Between Teams
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Seamlessly switch between client accounts in your 360airo agency
          dashboard. Access multiple client campaigns in a single session —
          without logging in and out repeatedly.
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
            With the 360airo agency account, you can effortlessly manage multiple
            client accounts without having to log in and out repeatedly. 360airo
            offers a custom agency dashboard from where you can switch between
            any client account instantly — with full data isolation between each.
          </p>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            Once logged in to your agency account, you can track the overall
            progress of all client campaigns from the agency dashboard —
            then jump into any specific client account in one click.
          </p>

          {/* 3 key features grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {keyFeatures.map((f) => (
              <div key={f.label}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl
                  border text-center ${f.border} ${f.bg}`}>
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 ${f.badge}`}>
                  {f.icon}
                </span>
                <p className={`text-xs font-bold ${f.style}`}>{f.label}</p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Switching flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40 mb-5">
            {[
              { icon: "🏢", label: "Agency Dashboard", style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "🔽", label: "All Teams Dropdown", style: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-500/30" },
              { icon: "🎯", label: "Select Client",      style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "📊", label: "Client Campaigns",   style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
              { icon: "🔄", label: "Switch Again",       style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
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
            note="The data of each client account in 360airo is completely isolated — switching to a client account only shows that client's campaigns, prospects, and settings. No data bleeds between clients."
          />
        </section>

        {/* Two switching methods */}
        <section className="mb-10" id="methods">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            2 Ways to Switch Between Client Accounts
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo gives you two ways to switch between client accounts —
            directly from the agency dashboard, or via the All Teams dropdown
            accessible from anywhere in the platform.
          </p>

          <div className="space-y-5">
            {switchMethods.map((method, i) => (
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
                      Method {i + 1} — {method.label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {method.desc}
                    </p>
                  </div>
                </div>

                {/* Method steps */}
                <div className={`px-5 py-4
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <p className={`text-xs font-bold mb-3 ${method.style}`}>Steps</p>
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

        {/* Returning to agency dashboard */}
        <section className="mb-10" id="return">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Returning to the Agency Dashboard
          </h2>
          <div className="rounded-xl overflow-hidden border border-blue-200 dark:border-blue-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-500/10">
              <span className="text-xl">🏢</span>
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300">
                Return to agency overview at any time
              </p>
            </div>
            <div className="divide-y divide-blue-100 dark:divide-blue-500/20">
              {[
                {
                  icon: "🔽",
                  label: 'Expand the "All Teams" dropdown',
                  desc: "Click the downward arrow in the top-left corner of the screen to open the team switcher at any point in your session.",
                  bg: "bg-white dark:bg-slate-800/30",
                },
                {
                  icon: "🏢",
                  label: 'Select "All Teams"',
                  desc: 'Choose "All Teams" from the dropdown list to return to the agency dashboard — the consolidated view of all client campaign progress.',
                  bg: "bg-blue-50/50 dark:bg-blue-500/5",
                },
                {
                  icon: "📊",
                  label: "View all client performance",
                  desc: "Back on the agency dashboard, you can see the overall performance metrics of every client account and choose your next client to access.",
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
          <div className="mt-3">
            <NoteBlock
              noteType="success"
              note='The "All Teams" dropdown is always accessible from the top-left corner of the screen — whether you are inside a client account, viewing a campaign, or anywhere else in 360airo.'
            />
          </div>
        </section>

        {/* Data isolation callout */}
        <section className="mb-10" id="isolation">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Client Data Isolation
          </h2>
          <div className="flex items-start gap-3 p-5 rounded-xl
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <span className="text-2xl flex-shrink-0">🔒</span>
            <div>
              <p className="text-sm font-bold text-red-700 dark:text-red-300 mb-1">
                Each client's data is fully locked and independent
              </p>
              <p className="text-xs leading-relaxed text-red-700 dark:text-red-300">
                The campaigns, prospects, email accounts, and settings of each
                client account in 360airo are completely isolated. When you switch
                to a client account, you only see that client's data — no other
                client's information is accessible or visible. This ensures full
                confidentiality between all your agency clients.
              </p>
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
            href="/docs/agency/inviting-team-members"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Inviting Team Members
          </Link>
          <Link
            href="/docs/agency/changing-team-name-agency"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Changing Team Name (Agency) <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",  label: "🔄 Overview" },
            { href: "#methods",   label: "🔽 2 Switch Methods" },
            { href: "#return",    label: "🏢 Return to Dashboard" },
            { href: "#isolation", label: "🔒 Data Isolation" },
            { href: "#related",   label: "Related Articles" },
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

        {/* 2 switch methods quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Switch Methods
          </p>
          <div className="space-y-1.5">
            {switchMethods.map((m, i) => (
              <a key={m.label} href="#methods"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${m.border} ${m.bg}`}>
                <span className="text-base flex-shrink-0">{m.icon}</span>
                <span className={`text-xs font-bold ${m.style}`}>
                  Method {i + 1}
                </span>
                <span className="ml-auto text-xs opacity-60 text-slate-500 dark:text-slate-400 truncate">
                  {i === 0 ? "Dashboard" : "Dropdown"}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Key features quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Key Features
          </p>
          <div className="space-y-1.5">
            {keyFeatures.map((f) => (
              <div key={f.label}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border ${f.border} ${f.bg}`}>
                <span className="text-base flex-shrink-0">{f.icon}</span>
                <span className={`text-xs font-medium ${f.style}`}>{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Return to dashboard steps */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Return to Dashboard
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "🔽", label: 'Expand "All Teams"' },
              { icon: "🏢", label: 'Select "All Teams"' },
              { icon: "📊", label: "View All Clients" },
            ].map((s) => (
              <a key={s.label} href="#return"
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm
                  border-blue-200 dark:border-blue-500/30
                  bg-blue-50 dark:bg-blue-500/10">
                <span className="text-base">{s.icon}</span>
                <span className="text-xs font-medium text-blue-700 dark:text-blue-300">
                  {s.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-teal-200 dark:border-teal-500/30
            bg-teal-50 dark:bg-teal-500/10">
            <span className="text-sm flex-shrink-0">⚡</span>
            <p className="text-xs leading-relaxed text-teal-700 dark:text-teal-300">
              No logout needed — switch between any number of client accounts
              in a single 360airo session.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <span className="text-sm flex-shrink-0">🔒</span>
            <p className="text-xs leading-relaxed text-red-700 dark:text-red-300">
              Client data is fully isolated — switching accounts never
              exposes one client's data to another.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">🏢</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Return to the agency dashboard at any time by selecting
              "All Teams" from the top-left dropdown.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}