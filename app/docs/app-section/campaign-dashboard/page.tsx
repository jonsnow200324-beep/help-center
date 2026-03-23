import Link from "next/link";
import { ChevronRight } from "lucide-react";

const keyInfo = [
  { icon: "👤", title: "Campaign Owner", description: "Shows who created or owns each campaign." },
  { icon: "🏷️", title: "Campaign Tags", description: "Use tags to group or filter campaigns easily." },
  { icon: "👥", title: "Prospect Count", description: "Number of prospects added to each campaign." },
  { icon: "📅", title: "Created Date", description: "When the campaign was created." },
  { icon: "⚠️", title: "Error Count", description: "Spot issues quickly in the Errors column." },
];

const managingActions = [
  { icon: "🔄", title: "Toggle Campaigns", description: "Turn campaigns ON/OFF using the toggle button." },
  { icon: "📥", title: "Export Data", description: "Download campaign data as CSV files." },
  { icon: "🔍", title: "Filter Campaigns", description: "Use top filters to view campaigns by status or team member." },
  { icon: "🏷️", title: "Organize Campaigns", description: "Apply tags to keep your outreach organized." },
];

export default function CampaignDashboardPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-400">Home</Link><span>/</span>
          <Link href="/docs/app-section" className="hover:text-blue-400">App Section</Link><span>/</span>
          <span className="text-slate-300">Campaign Dashboard</span>
        </nav>

        <h1 className="text-3xl font-bold text-white mb-3">Campaign Dashboard</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Learn how to use the 360airo campaign dashboard to view, manage, and monitor your cold email campaigns with filtering, progress tracking, and team switching.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Updated March 2026
        </div>
        <hr className="border-slate-700 mb-10" />

        {/* What is it */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold text-white mb-4">What is the Campaign Dashboard?</h2>
          <p className="text-slate-300 leading-relaxed text-base mb-4">
            The campaigns dashboard provides a one-glance view of all your campaigns in one place. It helps you monitor campaign performance, track progress, and manage multiple cold email campaigns efficiently.
          </p>
          <div className="p-4 rounded-xl border border-blue-500/20 bg-blue-600/10">
            <p className="text-blue-300 text-sm leading-relaxed">
              💡 <strong>Agency users:</strong> You can easily switch between different client teams using the briefcase icon at the top left of the campaign dashboard — manage multiple accounts from a single view.
            </p>
          </div>
        </section>

        {/* Viewing campaign info */}
        <section className="mb-10" id="viewing">
          <h2 className="text-xl font-semibold text-white mb-5">Viewing Campaign Information</h2>
          <div className="space-y-3">
            {[
              { icon: "🖱️", title: "Access Campaign", description: "Click on any campaign name to open and manage it." },
              { icon: "📡", title: "Check Channel Usage", description: "Look at channel icons to see which methods (Email, LinkedIn, WhatsApp, Phone) each campaign uses." },
              { icon: "📊", title: "Monitor Progress", description: "Use the progress bar to see how many prospects have been contacted or are in progress." },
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

        {/* Key info displayed */}
        <section className="mb-10" id="key-info">
          <h2 className="text-xl font-semibold text-white mb-5">Key Information Displayed</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {keyInfo.map(item => (
              <div key={item.title} className="flex items-start gap-3 p-4 rounded-xl border border-slate-700/60 bg-slate-800/40">
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Managing campaigns */}
        <section className="mb-10" id="managing">
          <h2 className="text-xl font-semibold text-white mb-5">Managing Campaigns</h2>
          <div className="space-y-3">
            {managingActions.map(item => (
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

        {/* Feedback */}
        <div className="pt-8 border-t border-slate-700 flex items-center justify-between mb-8">
          <p className="text-slate-500 text-sm">Did this page help you?</p>
          <div className="flex gap-3">
            <button className="px-4 py-1.5 rounded-lg border border-slate-600 text-slate-400 hover:border-green-500 hover:text-green-400 text-sm transition-all">👍 Yes</button>
            <button className="px-4 py-1.5 rounded-lg border border-slate-600 text-slate-400 hover:border-red-500 hover:text-red-400 text-sm transition-all">👎 No</button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <Link href="/docs/app-section/quick-start" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">← Quick Start</Link>
          <Link href="/docs/app-section/prospects" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">Prospects <ChevronRight className="w-4 h-4"/></Link>
        </div>
      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">On this page</p>
        <ul className="space-y-2">
          {[
            { href: "#overview", label: "What is it?" },
            { href: "#viewing", label: "Viewing Campaign Info" },
            { href: "#key-info", label: "Key Information" },
            { href: "#managing", label: "Managing Campaigns" },
          ].map(item => (
            <li key={item.href}><a href={item.href} className="text-xs text-slate-400 hover:text-blue-400 transition-colors block py-0.5">{item.label}</a></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
