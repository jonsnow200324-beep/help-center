import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const validationChecks = [
  {
    icon: "📋",
    label: "Email Format Validation",
    badge: "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300",
    desc: "Checks that the email address is correctly structured — valid characters, proper domain syntax, and no obvious formatting errors (e.g. missing @ symbol, double dots).",
  },
  {
    icon: "🌐",
    label: "MX Record Lookup",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    desc: "Queries the DNS records of the prospect's domain to verify that the domain has valid Mail Exchange (MX) records and is actually capable of receiving email.",
  },
  {
    icon: "🔌",
    label: "SMTP Check",
    badge: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
    desc: "Connects to the recipient's mail server at the SMTP level to verify whether the specific email address exists and is able to receive messages — without actually sending an email.",
  },
];

const validationResults = [
  {
    status: "Valid",
    icon: "✅",
    badge: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
    dot: "bg-green-400",
    desc: "The email address passed all validation checks. 360airo will proceed to send the scheduled email to this prospect.",
  },
  {
    status: "Invalid",
    icon: "❌",
    badge: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300",
    dot: "bg-red-400",
    desc: "The email address failed one or more checks and is likely non-existent or unreachable. 360airo will skip sending to protect your sender reputation.",
  },
  {
    status: "Catch-All",
    icon: "⚠️",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    dot: "bg-amber-400",
    desc: "The domain accepts all emails regardless of whether the specific address exists. 360airo cannot verify these with certainty — you can choose to send or skip.",
  },
  {
    status: "Unknown",
    icon: "❓",
    badge: "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-400",
    dot: "bg-slate-400",
    desc: "The validation result is inconclusive — typically caused by ESP restrictions (Gmail, Outlook) that block SMTP probing. The address may be valid or invalid.",
  },
];

const limitations = [
  {
    icon: "📧",
    title: "Generic Consumer Domains",
    desc: "Email providers like Gmail, Outlook, Yahoo, and Hotmail deliberately block SMTP-level verification probes. Addresses on these domains will return Unknown status regardless of whether they exist.",
  },
  {
    icon: "🏢",
    title: "Catch-All Corporate Domains",
    desc: "Many corporate domains configure their mail servers to accept all incoming email (catch-all) — making it impossible to confirm whether a specific address exists within that domain.",
  },
  {
    icon: "🔒",
    title: "Security-Hardened Mail Servers",
    desc: "Some organisations run mail servers that are specifically configured to reject or silently ignore SMTP verification probes as a security measure.",
  },
];

const benefits = [
  {
    icon: "📉",
    metric: "↓ Bounce Rate",
    desc: "Catches up to 80% of invalid emails before sending — dramatically reducing hard bounces that damage your domain reputation.",
    color: "border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-300",
  },
  {
    icon: "🛡️",
    metric: "↑ Sender Reputation",
    desc: "Fewer bounces means ESPs like Gmail and Outlook see your domain as a clean, trustworthy sender — protecting long-term deliverability.",
    color: "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300",
  },
  {
    icon: "📬",
    metric: "↑ Inbox Placement",
    desc: "A healthier bounce rate contributes to better inbox placement rates across all your campaigns — more emails land in primary inboxes, not spam.",
    color: "border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-300",
  },
  {
    icon: "📈",
    metric: "↑ Open Rates",
    desc: "Emails that reach real, verified inboxes have a significantly higher chance of being opened — improving your overall campaign performance metrics.",
    color: "border-purple-200 dark:border-purple-500/30 bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300",
  },
];



// ─── Component ───────────────────────────────────────────────────────────────

