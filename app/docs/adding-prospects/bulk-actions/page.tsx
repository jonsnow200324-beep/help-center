import Link from "next/link";

const steps = [
  { step: "01", icon: "🔍", title: "Log In & Access Prospects",   desc: "Log into your 360airo dashboard. Click 'Prospects' in the left sidebar and apply filters to narrow down your selection." },
  { step: "02", icon: "☑️", title: "Select Prospects",            desc: "Check the checkboxes next to prospects you want to action. Use 'Select All' to select all prospects on the page." },
  { step: "03", icon: "⚡", title: "Click More Actions",          desc: "Once prospects are selected, click the 'More Actions' button (three-dot menu at the top of the list)." },
  { step: "04", icon: "🎯", title: "Choose Your Action",          desc: "Select the bulk action you want to perform from the options listed below." },
  { step: "05", icon: "✅", title: "Confirm the Action",          desc: "A confirmation dialog appears for destructive actions. Review carefully and click Confirm to proceed." },
];

const actions = [
  {
    icon: "🏷️", title: "Change Category",
    steps: ["Click Change Category", "Choose the new category", "Click Apply"],
    desc: "Update the category for multiple prospects at once.",
  },
  {
    icon: "🔖", title: "Add or Remove Tags",
    steps: ["Click Add Tags", "Enter comma-separated tags", "Click Save"],
    desc: "Add multiple tags to segment prospects or trigger automations.",
  },
  {
    icon: "🗑️", title: "Delete Prospects",
    steps: ["Click Delete Prospects", "Review the confirmation popup", "Type 'delete' to confirm"],
    desc: "Permanently remove selected prospects. This action cannot be undone.",
    danger: true,
  },
  {
    icon: "👤", title: "Change Owner",
    steps: ["Select prospects", "Click More Actions", "Choose Change Owner and assign"],
    desc: "Bulk assign prospects to a specific team member.",
  },
];

export default function BulkActionsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/adding-prospects" className="hover:text-blue-500 dark:hover:text-blue-400">Adding Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Bulk Actions for Prospects</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
          Bulk Actions for Prospects
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed mb-2">
          Bulk actions let you update hundreds of prospects at once — editing fields, tagging, assigning owners, moving between campaigns, changing stages, deleting, exporting, and more — all in a single click.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>
        <hr className="border-slate-200 dark:border-slate-700 mb-10" />

        {/* How It Works */}
        <section className="mb-10" id="how-to">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-5">How It Works</h2>
          <div className="space-y-3">
            {steps.map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-blue-400/30 dark:hover:border-blue-500/30
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl
                    bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                    {s.step}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {s.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Available Bulk Actions */}
        <section className="mb-10" id="actions">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-5">
            Available Bulk Actions
          </h2>
          <div className="space-y-4">
            {actions.map((a) => (
              <div key={a.title} className={`p-5 rounded-xl border transition-all ${
                a.danger
                  ? "border-red-400/30 dark:border-red-500/30 bg-red-50 dark:bg-red-500/5"
                  : "border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              }`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xl">{a.icon}</span>
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                    {a.title}
                  </h3>
                  {a.danger && (
                    <span className="text-xs px-2 py-0.5 rounded-full ml-auto
                      bg-red-100 dark:bg-red-500/20
                      text-red-600 dark:text-red-400
                      border border-red-300 dark:border-red-500/30">
                      Irreversible
                    </span>
                  )}
                </div>
                <p className="text-xs mb-3 text-slate-500 dark:text-slate-400">{a.desc}</p>
                <div className="flex items-center gap-2 flex-wrap">
                  {a.steps.map((step, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-xs px-2 py-1 rounded-lg
                        bg-slate-200 dark:bg-slate-700
                        text-slate-700 dark:text-slate-300
                        border border-slate-300 dark:border-slate-600">
                        {step}
                      </span>
                      {i < a.steps.length - 1 && (
                        <span className="text-xs text-slate-400 dark:text-slate-600">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Plan Availability */}
        <section className="mb-10" id="plan">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
            Plan Availability
          </h2>
          <div className="p-5 rounded-xl
            border border-green-400/40 dark:border-green-500/30
            bg-green-50 dark:bg-green-600/10">
            <p className="text-sm leading-relaxed text-green-700 dark:text-green-200">
              ✅ Bulk actions are available on <strong>all 360airo plans</strong>. However, your team admin controls user permissions for these features. If you don&apos;t see bulk action options, contact your admin to request access.
            </p>
          </div>
        </section>

        {/* Caution Box */}
        <div className="p-4 rounded-xl mb-10
          border border-red-400/30 dark:border-red-500/30
          bg-red-50 dark:bg-red-500/10">
          <p className="text-sm text-red-700 dark:text-red-200">
            ⚠️ <strong>Caution:</strong> The Delete action is permanent and cannot be undone. You must type{" "}
            <code className="px-1 rounded bg-red-100 dark:bg-red-500/20">delete</code>{" "}
            to confirm. Always double-check your selection first.
          </p>
        </div>

        {/* Feedback */}
        <div className="pt-8 mb-8 flex items-center justify-between
          border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-500">Did this page help you?</p>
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
          <Link href="/docs/adding-prospects/rearranging-prospect-column"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Rearranging Prospect Column
          </Link>
          <Link href="/docs/channel-setup"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Channel Setup →
          </Link>
        </div>

      </article>

      {/* Table of Contents */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#how-to",  label: "How It Works" },
            { href: "#actions", label: "Available Actions" },
            { href: "#plan",    label: "Plan Availability" },
          ].map((i) => (
            <li key={i.href}>
              <a href={i.href} className="text-xs block py-0.5 transition-colors
                text-slate-500 dark:text-slate-400
                hover:text-blue-600 dark:hover:text-blue-400">
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}