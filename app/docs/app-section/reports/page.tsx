import Link from "next/link";
import { ChevronRight } from "lucide-react";

const reportTypes = [
  {
    category: "📧 Email Reports",
    color: "from-blue-500 to-blue-700",
    reports: [
      { title: "Email Activity", desc: "Track emails sent, opened, replied, and bounced." },
      { title: "Templates", desc: "See how each email template performs." },
      { title: "Lists", desc: "View performance by prospect list." },
      { title: "Link Clicks", desc: "Monitor clicks on email links." },
      { title: "Best Time to Send", desc: "Identify optimal sending times." },
      { title: "Sender Email", desc: "Monitor deliverability by sender account." },
    ],
  },
  {
    category: "📞 Other Channel Reports",
    color: "from-orange-500 to-orange-700",
    reports: [
      { title: "Call Activity", desc: "Total calls made, duration, and outcomes." },
      { title: "Call Disposition", desc: "Breakdown of call results (connected, not answered)." },
      { title: "LinkedIn Activity", desc: "Connection requests, messages sent, responses." },
    ],
  },
  {
    category: "👥 Prospect & Team Reports",
    color: "from-purple-500 to-purple-700",
    reports: [
      { title: "Prospect Categories", desc: "Performance by prospect group." },
      { title: "Prospect Tags", desc: "Results based on custom tags." },
      { title: "Team Leaderboard", desc: "Team and individual performance metrics." },
    ],
  },
];

export default function ReportsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-400">Home</Link><span>/</span>
          <Link href="/docs/app-section" className="hover:text-blue-400">App Section</Link><span>/</span>
          <span className="text-slate-300">Reports</span>
        </nav>

        <h1 className="text-3xl font-bold text-white mb-3">Reports</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Learn how to use 360airo reports to analyze cold email performance, track multichannel outreach metrics, and optimize campaigns with detailed analytics.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Updated March 2026
        </div>
        <hr className="border-slate-700 mb-10" />

        <section className="mb-10" id="overview">
          <p className="text-slate-300 leading-relaxed text-base">
            The reports section provides detailed insights into your outbound performance across different channels. It helps you track progress, identify what&apos;s working, and optimize your cold email campaigns for better results.
          </p>
        </section>

        <section className="mb-10" id="report-types">
          <h2 className="text-xl font-semibold text-white mb-6">Available Report Types</h2>
          <div className="space-y-6">
            {reportTypes.map(group => (
              <div key={group.category} className="rounded-xl border border-slate-700/60 overflow-hidden">
                <div className={`px-6 py-4 bg-gradient-to-r ${group.color} bg-opacity-20`}>
                  <h3 className="text-white font-semibold text-base">{group.category}</h3>
                </div>
                <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {group.reports.map(r => (
                    <div key={r.title} className="flex items-start gap-2 p-3 rounded-lg bg-slate-800/40">
                      <svg className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/></svg>
                      <div>
                        <p className="text-white text-sm font-medium">{r.title}</p>
                        <p className="text-slate-400 text-xs">{r.desc}</p>
                      </div>
                    </div>
                  ))}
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
          <Link href="/docs/app-section/company" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">← Companies</Link>
          <Link href="/docs/app-section/campaign-inbox" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">Campaign Inbox <ChevronRight className="w-4 h-4"/></Link>
        </div>
      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">On this page</p>
        <ul className="space-y-2">
          {[{ href: "#overview", label: "Overview" }, { href: "#report-types", label: "Report Types" }].map(item => (
            <li key={item.href}><a href={item.href} className="text-xs text-slate-400 hover:text-blue-400 block py-0.5">{item.label}</a></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
