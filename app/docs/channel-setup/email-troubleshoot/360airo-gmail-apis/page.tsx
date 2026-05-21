import Link from "next/link";
import { ChevronRight } from "lucide-react";

const apis = [
  {
    id: "01",
    icon: "✏️",
    name: "MODIFY",
    badge: "gmail.modify",
    badgeColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    summary: "Read, send, and display emails directly inside 360airo's Inbox View.",
    why: "This API is required for users to access their Gmail inbox directly from 360airo. It allows users to view incoming emails, compose replies, and send new emails — all without leaving the 360airo platform.",
    useCases: [
      "Access and display your Gmail inbox inside 360airo's Inbox View",
      "Reply to prospect emails directly within 360airo",
      "Send cold emails and follow-up sequences on your behalf",
      "Read email content to power inbox-level features like reply detection",
    ],
  },
  {
    id: "02",
    icon: "🔍",
    name: "METADATA",
    badge: "gmail.metadata",
    badgeColor: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
    summary: "Track replies, thread emails, and auto-pause sequences when prospects respond.",
    why: "This API allows 360airo to monitor email thread metadata — such as whether a reply has been received — without reading the full content of every email. It powers intelligent automation like auto-pausing sequences when a prospect shows interest.",
    useCases: [
      "Detect email replies and automatically pause active sequences for that prospect",
      "Thread outgoing emails correctly so replies appear in the same conversation",
      "Track responses from mail servers to ensure deliverability compliance",
      "Check for compliance with 360airo's terms of service based on send/receive patterns",
    ],
  },
];

export default function HowAiroUsesGmailAPIsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Channel Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">How 360airo Uses Gmail APIs</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          How 360airo Uses Gmail APIs
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          A transparent overview of the Gmail API permissions 360airo requests, what data they access, and exactly why each permission is needed.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            When you connect a Gmail or Google Workspace account to 360airo, we request specific Gmail API scopes to power your cold email campaigns and inbox features. 360airo only requests the permissions it strictly needs — nothing more. Below is a full breakdown of each API permission, why it is required, and what it enables for you.
          </p>
        </section>

        {/* Privacy note */}
        <section className="mb-10" id="privacy">
          <div className="p-4 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <p className="text-sm leading-relaxed text-green-700 dark:text-green-200">
              🔒 <strong>Your data is safe.</strong> 360airo uses Gmail API access solely to operate your campaigns and inbox features. We do not sell, share, or store your email content beyond what is required to deliver the product functionality described below.
            </p>
          </div>
        </section>

        {/* API Permissions */}
        <section className="mb-10" id="permissions">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Gmail API Permissions Used by 360airo
          </h2>
          <div className="space-y-6">
            {apis.map((api) => (
              <div key={api.id} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                {/* Header */}
                <div className="flex items-center gap-4 px-5 py-4
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0
                    bg-slate-200 dark:bg-slate-700">
                    {api.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-base text-slate-900 dark:text-white">
                        {api.name}
                      </h3>
                      <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full ${api.badgeColor}`}>
                        {api.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{api.summary}</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600 flex-shrink-0">
                    {api.id}
                  </span>
                </div>

                {/* Why we need it */}
                <div className="px-5 pt-4 pb-2 bg-slate-50 dark:bg-slate-800/20">
                  <p className="text-xs font-semibold uppercase tracking-widest mb-2
                    text-slate-400 dark:text-slate-500">
                    Why 360airo Needs This
                  </p>
                  <p className="text-sm leading-relaxed mb-4 text-slate-600 dark:text-slate-400">
                    {api.why}
                  </p>

                  {/* Use cases */}
                  <p className="text-xs font-semibold uppercase tracking-widest mb-2
                    text-slate-400 dark:text-slate-500">
                    What It Enables
                  </p>
                  <ul className="space-y-2 pb-4">
                    {api.useCases.map((uc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <svg className="w-3.5 h-3.5 flex-shrink-0 mt-0.5
                          text-green-500 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{uc}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Summary table */}
        <section className="mb-10" id="summary">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Permissions at a Glance
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="grid grid-cols-3 px-5 py-2
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Permission</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Scope</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Primary Use</p>
            </div>
            {[
              {
                permission: "MODIFY",
                scope: "gmail.modify",
                use: "Inbox View, sending & reading emails",
                rowColor: "bg-slate-50 dark:bg-slate-800/20",
              },
              {
                permission: "METADATA",
                scope: "gmail.metadata",
                use: "Reply tracking, sequence auto-pause",
                rowColor: "bg-white dark:bg-slate-800/40",
              },
            ].map((row) => (
              <div key={row.permission}
                className={`grid grid-cols-3 px-5 py-3
                  border-t border-slate-200 dark:border-slate-700/50 ${row.rowColor}`}>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{row.permission}</p>
                <code className="text-xs font-mono text-slate-500 dark:text-slate-400">{row.scope}</code>
                <p className="text-xs text-slate-500 dark:text-slate-400">{row.use}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Google verification note */}
        <section className="mb-10" id="google-verification">
          <div className="p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              ✅ Google-Verified Application
            </h3>
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              360airo's use of Gmail APIs has been reviewed and verified by Google. The permissions requested comply with Google's API Services User Data Policy. You can revoke 360airo's access to your Gmail account at any time from your{" "}
              <a href="https://myaccount.google.com/permissions"
                target="_blank" rel="noopener noreferrer"
                className="font-medium underline hover:no-underline">
                Google Account → Security → Third-party apps with account access
              </a>
              .
            </p>
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-700
          flex items-center justify-between">
          <p className="text-sm text-slate-500">Did this page help you?</p>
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

      </article>

      {/* TOC */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#overview",            label: "Overview" },
            { href: "#privacy",             label: "Privacy & Data Safety" },
            { href: "#permissions",         label: "API Permissions" },
            { href: "#summary",             label: "Permissions at a Glance" },
            { href: "#google-verification", label: "Google Verified" },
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