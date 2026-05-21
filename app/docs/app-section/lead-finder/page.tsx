import Link from "next/link";
import { ChevronRight } from "lucide-react";

const filters = [
  { icon: "🏢", title: "Company Type",       desc: "Filter by business category." },
  { icon: "🏭", title: "Industry",            desc: "Target specific sectors." },
  { icon: "👥", title: "Company Size",        desc: "Filter by employee count." },
  { icon: "💼", title: "Job Title",           desc: "Find specific roles." },
  { icon: "📍", title: "Location",            desc: "Target geographic areas." },
  { icon: "👤", title: "First / Last Name",   desc: "Search for specific individuals." },
  { icon: "📧", title: "Email / Phone",       desc: "Find verified contact information." },
  { icon: "🏢", title: "Company Name",        desc: "Search prospects at specific companies." },
];

export default function LeadFinderPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/app-section" className="hover:text-blue-500 dark:hover:text-blue-400">App Section</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">LeadFinder</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          LeadFinder
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to use 360airo LeadFinder to discover high-quality prospects with targeted filters, manage credits, and import leads into your campaigns.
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
          <p className="leading-relaxed text-base text-slate-700 dark:text-slate-300">
            The LeadFinder in 360airo helps you discover high-quality prospects using targeted filters — find and import leads directly into your campaigns without leaving the platform.
          </p>
        </section>

        {/* Credits */}
        <section className="mb-10" id="credits">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            LeadFinder Credits
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl text-center
              border border-blue-300 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-600/10">
              <div className="text-3xl font-bold mb-1 text-blue-600 dark:text-blue-400">5</div>
              <p className="font-semibold text-sm text-slate-900 dark:text-white">Credits</p>
              <p className="text-xs mt-1 text-slate-500 dark:text-slate-400">Finding email + LinkedIn</p>
            </div>
            <div className="p-5 rounded-xl text-center
              border border-orange-300 dark:border-orange-500/30
              bg-orange-50 dark:bg-orange-600/10">
              <div className="text-3xl font-bold mb-1 text-orange-600 dark:text-orange-400">30</div>
              <p className="font-semibold text-sm text-slate-900 dark:text-white">Credits</p>
              <p className="text-xs mt-1 text-slate-500 dark:text-slate-400">Finding phone number</p>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="mb-10" id="filters">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Left Panel — Lead Filters
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Apply filters to target your ideal prospects:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            {filters.map((f) => (
              <div key={f.title + f.desc} className="flex items-start gap-3 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-xl flex-shrink-0">{f.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-0.5 text-slate-900 dark:text-white">
                    {f.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 rounded-xl
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <p className="text-sm text-amber-700 dark:text-amber-200">
              ⚠️ Select at least one filter to start searching for leads.
            </p>
          </div>
        </section>

        {/* Results */}
        <section className="mb-10" id="results">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Center Panel — Search Results
          </h2>
          <div className="space-y-3">
            {[
              { icon: "⏳", title: "Empty Until Filters Applied", desc: "Results appear after selecting filter criteria." },
              { icon: "📋", title: "Lead Listings",               desc: "Shows matching prospects based on your applied filters." },
              { icon: "📇", title: "Lead Details",                desc: "Displays contact information and company data." },
              { icon: "☑️", title: "Selection Options",           desc: "Choose specific leads for import into campaigns." },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Top Bar */}
        <section className="mb-10" id="top-bar">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Top Bar — Credit Management
          </h2>
          <div className="space-y-3">
            {[
              { icon: "💰", title: "Credit Balance",          desc: "Shows remaining lead credits available." },
              { icon: "📊", title: "See Credit Usage History", desc: "Track where and how credits are used." },
              { icon: "➕", title: "Add Credits",              desc: "Top-up your credit balance when needed." },
              { icon: "📥", title: "Import Leads",             desc: "Click to import selected leads directly into your campaigns." },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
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
          <Link href="/docs/app-section/task"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Tasks
          </Link>
          <Link href="/docs/app-section/settings"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Settings <ChevronRight className="w-4 h-4" />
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
            { href: "#credits",   label: "Credits" },
            { href: "#filters",   label: "Lead Filters" },
            { href: "#results",   label: "Search Results" },
            { href: "#top-bar",   label: "Credit Management" },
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