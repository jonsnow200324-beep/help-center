import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function CampaignInboxPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-400">Home</Link><span>/</span>
          <Link href="/docs/app-section" className="hover:text-blue-400">App Section</Link><span>/</span>
          <span className="text-slate-300">Campaign Inbox</span>
        </nav>

        <h1 className="text-3xl font-bold text-white mb-3">Campaign Inbox</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Learn how to use the 360airo campaign inbox to manage prospect replies, organize conversations by sentiment, and respond efficiently to cold emails.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Updated March 2026
        </div>
        <hr className="border-slate-700 mb-10" />

        <section className="mb-10" id="overview">
          <p className="text-slate-300 leading-relaxed text-base">
            The campaign inbox helps you manage all prospect replies from your cold email campaigns in one centralized location. It streamlines response management and helps you prioritize actions based on reply sentiment and conversation status.
          </p>
        </section>

        {/* Sentiment Filters */}
        <section className="mb-10" id="sentiment">
          <h2 className="text-xl font-semibold text-white mb-5">Sentiment Filters</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: "📨", label: "All", desc: "View all replies", color: "border-slate-600" },
              { icon: "✅", label: "Positive", desc: "Interested prospects", color: "border-green-500/40" },
              { icon: "❌", label: "Negative", desc: "Uninterested responses", color: "border-red-500/40" },
              { icon: "🔔", label: "Follow Up", desc: "Replies requiring action", color: "border-amber-500/40" },
            ].map(item => (
              <div key={item.label} className={`p-4 rounded-xl border ${item.color} bg-slate-800/40 text-center`}>
                <div className="text-2xl mb-2">{item.icon}</div>
                <p className="text-white font-semibold text-sm">{item.label}</p>
                <p className="text-slate-400 text-xs mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Inbox Folders */}
        <section className="mb-10" id="folders">
          <h2 className="text-xl font-semibold text-white mb-5">Inbox Folders</h2>
          <div className="space-y-3">
            {[
              { icon: "📥", title: "Prospects", description: "Active conversations with prospects." },
              { icon: "✅", title: "Done", description: "Conversations that a user marks as done." },
              { icon: "💤", title: "Snoozed", description: "Replies you want to return to your inbox later as a reminder." },
              { icon: "📤", title: "Sent", description: "All your outbound messages." },
              { icon: "🚫", title: "Irrelevant", description: "Non-actionable responses like bounced emails etc." },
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

        {/* Actions */}
        <section className="mb-10" id="actions">
          <h2 className="text-xl font-semibold text-white mb-5">Available Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: "↩️", title: "Reply or Forward", desc: "Respond directly from the inbox." },
              { icon: "🏷️", title: "Mark Sentiment", desc: "Tag replies as positive, negative, etc." },
              { icon: "✏️", title: "Edit Contact Info", desc: "Update prospect details on the fly." },
              { icon: "📊", title: "View Campaign Details", desc: "See associated campaign information." },
              { icon: "🔍", title: "Use Filters", desc: "Segment replies by campaign or category." },
            ].map(item => (
              <div key={item.title} className="flex items-start gap-3 p-4 rounded-xl border border-slate-700/60 bg-slate-800/40">
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                  <p className="text-slate-400 text-xs">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Panel */}
        <section className="mb-10" id="contact-panel">
          <h2 className="text-xl font-semibold text-white mb-5">Contact Panel Information</h2>
          <div className="p-5 rounded-xl border border-slate-700/60 bg-slate-800/40">
            <ul className="space-y-2">
              {["Email and phone number", "LinkedIn profile information", "Associated campaign details", "Complete activity history"].map(item => (
                <li key={item} className="flex items-center gap-2 text-slate-300 text-sm">
                  <svg className="w-4 h-4 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/></svg>
                  {item}
                </li>
              ))}
            </ul>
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
          <Link href="/docs/app-section/reports" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">← Reports</Link>
          <Link href="/docs/app-section/task" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">Tasks <ChevronRight className="w-4 h-4"/></Link>
        </div>
      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">On this page</p>
        <ul className="space-y-2">
          {[
            { href: "#overview", label: "Overview" },
            { href: "#sentiment", label: "Sentiment Filters" },
            { href: "#folders", label: "Inbox Folders" },
            { href: "#actions", label: "Available Actions" },
            { href: "#contact-panel", label: "Contact Panel" },
          ].map(item => (
            <li key={item.href}><a href={item.href} className="text-xs text-slate-400 hover:text-blue-400 block py-0.5">{item.label}</a></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
