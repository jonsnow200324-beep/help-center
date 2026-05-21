import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const steps: Step[] = [
  {
    num: 1,
    icon: "⚙️",
    title: "Navigate to Email Accounts",
    desc: "Go to Settings → Team Settings → Email Accounts. Locate and click on the email address for which you want to set up DKIM.",
    path: ["Settings", "Team Settings", "Email Accounts", "Click Email Address"],
  },
  {
    num: 2,
    icon: "🔑",
    title: 'Click "Configure DKIM Signature"',
    desc: 'Inside the email account settings panel, locate and click the "Configure DKIM Signature" button to open the DKIM configuration section.',
  },
  {
    num: 3,
    icon: "📋",
    title: 'Click "Generate DKIM Record"',
    desc: '360airo will generate a unique DKIM DNS record for your domain. Click "Generate DKIM Record" to reveal your DKIM TXT record name and value — copy both carefully.',
    note: "The generated DKIM record is unique to your domain and email account. Do not share it publicly, and copy the value exactly as shown — any modification will cause DKIM verification to fail.",
    noteType: "warning",
  },
  {
    num: 4,
    icon: "🌐",
    title: "Add the DKIM TXT Record to Your DNS",
    desc: "Follow the instructions provided on screen and add the DKIM TXT record in your domain registrar or hosting provider's DNS settings panel.",
    providers: [
      { label: "GoDaddy",    href: "/docs/email-accounts/spf-dkim-dmarc-godaddy" },
      { label: "Namecheap",  href: "/docs/email-accounts/spf-dkim-dmarc-namecheap" },
      { label: "HostGator",  href: "/docs/email-accounts/spf-dkim-dmarc-hostgator" },
      { label: "Google Workspace", href: "/docs/email-accounts/spf-dkim-dmarc-gsuite" },
    ],
    note: "DNS changes can take up to 24–48 hours to propagate globally. Do not click Verify until propagation is complete.",
    noteType: "info",
  },
  {
    num: 5,
    icon: "✅",
    title: 'Wait, then Click "Check DKIM Record & Save"',
    desc: 'Once you have updated your DNS settings, wait a few hours for propagation to complete. Then return to 360airo and click "Check DKIM Record & Save" to verify and activate DKIM for this account.',
    note: "If verification fails, wait a further few hours and try again — DNS propagation times vary by registrar. If it continues to fail after 48 hours, re-check the TXT record name and value in your DNS panel.",
    noteType: "info",
  },
];



// ─── Types ────────────────────────────────────────────────────────────────────

type Step = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  path?: string[];
  providers?: { label: string; href: string }[];
  note?: string;
  noteType?: "info" | "warning";
};

// ─── StepCard ─────────────────────────────────────────────────────────────────

