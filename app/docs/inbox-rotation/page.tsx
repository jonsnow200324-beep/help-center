import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const benefits = [
  {
    icon: "🛡️",
    label: "Avoid the Spam Folder",
    desc: "Distributing sends across multiple inboxes prevents any single address from triggering volume-based spam filters — keeping your emails in the primary inbox where they belong.",
    color: "border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10",
    textColor: "text-red-700 dark:text-red-300",
  },
  {
    icon: "⭐",
    label: "Maintain Sender Reputation",
    desc: "Spreading your send volume across multiple accounts and domains protects the reputation of each individual sender, reducing the risk of blacklisting or deliverability degradation.",
    color: "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10",
    textColor: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "📬",
    label: "Optimal Email Deliverability",
    desc: "Inbox Rotation ensures your emails are sent at a healthy cadence from each account — keeping deliverability rates high and your campaigns performing consistently.",
    color: "border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10",
    textColor: "text-green-700 dark:text-green-300",
  },
  {
    icon: "🔀",
    label: "Merge Accounts into One Campaign",
    desc: "No need to create multiple campaigns with similar content. Add up to 50 email addresses to a single campaign in 360airo and manage everything from one place.",
    color: "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10",
    textColor: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "📊",
    label: "Sending Limit Management",
    desc: "360airo automatically distributes sends across all assigned inboxes — keeping individual per-domain and per-address sending limits in check so you never accidentally over-send from one account.",
    color: "border-purple-200 dark:border-purple-500/30 bg-purple-50 dark:bg-purple-500/10",
    textColor: "text-purple-700 dark:text-purple-300",
  },
];



// ─── Component ───────────────────────────────────────────────────────────────

