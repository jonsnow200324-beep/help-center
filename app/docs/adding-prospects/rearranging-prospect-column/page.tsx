import Link from "next/link";
import { ChevronRight } from "lucide-react";

const steps = [
  { step: "01", icon: "📋", title: "Go to the Prospects Tab",  desc: "Open your campaign and click the Prospects tab, or go to the main Prospects page from the left sidebar." },
  { step: "02", icon: "⚙️", title: "Open Column Settings",     desc: "Click the column settings icon at the top right of the prospects table to manage visible columns." },
  { step: "03", icon: "🔀", title: "Drag to Rearrange",        desc: "Drag and drop columns to reorder them into your preferred layout." },
  { step: "04", icon: "👁️", title: "Show or Hide Columns",     desc: "Toggle columns on or off — hide fields you don't need and show the ones most relevant to your outreach." },
  { step: "05", icon: "💾", title: "Preferences Auto-Saved",   desc: "Your column layout is automatically saved per user. It will persist every time you return — no need to reconfigure." },
];

const tips = [
  "Pin Email and Status columns to the left for quick reference during outreach.",
  "Hide unused columns to reduce visual clutter and improve focus.",
  "Column preferences are saved per user — each team member can have their own layout.",
  "You can always reset to the default column order from column settings.",
];

export default function RearrangingProspectColumnPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/adding-prospects" className="hover:text-blue-500 dark:hover:text-blue-400">Adding Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Rearranging the Prospect Column</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Rearranging the Prospect Column
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to customize your prospect table view in 360airo. Rearrange columns, choose display fields, and organize your workflow efficiently.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>
        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="leading-relaxed text-base mb-4 text-slate-700 dark:text-slate-300">
            360airo lets you fully customize your prospect table view. Easily rearrange the columns by dragging and dropping them into your preferred order. Choose which fields to display so your workflow stays clean, organized, and tailored to your needs.
          </p>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            How to Rearrange Columns
          </h2>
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

        {/* Tips */}
        <section className="mb-10" id="tips">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            💡 Tips
          </h2>
          <ul className="space-y-2">
            {tips.map((t, i) => (
              <li key={i} className="flex items-start gap-3 text-sm
                text-slate-700 dark:text-slate-300">
                <span className="flex-shrink-0 mt-0.5 text-blue-600 dark:text-blue-400">→</span>
                {t}
              </li>
            ))}
          </ul>
        </section>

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
          <Link href="/docs/adding-prospects/csv-uploads-faqs"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← CSV Uploads FAQs
          </Link>
          <Link href="/docs/adding-prospects/bulk-actions"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Bulk Actions for Prospects <ChevronRight className="w-4 h-4" />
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
            { href: "#overview", label: "Overview" },
            { href: "#steps",    label: "How to Rearrange" },
            { href: "#tips",     label: "Tips" },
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