function StepCard({ s }: { s: Step }) {
  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
      {/* Header */}
      <div className="flex items-center gap-4 px-5 py-3
        bg-slate-100 dark:bg-slate-800/60
        border-b border-slate-200 dark:border-slate-700/60">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
          bg-green-100 dark:bg-green-500/20">
          {s.icon}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold
            text-slate-400 dark:text-slate-600">
            Step {String(s.num).padStart(2, "0")}
          </span>
          <h4 className="font-semibold text-sm text-slate-900 dark:text-white">
            {s.title}
          </h4>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>

        {/* Navigation path */}
        {s.path && (
          <div className="flex flex-wrap items-center gap-1.5">
            {s.path.map((seg, i, arr) => (
              <span key={seg} className="flex items-center gap-1.5">
                <code className={`text-xs font-mono px-2 py-1 rounded
                  ${i === arr.length - 1
                    ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                    : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                  }`}>
                  {seg}
                </code>
                {i < arr.length - 1 && (
                  <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                )}
              </span>
            ))}
          </div>
        )}

        {/* Provider links */}
        {s.providers && (
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
              DNS setup guides by provider:
            </p>
            <div className="flex flex-wrap gap-2">
              {s.providers.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg
                    border border-slate-200 dark:border-slate-700/60
                    bg-white dark:bg-slate-800/40
                    text-slate-600 dark:text-slate-400
                    hover:border-green-400/50 dark:hover:border-green-500/40
                    hover:text-green-700 dark:hover:text-green-300
                    transition-all"
                >
                  {p.label}
                  <ChevronRight className="w-3 h-3" />
                </Link>
              ))}
            </div>
          </div>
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

// ─── Page component ───────────────────────────────────────────────────────────

export default function DkimSetupSmtpPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-accounts" className="hover:text-blue-500 dark:hover:text-blue-400">Email Accounts</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">DKIM Setup in SMTP Account</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200
            dark:from-slate-800 dark:to-slate-700 text-2xl">
            🔑
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            DKIM Setup in SMTP Account
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Set up DKIM authentication for your SMTP email accounts in 360airo. Generate a DKIM record directly from your account settings, add it to your DNS, and verify it — all in five steps.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is DKIM */}
        <section className="mb-8" id="what-is-dkim">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What Is DKIM and Why Does It Matter?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            DKIM (DomainKeys Identified Mail) adds a cryptographic digital signature to every email sent from your domain. Receiving mail servers verify this signature using a public key published in your DNS — confirming that the email genuinely came from your domain and has not been tampered with in transit.
          </p>

          {/* Benefits row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {[
              { icon: "📥", title: "Better Inbox Placement", desc: "DKIM-authenticated emails are significantly less likely to be flagged as spam by receiving mail servers." },
              { icon: "🛡️", title: "Domain Protection",      desc: "Prevents malicious actors from spoofing your domain to send fraudulent emails to your prospects." },
              { icon: "📊", title: "Sender Reputation",      desc: "Builds a positive sending reputation over time, improving deliverability for all 360airo campaigns." },
            ].map((b) => (
              <div key={b.title}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40 space-y-1.5">
                <span className="text-xl">{b.icon}</span>
                <p className="text-xs font-bold text-slate-900 dark:text-white">{b.title}</p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{b.desc}</p>
              </div>
            ))}
          </div>

          {/* Important note */}
          <div className="flex items-start gap-3 p-4 rounded-xl
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-lg flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              You need to set up DKIM separately for each SMTP email account added to 360airo. This guide applies to any SMTP/IMAP-based account — for platform-specific DNS guides (GoDaddy, Namecheap, HostGator, Google Workspace), use the provider links in Step 4 below.
            </p>
          </div>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Set Up DKIM in 360airo
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these five steps to generate, configure, and verify DKIM for any SMTP account connected to 360airo.
          </p>

          {/* Progress indicator */}
          <div className="flex items-center gap-1 mb-6 overflow-x-auto pb-1">
            {steps.map((s, i) => (
              <div key={s.num} className="flex items-center gap-1 flex-shrink-0">
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-full
                  bg-green-100 dark:bg-green-500/20">
                  <span className="text-xs font-mono font-bold text-green-700 dark:text-green-300">
                    {s.num}
                  </span>
                  <span className="text-xs text-green-700 dark:text-green-300 hidden sm:block">
                    {s.icon}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-6 h-px bg-slate-300 dark:bg-slate-600 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>

          <div className="space-y-3">
            {steps.map((s) => (
              <StepCard key={s.num} s={s} />
            ))}
          </div>
        </section>

        {/* Quick reference */}
        <section className="mb-10" id="quick-ref">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Quick Reference — DKIM DNS Record
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                DNS TXT Record — Fields to Add
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {[
                { label: "Record Type", value: "TXT",                                    note: "Always TXT for DKIM" },
                { label: "Host / Name", value: "selector._domainkey.<yourdomain>.com",   note: "Provided by 360airo — copy exactly" },
                { label: "Value",       value: "v=DKIM1; k=rsa; p=<your-public-key>",   note: "Generated by 360airo — do not modify" },
                { label: "TTL",         value: "1 hour (3600)",                           note: "Default is fine" },
              ].map((row, i) => (
                <div
                  key={row.label}
                  className={`flex items-start gap-4 px-5 py-3
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}
                >
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 w-28 flex-shrink-0 pt-0.5">
                    {row.label}
                  </span>
                  <div className="flex-1 space-y-1">
                    <code className="block text-xs font-mono text-slate-700 dark:text-slate-300 break-all">
                      {row.value}
                    </code>
                    <p className="text-xs text-slate-400 dark:text-slate-500 italic">{row.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Troubleshooting */}
        <section className="mb-10" id="troubleshooting">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Troubleshooting DKIM Verification
          </h2>
          <div className="space-y-3">
            {[
              {
                q: "DKIM verification is failing immediately after adding the record.",
                a: "DNS propagation takes time. Wait at least 2–4 hours after adding the record before clicking Check DKIM Record & Save. If you are within the first 48 hours, this is expected behaviour.",
              },
              {
                q: "DKIM is still failing after 48 hours.",
                a: "Re-check the TXT record in your DNS panel — confirm the Host/Name and Value fields match exactly what 360airo generated. Even a single missing character in the public key will cause failure. Try re-generating the DKIM record in 360airo and re-adding it to your DNS.",
              },
              {
                q: "I set up DKIM but my emails are still going to spam.",
                a: "DKIM is one layer of authentication — also ensure SPF and DMARC are configured for your domain. Additionally check your email content, sending volume, and IP reputation. Use 360airo's Spam Test Results to get a full deliverability assessment.",
              },
              {
                q: "Do I need to set up DKIM again if I add a new SMTP account?",
                a: "Yes. DKIM must be configured individually for each SMTP email account you add to 360airo. Repeat these five steps for every new account.",
              },
            ].map((item) => (
              <div key={item.q}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
                <div className="px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    ❓ {item.q}
                  </p>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Verify panel */}
        <section className="mb-10" id="verify">
          <div className="rounded-xl overflow-hidden
            border border-green-200 dark:border-green-500/30">
            <div className="px-5 py-3
              bg-green-50 dark:bg-green-500/10
              border-b border-green-200 dark:border-green-500/30">
              <p className="text-xs font-semibold text-green-700 dark:text-green-300 uppercase tracking-widest">
                ✅ Check DKIM Status in 360airo
              </p>
            </div>
            <div className="px-5 py-5 bg-green-50/50 dark:bg-green-500/5 space-y-2">
              {[
                "Add the DKIM TXT record to your DNS panel and save.",
                "Wait 2–48 hours for DNS propagation to complete.",
                "Return to Settings → Team Settings → Email Accounts → click your email address.",
                'Click "Check DKIM Record & Save" — 360airo will verify the record live.',
                "A green success indicator confirms DKIM is active for this account.",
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
              <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Need Help?</p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-3">
                If you are having trouble generating or verifying a DKIM record for your SMTP account — or if verification keeps failing after 48 hours — reach out to the 360airo support team via in-app chat or email.
              </p>
              <Link href="/support"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all
                  bg-slate-900 dark:bg-white text-white dark:text-slate-900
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
            { href: "#what-is-dkim",    label: "What Is DKIM?" },
            { href: "#steps",           label: "🔑 Setup Steps (1–5)" },
            { href: "#quick-ref",       label: "DNS Record Reference" },
            { href: "#troubleshooting", label: "Troubleshooting" },
            { href: "#verify",          label: "✅ Verify in 360airo" },
            { href: "#support",         label: "Need Help?" },
         
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-green-600 dark:hover:text-green-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}