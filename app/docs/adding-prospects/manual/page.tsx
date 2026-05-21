import Link from "next/link";
import { ChevronRight } from "lucide-react";

const fields = [
  { icon: "📧", label: "Email",        required: true },
  { icon: "👤", label: "First Name",   required: true },
  { icon: "👤", label: "Last Name",    required: true },
  { icon: "🗂️", label: "List Name",    required: true },
  { icon: "🏢", label: "Company Name", required: true },
  { icon: "📞", label: "Phone Number", required: false },
  { icon: "💼", label: "LinkedIn URL", required: false },
];

const duplicateOptions = [
  { icon: "⏭️", title: "Ignore if active in any other campaign", desc: "Skip adding this prospect if they are currently active in another 360airo campaign." },
  { icon: "🗂️", title: "Ignore if assigned to any campaign",     desc: "Skip adding this prospect if they exist in any campaign, even paused or completed ones." },
  { icon: "✅", title: "Assign anyway",                           desc: "Add the prospect to this campaign regardless of their status in other campaigns." },
];

const steps = [
  { step: "01", icon: "📋", title: "Go to the Prospects Section",  desc: "From the campaign setup flow, click on 'Prospects' in the top navigation or left sidebar." },
  { step: "02", icon: "➕", title: "Choose Add Prospect Manually", desc: "Click the 'Add Prospect Manually' button at the top of the prospects list." },
  { step: "03", icon: "📝", title: "Fill in Basic Details",        desc: "Fill out all required fields: Email, First Name, Last Name, List Name, and Company Name. Phone and LinkedIn URL are optional." },
  { step: "04", icon: "⚙️", title: "Additional Settings",         desc: "Choose how 360airo should handle this prospect if they already exist in another campaign. Optionally check 'Update fields for duplicate' to overwrite existing data." },
  { step: "05", icon: "💾", title: "Click Save Prospect",          desc: "Click the 'Save Prospect' button to complete adding the prospect. They will appear in your campaign's prospect list immediately." },
];

export default function AddProspectsManualPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/adding-prospects" className="hover:text-blue-500 dark:hover:text-blue-400">Adding Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Add Prospects - Manual</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Add Prospects — Manual
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to manually add individual prospects to your 360airo campaigns with clear steps and required contact fields.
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
            Manual prospect addition allows you to add individual prospects directly from your dashboard. This helps you quickly include specific contacts in your cold email campaigns without needing to upload bulk lists.
          </p>
          <div className="p-4 rounded-xl
            border border-blue-300 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <p className="text-sm text-blue-700 dark:text-blue-200">
              💡 For large lists (50+ prospects), consider using{" "}
              <Link href="/docs/adding-prospects/from-csv"
                className="underline hover:text-blue-600 dark:hover:text-blue-300">
                CSV Upload
              </Link>{" "}
              instead for faster bulk imports.
            </p>
          </div>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            How to Add Prospects Manually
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

        {/* Fields */}
        <section className="mb-10" id="fields">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Available Fields
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {fields.map((f) => (
              <div key={f.label} className="flex items-center gap-3 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-lg">{f.icon}</span>
                <span className="text-sm flex-1 text-slate-700 dark:text-slate-300">
                  {f.label}
                </span>
                {f.required ? (
                  <span className="text-xs px-2 py-0.5 rounded-full flex-shrink-0
                    bg-red-100 dark:bg-red-500/20
                    text-red-600 dark:text-red-400
                    border border-red-300 dark:border-red-500/30">
                    Required
                  </span>
                ) : (
                  <span className="text-xs px-2 py-0.5 rounded-full flex-shrink-0
                    bg-slate-200 dark:bg-slate-700
                    text-slate-500 dark:text-slate-500">
                    Optional
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Duplicate Handling */}
        <section className="mb-10" id="duplicate">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Duplicate Handling Options
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Choose how 360airo should handle this prospect if they already exist in another campaign.
          </p>
          <div className="space-y-3">
            {duplicateOptions.map((opt) => (
              <div key={opt.title} className="flex items-start gap-4 p-5 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-xl flex-shrink-0">{opt.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {opt.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {opt.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-4 rounded-xl
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <p className="text-sm text-amber-700 dark:text-amber-200">
              💡 Optionally, check <strong>&quot;Update fields for duplicate&quot;</strong> to automatically overwrite existing prospect data with new values during import.
            </p>
          </div>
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
          <Link href="/docs/multichannel/multichannel-drip-campaigns"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Multichannel Drip Campaigns
          </Link>
          <Link href="/docs/adding-prospects/from-csv"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            From CSV <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",  label: "Overview" },
            { href: "#steps",     label: "How to Add Manually" },
            { href: "#fields",    label: "Available Fields" },
            { href: "#duplicate", label: "Duplicate Handling" },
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