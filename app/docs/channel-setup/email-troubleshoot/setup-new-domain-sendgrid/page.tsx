import Link from "next/link";
import { ChevronRight } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: "🔐",
    title: "Go to Settings → Sender Authentication",
    desc: "After signing up and logging into your SendGrid account, navigate to Settings in the left sidebar and click on Sender Authentication. This is where you manage domain authentication for all your sending domains.",
  },
  {
    step: "02",
    icon: "🌐",
    title: "Authenticate Your Domain",
    desc: "Click Authenticate Your Domain and follow SendGrid's domain authentication flow. You will be asked to enter your domain name and choose your DNS host. SendGrid will generate a set of CNAME records for you to add to your DNS manager.",
    link: {
      label: "View SendGrid's Official Domain Authentication Guide →",
      href: "https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-domain-authentication/",
    },
  },
  {
    step: "03",
    icon: "📋",
    title: "Copy DNS Records & Add to Your DNS Manager",
    desc: "SendGrid will display a set of CNAME records (typically 3). Copy each record's Host and Value exactly as shown. Open your DNS manager (GoDaddy, Cloudflare, Namecheap, BigRock, etc.) and create matching CNAME records for each entry.",
  },
  {
    step: "04",
    icon: "✅",
    title: "Click Verify in SendGrid",
    desc: "Return to SendGrid's domain authentication page and click Verify. Once DNS records have propagated (up to 48 hours), SendGrid will confirm your domain is authenticated and ready to send emails with proper SPF and DKIM.",
  },
  {
    step: "05",
    icon: "🔗",
    title: "Connect SendGrid to 360airo",
    desc: "After your domain is verified in SendGrid, you can integrate your SendGrid account with 360airo as an email sending account. Use your SendGrid API key to complete the connection in 360airo's email account settings.",
    link: {
      label: "Go to Connect SendGrid to 360airo →",
      href: "/docs/channel-setup/email-account-setup/connect-sendgrid",
    },
  },
];

const dnsRecords = [
  {
    type: "CNAME",
    purpose: "DKIM Key 1",
    host: "em1234.yourdomain.com",
    value: "u1234567.wl.sendgrid.net",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
  },
  {
    type: "CNAME",
    purpose: "DKIM Key 2",
    host: "s1._domainkey.yourdomain.com",
    value: "s1.domainkey.u1234567.wl.sendgrid.net",
    color: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  },
  {
    type: "CNAME",
    purpose: "DKIM Key 3",
    host: "s2._domainkey.yourdomain.com",
    value: "s2.domainkey.u1234567.wl.sendgrid.net",
    color: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
  },
];

const tips = [
  {
    icon: "🔎",
    title: "Use a Subdomain for Sending",
    desc: "SendGrid recommends using a subdomain (e.g., mail.yourdomain.com) rather than your root domain for cold email. This isolates your sending reputation from your main domain.",
  },
  {
    icon: "⏱️",
    title: "Allow 24–48 Hours for Propagation",
    desc: "DNS records can take up to 48 hours to propagate globally. You can monitor propagation status using tools like MXToolbox or dnschecker.org.",
  },
  {
    icon: "🔑",
    title: "Generate an API Key for 360airo",
    desc: "When connecting SendGrid to 360airo, you will need a SendGrid API key with at least Mail Send permissions. Generate this under Settings → API Keys in SendGrid.",
  },
  {
    icon: "📊",
    title: "Warm Up Your Domain First",
    desc: "Before launching campaigns, warm up your new SendGrid domain gradually — start with 20–50 emails/day and increase over 2–3 weeks to build a positive sending reputation.",
  },
];

const relatedLinks = [
  {
    label: "Setup Mailgun",
    href: "/docs/channel-setup/email-troubleshoot/setup-mailgun",
  },
  {
    label: "Finding Your SendGrid API Key",
    href: "/docs/channel-setup/email-troubleshoot/sendgrid-api-key",
  },
];

