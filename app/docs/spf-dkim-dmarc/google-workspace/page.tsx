import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const authRecords = [
  {
    icon: "📋",
    acronym: "SPF",
    fullName: "Sender Policy Framework",
    what: "SPF is a DNS record that specifies which mail servers are authorised to send emails on behalf of your domain.",
    why: "Without SPF, receiving mail servers cannot verify that an email claiming to be from your domain was actually sent by an authorised server — increasing the risk of your emails being flagged as spam or spoofed.",
    example: `v=spf1 include:_spf.google.com ~all`,
    color: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    textColor: "text-blue-700 dark:text-blue-300",
    codeColor: "bg-blue-100 dark:bg-blue-500/20 text-blue-800 dark:text-blue-200",
    badgeColor: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🔑",
    acronym: "DKIM",
    fullName: "DomainKeys Identified Mail",
    what: "DKIM adds a cryptographic digital signature to every email sent from your domain. The receiving server uses a public key published in your DNS to verify the signature.",
    why: "DKIM proves that the email content has not been tampered with in transit and that it genuinely originated from your domain — building trust with receiving mail servers and improving inbox placement.",
    example: `v=DKIM1; k=rsa; p=MIIBIjANBgkq...`,
    color: "border-green-200 dark:border-green-500/30",
    headerBg: "bg-green-50 dark:bg-green-500/10",
    textColor: "text-green-700 dark:text-green-300",
    codeColor: "bg-green-100 dark:bg-green-500/20 text-green-800 dark:text-green-200",
    badgeColor: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
  },
  {
    icon: "🛡️",
    acronym: "DMARC",
    fullName: "Domain-based Message Authentication, Reporting & Conformance",
    what: "DMARC is a policy record that tells receiving servers what to do when an email fails SPF or DKIM checks — reject it, quarantine it, or allow it through — and where to send failure reports.",
    why: "DMARC ties SPF and DKIM together into a unified policy, giving you control over how unauthenticated emails from your domain are handled and providing visibility into potential abuse of your domain.",
    example: `v=DMARC1; p=quarantine; rua=mailto:dmarc@yourdomain.com`,
    color: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
    textColor: "text-purple-700 dark:text-purple-300",
    codeColor: "bg-purple-100 dark:bg-purple-500/20 text-purple-800 dark:text-purple-200",
    badgeColor: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
  },
];

const setupSteps = [
  {
    step: "01",
    icon: "🔐",
    title: "Set Up SPF in Google Workspace",
    instructions: [
      "Log in to your domain registrar's DNS management console (e.g. GoDaddy, Namecheap, Cloudflare).",
      "Navigate to DNS Records and add a new TXT record.",
      'Set the Host / Name field to @ (representing your root domain).',
      "Set the Value to: v=spf1 include:_spf.google.com ~all",
      "Save the record. DNS propagation may take up to 48 hours.",
    ],
    note: "If you already have an SPF record, do not create a second one — merge the Google include into your existing record.",
    noteType: "warning",
  },
  {
    step: "02",
    icon: "🔑",
    title: "Set Up DKIM in Google Workspace",
    instructions: [
      "In your Google Admin Console, go to Apps → Google Workspace → Gmail → Authenticate Email.",
      "Select your domain and click Generate New Record.",
      "Google will generate a DKIM public key. Copy the TXT record name and value shown.",
      "In your domain registrar's DNS panel, add a new TXT record using the name and value provided by Google.",
      "Return to Google Admin Console and click Start Authentication.",
    ],
    note: "DKIM key generation is per domain. If you send from multiple domains, repeat this process for each one.",
    noteType: "info",
  },
  {
    step: "03",
    icon: "🛡️",
    title: "Set Up DMARC in Google Workspace",
    instructions: [
      "In your domain registrar's DNS panel, add a new TXT record.",
      "Set the Host / Name to: _dmarc",
      "Set the Value to your DMARC policy — for example: v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com",
      "Start with p=none to monitor without enforcing, then graduate to p=quarantine or p=reject once you have reviewed the reports.",
      "Save the record.",
    ],
    note: "The rua= tag sends aggregate DMARC reports to the email address you specify — use these to monitor authentication pass/fail rates before tightening your policy.",
    noteType: "info",
  },
];

