import Link from "next/link";
import { ChevronRight } from "lucide-react";

const features = [
  { icon: "🏢", title: "Company Name & Domain", description: "Automatically captured based on prospect email addresses." },
  { icon: "🆔", title: "Custom ID",              description: "Unique identifier for each company, editable as needed." },
  { icon: "👤", title: "Owner",                  description: "Indicates the user managing that company or its prospects." },
  { icon: "👥", title: "Total Prospects",         description: "Number of prospects linked to that company." },
  { icon: "🔍", title: "Filters & Search",        description: "Easily locate companies using name, domain, or custom ID." },
];

export default function CompanyPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/app-section" className="hover:text-blue-500 dark:hover:text-blue-400">App Section</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Companies</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Companies
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to use the 360airo Companies section to view and manage organizations, and monitor account-level outreach performance.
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
            The Companies section gives you a consolidated view of all the organizations or accounts associated with your prospects. It helps in tracking outreach and performance at an account-company level.
          </p>
        </section>

        {/* Key Features */}
        <section className="mb-10" id="features">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Key Features
          </h2>
          <div className="space-y-4">
            {features.map((f) => (
              <div key={f.title} className="flex items-start gap-5 p-6 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-blue-400/30 dark:hover:border-blue-500/30
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0
                  bg-slate-200 dark:bg-slate-700">
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-base mb-2 text-slate-900 dark:text-white">
                    {f.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    {f.description}
                  </p>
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
          <Link href="/docs/app-section/prospects"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Prospects
          </Link>
          <Link href="/docs/app-section/reports"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Reports <ChevronRight className="w-4 h-4" />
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
            { href: "#features",  label: "Key Features" },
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