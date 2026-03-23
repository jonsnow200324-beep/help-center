import Link from "next/link";
import { ChevronRight } from "lucide-react";

const steps = [
  { step: "01", icon: "📋", title: "Go to the Prospects Tab",     desc: "Open your campaign and click the Prospects tab, or go to the main Prospects page from the left sidebar." },
  { step: "02", icon: "⚙️", title: "Open Column Settings",        desc: "Click the column settings icon at the top right of the prospects table to manage visible columns." },
  { step: "03", icon: "🔀", title: "Drag to Rearrange",           desc: "Drag and drop columns to reorder them into your preferred layout." },
  { step: "04", icon: "👁️", title: "Show or Hide Columns",        desc: "Toggle columns on or off — hide fields you don't need and show the ones most relevant to your outreach." },
  { step: "05", icon: "💾", title: "Preferences Auto-Saved",      desc: "Your column layout is automatically saved per user. It will persist every time you return — no need to reconfigure." },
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

        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-400">Home</Link><span>/</span>
          <Link href="/docs/adding-prospects" className="hover:text-blue-400">Adding Prospects</Link><span>/</span>
          <span className="text-slate-300">Rearranging the Prospect Column</span>
        </nav>

        <h1 className="text-3xl font-bold text-white mb-3">Rearranging the Prospect Column</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Learn how to customize your prospect table view in 360airo. Rearrange columns, choose display fields, and organize your workflow efficiently.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Updated March 2026
        </div>
        <hr className="border-slate-700 mb-10" />

        <section className="mb-10" id="overview">
          <p className="text-slate-300 leading-relaxed text-base mb-4">
            360airo lets you fully customize your prospect table view. Easily rearrange the columns by dragging and dropping them into your preferred order. Choose which fields to display so your workflow stays clean, organized, and tailored to your needs.
          </p>
        </section>

        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold text-white mb-5">How to Rearrange Columns</h2>
          <div className="space-y-3">
            {steps.map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-5 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-xl">{s.icon}</div>
                  <span className="text-xs text-slate-600 font-mono font-bold">{s.step}</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">{s.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10" id="tips">
          <h2 className="text-xl font-semibold text-white mb-4">💡 Tips</h2>
          <ul className="space-y-2">
            {tips.map((t, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-300 text-sm">
                <span className="text-blue-400 flex-shrink-0 mt-0.5">→</span>{t}
              </li>
            ))}
          </ul>
        </section>

        <div className="pt-8 border-t border-slate-700 flex items-center justify-between mb-8">
          <p className="text-slate-500 text-sm">Did this page help you?</p>
          <div className="flex gap-3">
            <button className="px-4 py-1.5 rounded-lg border border-slate-600 text-slate-400 hover:border-green-500 hover:text-green-400 text-sm transition-all">👍 Yes</button>
            <button className="px-4 py-1.5 rounded-lg border border-slate-600 text-slate-400 hover:border-red-500 hover:text-red-400 text-sm transition-all">👎 No</button>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <Link href="/docs/adding-prospects/csv-uploads-faqs" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">← CSV Uploads FAQs</Link>
          <Link href="/docs/adding-prospects/bulk-actions" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">Bulk Actions for Prospects <ChevronRight className="w-4 h-4" /></Link>
        </div>
      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">On this page</p>
        <ul className="space-y-2">
          {[{ href: "#overview", label: "Overview" }, { href: "#steps", label: "How to Rearrange" }, { href: "#tips", label: "Tips" }].map(i => (
            <li key={i.href}><a href={i.href} className="text-xs text-slate-400 hover:text-blue-400 block py-0.5">{i.label}</a></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