export default function InboxRotationPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Inbox Rotation</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200
            dark:from-slate-800 dark:to-slate-700 text-2xl">
            🔄
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Inbox Rotation
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to use Inbox Rotation in 360airo to send cold emails from multiple accounts and domains within a single campaign — improving deliverability and keeping your emails out of the spam folder.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is Inbox Rotation */}
        <section className="mb-10" id="what-is-inbox-rotation">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What is Inbox Rotation?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            In 360airo, Inbox Rotation allows you to send emails from multiple email accounts and domains within a single campaign. You are no longer limited to sending from just one email address — instead, 360airo automatically distributes your outreach across all the inboxes you assign to that campaign.
          </p>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            You can add up to <strong>50 email addresses</strong> to a single campaign. There is no need to create multiple campaigns with similar content — simply assign multiple inboxes to one campaign and let 360airo handle the distribution intelligently.
          </p>
        </section>

        {/* Capacity callout */}
        <section className="mb-10" id="capacity">
          <div className="flex items-start gap-4 p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-3xl flex-shrink-0">📬</span>
            <div>
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300 mb-1">
                Up to 50 Email Addresses per Campaign
              </p>
              <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300 opacity-90">
                360airo supports assigning up to 50 sending inboxes to a single campaign. This gives you full flexibility to scale your outreach volume while distributing the load across multiple accounts and domains.
              </p>
            </div>
          </div>
        </section>

        {/* Why Inbox Rotation */}
        <section className="mb-10" id="why-inbox-rotation">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Why Inbox Rotation is Essential
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Inbox Rotation is now a fundamental feature for any serious cold email operation. Here is what it helps you achieve in 360airo:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {benefits.map((b) => (
              <div key={b.label}
                className={`p-4 rounded-xl border ${b.color}`}>
                <span className="text-2xl block mb-2">{b.icon}</span>
                <p className={`text-xs font-bold mb-1 ${b.textColor}`}>{b.label}</p>
                <p className={`text-xs leading-relaxed ${b.textColor} opacity-90`}>{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works visual */}
        <section className="mb-10" id="how-it-works">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            How Inbox Rotation Works in 360airo
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            {/* Chrome bar */}
            <div className="px-4 py-2 flex items-center gap-2
              bg-slate-200 dark:bg-slate-700
              border-b border-slate-300 dark:border-slate-600">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 ml-2">
                360airo — Campaigns → Sending Accounts → Inbox Rotation
              </span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6">
              {/* Flow diagram */}
              <div className="flex flex-col items-center gap-3">

                {/* Campaign */}
                <div className="w-full max-w-xs px-4 py-3 rounded-xl text-center
                  border border-blue-200 dark:border-blue-500/30
                  bg-blue-50 dark:bg-blue-500/10">
                  <p className="text-xs font-bold text-blue-700 dark:text-blue-300">📋 Single Campaign</p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 opacity-80 mt-0.5">
                    "Q2 Outreach — SaaS Decision Makers"
                  </p>
                </div>

                {/* Arrow down */}
                <div className="flex flex-col items-center gap-0.5">
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600" />
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {/* 360airo distributes */}
                <div className="w-full max-w-xs px-4 py-3 rounded-xl text-center
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    🔄 360airo Inbox Rotation Engine
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Distributes sends intelligently across all assigned inboxes
                  </p>
                </div>

                {/* Arrow down */}
                <div className="flex flex-col items-center gap-0.5">
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600" />
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {/* 3 inboxes */}
                <div className="w-full grid grid-cols-3 gap-2">
                  {[
                    { addr: "john@yourdomain.com", badge: "Inbox 1" },
                    { addr: "sarah@yourdomain.com", badge: "Inbox 2" },
                    { addr: "outreach@domain2.com", badge: "Inbox 3" },
                  ].map((inbox) => (
                    <div key={inbox.addr}
                      className="p-3 rounded-xl text-center
                        border border-green-200 dark:border-green-500/30
                        bg-green-50 dark:bg-green-500/10">
                      <p className="text-xs font-bold text-green-700 dark:text-green-300 mb-1">
                        📧 {inbox.badge}
                      </p>
                      <p className="text-xs text-green-600 dark:text-green-400 opacity-80 break-all">
                        {inbox.addr}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Arrow down */}
                <div className="flex flex-col items-center gap-0.5">
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600" />
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {/* Prospects */}
                <div className="w-full max-w-xs px-4 py-3 rounded-xl text-center
                  border border-purple-200 dark:border-purple-500/30
                  bg-purple-50 dark:bg-purple-500/10">
                  <p className="text-xs font-bold text-purple-700 dark:text-purple-300">
                    👥 Prospects Receive Unique Emails
                  </p>
                  <p className="text-xs text-purple-600 dark:text-purple-400 opacity-80 mt-0.5">
                    Each from a different sender — naturally varied, inbox-delivered
                  </p>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Quick summary */}
        <section className="mb-10" id="summary">
          <div className="p-5 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-3 text-green-700 dark:text-green-200">
              ✅ Inbox Rotation — At a Glance
            </h3>
            <ul className="space-y-1.5">
              {[
                "Send from up to 50 email addresses within a single 360airo campaign.",
                "No need to duplicate campaigns — manage all inboxes from one place.",
                "360airo automatically distributes sends across assigned accounts.",
                "Per-domain and per-address sending limits are respected automatically.",
                "Protects sender reputation and improves inbox placement across your entire contact list.",
                "Works seamlessly alongside Spintax for maximum email uniqueness and deliverability.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-1 text-green-600 dark:text-green-400 font-bold text-xs">✓</span>
                  <p className="text-xs leading-relaxed text-green-700 dark:text-green-200">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

      

        {/* Feedback */}
        <div className="pt-8 mb-8 flex items-center justify-between
          border-t border-slate-200 dark:border-slate-700">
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

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#what-is-inbox-rotation", label: "What is Inbox Rotation?" },
            { href: "#capacity",               label: "50 Addresses per Campaign" },
            { href: "#why-inbox-rotation",     label: "Why It's Essential" },
            { href: "#how-it-works",           label: "How It Works" },
            { href: "#summary",                label: "✅ At a Glance" },
    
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