import Link from "next/link";
import { ChevronRight } from "lucide-react";

const benefits = [
  {
    icon: "📬",
    title: "Unlimited Inboxes",
    desc: "Connect as many email accounts as your team needs — there is no hard cap on the total number of inboxes you can add to 360airo across your workspace.",
  },
  {
    icon: "🔄",
    title: "Inbox Rotation",
    desc: "Distribute your sending volume across multiple inboxes automatically. 360airo rotates sending between connected accounts to protect deliverability and avoid per-inbox limits.",
  },
  {
    icon: "📥",
    title: "Shared Inbox",
    desc: "All replies from all inboxes are centralized in 360airo's Shared Inbox so your team never misses a prospect response — no matter how many inboxes you run.",
  },
  {
    icon: "📈",
    title: "Scalable Outreach",
    desc: "By spreading campaigns across multiple inboxes, you can safely scale daily sending volume without overloading any single account or domain.",
  },
];

const howItWorks = [
  {
    step: "01",
    icon: "➕",
    title: "Connect Multiple Email Accounts",
    desc: "Go to Settings → Team Settings → Email Accounts and connect as many email inboxes as needed. Supports Google Workspace, Microsoft 365, SMTP/IMAP, and more.",
  },
  {
    step: "02",
    icon: "🔄",
    title: "Enable Inbox Rotation in Your Campaign",
    desc: "When creating or editing a campaign, go to the Email Account section and add multiple inboxes. Enable Inbox Rotation so 360airo automatically distributes sends across all added accounts.",
  },
  {
    step: "03",
    icon: "📊",
    title: "Up to 25 Inboxes Per Campaign",
    desc: "Each individual campaign supports up to 25 inboxes via inbox rotation. To use more than 25 inboxes in total, simply create additional campaigns and assign different inbox sets to each.",
  },
  {
    step: "04",
    icon: "📥",
    title: "Manage All Replies via Shared Inbox",
    desc: "All prospect replies across every inbox and every campaign flow into 360airo's unified Shared Inbox. Your team can respond, tag, and manage conversations without switching between email clients.",
  },
];

const limits = [
  { label: "Total Inboxes in 360airo",      value: "Unlimited",                          color: "text-green-600 dark:text-green-400" },
  { label: "Inboxes Per Campaign",           value: "Up to 25",                           color: "text-blue-600 dark:text-blue-400" },
  { label: "Campaigns Per Workspace",        value: "Unlimited",                          color: "text-green-600 dark:text-green-400" },
  { label: "Effective Total Inboxes in Use", value: "Unlimited (via multiple campaigns)", color: "text-green-600 dark:text-green-400" },
];

const learnAbout = [
  {
    icon: "🔄",
    title: "Inbox Rotation",
    desc: "360airo distributes sends across multiple inboxes automatically to protect deliverability and prevent any single account from hitting send limits.",
  },
  {
    icon: "📥",
    title: "Set Up Shared Inbox",
    desc: "Configure your Shared Inbox to centralize all prospect replies from every connected inbox into one unified view for your team.",
  },
];

export default function UnlimitedEmailAccountsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Channel Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Unlimited Email Accounts</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Unlimited Email Accounts
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Connect unlimited email inboxes in 360airo using the Inbox Rotation feature. Scale your
          cold email campaigns with multiple inbox management.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Users can now connect and send emails from unlimited inboxes using 360airo. The{" "}
            <strong>Inbox Rotation</strong> feature enables you to send emails from unlimited inboxes
            across your campaigns. While each campaign supports up to 25 inboxes, you can create
            multiple campaigns to scale beyond that limit — unlocking truly unlimited inbox capacity
            for your outreach.
          </p>
        </section>

        {/* Benefits */}
        <section className="mb-10" id="benefits">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Why Use Multiple Inboxes?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {benefits.map((item) => (
              <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-10" id="how-it-works">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            How It Works
          </h2>
          <div className="space-y-4">
            {howItWorks.map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-blue-400/30 dark:hover:border-blue-500/30
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl
                    bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                    {s.step}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {s.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Limits Table */}
        <section className="mb-10" id="limits">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Inbox Limits at a Glance
          </h2>
          <div className="rounded-xl border border-slate-200 dark:border-slate-700/60 overflow-hidden">
            {limits.map((row, i) => (
              <div key={row.label} className={`flex items-center justify-between px-5 py-3.5
                ${i !== limits.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}
                ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{row.label}</p>
                <p className={`text-xs font-bold ${row.color}`}>{row.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Shared Inbox callout */}
        <section className="mb-10" id="shared-inbox">
          <div className="p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              📥 Never Miss a Reply — Use Shared Inbox
            </h3>
            <p className="text-sm leading-relaxed mb-3 text-blue-700 dark:text-blue-200">
              Managing replies across dozens of inboxes can be challenging. 360airo's{" "}
              <strong>Shared Inbox</strong> feature seamlessly consolidates all replies from every
              connected inbox into a single unified view — ensuring complete transparency and that
              no prospect response is ever missed.
            </p>
            <Link
              href="/docs/email-campaign/shared-inbox-setup"
              className="inline-flex items-center gap-1 text-xs font-medium
                text-blue-700 dark:text-blue-300 hover:underline">
              Set up your 360airo Shared Inbox →
            </Link>
          </div>
        </section>

        {/* Scaling tip */}
        <section className="mb-10" id="scaling">
          <div className="p-5 rounded-xl
            border border-green-300 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-2 text-green-700 dark:text-green-200">
              💡 Scaling Beyond 25 Inboxes
            </h3>
            <p className="text-sm leading-relaxed text-green-700 dark:text-green-200">
              Each campaign in 360airo supports up to 25 inboxes via Inbox Rotation. To use more
              inboxes in parallel, simply create additional campaigns and assign a different set of
              inboxes to each campaign. There is no limit on the number of campaigns or total inboxes
              across your workspace — giving you unlimited scalability.
            </p>
          </div>
        </section>

        {/* Learn About — content only, no links */}
        <section className="mb-10" id="learn">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Learn About
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {learnAbout.map((item) => (
              <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <p className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {item.title}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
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

        {/* Prev / Next */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div />
          <Link
            href="/docs/email-campaign/inbox-rotation"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Inbox Rotation <ChevronRight className="w-4 h-4" />
          </Link>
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
            { href: "#overview",     label: "Overview" },
            { href: "#benefits",     label: "Why Multiple Inboxes?" },
            { href: "#how-it-works", label: "How It Works" },
            { href: "#limits",       label: "Inbox Limits" },
            { href: "#shared-inbox", label: "Shared Inbox" },
            { href: "#scaling",      label: "Scaling Beyond 25" },
            { href: "#learn",        label: "Learn About" },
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