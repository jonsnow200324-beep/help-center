import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function CampaignInboxPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/app-section" className="hover:text-blue-500 dark:hover:text-blue-400">App Section</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Campaign Inbox</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Campaign Inbox
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to use the 360airo campaign inbox to manage prospect replies, organize conversations by sentiment, and respond efficiently to cold emails.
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
            The campaign inbox helps you manage all prospect replies from your cold email campaigns in one centralized location. It streamlines response management and helps you prioritize actions based on reply sentiment and conversation status.
          </p>
        </section>

        {/* Sentiment Filters */}
        <section className="mb-10" id="sentiment">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Sentiment Filters
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: "📨", label: "All",       desc: "View all replies",           color: "border-slate-300 dark:border-slate-600" },
              { icon: "✅", label: "Positive",  desc: "Interested prospects",       color: "border-green-400 dark:border-green-500/40" },
              { icon: "❌", label: "Negative",  desc: "Uninterested responses",     color: "border-red-400 dark:border-red-500/40" },
              { icon: "🔔", label: "Follow Up", desc: "Replies requiring action",   color: "border-amber-400 dark:border-amber-500/40" },
            ].map((item) => (
              <div key={item.label} className={`p-4 rounded-xl border text-center
                ${item.color}
                bg-slate-50 dark:bg-slate-800/40`}>
                <div className="text-2xl mb-2">{item.icon}</div>
                <p className="font-semibold text-sm text-slate-900 dark:text-white">{item.label}</p>
                <p className="text-xs mt-1 text-slate-500 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Inbox Folders */}
        <section className="mb-10" id="folders">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Inbox Folders
          </h2>
          <div className="space-y-3">
            {[
              { icon: "📥", title: "Prospects",  description: "Active conversations with prospects." },
              { icon: "✅", title: "Done",        description: "Conversations that a user marks as done." },
              { icon: "💤", title: "Snoozed",     description: "Replies you want to return to your inbox later as a reminder." },
              { icon: "📤", title: "Sent",        description: "All your outbound messages." },
              { icon: "🚫", title: "Irrelevant",  description: "Non-actionable responses like bounced emails etc." },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0
                  bg-slate-200 dark:bg-slate-700">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Available Actions */}
        <section className="mb-10" id="actions">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Available Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: "↩️", title: "Reply or Forward",       desc: "Respond directly from the inbox." },
              { icon: "🏷️", title: "Mark Sentiment",         desc: "Tag replies as positive, negative, etc." },
              { icon: "✏️", title: "Edit Contact Info",       desc: "Update prospect details on the fly." },
              { icon: "📊", title: "View Campaign Details",   desc: "See associated campaign information." },
              { icon: "🔍", title: "Use Filters",             desc: "Segment replies by campaign or category." },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3 p-4 rounded-xl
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

        {/* Contact Panel */}
        <section className="mb-10" id="contact-panel">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Contact Panel Information
          </h2>
          <div className="p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <ul className="space-y-2">
              {[
                "Email and phone number",
                "LinkedIn profile information",
                "Associated campaign details",
                "Complete activity history",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm
                  text-slate-700 dark:text-slate-300">
                  <svg className="w-4 h-4 flex-shrink-0 text-green-500 dark:text-green-400"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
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
          <Link href="/docs/app-section/reports"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Reports
          </Link>
          <Link href="/docs/app-section/task"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Tasks <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",       label: "Overview" },
            { href: "#sentiment",      label: "Sentiment Filters" },
            { href: "#folders",        label: "Inbox Folders" },
            { href: "#actions",        label: "Available Actions" },
            { href: "#contact-panel",  label: "Contact Panel" },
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