export default function EmailValidationAgentPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-accounts" className="hover:text-blue-500 dark:hover:text-blue-400">Email Accounts</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Email Validation Agent</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Email Validation Agent
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          360airo automatically validates every prospect's email address before the first email is sent — reducing bounce rates, protecting your sender reputation, and improving inbox placement across all your campaigns.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is email validation */}
        <section className="mb-10" id="what-is-validation">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What is Email Validation?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Before 360airo sends the very first email to any prospect in your campaign, it automatically runs the prospect's email address through a multi-step validation pipeline. This pipeline checks email format, DNS/MX records, and performs live SMTP-level verification — catching invalid or non-existent addresses before they can damage your sender reputation with a bounce.
          </p>
        </section>

        {/* Free badge */}
        <section className="mb-10" id="is-it-free">
          <div className="p-5 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">🎁</span>
              <h3 className="font-semibold text-sm text-green-700 dark:text-green-200">
                Completely Free — Included on All Plans
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-green-700 dark:text-green-200">
              Email validation is built into every 360airo plan at no additional cost. Our goal is to make it seamless for you to follow deliverability best practices without needing to pay for a third-party verification service.
            </p>
          </div>
        </section>

        {/* Validation checks */}
        <section className="mb-10" id="validation-checks">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What the Validation Agent Checks
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo's validation pipeline runs three checks on every prospect email address — in sequence — before any email is dispatched.
          </p>

          {/* Pipeline visual */}
          <div className="p-5 rounded-xl mb-5
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs font-semibold uppercase tracking-widest mb-4
              text-slate-400 dark:text-slate-500">
              Validation Pipeline
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                { icon: "📋", label: "Format Check" },
                { icon: "🌐", label: "MX Lookup" },
                { icon: "🔌", label: "SMTP Check" },
                { icon: "✅", label: "Result" },
              ].map((step, i, arr) => (
                <span key={step.label} className="flex items-center gap-2">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xl">{step.icon}</span>
                    <span className="text-xs text-center text-slate-500 dark:text-slate-400">
                      {step.label}
                    </span>
                  </div>
                  {i < arr.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 flex-shrink-0 mb-4" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {validationChecks.map((check, i) => (
              <div key={check.label} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-3 px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                    bg-slate-200 dark:bg-slate-700">
                    {check.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{check.label}</h3>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${check.badge}`}>
                      {check.label}
                    </span>
                  </div>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{check.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Validation results */}
        <section className="mb-10" id="validation-results">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Validation Result Statuses
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {validationResults.map((r, i) => (
                <div key={r.status}
                  className={`flex items-start gap-4 px-5 py-4
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                  <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 mt-1 ${r.dot}`} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${r.badge}`}>
                        {r.icon} {r.status}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-10" id="benefits">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Impact on Your Campaign Performance
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo's validation agent typically catches up to <strong className="text-slate-700 dark:text-slate-300">80% of invalid emails</strong> before they can be sent — delivering measurable improvements across your deliverability metrics.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {benefits.map((b) => (
              <div key={b.metric} className={`flex items-start gap-3 p-4 rounded-xl border ${b.color}`}>
                <span className="text-xl flex-shrink-0">{b.icon}</span>
                <div>
                  <p className="text-xs font-bold mb-0.5">{b.metric}</p>
                  <p className="text-xs leading-relaxed opacity-80">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Limitations */}
        <section className="mb-10" id="limitations">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Known Limitations
          </h2>

          <div className="p-5 rounded-xl mb-5
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              📘 Important Note on Accuracy
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              Email verification cannot be fully accurate because email service providers like Gmail, Outlook, and others make it impossible to validate certain sets of email domains — including generic consumer domains and some corporate domains. The accuracy 360airo provides is on par with any third-party email verification service available, as we use all the same industry-standard automated verification steps.
            </p>
          </div>

          <div className="space-y-3">
            {limitations.map((l) => (
              <div key={l.title} className="flex items-start gap-4 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-2xl flex-shrink-0">{l.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{l.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{l.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Third-party parity */}
        <section className="mb-10" id="parity">
          <div className="p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              💡 On Par with Third-Party Verification Services
            </h3>
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              360airo's built-in validation uses the same industry-standard checks (format validation, MX lookup, SMTP verification) that paid third-party services like NeverBounce, ZeroBounce, and Hunter use. You get equivalent accuracy at zero additional cost — directly inside your workflow.
            </p>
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
            { href: "#what-is-validation",  label: "What is Email Validation?" },
            { href: "#is-it-free",          label: "🎁 Completely Free" },
            { href: "#validation-checks",   label: "What Gets Checked" },
            { href: "#validation-results",  label: "Result Statuses" },
            { href: "#benefits",            label: "Campaign Impact" },
            { href: "#limitations",         label: "Known Limitations" },
            { href: "#parity",              label: "💡 vs. Third-Party Tools" },
          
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