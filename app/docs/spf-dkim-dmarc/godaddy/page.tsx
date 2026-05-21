import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const spfSteps = [
  {
    num: 1,
    title: "Sign in to GoDaddy",
    desc: "Log in to your GoDaddy account at godaddy.com using your credentials.",
  },
  {
    num: 2,
    title: "Choose Your Domain",
    desc: "Navigate to My Products → Domains and select the specific domain you want to configure to open the Domain Settings page.",
  },
  {
    num: 3,
    title: "Open DNS Records",
    desc: "Select the DNS option from the domain settings menu to view your existing DNS records.",
  },
  {
    num: 4,
    title: "Add a New TXT Record",
    desc: 'Click on "Add New Record" and select TXT from the Type dropdown menu.',
  },
  {
    num: 5,
    title: "Enter SPF Record Value",
    desc: "Set the hostname to @ and the value to the SPF record for your email provider.",
    code: "v=spf1 include:spf.protection.outlook.com -all",
    note: "This example is for Office 365. For Google Workspace use: v=spf1 include:_spf.google.com ~all",
    noteType: "info",
  },
];

const dkimSteps = [
  {
    num: 1,
    title: "Log in to GoDaddy",
    desc: "Sign in to your GoDaddy account at godaddy.com.",
  },
  {
    num: 2,
    title: "Navigate to DNS for Your Domain",
    desc: 'In GoDaddy\'s "My Products" section, locate the domain you want to configure and click the DNS button next to it.',
  },
  {
    num: 3,
    title: "Add the First CNAME Record",
    desc: "Create a CNAME record with the following details:",
    records: [
      { label: "Type",       value: "CNAME" },
      { label: "Hostname",   value: "s1._domainkey" },
      { label: "Points to",  value: "selector1-[yourdomain]-com._domainkey.[yourdomain].onmicrosoft.com" },
      { label: "TTL",        value: "1 hour (3600)" },
    ],
  },
  {
    num: 4,
    title: "Add the Second CNAME Record",
    desc: "Create a second CNAME record with the following details:",
    records: [
      { label: "Type",       value: "CNAME" },
      { label: "Hostname",   value: "s2._domainkey" },
      { label: "Points to",  value: "selector2-[yourdomain]-com._domainkey.[yourdomain].onmicrosoft.com" },
      { label: "TTL",        value: "1 hour (3600)" },
    ],
  },
  {
    num: 5,
    title: "Save and Wait for Propagation",
    desc: "Once you have saved both CNAME records, wait 24–48 hours for DNS propagation to complete before verifying DKIM authentication.",
    note: "Replace [yourdomain] with your actual domain name — e.g. yourdomain-com._domainkey.yourdomain.onmicrosoft.com",
    noteType: "warning",
  },
];

const dmarcSteps = [
  {
    num: 1,
    title: "Sign in to GoDaddy",
    desc: "Log in to your GoDaddy account at godaddy.com.",
  },
  {
    num: 2,
    title: "Choose Your Domain",
    desc: 'Select your domain under the "Domain Name" field in the My Products section.',
  },
  {
    num: 3,
    title: "Navigate to DNS",
    desc: 'Navigate to the section labelled "DNS" under your domain name.',
  },
  {
    num: 4,
    title: "Add a New TXT Record",
    desc: 'Click "Add New Record" and enter the following details:',
    records: [
      { label: "Type",        value: "TXT" },
      { label: "Host Record", value: "_dmarc" },
      { label: "TXT Value",   value: "v=DMARC1; p=none" },
    ],
    note: "Starting with p=none puts DMARC in monitor-only mode — no emails are rejected or quarantined. Review your DMARC reports before moving to p=quarantine or p=reject.",
    noteType: "info",
  },
];



// ─── Shared step renderer ─────────────────────────────────────────────────────

