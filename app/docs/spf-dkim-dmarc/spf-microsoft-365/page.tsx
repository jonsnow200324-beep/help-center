import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const setupSteps = [
  {
    num: 1,
    icon: "🔐",
    title: "Log in to Your DNS Manager",
    desc: "Sign in to your domain registrar's website — such as GoDaddy, Namecheap, Cloudflare, or any other DNS provider. Locate the domain you want to configure.",
    providers: [
      { label: "GoDaddy",   href: "/docs/email-accounts/spf-dkim-dmarc-godaddy" },
      { label: "Namecheap", href: "/docs/email-accounts/spf-dkim-dmarc-namecheap" },
      { label: "HostGator", href: "/docs/email-accounts/spf-dkim-dmarc-hostgator" },
    ],
  },
  {
    num: 2,
    icon: "🌐",
    title: "Access DNS Settings",
    desc: 'Select your domain and click "Manage DNS" or "Manage" to open the DNS records panel. Look for the section where you can add or edit DNS records.',
  },
  {
    num: 3,
    icon: "📋",
    title: "Create a TXT Record for SPF",
    desc: "Click Add and select TXT as the record type. Fill in the following fields:",
    fields: [
      { label: "Type",     value: "TXT" },
      { label: "Hostname", value: "@" },
      { label: "Value",    value: "v=spf1 include:spf.protection.outlook.com -all" },
    ],
    note: "If you already have an existing SPF record (a TXT record starting with v=spf1), do not create a second one — edit the existing record and add include:spf.protection.outlook.com into it.",
    noteType: "warning" as const,
  },
  {
    num: 4,
    icon: "⏱️",
    title: "Save and Wait for DNS Propagation",
    desc: "Save the record. DNS changes typically take 30 minutes to 48 hours to propagate globally.",
    checks: [
      "In 360airo, go to Settings → Domain Health → Spam Test Report to check if SPF is configured correctly.",
      "Alternatively, go to Settings → Email Accounts → Health Checks (next to the respective email address) to run a live check.",
    ],
    note: "If the check shows SPF as passing within minutes, propagation was fast for your registrar. If it still shows an error after 48 hours, follow the Fix SPF Errors steps below.",
    noteType: "info" as const,
  },
];

const fixSteps = [
  {
    num: 1,
    icon: "🔍",
    title: "Check the Spam Test Report",
    desc: "In 360airo, navigate to Settings → Domain Health → Spam Test Report. Expand the report to view the SPF error details. You will see two values:",
    bullets: [
      "Current SPF record — what is currently set in your DNS.",
      "Recommended SPF record — the correct value 360airo recommends you use.",
    ],
  },
  {
    num: 2,
    icon: "📋",
    title: "Copy the Recommended Value",
    desc: "Copy the full Recommended SPF record value shown in the 360airo Spam Test Report. This is the exact string you need to paste into your DNS.",
    note: "Always use the Recommended SPF record from 360airo's report — it accounts for your current configuration and merges all required includes correctly.",
    noteType: "info" as const,
  },
  {
    num: 3,
    icon: "✏️",
    title: "Edit the TXT Record in Your DNS",
    desc: "Return to your domain registrar's DNS management page. Find the existing TXT record containing your current SPF value. Edit it and replace the value with the Recommended SPF record you copied. Save the changes.",
    note: "Do not delete the existing SPF record and create a new one — always edit the existing record in place to avoid duplicate SPF entries.",
    noteType: "warning" as const,
  },
  {
    num: 4,
    icon: "✅",
    title: "Wait and Verify",
    desc: "Allow 30 minutes to 48 hours for the updated record to propagate. Then run another Spam Test Report or Email Health Check in 360airo to confirm the SPF error is resolved.",
  },
];

const faqs = [
  {
    q: "How long does it take for SPF changes to work?",
    a: "DNS changes usually take 30 minutes to 48 hours to propagate. Check the Spam Test Report in 360airo or run an Email Health Check after this period to confirm the record is active.",
  },
  {
    q: "What if the SPF error persists after updating the TXT record?",
    a: "Verify the TXT record for typos or incorrect formatting. Ensure you used the exact Recommended SPF record from 360airo's Spam Test Report. If the issue continues, contact your domain registrar's support or reach out to the 360airo support team.",
  },
  {
    q: "Can I set up SPF for multiple domains?",
    a: "Yes. Add a TXT record with the SPF value for each domain separately in your DNS manager. Each domain requires its own SPF record.",
  },
  {
    q: "Why does SPF matter for my cold email campaigns?",
    a: "SPF confirms that your domain is authorised to send emails from the specified mail servers. Without it, receiving mail servers cannot verify your identity — increasing the risk that your 360airo campaign emails are flagged as spam or rejected entirely.",
  },
  {
    q: "What happens if I remove the SPF record?",
    a: "Without an SPF record, email providers may flag your emails as spam or unauthenticated, significantly lowering your campaign deliverability. Only remove it if you stop sending emails from that domain entirely.",
  },
];



