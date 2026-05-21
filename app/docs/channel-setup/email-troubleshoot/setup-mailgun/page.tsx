import Link from "next/link";
import { ChevronRight } from "lucide-react";

const mailgunSteps = [
  {
    step: "01",
    icon: "🌐",
    title: "Go to Sending → Domains → Add New Domain",
    desc: "From your Mailgun dashboard, click on Sending in the left sidebar, go to Domains, then click the Add New Domain button in the top right corner.",
  },
  {
    step: "02",
    icon: "✏️",
    title: "Enter Your Domain",
    desc: "Type your sending subdomain in the form field. Use the format mg.yourdomain.com — using a subdomain (mg.) keeps your root domain reputation separate from cold email sending.",
    code: "mg.yourdomain.com",
  },
  {
    step: "03",
    icon: "🔑",
    title: "Enable DKIM Authority",
    desc: "Check the Create DKIM Authority checkbox. This generates a unique DKIM signing key for your domain, which is required for email authentication and deliverability.",
  },
  {
    step: "04",
    icon: "➕",
    title: "Click Add Domain",
    desc: "Click the Add Domain button to create the domain in Mailgun. You will be taken to the DNS records page where you can find the values needed for the next phase.",
  },
];

const dnsSteps = [
  {
    step: "01",
    icon: "📋",
    title: "Go to Sending → Domain Settings → DNS Records",
    desc: "In your Mailgun account, navigate to Sending → Domain Settings → DNS Records for your newly created domain. You will see TXT, MX, and CNAME records listed here.",
  },
  {
    step: "02",
    icon: "📄",
    title: "Copy SPF and DKIM TXT Record Values",
    desc: "Copy the Hostname and Value for each TXT record — there will be one for SPF and one for DKIM. You will need these exact values to create matching records in your DNS manager.",
  },
  {
    step: "03",
    icon: "🌍",
    title: "Add SPF and DKIM TXT Records in Your DNS Manager",
    desc: "Open your DNS manager (GoDaddy, BigRock, Cloudflare, etc.). Create new TXT records and paste in the SPF and DKIM hostname and value pairs exactly as shown in Mailgun.",
  },
  {
    step: "04",
    icon: "📨",
    title: "Add MX Records (if not already set)",
    desc: "Add the MX records shown in Mailgun to your DNS manager. You can skip this step only if your domain already has MX records pointing to another mail service like Google Workspace or Microsoft 365.",
  },
  {
    step: "05",
    icon: "💾",
    title: "Save DNS Changes & Wait for Propagation",
    desc: "Save all changes in your DNS manager. DNS propagation typically takes 24–48 hours. You can monitor the status in Mailgun under Domain Settings → DNS Records.",
  },
  {
    step: "06",
    icon: "✅",
    title: "Verify DNS Settings in Mailgun",
    desc: "Once propagated, return to Mailgun and click Verify DNS Settings. When all values match, Mailgun will confirm the domain is verified and ready to send.",
  },
];

const dnsRecords = [
  {
    type: "TXT",
    purpose: "SPF",
    host: "mg.yourdomain.com",
    value: "v=spf1 include:mailgun.org ~all",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
  },
  {
    type: "TXT",
    purpose: "DKIM",
    host: "k1._domainkey.mg.yourdomain.com",
    value: "k=rsa; p=<your-dkim-key>",
    color: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  },
  {
    type: "MX",
    purpose: "Receiving",
    host: "mg.yourdomain.com",
    value: "mxa.mailgun.org (Priority 10), mxb.mailgun.org (Priority 10)",
    color: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
  },
];

const relatedLinks = [
  {
    label: "Finding Your SendGrid API Key",
    href: "/docs/channel-setup/email-troubleshoot/sendgrid-api-key",
  },
  {
    label: "Setup New Domain in SendGrid",
    href: "/docs/channel-setup/email-troubleshoot/setup-new-domain-sendgrid",
  },
  {
    label: "Connect Mailgun to 360airo",
    href: "/docs/channel-setup/email-account-setup/connect-mailgun",
  },
];