function StepCard({ s }: { s: any }) {
  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
      {/* Header */}
      <div className="flex items-center gap-4 px-5 py-3
        bg-slate-100 dark:bg-slate-800/60
        border-b border-slate-200 dark:border-slate-700/60">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center
          text-xs font-mono font-bold flex-shrink-0
          bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
          {String(s.num).padStart(2, "0")}
        </div>
        <h4 className="font-semibold text-sm text-slate-900 dark:text-white">{s.title}</h4>
      </div>
      {/* Body */}
      <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>

        {/* Inline record table */}
        {s.records && (
          <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {s.records.map((r: any, i: number) => (
              <div key={r.label}
                className={`flex items-start gap-3 px-4 py-2
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < s.records.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 w-24 flex-shrink-0 pt-0.5">
                  {r.label}
                </span>
                <code className="text-xs font-mono text-slate-700 dark:text-slate-300 break-all">
                  {r.value}
                </code>
              </div>
            ))}
          </div>
        )}

        {/* Code block */}
        {s.code && (
          <code className="block text-xs font-mono px-3 py-2 rounded-lg
            bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {s.code}
          </code>
        )}

        {/* Note */}
        {s.note && (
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
        )}
      </div>
    </div>
  );
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function SpfDkimDmarcGoDaddyPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-accounts" className="hover:text-blue-500 dark:hover:text-blue-400">Email Accounts</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">SPF, DKIM, DMARC — GoDaddy</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200
            dark:from-slate-800 dark:to-slate-700 text-2xl">
            🌐
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            SPF, DKIM, DMARC — Domain Hosted on GoDaddy
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Configure SPF, DKIM, and DMARC records on GoDaddy for better cold email deliverability. Follow this step-by-step DNS setup guide to authenticate your domain and keep your 360airo emails out of the spam folder.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Intro */}
        <section className="mb-8" id="intro">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            If your domain is registered and managed through GoDaddy, you can add SPF, DKIM, and DMARC authentication records directly from the GoDaddy DNS management panel. This guide walks you through all three setups — one section at a time.
          </p>

          {/* Quick reference badges */}
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              { label: "SPF", desc: "1 TXT record", color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { label: "DKIM", desc: "2 CNAME records", color: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
              { label: "DMARC", desc: "1 TXT record", color: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-500/30" },
            ].map((b) => (
              <div key={b.label}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${b.color}`}>
                <span className="font-bold">{b.label}</span>
                <span className="opacity-70">—</span>
                <span>{b.desc}</span>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-lg flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              DNS changes can take up to <strong>24–48 hours</strong> to propagate globally. Plan your setup in advance and verify the records in 360airo's Spam Test Results once propagation is complete.
            </p>
          </div>
        </section>

        {/* SPF Section */}
        <section className="mb-10" id="spf">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2 py-1 rounded text-xs font-mono font-bold
              bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
              SPF
            </span>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              How to Add SPF on GoDaddy
            </h2>
          </div>
          <div className="space-y-3">
            {spfSteps.map((s) => <StepCard key={s.num} s={s} />)}
          </div>
        </section>

        {/* DKIM Section */}
        <section className="mb-10" id="dkim">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2 py-1 rounded text-xs font-mono font-bold
              bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
              DKIM
            </span>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              How to Add DKIM on GoDaddy
            </h2>
          </div>
          <div className="space-y-3">
            {dkimSteps.map((s) => <StepCard key={s.num} s={s} />)}
          </div>
        </section>

        {/* DMARC Section */}
        <section className="mb-10" id="dmarc">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2 py-1 rounded text-xs font-mono font-bold
              bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
              DMARC
            </span>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              How to Add DMARC on GoDaddy
            </h2>
          </div>
          <div className="space-y-3">
            {dmarcSteps.map((s) => <StepCard key={s.num} s={s} />)}
          </div>
        </section>

        {/* All records at a glance */}
        <section className="mb-10" id="records-summary">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            All Records at a Glance
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                GoDaddy DNS — Complete Record Reference
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {[
                {
                  record: "SPF",
                  type: "TXT",
                  host: "@",
                  value: "v=spf1 include:spf.protection.outlook.com -all",
                  badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                },
                {
                  record: "DKIM (1)",
                  type: "CNAME",
                  host: "s1._domainkey",
                  value: "selector1-[yourdomain]-com._domainkey.[yourdomain].onmicrosoft.com",
                  badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
                },
                {
                  record: "DKIM (2)",
                  type: "CNAME",
                  host: "s2._domainkey",
                  value: "selector2-[yourdomain]-com._domainkey.[yourdomain].onmicrosoft.com",
                  badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
                },
                {
                  record: "DMARC",
                  type: "TXT",
                  host: "_dmarc",
                  value: "v=DMARC1; p=none",
                  badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
                },
              ].map((row, i) => (
                <div key={row.record}
                  className={`px-5 py-4 space-y-1.5
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${row.badge}`}>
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
                  <code className="block text-xs font-mono px-3 py-2 rounded-lg
                    bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 break-all">
                    {row.value}
                  </code>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Verify in 360airo */}
        <section className="mb-10" id="verify">
          <div className="rounded-xl overflow-hidden
            border border-green-200 dark:border-green-500/30">
            <div className="px-5 py-3
              bg-green-50 dark:bg-green-500/10
              border-b border-green-200 dark:border-green-500/30">
              <p className="text-xs font-semibold text-green-700 dark:text-green-300 uppercase tracking-widest">
                ✅ Verify Your Setup in 360airo
              </p>
            </div>
            <div className="px-5 py-5 bg-green-50/50 dark:bg-green-500/5 space-y-2">
              {[
                "Allow 24–48 hours for DNS propagation after saving all records.",
                "Open any campaign in your 360airo dashboard.",
                "Navigate to Spam Test Results for that campaign.",
                "Check that SPF, DKIM, and DMARC each show a green pass status.",
                "If any record fails, re-check the values in your GoDaddy DNS panel.",
              ].map((inst, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full text-xs font-bold
                    flex items-center justify-center
                    bg-green-200 dark:bg-green-500/30 text-green-700 dark:text-green-300">
                    {i + 1}
                  </span>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{inst}</p>
                </div>
              ))}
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
                Need Help?
              </p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-3">
                If you run into any issues configuring SPF, DKIM, or DMARC on GoDaddy — or if your records aren't passing verification after 48 hours — reach out to the 360airo support team via in-app chat or email.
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
            { href: "#spf",             label: "📋 SPF Setup (5 steps)" },
            { href: "#dkim",            label: "🔑 DKIM Setup (5 steps)" },
            { href: "#dmarc",           label: "🛡️ DMARC Setup (4 steps)" },
            { href: "#records-summary", label: "All Records at a Glance" },
            { href: "#verify",          label: "✅ Verify in 360airo" },
            { href: "#support",         label: "Need Help?" },
      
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