// ─── Types ────────────────────────────────────────────────────────────────────

type NoteType = "info" | "warning";

type SetupStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  path?: string[];
  providers?: { label: string; href: string }[];
  fields?: { label: string; value: string }[];
  checks?: string[];
  bullets?: string[];
  note?: string;
  noteType?: NoteType;
};

// ─── StepCard ─────────────────────────────────────────────────────────────────

function StepCard({
  s,
  accent = "blue",
}: {
  s: SetupStep;
  accent?: "blue" | "orange";
}) {
  const badgeClass =
    accent === "orange"
      ? "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300"
      : "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300";

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
      {/* Header */}
      <div
        className="flex items-center gap-4 px-5 py-3
        bg-slate-100 dark:bg-slate-800/60
        border-b border-slate-200 dark:border-slate-700/60"
      >
        <div
          className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0 ${badgeClass}`}
        >
          {s.icon}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
            Step {String(s.num).padStart(2, "0")}
          </span>
          <h4 className="font-semibold text-sm text-slate-900 dark:text-white">
            {s.title}
          </h4>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {s.desc}
        </p>

        {/* Provider quick links */}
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
                    hover:border-blue-400/50 dark:hover:border-blue-500/40
                    hover:text-blue-700 dark:hover:text-blue-300
                    transition-all"
                >
                  {p.label}
                  <ChevronRight className="w-3 h-3" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Field table */}
        {s.fields && (
          <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {s.fields.map((f, i) => (
              <div
                key={f.label}
                className={`flex items-start gap-4 px-4 py-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < s.fields!.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
              >
                <span className="text-xs font-semibold w-20 flex-shrink-0 pt-0.5 text-blue-600 dark:text-blue-400">
                  {f.label}
                </span>
                <code className="text-xs font-mono text-slate-700 dark:text-slate-300 break-all">
                  {f.value}
                </code>
              </div>
            ))}
          </div>
        )}

        {/* Bullet checks */}
        {s.checks && (
          <div className="space-y-2">
            {s.checks.map((c, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="flex-shrink-0 mt-0.5 w-4 h-4 rounded-full text-xs font-bold
                  flex items-center justify-center
                  bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                  {i + 1}
                </span>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{c}</p>
              </div>
            ))}
          </div>
        )}

        {/* Bullets */}
        {s.bullets && (
          <ul className="space-y-1.5">
            {s.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="flex-shrink-0 mt-1 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500" />
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{b}</p>
              </li>
            ))}
          </ul>
        )}

        {/* Note */}
        {s.note && (
          <div
            className={`flex items-start gap-2 p-3 rounded-lg border
            ${
              s.noteType === "warning"
                ? "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10"
                : "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10"
            }`}
          >
            <span className="text-sm flex-shrink-0">
              {s.noteType === "warning" ? "⚠️" : "💡"}
            </span>
            <p
              className={`text-xs leading-relaxed
              ${
                s.noteType === "warning"
                  ? "text-amber-700 dark:text-amber-300"
                  : "text-blue-700 dark:text-blue-300"
              }`}
            >
              {s.note}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Page component ───────────────────────────────────────────────────────────

export default function SpfMicrosoft365Page() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-accounts" className="hover:text-blue-500 dark:hover:text-blue-400">Email Accounts</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">SPF Setup — Microsoft 365</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200
            dark:from-slate-800 dark:to-slate-700 text-2xl">
            📋
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Setting Up SPF for Microsoft 365 Accounts
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Configure SPF records for your Microsoft 365 domain to improve email deliverability and avoid spam folders in your 360airo cold email campaigns.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is this feature */}
        <section className="mb-8" id="what-is-spf">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What Is This Feature?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            Adding an SPF (Sender Policy Framework) record to your Microsoft 365 domain verifies that your emails are sent from an authorised server — improving deliverability for cold email campaigns in 360airo and ensuring your emails reach inboxes instead of spam folders.
          </p>

          {/* How it works */}
          <div className="rounded-xl overflow-hidden border border-blue-200 dark:border-blue-500/30 mb-5">
            <div className="px-5 py-3 bg-blue-50 dark:bg-blue-500/10
              border-b border-blue-200 dark:border-blue-500/30">
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-300 uppercase tracking-widest">
                ⚙️ How It Works
              </p>
            </div>
            <div className="px-5 py-4 bg-blue-50/40 dark:bg-blue-500/5 space-y-2">
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                You create or update a TXT record in your domain's DNS settings to include Microsoft 365's SPF configuration value — <code className="font-mono text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-500/20 px-1 py-0.5 rounded">v=spf1 include:spf.protection.outlook.com -all</code>. This tells receiving mail servers that Microsoft 365 is authorised to send email on behalf of your domain.
              </p>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                If 360airo's Spam Test Report shows an SPF error, follow the Fix SPF Errors steps below to identify and apply the correct recommended value.
              </p>
            </div>
          </div>

          {/* Benefit cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: "📥", title: "Inbox Placement",     desc: "SPF-authenticated emails are far less likely to be flagged as spam by receiving mail servers." },
              { icon: "🛡️", title: "Domain Authority",    desc: "Confirms your domain is authorised to send via Microsoft 365, preventing spoofing and phishing flags." },
              { icon: "📊", title: "Campaign Performance", desc: "Better deliverability directly translates to higher open rates and response rates in 360airo campaigns." },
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
        </section>

        {/* SPF Record reference */}
        <section className="mb-8" id="spf-record">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">
              Microsoft 365 SPF TXT Record
            </p>
            <div className="space-y-2">
              {[
                { label: "Type",     value: "TXT" },
                { label: "Hostname", value: "@" },
                { label: "Value",    value: "v=spf1 include:spf.protection.outlook.com -all" },
              ].map((f, i) => (
                <div key={f.label} className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 w-20 flex-shrink-0">
                    {f.label}
                  </span>
                  <code className="text-xs font-mono px-3 py-1.5 rounded-lg
                    bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {f.value}
                  </code>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Setup steps */}
        <section className="mb-10" id="setup-steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Set Up SPF for Microsoft 365
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these four steps to add the Microsoft 365 SPF record to your domain.
          </p>
          <div className="space-y-3">
            {setupSteps.map((s) => (
              <StepCard key={`setup-${s.num}`} s={s} accent="blue" />
            ))}
          </div>
        </section>

        {/* Fix SPF errors */}
        <section className="mb-10" id="fix-errors">
          <div className="flex items-center gap-3 mb-2">
            <span className="px-2 py-1 rounded text-xs font-mono font-bold
              bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300">
              Fix
            </span>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Fix SPF Errors in 360airo
            </h2>
          </div>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            If the Spam Test Report in 360airo indicates an SPF error, follow these steps to diagnose and resolve it.
          </p>

          {/* Where to find it */}
          <div className="mb-4 p-4 rounded-xl
            border border-orange-200 dark:border-orange-500/30
            bg-orange-50 dark:bg-orange-500/10">
            <p className="text-xs font-semibold text-orange-700 dark:text-orange-300 mb-2">
              Where to find SPF errors in 360airo:
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { path: "Settings → Domain Health → Spam Test Report", desc: "Full domain health overview" },
                { path: "Settings → Email Accounts → Health Checks", desc: "Per-account live check" },
              ].map((item) => (
                <div key={item.path}
                  className="flex items-start gap-2 px-3 py-2 rounded-lg
                    border border-orange-200 dark:border-orange-500/30
                    bg-white dark:bg-slate-800/40 flex-1 min-w-[200px]">
                  <code className="text-xs font-mono text-orange-700 dark:text-orange-300 flex-1">{item.path}</code>
                  <span className="text-xs text-slate-400 dark:text-slate-500 flex-shrink-0 ml-2">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {fixSteps.map((s) => (
              <StepCard key={`fix-${s.num}`} s={s} accent="orange" />
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10" id="faq">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((item) => (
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

        {/* Support CTA */}
        <section className="mb-10" id="support">
          <div className="flex items-start gap-4 p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <span className="text-2xl flex-shrink-0">🤝</span>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Need Help?</p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-3">
                If your SPF record is not passing verification after 48 hours, or if you are seeing persistent SPF errors in 360airo's Spam Test Report, reach out to the 360airo support team via in-app chat or email.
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
            { href: "#what-is-spf",   label: "What Is This Feature?" },
            { href: "#spf-record",    label: "SPF Record Reference" },
            { href: "#setup-steps",   label: "📋 Set Up SPF (4 steps)" },
            { href: "#fix-errors",    label: "🔧 Fix SPF Errors (4 steps)" },
            { href: "#faq",           label: "FAQ" },
            { href: "#support",       label: "Need Help?" },
         
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400"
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