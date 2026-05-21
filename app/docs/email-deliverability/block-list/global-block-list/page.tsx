import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const setupSteps = [
  {
    step: "01",
    icon: "🏢",
    title: "Navigate to Agency Settings",
    items: [
      "Log in to your 360airo account.",
      "Go to the Agency Dashboard from the left-side panel.",
      "Click on Agency Settings.",
    ],
  },
  {
    step: "02",
    icon: "🚫",
    title: "Select Global Block List",
    items: [
      "Inside Agency Settings, locate and click on Global Block List.",
      "You will see the full list of all currently blocked emails and domains across your agency.",
    ],
  },
  {
    step: "03",
    icon: "➕",
    title: "Add an Email or Domain",
    items: [
      "Click the Add button to manually enter an individual email address or an entire domain to block.",
      "Alternatively, upload a CSV file containing multiple entries at once.",
      "Ensure your CSV follows the required sample format before uploading.",
    ],
  },
  {
    step: "04",
    icon: "✅",
    title: "Block List is Applied Across All Campaigns",
    items: [
      "Once added, the blocked email or domain is immediately active across all campaigns and all teams in your 360airo agency workspace.",
      "No campaign in any client team will send outreach to these contacts.",
    ],
  },
];

const globalVsTeam = [
  {
    type: "Global Block List",
    tag: "Global",
    tagColor: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300",
    scope: "Entire agency — all teams & all campaigns",
    managedBy: "Agency Owner / Admin",
    visible: "Agency Settings → Global Block List",
    dot: "bg-red-400",
  },
  {
    type: "Team Block List",
    tag: "Team",
    tagColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    scope: "Specific team / client only",
    managedBy: "Team Manager / Member",
    visible: "Team Settings → Block List",
    dot: "bg-blue-400",
  },
];

const benefits = [
  {
    icon: "🛡️",
    title: "Protect Sender Reputation",
    desc: "Prevent accidental outreach to contacts that could trigger spam complaints or damage your domain's reputation across all client campaigns.",
  },
  {
    icon: "⚖️",
    title: "Ensure Compliance",
    desc: "Maintain a centralised opt-out and suppression list for GDPR, CAN-SPAM, and other compliance requirements — applied automatically agency-wide.",
  },
  {
    icon: "🏢",
    title: "Centralised Agency Control",
    desc: "One block list governs all client teams. No need to replicate suppression lists across individual campaigns or team workspaces.",
  },
  {
    icon: "📋",
    title: "Bulk CSV Import",
    desc: "Upload hundreds or thousands of blocked contacts at once via CSV — ideal for onboarding new clients with pre-existing suppression lists.",
  },
];

const permissionsNote = [
  "Only agency owners and admins with the appropriate permissions can add or modify the Global Block List.",
  "If you are unable to add contacts to the block list, contact your agency owner to grant you the required permissions.",
  "Permissions can be updated from the Team Management section inside Agency Settings.",
];



// ─── Component ───────────────────────────────────────────────────────────────

