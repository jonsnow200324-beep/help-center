import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const forceSteps = [
  {
    step: "01",
    icon: "📂",
    title: "Open Your Campaign",
    items: [
      "Navigate to Campaigns in 360airo.",
      "Open the campaign that contains the prospect with the invalid-marked email.",
    ],
  },
  {
    step: "02",
    icon: "⚠️",
    title: "Go to the Errors Tab",
    items: [
      "Inside the campaign, click on the Errors tab.",
      "This tab lists all prospects whose emails were flagged during the validation step.",
    ],
  },
  {
    step: "03",
    icon: "❌",
    title: "Select Invalid Emails",
    items: [
      "Under the Errors tab, click on Invalid Emails.",
      "You will see a list of all prospects whose email addresses were marked as invalid by 360airo's validation agent.",
    ],
  },
  {
    step: "04",
    icon: "🔍",
    title: "Find the Specific Email",
    items: [
      "Locate the specific prospect whose email you want to force send to.",
      "Confirm you are 100% certain the email address is genuinely valid before proceeding.",
    ],
  },
  {
    step: "05",
    icon: "✅",
    title: "Click Mark As Valid And Force Send",
    items: [
      "Click the Mark As Valid And Force Send button next to the prospect's email.",
      "360airo will mark the email as valid and include it in the sending queue.",
      "The campaign will proceed to send emails to this address as scheduled.",
    ],
  },
];

const restrictions = [
  {
    icon: "🔢",
    title: "5 Force Sends Per 24 Hours",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    desc: "You can force send to a maximum of 5 invalid-marked email addresses every 24 hours across all campaigns. This limit is enforced to prevent abuse and protect your sender reputation.",
    type: "warning",
  },
  {
    icon: "🚫",
    title: "Hard Bounced Emails Cannot Be Force Sent",
    badge: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300",
    desc: "If a prospect's email address has previously resulted in a hard bounce, the force send option is permanently disabled for that address. Hard bounces indicate a definitively non-existent or unreachable address.",
    type: "danger",
  },
];

const whenToUse = [
  {
    icon: "✅",
    label: "Safe to force send",
    examples: [
      "You personally know the prospect and have received emails from this address before.",
      "The address was marked Unknown due to Gmail/Outlook SMTP blocking — not because it's invalid.",
      "A colleague or the prospect themselves has confirmed the address is correct.",
      "The domain is a known catch-all corporate domain that always returns Unknown status.",
    ],
    color: "border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10",
    headerColor: "bg-green-100 dark:bg-green-500/20 border-green-200 dark:border-green-500/30",
    textColor: "text-green-700 dark:text-green-300",
  },
  {
    icon: "❌",
    label: "Do NOT force send",
    examples: [
      "You are not certain the address is valid — only guessing.",
      "The email already resulted in a hard bounce in a previous campaign.",
      "The address looks suspicious or was sourced from an unverified list.",
      "You want to force send to more than 5 addresses in bulk to bypass the daily limit.",
    ],
    color: "border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10",
    headerColor: "bg-red-100 dark:bg-red-500/20 border-red-200 dark:border-red-500/30",
    textColor: "text-red-600 dark:text-red-300",
  },
];


// ─── Component ───────────────────────────────────────────────────────────────

export default function ForceSendInvalidEmailsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-accounts" className="hover:text-blue-500 dark:hover:text-blue-400">Email Accounts</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Force Send to Invalid Emails</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Force Send Emails To Invalid Marked Emails
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to override 360airo's email validation for specific prospects you are certain have valid addresses — and understand the daily limits and restrictions that apply.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Why Does 360airo Mark Emails as Invalid?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            360airo validates every prospect's email address before the first email is sent. This keeps your bounce rates low and builds a strong sender reputation — so more of your emails reach the inbox, not spam.
          </p>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            However, email validation cannot be fully accurate. Email service providers like Gmail, Outlook, and corporate mail servers make it impossible to validate certain domains through automated checks — which means some genuinely valid addresses can be incorrectly flagged as invalid.
          </p>
        </section>

        {/* When validation is wrong callout */}
        <section className="mb-10" id="validation-limitations">
          <div className="p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              💡 When Can a Valid Email Be Marked Invalid?
            </h3>
            <ul className="space-y-1.5">
              {[
                "Generic consumer domains (@gmail.com, @outlook.com) — ESPs block SMTP probing on these domains entirely.",
                "Catch-all corporate domains — the server accepts all email regardless of whether the address exists.",
                "Security-hardened mail servers — configured to silently reject or ignore verification probes.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 dark:bg-blue-400" />
                  <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-200">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How to force send */}
        <section className="mb-10" id="how-to-force-send">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Force Send to an Invalid-Marked Email
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Only proceed if you are <strong className="text-slate-700 dark:text-slate-300">100% certain</strong> the email address is genuinely valid.
          </p>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {["Campaign", "Errors Tab", "Invalid Emails", "Find Email", "Mark As Valid And Force Send"].map((seg, i, arr) => (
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
          </div>

          <div className="space-y-4">
            {forceSteps.map((s) => (
              <div key={s.step} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-4 px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                    bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">{s.step}</span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{s.title}</h3>
                  </div>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-2">
                  {s.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* UI mockup */}
        <section className="mb-10" id="ui-mockup">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            The Force Send Interface
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            {/* Chrome */}
            <div className="px-4 py-2 flex items-center gap-2
              bg-slate-200 dark:bg-slate-700
              border-b border-slate-300 dark:border-slate-600">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 ml-2">
                360airo — Campaign Errors → Invalid Emails
              </span>
            </div>

            {/* Tab bar */}
            <div className="flex gap-4 px-5 py-2
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              {["All Errors", "Invalid Emails", "Bounced", "Unsubscribed"].map((tab, i) => (
                <button key={tab} className={`text-xs pb-1 font-medium transition-colors
                  ${i === 1
                    ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-500"
                    : "text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
                  }`}>
                  {tab}
                </button>
              ))}
            </div>

            {/* Prospect rows */}
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50 bg-white dark:bg-slate-900">

              {/* Row 1 — forceable */}
              <div className="px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
                    bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400">
                    JD
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">Jane Doe</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">jane@acmecorp.com</p>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full
                    bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400">
                    ❌ Invalid
                  </span>
                </div>
                <button className="px-3 py-1.5 rounded-lg text-xs font-semibold
                  bg-blue-600 hover:bg-blue-700 text-white transition-colors">
                  ✅ Mark As Valid And Force Send
                </button>
              </div>

              {/* Row 2 — hard bounced, disabled */}
              <div className="px-5 py-3 flex items-center justify-between
                opacity-60">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
                    bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                    MS
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">Mark Smith</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">mark@unknowndomain.io</p>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full
                    bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                    🚫 Hard Bounced
                  </span>
                </div>
                <button disabled className="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-not-allowed
                  border border-slate-200 dark:border-slate-700
                  text-slate-300 dark:text-slate-600">
                  Cannot Force Send
                </button>
              </div>

            </div>

            {/* Daily limit footer */}
            <div className="px-5 py-3
              border-t border-amber-200 dark:border-amber-500/30
              bg-amber-50 dark:bg-amber-500/10">
              <p className="text-xs text-amber-700 dark:text-amber-300">
                ⚠️ Daily limit: <strong>5 force sends remaining</strong> in the next 24 hours.
              </p>
            </div>
          </div>
        </section>

        {/* Restrictions */}
        <section className="mb-10" id="restrictions">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Rules & Restrictions
          </h2>
          <div className="space-y-3">
            {restrictions.map((r) => (
              <div key={r.title} className={`rounded-xl overflow-hidden border
                ${r.type === "warning"
                  ? "border-amber-200 dark:border-amber-500/30"
                  : "border-red-200 dark:border-red-500/30"
                }`}>
                <div className={`flex items-center gap-3 px-5 py-3 border-b
                  ${r.type === "warning"
                    ? "bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30"
                    : "bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/30"
                  }`}>
                  <span className="text-xl">{r.icon}</span>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${r.badge}`}>
                      {r.title}
                    </span>
                  </div>
                </div>
                <div className={`px-5 py-4
                  ${r.type === "warning"
                    ? "bg-amber-50/50 dark:bg-amber-500/5"
                    : "bg-red-50/50 dark:bg-red-500/5"
                  }`}>
                  <p className={`text-xs leading-relaxed
                    ${r.type === "warning"
                      ? "text-amber-700 dark:text-amber-300"
                      : "text-red-600 dark:text-red-300"
                    }`}>
                    {r.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* When to use / not use */}
        <section className="mb-10" id="when-to-use">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            When Should You Force Send?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {whenToUse.map((w) => (
              <div key={w.label} className={`rounded-xl overflow-hidden border ${w.color}`}>
                <div className={`px-4 py-2 border-b ${w.headerColor}`}>
                  <p className={`text-xs font-bold ${w.textColor}`}>
                    {w.icon} {w.label}
                  </p>
                </div>
                <div className="p-4 space-y-2">
                  {w.examples.map((ex, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className={`flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full
                        ${w.icon === "✅" ? "bg-green-400" : "bg-red-400"}`} />
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{ex}</p>
                    </div>
                  ))}
                </div>
              </div>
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
            { href: "#overview",              label: "Why Emails Get Flagged" },
            { href: "#validation-limitations",label: "💡 When Valid = Marked Invalid" },
            { href: "#how-to-force-send",     label: "How to Force Send" },
            { href: "#ui-mockup",             label: "Force Send Interface" },
            { href: "#restrictions",          label: "Rules & Restrictions" },
            { href: "#when-to-use",           label: "When to Force Send" },
            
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