import Link from "next/link";
import { ChevronRight } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: "⚙️",
    title: "Go to Team Settings",
    desc: "Navigate to Settings → Team Settings from the left sidebar in your 360airo dashboard.",
  },
  {
    step: "02",
    icon: "📧",
    title: "Go to Email Accounts → Add Email Account",
    desc: "Inside Team Settings, go to the Email Accounts section and click on the Add Email Account button.",
  },
  {
    step: "03",
    icon: "🏢",
    title: "Select Exchange as the Provider",
    desc: "From the list of available Email Service Providers, click on Exchange to open the Exchange configuration form.",
  },
  {
    step: "04",
    icon: "📝",
    title: "Fill In Your Exchange Details & Connect",
    desc: "Enter your Exchange email address, password, and server details. Click Test and Continue — 360airo will verify the connection and save your account.",
  },
];

const exchangeDetails = [
  { label: "📤 Exchange Server (EWS)", value: "e.g. https://mail.yourdomain.com/EWS/Exchange.asmx" },
  { label: "✉️ Email Address",         value: "Your full Exchange email address" },
  { label: "🔑 Password",              value: "Your Exchange account password" },
  { label: "👤 Domain (optional)",     value: "Your Windows domain name if required" },
];

const relatedLinks = [
  {
    label: "Connect Amazon SES",
    href: "/docs/channel-setup/email-account-setup/connect-amazon-ses",
  },
  {
    label: "Connect Google Workspace via OAuth",
    href: "/docs/channel-setup/email-account-setup/connect-google-workspace-oauth",
  },
  {
    label: "Connect Microsoft 365",
    href: "/docs/channel-setup/email-account-setup/connect-microsoft-365",
  },
];

export default function ConnectExchangePage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Channel Setup</Link>
          <span>/</span>
          <Link href="/docs/channel-setup/email-account-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Email Account Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Exchange</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Connect Exchange to 360airo
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to connect your Microsoft Exchange email account to 360airo for cold email campaigns and multichannel outreach.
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
          <div className="p-4 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              💡 360airo supports Microsoft Exchange via Exchange Web Services (EWS). This is ideal for
              organizations running on-premise or hosted Exchange servers that are not on Microsoft 365.
              If you are using Microsoft 365 / Outlook.com, use the{" "}
              <Link
                href="/docs/channel-setup/email-account-setup/connect-microsoft-365"
                className="font-medium underline hover:no-underline">
                Connect Microsoft 365
              </Link>{" "}
              guide instead.
            </p>
          </div>
        </section>

        {/* Prerequisites */}
        <section className="mb-10" id="prerequisites">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Before You Begin
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                icon: "🌐",
                title: "EWS Must Be Enabled",
                desc: "Exchange Web Services (EWS) must be enabled on your Exchange server. Contact your IT admin if you are unsure.",
              },
              {
                icon: "🔓",
                title: "External Access Allowed",
                desc: "Ensure your Exchange server allows external connections. Firewall rules must permit inbound/outbound access to the EWS endpoint.",
              },
              {
                icon: "🧑‍💻",
                title: "Have Your EWS URL Ready",
                desc: "Get your Exchange Web Services URL from your IT administrator (e.g. https://mail.yourdomain.com/EWS/Exchange.asmx).",
              },
              {
                icon: "🔑",
                title: "Know Your Credentials",
                desc: "Have your Exchange email address, account password, and Windows domain name (if applicable) ready before starting.",
              },
            ].map((item) => (
              <div key={item.title} className="p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <div className="text-2xl mb-2">{item.icon}</div>
                <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Step-by-Step Setup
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
                </div>
              </div>
            ))}
          </div>

          {/* Success banner */}
          <div className="mt-5 p-4 rounded-xl
            border border-green-300 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <p className="text-sm font-medium text-green-700 dark:text-green-200">
              🎉 Your Exchange account is now connected to 360airo and ready to use in campaigns.
            </p>
          </div>
        </section>

        {/* Fields Reference */}
        <section className="mb-10" id="fields">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Required Fields
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            You will need the following details to complete the Exchange configuration form in 360airo:
          </p>
          <div className="rounded-xl border border-slate-200 dark:border-slate-700/60 overflow-hidden">
            {exchangeDetails.map((item, i) => (
              <div
                key={item.label}
                className={`flex items-start gap-4 px-5 py-3.5
                  ${i !== exchangeDetails.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}
                  ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                <p className="text-xs font-semibold min-w-[180px] text-slate-700 dark:text-slate-300">
                  {item.label}
                </p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Troubleshooting */}
        <section className="mb-10" id="troubleshooting">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Troubleshooting
          </h2>
          <div className="space-y-3">
            {[
              {
                q: "Connection test is failing",
                a: "Verify your EWS URL is correct and accessible from outside your corporate network. Ask your IT admin to confirm EWS is enabled and externally reachable.",
              },
              {
                q: "Authentication is being rejected",
                a: "Check that you are entering the correct password. Some Exchange environments require the Windows domain prefix (e.g. DOMAIN\\username) — enter this in the Domain field.",
              },
              {
                q: "I'm on Microsoft 365, not on-premise Exchange",
                a: "Use the Connect Microsoft 365 guide instead — it uses Microsoft's OAuth API rather than EWS and is the recommended method for cloud-hosted Microsoft email.",
              },
            ].map((item) => (
              <div key={item.q} className="p-5 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
                  ❓ {item.q}
                </h3>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Articles */}
        <section className="mb-10" id="related">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Related Articles
          </h2>
          <div className="space-y-3">
            {relatedLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group flex items-center justify-between p-4 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800">
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-blue-600 dark:group-hover:text-blue-400" />
              </Link>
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
          <Link
            href="/docs/channel-setup/email-account-setup/connect-amazon-ses"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Connect Amazon SES
          </Link>
          <Link
            href="/docs/channel-setup/email-account-setup/connect-google-workspace-oauth"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Google Workspace Setup <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",        label: "Overview" },
            { href: "#prerequisites",   label: "Before You Begin" },
            { href: "#steps",           label: "Step-by-Step Setup" },
            { href: "#fields",          label: "Required Fields" },
            { href: "#troubleshooting", label: "Troubleshooting" },
            { href: "#related",         label: "Related Articles" },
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