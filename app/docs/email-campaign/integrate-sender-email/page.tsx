import Link from "next/link";
import { ChevronRight } from "lucide-react";

const providers = [
  {
    label: "Google Workspace",
    href: "/docs/channel-setup/email-account-setup/connect-google-workspace-oauth",
    icon: "🟢",
    desc: "Connect via OAuth or App-specific password",
    badge: "Recommended",
  },
  {
    label: "Office 365",
    href: "/docs/channel-setup/email-account-setup/connect-microsoft-365",
    icon: "🔵",
    desc: "Microsoft 365 accounts via SMTP or OAuth",
    badge: null,
  },
  {
    label: "SendGrid",
    href: "/docs/channel-setup/email-account-setup/connect-sendgrid",
    icon: "🟤",
    desc: "API key-based transactional sending",
    badge: null,
  },
  {
    label: "Mailgun",
    href: "/docs/channel-setup/email-account-setup/connect-mailgun",
    icon: "🟠",
    desc: "Domain-based sending via Mailgun API",
    badge: null,
  },
  {
    label: "SMTP-IMAP",
    href: "/docs/channel-setup/email-account-setup/smtp-imap",
    icon: "⚙️",
    desc: "Any provider using custom SMTP/IMAP credentials",
    badge: null,
  },
  {
    label: "Amazon SES",
    href: "/docs/channel-setup/email-account-setup/connect-amazon-ses",
    icon: "🟡",
    desc: "High-volume sending with AWS SES",
    badge: null,
  },
];

export default function IntegrateSenderEmailPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/email-campaign" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Email Campaign</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Integrate Sender Email</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Integrate Sender Email
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to add email accounts to 360airo for cold email campaigns. Connect emails during campaign creation or through settings.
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
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            One of the basic steps to get started with your cold email campaigns in 360airo is to connect your account with an email address.
            You can add email accounts either directly inside a campaign or from your Team Settings. Choose the method below that fits your workflow.
          </p>
        </section>

        {/* Method A */}
        <section className="mb-10" id="in-campaign">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            A. Add Email in a Campaign
          </h2>
          <div className="space-y-4">
            {[
              { step: "01", icon: "🚀", title: "Create a New Campaign",      desc: "Click on Create a New Campaign from the Campaigns section." },
              { step: "02", icon: "⚙️", title: "Go to Channel Setup",        desc: "Click on Channel Setup → Send Email From → Add a new email account." },
              { step: "03", icon: "📧", title: "Select Email Account",       desc: "Select an email account you wish to integrate. For receiving replies to a different account, click on 'Receive Replies to' and add a new email account." },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">{s.step}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{s.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Method B */}
        <section className="mb-10" id="from-settings">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            B. Add Email from Settings
          </h2>
          <div className="space-y-4">
            {[
              { step: "01", icon: "⚙️", title: "Click on Team Settings",        desc: "Navigate to Settings → Team Settings from the sidebar." },
              { step: "02", icon: "➕", title: "Click Add Email Account",        desc: "Click on the Add Email Account button." },
              { step: "03", icon: "🔌", title: "Select Email Service Provider", desc: "Select the Email Service Provider you want to send or receive emails from." },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">{s.step}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{s.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Supported Providers — now all pointing to real sidebar hrefs */}
        <section className="mb-10" id="providers">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Supported Email Providers
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
            Click any provider below for a dedicated setup guide.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {providers.map((p) => (
              <Link key={p.label} href={p.href}
                className="group flex items-center gap-4 p-4 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/40 dark:hover:border-blue-500/40
                  hover:bg-blue-50/50 dark:hover:bg-slate-800">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0
                  bg-slate-200 dark:bg-slate-700">
                  {p.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200
                      group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {p.label}
                    </span>
                    {p.badge && (
                      <span className="text-xs px-1.5 py-0.5 rounded-full font-medium
                        bg-green-100 dark:bg-green-500/15 text-green-700 dark:text-green-400">
                        {p.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{p.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 flex-shrink-0 text-slate-400 dark:text-slate-600
                  group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors" />
              </Link>
            ))}
          </div>
        </section>

        {/* Tip callout */}
        <div className="mb-10 p-4 rounded-xl flex gap-3
          bg-blue-50 dark:bg-blue-500/10
          border border-blue-200 dark:border-blue-500/20">
          <span className="text-lg flex-shrink-0">💡</span>
          <div>
            <p className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-1">Pro tip: Use multiple inboxes</p>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-400">
              For better deliverability, add multiple email accounts and enable{" "}
              <Link href="/docs/inbox-rotation/inbox-rotation-features"
                className="underline underline-offset-2 hover:text-blue-900 dark:hover:text-blue-200 transition-colors">
                Inbox Rotation
              </Link>
              {" "}so 360airo automatically spreads sending load across accounts.
            </p>
          </div>
        </div>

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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/docs/email-campaign/add-first-email-follow-ups"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Add First Email &amp; Follow-Ups
          </Link>
          <Link href="/docs/email-campaign/receiving-replies-email-account"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Receiving Replies Email Account <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",      label: "Overview" },
            { href: "#in-campaign",   label: "Add in a Campaign" },
            { href: "#from-settings", label: "Add from Settings" },
            { href: "#providers",     label: "Supported Providers" },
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