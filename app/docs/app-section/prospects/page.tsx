import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function ProspectsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-400">Home</Link><span>/</span>
          <Link href="/docs/app-section" className="hover:text-blue-400">App Section</Link><span>/</span>
          <span className="text-slate-300">Prospects</span>
        </nav>

        <h1 className="text-3xl font-bold text-white mb-3">Prospects</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Learn how to use the 360airo prospects section to manage, filter, and organize your leads across all campaigns with bulk import and tracking features.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Updated March 2026
        </div>
        <hr className="border-slate-700 mb-10" />

        <section className="mb-10" id="overview">
          <p className="text-slate-300 leading-relaxed text-base">
            The prospects section is your master list of all contacts across campaigns. It helps you manage, filter, and analyze prospect data in one centralised location for efficient cold email outreach.
          </p>
        </section>

        {/* Viewing */}
        <section className="mb-10" id="viewing">
          <h2 className="text-xl font-semibold text-white mb-5">Viewing Prospect Information</h2>
          <div className="space-y-3">
            {[
              { icon: "👤", title: "Review Prospect Details", description: "See names and status (Approaching, Replied, etc.)" },
              { icon: "📧", title: "Check Contact Info", description: "View verified email addresses and validation status." },
              { icon: "🏢", title: "Access Company Data", description: "See organization details and associated domains." },
              { icon: "📡", title: "Monitor Campaigns", description: "View which active campaigns include each prospect." },
              { icon: "👥", title: "Track Ownership", description: "See which team member owns each prospect." },
            ].map(item => (
              <div key={item.title} className="flex items-start gap-4 p-5 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:bg-slate-800 transition-all">
                <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-xl flex-shrink-0">{item.icon}</div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Adding */}
        <section className="mb-10" id="adding">
          <h2 className="text-xl font-semibold text-white mb-5">Adding Prospects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: "📂", title: "CSV Upload", description: "Import bulk prospect lists via CSV file." },
              { icon: "✍️", title: "Add Manually", description: "Enter individual prospect details one by one." },
              { icon: "🔗", title: "Use Integrations", description: "Connect enrichment tools like Clay, Uplead, and more." },
              { icon: "🔍", title: "LeadFinder", description: "Find new leads directly inside 360airo." },
            ].map(item => (
              <div key={item.title} className="flex items-start gap-3 p-4 rounded-xl border border-slate-700/60 bg-slate-800/40">
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                  <p className="text-slate-400 text-xs">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Filtering */}
        <section className="mb-10" id="filtering">
          <h2 className="text-xl font-semibold text-white mb-5">Filtering Prospects</h2>
          <div className="space-y-3">
            {[
              { icon: "🔽", title: "Apply Filters", description: "Sort by status, campaign, owner, or custom fields." },
              { icon: "💾", title: "Save Custom Views", description: "Create and save filter combinations for quick access." },
              { icon: "⚡", title: "Access Saved Views", description: "Quickly return to your preferred segments anytime." },
            ].map(item => (
              <div key={item.title} className="flex items-start gap-4 p-5 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:bg-slate-800 transition-all">
                <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-xl flex-shrink-0">{item.icon}</div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="pt-8 border-t border-slate-700 flex items-center justify-between mb-8">
          <p className="text-slate-500 text-sm">Did this page help you?</p>
          <div className="flex gap-3">
            <button className="px-4 py-1.5 rounded-lg border border-slate-600 text-slate-400 hover:border-green-500 hover:text-green-400 text-sm transition-all">👍 Yes</button>
            <button className="px-4 py-1.5 rounded-lg border border-slate-600 text-slate-400 hover:border-red-500 hover:text-red-400 text-sm transition-all">👎 No</button>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <Link href="/docs/app-section/campaign-dashboard" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">← Campaign Dashboard</Link>
          <Link href="/docs/app-section/company" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">Companies <ChevronRight className="w-4 h-4"/></Link>
        </div>
      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">On this page</p>
        <ul className="space-y-2">
          {[
            { href: "#overview", label: "Overview" },
            { href: "#viewing", label: "Viewing Prospects" },
            { href: "#adding", label: "Adding Prospects" },
            { href: "#filtering", label: "Filtering Prospects" },
          ].map(item => (
            <li key={item.href}><a href={item.href} className="text-xs text-slate-400 hover:text-blue-400 transition-colors block py-0.5">{item.label}</a></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