export default function SetupMailgunPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Channel Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Setup Mailgun</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Setup Mailgun
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Configure a new domain in Mailgun with DNS records for cold email campaigns. Complete setup guide for SPF, DKIM, and MX records.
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
            360airo lets you integrate with various mailboxes. Apart from standard email providers, you can also integrate with SMTP mail servers like <strong>Mailgun</strong> and SendGrid. With SMTP servers like Mailgun, you need a few additional steps to configure your domain before connecting it to 360airo.
          </p>
        </section>

        {/* Critical Warning */}
        <section className="mb-10" id="warning">
          <div className="p-4 rounded-xl
            border border-red-300 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <h3 className="font-semibold text-sm mb-1 text-red-700 dark:text-red-200">
              ⚠️ Important: Disable Custom Tracking in Mailgun
            </h3>
            <p className="text-sm leading-relaxed text-red-600 dark:text-red-300">
              When integrating your Mailgun account with 360airo, <strong>do NOT enable custom tracking</strong> in your Mailgun account. Custom tracking in Mailgun can conflict with 360airo's own tracking and cause delivery issues.
            </p>
          </div>
        </section>

        {/* Phase 1 — Create Domain */}
        <section className="mb-10" id="create-domain">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0
              bg-slate-900 dark:bg-white text-white dark:text-slate-900">
              1
            </div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Creating a New Domain on Mailgun
            </h2>
          </div>
          <div className="space-y-4">
            {mailgunSteps.map((s) => (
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
                    <code className="inline-block mt-2 px-3 py-1 rounded-lg text-xs font-mono
                      bg-slate-200 dark:bg-slate-700
                      text-slate-700 dark:text-slate-300">
                      {s.code}
                    </code>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Phase 2 — DNS Records */}
        <section className="mb-10" id="dns-setup">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0
              bg-slate-900 dark:bg-white text-white dark:text-slate-900">
              2
            </div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Setting Up Your DNS Records
            </h2>
          </div>
          <div className="p-4 rounded-xl mb-5
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              💡 You will need access to your <strong>DNS manager account</strong> (GoDaddy, BigRock, Cloudflare, Namecheap, etc.) to complete this phase. Have it open alongside your Mailgun dashboard.
            </p>
          </div>
          <div className="space-y-4">
            {dnsSteps.map((s) => (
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

        {/* DNS Record Reference */}
        <section className="mb-10" id="dns-reference">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            DNS Record Reference
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            These are the types of DNS records you will find in Mailgun and need to add to your DNS manager. Always use the exact values shown in your Mailgun dashboard — the values below are examples only:
          </p>
          <div className="space-y-3">
            {dnsRecords.map((record) => (
              <div key={record.purpose} className="p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${record.color}`}>
                    {record.type}
                  </span>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {record.purpose} Record
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                  <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">Host / Name</p>
                    <code className="text-xs font-mono text-slate-600 dark:text-slate-400">{record.host}</code>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">Value</p>
                    <code className="text-xs font-mono text-slate-600 dark:text-slate-400 break-all">{record.value}</code>
                  </div>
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
              ⏱️ DNS Propagation Takes 24–48 Hours
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              After saving your DNS records, it can take up to 48 hours for changes to fully propagate across the internet. You can check propagation status using tools like{" "}
              <a href="https://mxtoolbox.com" target="_blank" rel="noopener noreferrer"
                className="font-medium underline hover:no-underline">
                MXToolbox
              </a>{" "}
              or{" "}
              <a href="https://dnschecker.org" target="_blank" rel="noopener noreferrer"
                className="font-medium underline hover:no-underline">
                dnschecker.org
              </a>.
              Once propagated, verify your DNS in Mailgun before connecting to 360airo.
            </p>
          </div>
        </section>

        {/* Connect to 360airo */}
        <section className="mb-10" id="connect">
          <div className="p-5 rounded-xl
            border border-green-300 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-2 text-green-700 dark:text-green-200">
              🎉 Next: Connect Mailgun to 360airo
            </h3>
            <p className="text-sm leading-relaxed mb-3 text-green-700 dark:text-green-200">
              Once your Mailgun domain is verified with all DNS records passing, you are ready to connect it to 360airo as an email sending account. Remember — <strong>do not enable custom tracking</strong> in Mailgun before connecting.
            </p>
            <Link
              href="/docs/channel-setup/email-account-setup/connect-mailgun"
              className="inline-flex items-center gap-1 text-xs font-medium
                text-green-700 dark:text-green-300 hover:underline">
              Go to Connect Mailgun to 360airo →
            </Link>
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
            href="/docs/channel-setup/email-account-setup/connect-mailgun"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Connect Mailgun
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
            { href: "#warning",       label: "⚠️ Important Warning" },
            { href: "#create-domain", label: "1. Create Mailgun Domain" },
            { href: "#dns-setup",     label: "2. DNS Setup" },
            { href: "#dns-reference", label: "DNS Record Reference" },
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