export default function SetupSendGridDomainPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Channel Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Setup New Domain in SendGrid</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Setup New Domain in SendGrid
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Configure domain authentication in SendGrid for cold email campaigns. Step-by-step DNS setup guide to enable email sending through 360airo.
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
            When you want to send emails from a custom domain through SendGrid, you first need to authenticate that domain inside SendGrid. This involves adding a set of DNS records to prove ownership and enable proper SPF and DKIM signing — which are essential for cold email deliverability. Before starting, make sure you have access to your <strong>DNS manager account</strong> (GoDaddy, Cloudflare, Namecheap, BigRock, etc.).
          </p>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Setting Up a New Domain in SendGrid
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
                  {s.link && (
                    <Link href={s.link.href}
                      target={s.link.href.startsWith("http") ? "_blank" : undefined}
                      rel={s.link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1 mt-2 text-xs font-medium
                        text-blue-600 dark:text-blue-400 hover:underline">
                      {s.link.label}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* DNS Record Reference */}
        <section className="mb-10" id="dns-reference">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            DNS Record Reference
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            SendGrid generates 3 CNAME records for domain authentication. Always use the exact values shown in your SendGrid dashboard — the examples below are for reference only:
          </p>
          <div className="space-y-3">
            {dnsRecords.map((record) => (
              <div key={record.purpose} className="p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${record.color}`}>
                    {record.type}
                  </span>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {record.purpose}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">Host / Name</p>
                    <code className="text-xs font-mono text-slate-600 dark:text-slate-400 break-all">
                      {record.host}
                    </code>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">Value / Points To</p>
                    <code className="text-xs font-mono text-slate-600 dark:text-slate-400 break-all">
                      {record.value}
                    </code>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Best Practices */}
        <section className="mb-10" id="tips">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Tips for SendGrid Domain Setup
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tips.map((item) => (
              <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Propagation Warning */}
        <section className="mb-10" id="propagation">
          <div className="p-5 rounded-xl
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⏱️ DNS Propagation Takes 24–48 Hours
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              After adding your DNS records, allow up to 48 hours for changes to propagate globally. Check propagation status at{" "}
              <a href="https://mxtoolbox.com" target="_blank" rel="noopener noreferrer"
                className="font-medium underline hover:no-underline">MXToolbox</a>{" "}
              or{" "}
              <a href="https://dnschecker.org" target="_blank" rel="noopener noreferrer"
                className="font-medium underline hover:no-underline">dnschecker.org</a>.
              Only click Verify in SendGrid once the records have fully propagated.
            </p>
          </div>
        </section>

        {/* Connect to 360airo */}
        <section className="mb-10" id="connect">
          <div className="p-5 rounded-xl
            border border-green-300 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-2 text-green-700 dark:text-green-200">
              🎉 Domain Verified? Connect SendGrid to 360airo
            </h3>
            <p className="text-sm leading-relaxed mb-3 text-green-700 dark:text-green-200">
              Once your domain is authenticated and verified in SendGrid, you are ready to connect your SendGrid account to 360airo. You will need a SendGrid API key with <strong>Mail Send</strong> permissions to complete the integration.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/docs/channel-setup/email-account-setup/connect-sendgrid"
                className="inline-flex items-center gap-1 text-xs font-medium
                  text-green-700 dark:text-green-300 hover:underline">
                Connect SendGrid to 360airo →
              </Link>
              <Link
                href="/docs/channel-setup/email-troubleshoot/sendgrid-api-key"
                className="inline-flex items-center gap-1 text-xs font-medium
                  text-green-700 dark:text-green-300 hover:underline">
                Find Your SendGrid API Key →
              </Link>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        <section className="mb-10" id="related">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Related Articles
          </h2>
          <div className="space-y-3">
            {relatedLinks.map((link) => (
              <Link key={link.label} href={link.href}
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
            href="/docs/channel-setup/email-troubleshoot/setup-mailgun"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Setup Mailgun
          </Link>
          <Link
            href="/docs/channel-setup/email-troubleshoot/sendgrid-api-key"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Finding Your SendGrid API Key <ChevronRight className="w-4 h-4" />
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
            { href: "#steps",         label: "Setup Steps" },
            { href: "#dns-reference", label: "DNS Record Reference" },
            { href: "#tips",          label: "Tips" },
            { href: "#propagation",   label: "Propagation" },
            { href: "#connect",       label: "Connect to 360airo" },
            { href: "#related",       label: "Related Articles" },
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