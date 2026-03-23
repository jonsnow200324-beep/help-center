import Link from "next/link";
import { ChevronRight } from "lucide-react";

const integrations = [
  { icon: "🟠", name: "HubSpot",              href: "/docs/hubspot",    badge: "CRM" },
  { icon: "☁️",  name: "Salesforce",           href: "/docs/salesforce", badge: "CRM" },
  { icon: "🔵", name: "Zoho CRM",             href: "/docs/zoho-crm",   badge: "CRM" },
  { icon: "🔵", name: "Pipedrive",            href: "/docs/pipedrive",  badge: "CRM" },
  { icon: "⚡", name: "Zapier",               href: "/docs/zapier",     badge: "Automation" },
  { icon: "🔄", name: "Workflow Automation",  href: "/docs/workflow-automation", badge: "Automation" },
  { icon: "🔍", name: "Find Email Addresses", href: "/docs/adding-prospects/using-email-finders", badge: "Tool" },
  { icon: "👤", name: "RB2B",                 href: "/docs/rb2b",       badge: "Tool" },
  { icon: "🧱", name: "Clay",                 href: "/docs/clay",       badge: "Tool" },
];

export default function From3rdPartyToolsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-400">Home</Link><span>/</span>
          <Link href="/docs/adding-prospects" className="hover:text-blue-400">Adding Prospects</Link><span>/</span>
          <span className="text-slate-300">From 3rd Party Tools</span>
        </nav>

        <h1 className="text-3xl font-bold text-white mb-3">From 3rd Party Tools</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Learn how to integrate CRM systems and third-party tools with 360airo to upload prospects and streamline your cold email workflow with automated data transfer.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Updated March 2026
        </div>
        <hr className="border-slate-700 mb-10" />

        <section className="mb-10" id="overview">
          <p className="text-slate-300 leading-relaxed text-base mb-4">
            Integrating CRM systems in 360airo offers several benefits — more efficient and personalized communication with customers, better tracking of customer interactions and behaviors, and automation of certain outreach efforts. This can ultimately lead to increased sales, valuable insights for future marketing efforts, and saved time and resources.
          </p>
          <div className="p-4 rounded-xl border border-blue-500/30 bg-blue-600/10">
            <p className="text-blue-200 text-sm">💡 This section will help you integrate your CRM account with 360airo and transfer prospect data automatically.</p>
          </div>
        </section>

        <section className="mb-10" id="integrations">
          <h2 className="text-xl font-semibold text-white mb-3">Learn About These Integrations</h2>
          <p className="text-slate-400 text-sm mb-5">Click any integration below to learn how to set it up and automate your prospect workflows.</p>
          <div className="space-y-2">
            {integrations.map((t) => (
              <Link
                key={t.name}
                href={t.href}
                className="flex items-center gap-4 p-4 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all group"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-700 flex items-center justify-center text-lg flex-shrink-0">{t.icon}</div>
                <span className="text-slate-300 text-sm font-medium flex-1 group-hover:text-white transition-colors">{t.name}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-700 text-slate-400 flex-shrink-0">{t.badge}</span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors flex-shrink-0" />
              </Link>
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
          <Link href="/docs/adding-prospects/from-csv" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">← From CSV</Link>
          <Link href="/docs/adding-prospects/using-prospectdaddy" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">Using ProspectDaddy <ChevronRight className="w-4 h-4" /></Link>
        </div>
      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">On this page</p>
        <ul className="space-y-2">
          {[{ href: "#overview", label: "Overview" }, { href: "#integrations", label: "Integrations" }].map(i => (
            <li key={i.href}><a href={i.href} className="text-xs text-slate-400 hover:text-blue-400 block py-0.5">{i.label}</a></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
