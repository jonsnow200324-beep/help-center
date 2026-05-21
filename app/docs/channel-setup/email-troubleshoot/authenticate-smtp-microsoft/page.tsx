import Link from "next/link";
import { ChevronRight } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: "🔐",
    title: "Log In to Microsoft Admin Center",
    desc: "Go to admin.microsoft.com and sign in with your Microsoft 365 administrator account credentials. You must have admin privileges to manage SMTP authentication settings for user accounts.",
    code: "admin.microsoft.com",
  },
  {
    step: "02",
    icon: "👤",
    title: "Open Active Users → Select the Account",
    desc: "In the left sidebar, navigate to Users → Active Users. Find and click on the specific Microsoft 365 user account for which you want to enable authenticated SMTP. This opens the user's account settings panel.",
  },
  {
    step: "03",
    icon: "📧",
    title: "Click on the Mail Tab → Manage Email Apps",
    desc: "Inside the user's account panel, click on the Mail tab. Then click on Manage email apps to open the list of email protocols and apps that are enabled or disabled for this account.",
  },
  {
    step: "04",
    icon: "✅",
    title: "Enable Authenticated SMTP & IMAP → Save Changes",
    desc: "In the Manage email apps panel, locate Authenticated SMTP and IMAP. Enable both checkboxes, then click Save Changes to apply the settings to the account.",
  },
  {
    step: "05",
    icon: "⏱️",
    title: "Wait 1–2 Hours & Reconnect in 360airo",
    desc: "Microsoft's SMTP authentication changes take 1–2 hours to propagate across their infrastructure. After waiting, return to 360airo and reconnect the Microsoft account — it should now authenticate successfully.",
  },
];

const smtpSettings = [
  { label: "SMTP Server",    value: "smtp.office365.com" },
  { label: "Port",           value: "587 (STARTTLS)" },
  { label: "Encryption",     value: "STARTTLS" },
  { label: "Username",       value: "Your full Microsoft 365 email address" },
  { label: "Password",       value: "Your Microsoft 365 account password" },
  { label: "Authentication", value: "Required — must be enabled in Admin Center" },
];

const imapSettings = [
  { label: "IMAP Server", value: "outlook.office365.com" },
  { label: "Port",        value: "993" },
  { label: "Encryption",  value: "SSL/TLS" },
  { label: "Username",    value: "Your full Microsoft 365 email address" },
  { label: "Password",    value: "Your Microsoft 365 account password" },
];

// ✅ Only confirmed working links kept
const relatedLinks = [
  {
    label: "Authenticate SMTP for Microsoft Accounts via GoDaddy",
    href: "https://www.godaddy.com/en-in/help/enable-smtp-authentication-40981",
    external: true,
  },
];