export default function GlobalBlockListPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/agency" className="hover:text-blue-500 dark:hover:text-blue-400">Agency</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Global Block List</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Global Block List
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          The Global Block List in 360airo prevents outreach to specific contacts across all campaigns and all client teams agency-wide — ensuring compliance, protecting sender reputation, and giving agency owners centralised suppression control.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is it */}
        <section className="mb-10" id="what-is-global-block-list">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What is the Global Block List?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            The Global Block List is an agency-level suppression list in 360airo. Any email address or domain added to this list is automatically blocked from receiving outreach across every campaign and every client team in your agency workspace — without needing to configure it individually per campaign.
          </p>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            This is especially powerful for agencies managing multiple client portfolios, where the same suppression list must apply consistently across all outreach — regardless of which team or campaign sends it.
          </p>
        </section>

        {/* Benefits */}
        <section className="mb-10" id="benefits">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Why Use the Global Block List?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {benefits.map((b) => (
              <div key={b.title} className="flex items-start gap-3 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-2xl flex-shrink-0">{b.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-0.5">{b.title}</p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Setup steps */}
        <section className="mb-10" id="setup">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Setting Up the Global Block List
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The Global Block List is managed from Agency Settings and applies immediately to all campaigns once entries are added.
          </p>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {["Agency Dashboard", "Agency Settings", "Global Block List", "Add / Upload CSV"].map((seg, i, arr) => (
                <span key={seg} className="flex items-center gap-1.5">
                  <code className={`text-xs font-mono px-2 py-1 rounded
                    ${i === arr.length - 1
                      ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}>
                    {seg}
                  </code>
                  {i < arr.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {setupSteps.map((s) => (
              <div key={s.step} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-4 px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                    bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">{s.step}</span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{s.title}</h3>
                  </div>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-2">
                  {s.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CSV note */}
        <section className="mb-10" id="csv-upload">
          <div className="p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              📘 CSV Upload Format
            </h3>
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200 mb-3">
              When uploading a CSV to the Global Block List, ensure the file follows the required sample format. Incorrectly formatted CSVs will be rejected during the upload process.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold
                border border-blue-300 dark:border-blue-500/40
                text-blue-700 dark:text-blue-300
                hover:bg-blue-100 dark:hover:bg-blue-500/20 transition-colors">
              📄 View Sample CSV Format ↗
            </a>
          </div>
        </section>

        {/* UI mockup */}
        <section className="mb-10" id="ui-mockup">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            The Global Block List Interface
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            {/* Chrome */}
            <div className="px-4 py-2 flex items-center gap-2
              bg-slate-200 dark:bg-slate-700
              border-b border-slate-300 dark:border-slate-600">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 ml-2">
                360airo — Agency Settings → Global Block List
              </span>
            </div>

            {/* Toolbar */}
            <div className="flex items-center justify-between px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Global Block List <span className="ml-2 text-xs font-normal text-slate-400 dark:text-slate-500">3 entries</span>
              </p>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 rounded-lg text-xs font-semibold
                  border border-slate-300 dark:border-slate-600
                  text-slate-600 dark:text-slate-400
                  hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                  📄 Upload CSV
                </button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-semibold
                  bg-blue-600 hover:bg-blue-700 text-white transition-colors">
                  + Add
                </button>
              </div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50 bg-white dark:bg-slate-900">

              {/* Row 1 — email, global */}
              <div className="px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm">📧</span>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">noreply@competitor.com</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">Email address</p>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full
                    bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400">
                    🌐 Global
                  </span>
                </div>
                <button className="text-xs text-red-400 hover:text-red-600 transition-colors px-2 py-1">
                  Remove
                </button>
              </div>

              {/* Row 2 — domain, global */}
              <div className="px-5 py-3 flex items-center justify-between
                bg-slate-50 dark:bg-slate-800/20">
                <div className="flex items-center gap-3">
                  <span className="text-sm">🌐</span>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">@donotcontact.org</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">Entire domain blocked</p>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full
                    bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400">
                    🌐 Global
                  </span>
                </div>
                <button className="text-xs text-red-400 hover:text-red-600 transition-colors px-2 py-1">
                  Remove
                </button>
              </div>

              {/* Row 3 — team-only (for comparison) */}
              <div className="px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm">📧</span>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">john@clientdomain.com</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">Email address</p>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full
                    bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400">
                    Team Only
                  </span>
                </div>
                <button className="text-xs text-red-400 hover:text-red-600 transition-colors px-2 py-1">
                  Remove
                </button>
              </div>

            </div>

            {/* Footer note */}
            <div className="px-5 py-3
              border-t border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <p className="text-xs text-slate-400 dark:text-slate-500">
                🌐 <strong className="text-slate-600 dark:text-slate-300">Global</strong> entries apply to all teams and campaigns. Entries without the Global tag are team-specific only.
              </p>
            </div>
          </div>
        </section>

        {/* Global vs Team table */}
        <section className="mb-10" id="global-vs-team">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Global Block List vs. Team Block List
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            {/* Header */}
            <div className="grid grid-cols-4 px-4 py-2
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              {["Type", "Scope", "Managed By", "Where to View"].map((h) => (
                <p key={h} className="text-xs font-semibold text-slate-500 dark:text-slate-400">{h}</p>
              ))}
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {globalVsTeam.map((row, i) => (
                <div key={row.type}
                  className={`grid grid-cols-4 gap-2 px-4 py-4 items-start
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${row.dot}`} />
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${row.tagColor}`}>
                      {row.tag}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{row.scope}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{row.managedBy}</p>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">{row.visible}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Viewing in team settings */}
        <section className="mb-10" id="viewing-in-teams">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Viewing Global Block List Entries in Team Settings
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
            Once logged into a team workspace, you can review the block list from <code className="text-xs font-mono px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700">Team Settings → Block List</code>. All entries sourced from the Global Block List will display a <span className="font-bold text-red-600 dark:text-red-400">Global</span> tag beside them. Entries without this tag are specific to that team or client only.
          </p>
          <div className="p-4 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-bold px-2 py-0.5 rounded-full
                bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400">
                🌐 Global
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                = Entry comes from the Agency-level Global Block List
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2 py-0.5 rounded-full
                bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400">
                Team Only
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                = Entry is specific to this team / client only
              </span>
            </div>
          </div>
        </section>

        {/* Permissions warning */}
        <section className="mb-10" id="permissions">
          <div className="p-5 rounded-xl
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⚠️ Permissions Required
            </h3>
            <ul className="space-y-1.5">
              {permissionsNote.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 dark:bg-amber-400" />
                  <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-200">{item}</p>
                </li>
              ))}
            </ul>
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

 

      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#what-is-global-block-list", label: "What is the Global Block List?" },
            { href: "#benefits",                  label: "Why Use It?" },
            { href: "#setup",                     label: "Setting It Up" },
            { href: "#csv-upload",                label: "📘 CSV Upload Format" },
            { href: "#ui-mockup",                 label: "The Interface" },
            { href: "#global-vs-team",            label: "Global vs. Team Block List" },
            { href: "#viewing-in-teams",          label: "Viewing in Team Settings" },
            { href: "#permissions",               label: "⚠️ Permissions Required" },
          
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-xs block py-0.5 transition-colors
                text-slate-500 dark:text-slate-400
                hover:text-blue-600 dark:hover:text-blue-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}