const dnsRecordTypes = [
  { record: "SPF",   type: "TXT",  host: "@",      value: "v=spf1 include:_spf.google.com ~all" },
  { record: "DKIM",  type: "TXT",  host: "google._domainkey", value: "v=DKIM1; k=rsa; p=<your-public-key>" },
  { record: "DMARC", type: "TXT",  host: "_dmarc", value: "v=DMARC1; p=quarantine; rua=mailto:dmarc@yourdomain.com" },
];



// ─── Component ───────────────────────────────────────────────────────────────

export default function SpfDkimDmarcGoogleWorkspacePage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-accounts" className="hover:text-blue-500 dark:hover:text-blue-400">Email Accounts</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">SPF, DKIM, DMARC Setup in Google Workspace</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200
            dark:from-slate-800 dark:to-slate-700 text-2xl">
            🔐
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            SPF, DKIM, DMARC Setup in Google Workspace
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn why SPF, DKIM, and DMARC records are important for your 360airo cold email campaigns — and how to configure all three authentication records for your Google Workspace account to prevent your emails from being marked as spam.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Why it matters */}
        <section className="mb-10" id="why-it-matters">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Why SPF, DKIM, and DMARC Matter for 360airo
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            SPF, DKIM, and DMARC are email authentication protocols configured as DNS records on your domain. In 360airo, they act as an extra layer of security for your sending accounts — significantly reducing the chances of your cold emails being marked as spam by receiving mail servers.
          </p>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-5">
            You can check the SPF, DKIM, and DMARC status of any sending account directly from the spam test results of a campaign in your 360airo dashboard.
          </p>

          {/* Important note */}
          <div className="flex items-start gap-3 p-4 rounded-xl
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-lg flex-shrink-0">⚠️</span>
            <div>
              <p className="text-xs font-bold text-amber-700 dark:text-amber-300 mb-1">
                Sending is Not Blocked Without Authentication
              </p>
              <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300 opacity-90">
                Your 360airo campaign will continue sending even if SPF, DKIM, and DMARC records are not configured. However, emails sent without authentication are significantly more likely to land in spam folders or be rejected by receiving servers — especially for cold outreach at scale. We strongly recommend setting up all three records before launching campaigns.
              </p>
            </div>
          </div>
        </section>

        {/* What each record does */}
        <section className="mb-10" id="what-each-record-does">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Each Record Does
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Each of the three authentication records plays a distinct role in protecting your domain and improving email deliverability.
          </p>
          <div className="space-y-4">
            {authRecords.map((rec) => (
              <div key={rec.acronym}
                className={`rounded-xl overflow-hidden border ${rec.color}`}>
                {/* Header */}
                <div className={`flex items-center gap-4 px-5 py-3 border-b ${rec.color} ${rec.headerBg}`}>
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                    bg-white/60 dark:bg-slate-800/60">
                    {rec.icon}
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${rec.badgeColor}`}>
                      {rec.acronym}
                    </span>
                    <h3 className={`font-semibold text-sm ${rec.textColor}`}>{rec.fullName}</h3>
                  </div>
                </div>
                {/* Body */}
                <div className="px-5 py-4 space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">
                      What it does
                    </p>
                    <p className={`text-xs leading-relaxed ${rec.textColor} opacity-90`}>{rec.what}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">
                      Why it matters
                    </p>
                    <p className={`text-xs leading-relaxed ${rec.textColor} opacity-90`}>{rec.why}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">
                      Example DNS value
                    </p>
                    <code className={`block text-xs font-mono px-3 py-2 rounded-lg leading-relaxed ${rec.codeColor}`}>
                      {rec.example}
                    </code>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* DNS records reference table */}
        <section className="mb-10" id="dns-records">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            DNS Records Reference — Google Workspace
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Add these three TXT records to your domain's DNS
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {dnsRecordTypes.map((row, i) => (
                <div key={row.record}
                  className={`px-5 py-4 space-y-2
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded
                      ${row.record === "SPF"   ? "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" :
                        row.record === "DKIM"  ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300" :
                        "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300"}`}>
                      {row.record}
                    </span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded
                      bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      Type: {row.type}
                    </span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded
                      bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      Host: {row.host}
                    </span>
                  </div>
                  <code className="block text-xs font-mono px-3 py-2 rounded-lg leading-relaxed
                    bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 break-all">
                    {row.value}
                  </code>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Step by step setup */}
        <section className="mb-10" id="setup-steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Step-by-Step Setup for Google Workspace
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these steps to configure all three authentication records for your Google Workspace domain.
          </p>
          <div className="space-y-4">
            {setupSteps.map((s) => (
              <div key={s.step} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                {/* Header */}
                <div className="flex items-center gap-4 px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                    bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      Step {s.step}
                    </span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{s.title}</h3>
                  </div>
                </div>
                {/* Body */}
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
                  <ol className="space-y-2">
                    {s.instructions.map((inst, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full text-xs font-bold
                          flex items-center justify-center
                          bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                          {i + 1}
                        </span>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{inst}</p>
                      </li>
                    ))}
                  </ol>
                  <div className={`flex items-start gap-2 p-3 rounded-lg border
                    ${s.noteType === "warning"
                      ? "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10"
                      : "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10"
                    }`}>
                    <span className="text-sm flex-shrink-0">
                      {s.noteType === "warning" ? "⚠️" : "💡"}
                    </span>
                    <p className={`text-xs leading-relaxed
                      ${s.noteType === "warning"
                        ? "text-amber-700 dark:text-amber-300"
                        : "text-blue-700 dark:text-blue-300"
                      }`}>
                      {s.note}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Verify in 360airo */}
        <section className="mb-10" id="verify">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Verify Your Setup in 360airo
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-green-200 dark:border-green-500/30">
            <div className="px-5 py-3
              bg-green-50 dark:bg-green-500/10
              border-b border-green-200 dark:border-green-500/30">
              <p className="text-xs font-semibold text-green-700 dark:text-green-300 uppercase tracking-widest">
                ✅ How to Check Authentication Status in 360airo
              </p>
            </div>
            <div className="px-5 py-5 bg-green-50/50 dark:bg-green-500/5 space-y-3">
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                Once you have added all three DNS records and DNS propagation is complete (up to 48 hours), you can verify your authentication status directly inside 360airo:
              </p>
              <ol className="space-y-2">
                {[
                  "Navigate to a campaign in your 360airo dashboard.",
                  "Open the Spam Test Results for that campaign.",
                  "Check the SPF, DKIM, and DMARC status indicators — each should show a green pass status.",
                  "If any record shows a fail, re-check your DNS configuration and allow more time for propagation.",
                ].map((inst, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full text-xs font-bold
                      flex items-center justify-center
                      bg-green-200 dark:bg-green-500/30 text-green-700 dark:text-green-300">
                      {i + 1}
                    </span>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{inst}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Support CTA */}
        <section className="mb-10" id="support">
          <div className="flex items-start gap-4 p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <span className="text-2xl flex-shrink-0">🤝</span>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                Need Help Setting This Up?
              </p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-3">
                If you run into any issues configuring SPF, DKIM, or DMARC for your Google Workspace account — or if your DNS propagation is taking longer than expected — the 360airo support team is here to help. Reach out via the in-app chat or email us directly.
              </p>
              <Link href="/support"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all
                  bg-slate-900 dark:bg-white
                  text-white dark:text-slate-900
                  hover:bg-slate-700 dark:hover:bg-slate-100">
                Contact Support
                <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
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
            { href: "#why-it-matters",         label: "Why It Matters" },
            { href: "#what-each-record-does",  label: "SPF / DKIM / DMARC Explained" },
            { href: "#dns-records",            label: "DNS Records Reference" },
            { href: "#setup-steps",            label: "Step-by-Step Setup" },
            { href: "#verify",                 label: "✅ Verify in 360airo" },
            { href: "#support",                label: "Need Help?" },
         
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