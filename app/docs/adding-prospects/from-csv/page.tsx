import Link from "next/link";
import { ChevronRight } from "lucide-react";

const duplicateModes = [
  { icon: "🔄", title: "Overwrite", desc: "Replace existing prospect data with values from the new CSV." },
  { icon: "🔗", title: "Merge",     desc: "Fill in missing fields only — don't overwrite existing values." },
  { icon: "⏭️", title: "Ignore",    desc: "Skip the row entirely if the prospect already exists." },
];

const steps = [
  { step: "01", icon: "📤", title: "Click Upload from CSV",         desc: "After creating a campaign, go to the Prospects tab and click the 'Upload from CSV' button." },
  { step: "02", icon: "📥", title: "Download Sample CSV (Optional)", desc: "If unsure about the format, click 'Sample CSV file' to download a template. Check for blank columns or empty column headers — these will cause the upload to fail." },
  { step: "03", icon: "📁", title: "Select or Drop Your File",       desc: "Click 'Select File' and browse to your CSV, or drag and drop it into the upload area. Then click Next." },
  { step: "04", icon: "⚙️", title: "Handle Duplicates",             desc: "Decide how to manage duplicate entries — Overwrite, Merge, or Ignore based on unique identifiers like Email, Company, First Name, or Last Name." },
  { step: "05", icon: "🔗", title: "Map the Fields",                desc: "Map CSV columns to 360airo fields. If a column doesn't match an existing field, you can create a new custom field to store that data." },
  { step: "06", icon: "🗂️", title: "Add to a List",                desc: "Add the prospects to an existing list or type a new list name to create one." },
  { step: "07", icon: "✅", title: "Click Upload",                   desc: "Click Upload to begin. For 100+ prospects, 360airo may take up to 5 minutes. You'll receive an email notification and a popup when the upload completes." },
];

const csvLogSteps = [
  { step: "01", icon: "⚙️", title: "Go to Team Settings",  desc: "Click on your profile or settings icon and navigate to Team Settings." },
  { step: "02", icon: "📋", title: "Click CSV Import Logs", desc: "From the left sidebar inside settings, click on 'CSV Import Logs'." },
  { step: "03", icon: "📊", title: "View the Report",       desc: "Click 'Result' next to the respective CSV file in the table to view the detailed import report." },
];

const tips = [
  "Save your file as .csv (UTF-8 encoded) — not .xlsx.",
  "Remove empty column headers before uploading — they will cause the upload to fail.",
  "Maximum 10,000 rows per single upload. Split larger files into batches.",
  "Prospects already unsubscribed will be automatically skipped.",
  "For 100+ prospects, 360airo sends an email confirmation once the upload is complete.",
];

export default function FromCSVPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/adding-prospects" className="hover:text-blue-500 dark:hover:text-blue-400">Adding Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">From CSV</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          From CSV
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to upload prospects using CSV files in 360airo. Complete guide with field mapping, duplicate handling, and troubleshooting tips.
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
            After creating a campaign, you will be redirected to the prospects page. You can also upload prospects by going to the main{" "}
            <strong className="text-slate-900 dark:text-white">Prospects</strong> page on the top header, or in an existing campaign by going to the{" "}
            <strong className="text-slate-900 dark:text-white">Prospects</strong> tab.
          </p>
          <div className="p-4 rounded-xl
            border border-blue-300 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <p className="text-sm text-blue-700 dark:text-blue-200">
              🎬 Want a visual walkthrough?{" "}
              <a
                href="https://www.youtube.com/watch?v=rjt7TZ30rqY"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-blue-600 dark:hover:text-blue-300"
              >
                Watch the CSV upload tutorial on YouTube →
              </a>
            </p>
          </div>
        </section>

        {/* Upload Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            How to Upload Prospects via CSV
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

        {/* Duplicate Handling */}
        <section className="mb-10" id="duplicates">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Duplicate Handling Modes
          </h2>
          <div className="space-y-3">
            {duplicateModes.map((d) => (
              <div key={d.title} className="flex items-start gap-4 p-5 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-xl flex-shrink-0">{d.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {d.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Upload History */}
        <section className="mb-10" id="logs">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Check Your CSV Upload History
          </h2>
          <div className="space-y-3">
            {csvLogSteps.map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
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
          <div className="mt-4 p-3 rounded-lg
            border border-slate-200 dark:border-slate-700
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              📍 Path:{" "}
              <code className="px-1.5 py-0.5 rounded text-xs
                text-blue-600 dark:text-blue-300
                bg-slate-200 dark:bg-slate-700">
                Settings → Logs → CSV Import Logs
              </code>
            </p>
          </div>
        </section>

        {/* Pro Tips */}
        <section className="mb-10" id="tips">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            💡 Pro Tips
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
          <Link href="/docs/adding-prospects/manual"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Add Prospects - Manual
          </Link>
          <Link href="/docs/adding-prospects/from-3rd-party-tools"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            From 3rd Party Tools <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",   label: "Overview" },
            { href: "#steps",      label: "Upload Steps" },
            { href: "#duplicates", label: "Duplicate Handling" },
            { href: "#logs",       label: "Upload History" },
            { href: "#tips",       label: "Pro Tips" },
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