export default function SMTPMicrosoft365Page() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Channel Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Authenticate SMTP for Microsoft 365</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          How to Authenticate SMTP for Microsoft 365 Accounts
        </h1>
        <p className="text-sm font-medium mb-2 text-slate-500 dark:text-slate-400">
          Purchased directly through Microsoft 365
        </p>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Configure authenticated SMTP settings for Microsoft 365 accounts purchased directly from Microsoft to ensure reliable email delivery in 360airo.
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
            Microsoft 365 accounts require specific SMTP settings to be authenticated before they can work seamlessly with 360airo. These settings ensure reliable email delivery and improve your overall email connectivity. If you purchased your Microsoft 365 licence directly through Microsoft (not via GoDaddy or another reseller), follow the steps below to enable authenticated SMTP and connect your account to 360airo.
          </p>
        </section>

        {/* Prerequisite banner */}
        <section className="mb-10" id="prerequisite">
          <div className="p-4 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              🔑 <strong>Prerequisites:</strong> You must have <strong>Microsoft 365 Administrator</strong> access to complete this setup. If you are not the admin, forward this guide to your IT administrator.
            </p>
          </div>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Enabling Authenticated SMTP in Microsoft Admin Center
          </h2>
          <div className="space-y-4">
            {steps.map((s) => (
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
                  {s.code && (
                    <a href={`https://${s.code}`} target="_blank" rel="noopener noreferrer"
                      className="inline-block mt-2">
                      <code className="px-3 py-1 rounded-lg text-xs font-mono transition-colors
                        bg-slate-200 dark:bg-slate-700
                        text-blue-600 dark:text-blue-400 hover:underline">
                        {s.code}
                      </code>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Propagation note */}
        <section className="mb-10" id="propagation">
          <div className="p-5 rounded-xl
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⏱️ Allow 1–2 Hours Before Reconnecting
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              After enabling Authenticated SMTP in the Microsoft Admin Center, changes can take <strong>1–2 hours</strong> to take effect across Microsoft's infrastructure. Attempting to reconnect in 360airo before propagation completes may still result in authentication errors. Wait the full period before reconnecting.
            </p>
          </div>
        </section>

        {/* SMTP & IMAP Settings Reference */}
        <section className="mb-10" id="settings-reference">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            SMTP & IMAP Settings Reference
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Use these settings when manually configuring your Microsoft 365 account in 360airo or any other email client:
          </p>

          {/* SMTP */}
          <div className="mb-4">
            <div className="flex items-center gap-2 px-5 py-3 rounded-t-xl
              border border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-sm">📤</span>
              <h3 className="font-semibold text-sm text-slate-900 dark:text-white">SMTP (Outgoing Mail)</h3>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full ml-1
                bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                Required for Sending
              </span>
            </div>
            <div className="border border-t-0 border-slate-200 dark:border-slate-700/60 rounded-b-xl overflow-hidden">
              {smtpSettings.map((row, i) => (
                <div key={row.label} className={`flex items-center gap-4 px-5 py-3
                  ${i !== smtpSettings.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}
                  ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 w-36 flex-shrink-0">
                    {row.label}
                  </p>
                  <code className="text-xs font-mono text-slate-600 dark:text-slate-400">{row.value}</code>
                </div>
              ))}
            </div>
          </div>

          {/* IMAP */}
          <div>
            <div className="flex items-center gap-2 px-5 py-3 rounded-t-xl
              border border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-sm">📥</span>
              <h3 className="font-semibold text-sm text-slate-900 dark:text-white">IMAP (Incoming Mail)</h3>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full ml-1
                bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300">
                Required for Reply Tracking
              </span>
            </div>
            <div className="border border-t-0 border-slate-200 dark:border-slate-700/60 rounded-b-xl overflow-hidden">
              {imapSettings.map((row, i) => (
                <div key={row.label} className={`flex items-center gap-4 px-5 py-3
                  ${i !== imapSettings.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}
                  ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 w-36 flex-shrink-0">
                    {row.label}
                  </p>
                  <code className="text-xs font-mono text-slate-600 dark:text-slate-400">{row.value}</code>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Navigation reference */}
        <section className="mb-10" id="nav-reference">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Admin Center Navigation Path
          </h2>
          <div className="p-4 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Follow this path to reach the SMTP settings:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                "admin.microsoft.com",
                "Users",
                "Active Users",
                "Select User",
                "Mail Tab",
                "Manage Email Apps",
                "Enable Authenticated SMTP + IMAP",
              ].map((segment, i, arr) => (
                <span key={segment} className="flex items-center gap-1.5">
                  <code className="text-xs font-mono px-2 py-1 rounded
                    bg-slate-200 dark:bg-slate-700
                    text-slate-700 dark:text-slate-300">
                    {segment}
                  </code>
                  {i < arr.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* GoDaddy note */}
        <section className="mb-10" id="godaddy-note">
          <div className="p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
              📦 Purchased Microsoft 365 via GoDaddy?
            </h3>
            <p className="text-sm leading-relaxed mb-3 text-slate-500 dark:text-slate-400">
              If your Microsoft 365 licence was purchased through GoDaddy, the SMTP authentication setup process is different. Follow GoDaddy's specific guide to enable SMTP authentication for your account.
            </p>
            <a href="https://www.godaddy.com/en-in/help/enable-smtp-authentication-40981"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium
                text-blue-600 dark:text-blue-400 hover:underline">
              Enable SMTP Authentication via GoDaddy →
            </a>
          </div>
        </section>

        {/* Success */}
        <section className="mb-10" id="success">
          <div className="p-5 rounded-xl
            border border-green-300 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-2 text-green-700 dark:text-green-200">
              🎉 SMTP Authenticated — Reconnect to 360airo
            </h3>
            <p className="text-sm leading-relaxed text-green-700 dark:text-green-200">
              After enabling Authenticated SMTP and IMAP in the Microsoft Admin Center and waiting 1–2 hours, return to 360airo's email account settings and reconnect your Microsoft 365 account. Your account should now authenticate successfully and be ready to use in campaigns.
            </p>
          </div>
        </section>

        {/* Learn About */}
        <section className="mb-10" id="learn">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Learn About
          </h2>
          <div className="space-y-3">
            {relatedLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center justify-between p-4 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium transition-colors
                    text-slate-700 dark:text-slate-300
                    group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {link.label}
                  </span>
                  {link.external && (
                    <svg className="w-3 h-3 text-slate-400 dark:text-slate-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  )}
                </div>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-blue-600 dark:group-hover:text-blue-400" />
              </Link>
            ))}
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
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
            { href: "#overview",           label: "Overview" },
            { href: "#prerequisite",       label: "Prerequisites" },
            { href: "#steps",              label: "Setup Steps" },
            { href: "#propagation",        label: "Wait 1–2 Hours" },
            { href: "#settings-reference", label: "SMTP & IMAP Settings" },
            { href: "#nav-reference",      label: "Navigation Path" },
            { href: "#godaddy-note",       label: "Purchased via GoDaddy?" },
            { href: "#success",            label: "Reconnect to 360airo" },
            { href: "#learn",              label: "Learn About" },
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