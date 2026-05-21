import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const bestPractices = [
  {
    num: 1,
    icon: "✍️",
    title: "Personalise Connection Requests",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    borderColor: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    desc: "Use merge tags (personalisation tokens) to include prospect-specific details in every connection request. A personalised note dramatically increases acceptance rates.",
    steps: [
      'In 360airo, when building your connection request step, use tokens such as {{first_name}}, {{company}}, and {{industry}} in your note.',
      "Keep connection notes concise — LinkedIn limits connection request notes to 300 characters.",
      "Avoid generic openers like 'I'd like to add you to my network' — they feel automated and get ignored.",
    ],
    example: {
      label: "Example Connection Request Note",
      text: "Hi {{first_name}}, I saw your work at {{company}} and thought we could connect over shared interests in {{industry}}. Looking forward to connecting!",
    },
    benefit: "Personalised messages align with LinkedIn's emphasis on genuine networking, increasing connection acceptance rates and warming prospects before your first email.",
  },
  {
    num: 2,
    icon: "📊",
    title: "Limit Daily Connection Requests",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    borderColor: "border-amber-200 dark:border-amber-500/30",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    desc: "In 360airo's LinkedIn account settings, set your daily connection request limit to 10–20 per day. This is the safest range for both free and premium LinkedIn accounts.",
    steps: [
      "Navigate to Settings → LinkedIn Accounts in 360airo.",
      "Set your Connection Requests daily limit to 10–20 per day.",
      "If your account is newly connected or recently warmed up, start at 5–10 per day and gradually increase over 2–3 weeks.",
      "Never exceed LinkedIn's weekly invite cap (~80/week for free accounts).",
    ],
    benefit: "Staying within LinkedIn's recommended daily limits avoids spam detection, protects your account from restrictions, and ensures your outreach looks like natural networking behaviour.",
    warning: "LinkedIn has a rolling weekly invitation limit. Sending 20/day on 5 consecutive days (100 invites) can trigger a restriction even if your daily limit appears safe. Keep your weekly total under 80 for free accounts.",
  },
  {
    num: 3,
    icon: "⏱️",
    title: "Space Out Actions with Drip Campaigns",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    borderColor: "border-green-200 dark:border-green-500/30",
    headerBg: "bg-green-50 dark:bg-green-500/10",
    desc: "Configure delays of 3–5 days between LinkedIn steps in your 360airo drip campaign sequence. Never stack multiple LinkedIn actions on the same day.",
    steps: [
      "In the 360airo sequence builder, set a minimum 1–2 day delay between a profile view and a connection request.",
      "Set a 3–5 day delay between a connection request and a follow-up message.",
      "Use the drip condition 'LinkedIn Profile Connected' to gate message steps — only message prospects who have accepted your connection.",
      "Avoid sending a connection request and a message on the same day to the same prospect.",
    ],
    benefit: "Gradual, spaced engagement mimics natural LinkedIn interactions. Spreading actions over days aligns with LinkedIn's policies on authentic outreach and prevents your account from being flagged for suspicious activity.",
  },
  {
    num: 4,
    icon: "💬",
    title: "Cap Daily Messages",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    borderColor: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
    desc: "In 360airo's LinkedIn account settings, limit direct messages to 50–75 per day for first-degree connections. This keeps you well within LinkedIn's safe messaging range.",
    steps: [
      "Navigate to Settings → LinkedIn Accounts and set your Messages daily limit to 50–75 per day.",
      "If you are a new LinkedIn account or have recently increased your sending volume, start at 20–30 messages per day and ramp up gradually.",
      "Keep messages short, conversational, and relevant — avoid copy-paste blocks of text that feel automated.",
      "Never message prospects who have not accepted your connection request (use InMail for non-connections).",
    ],
    benefit: "Staying under LinkedIn's unofficial messaging thresholds reduces the risk of triggering spam filters. Combined with personalised message content, lower volumes also produce higher reply rates.",
  },
  {
    num: 5,
    icon: "🔥",
    title: "Engage with Prospects Before Messaging",
    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
    borderColor: "border-orange-200 dark:border-orange-500/30",
    headerBg: "bg-orange-50 dark:bg-orange-500/10",
    desc: "Use 360airo's multichannel sequence builder to warm up prospects with profile views and emails before sending a LinkedIn message or connection request.",
    steps: [
      "Start every LinkedIn sequence with an automated profile view 1–2 days before sending a connection request.",
      "Send 1–2 cold emails before your LinkedIn connection request step — this way prospects may already recognise your name when the connection request arrives.",
      "After a connection is accepted, wait 2–3 days before sending your first direct message.",
      "Use the 'Has LinkedIn URL' drip condition to ensure LinkedIn steps only run for prospects with a known LinkedIn profile.",
    ],
    example: {
      label: "Recommended Multichannel Sequence",
      text: "Day 1 → Profile View (LinkedIn)\nDay 2 → Cold Email (Email)\nDay 4 → Connection Request (LinkedIn)\nDay 6 → Follow-up Email (Email)\nDay 8 → Direct Message if Connected (LinkedIn)\nDay 8 → Call Task if Not Connected (Task)",
    },
    benefit: "Prior engagement — a profile view, a cold email — warms up prospects before any direct LinkedIn outreach. When your connection request arrives, prospects are more likely to recognise you and accept, aligning with LinkedIn's focus on meaningful, genuine interactions.",
  },
];

const limitsTable = [
  {
    action: "View Profile",
    icon: "👤",
    free: "~100–150 per day",
    premium: "300–1,000+ per day",
    recommended: "20–50 per day",
    freeColor: "text-slate-700 dark:text-slate-300",
    premiumColor: "text-slate-700 dark:text-slate-300",
  },
  {
    action: "Connection Requests",
    icon: "🤝",
    free: "20 per day (max ~80/week)",
    premium: "20–30 per day",
    recommended: "10–20 per day",
    freeColor: "text-amber-700 dark:text-amber-300",
    premiumColor: "text-slate-700 dark:text-slate-300",
  },
  {
    action: "Messages",
    icon: "💬",
    free: "~20 per day",
    premium: "20 per day",
    recommended: "50–75 per day (1st degree)",
    freeColor: "text-amber-700 dark:text-amber-300",
    premiumColor: "text-amber-700 dark:text-amber-300",
  },
  {
    action: "InMails",
    icon: "📧",
    free: "5 per month",
    premium: "15–50+ per month",
    recommended: "Use for high-value prospects only",
    freeColor: "text-red-700 dark:text-red-300",
    premiumColor: "text-green-700 dark:text-green-300",
  },
];

const quickTips = [
  { icon: "🛡️", tip: "Never share your LinkedIn password with any third-party tool — 360airo uses a Chrome Extension session, not your password." },
  { icon: "📍", tip: "Ensure your LinkedIn Login Country matches where you actually use the account. Mismatches trigger LinkedIn security checks." },
  { icon: "🌡️", tip: "Warm up new LinkedIn accounts over 2–4 weeks before adding them to high-volume campaigns. Start with profile views only, then gradually add connection requests and messages." },
  { icon: "📱", tip: "Avoid running LinkedIn automation on mobile devices or multiple browsers simultaneously — this looks suspicious to LinkedIn's security systems." },
  { icon: "🔔", tip: "Monitor your LinkedIn account's notifications and Social Selling Index (SSI) score regularly. A dropping SSI or a sudden surge in security prompts signals that you need to reduce your outreach volume." },
  { icon: "✅", tip: "Semi-automation (Co-Pilot mode) is always safer than full automation. If you are concerned about account safety, use manual tasks for high-value accounts." },
];

// ─── Page component ───────────────────────────────────────────────────────────

export default function LinkedInBestPracticesPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb — plain text, no links */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <span>Home</span>
          <span>/</span>
          <span>LinkedIn</span>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">LinkedIn Best Practices</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-green-100 to-teal-200 dark:from-green-900/40 dark:to-teal-800/40 text-2xl">
            🏆
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            LinkedIn Outreach Best Practices
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Optimise your LinkedIn outreach in 360airo with personalised, guideline-compliant
          connection requests and messages. These best practices protect your LinkedIn account
          while improving connection acceptance rates and reply rates.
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
            LinkedIn is a platform built around genuine professional networking. Its spam
            detection systems actively monitor for unnatural activity — bulk connection requests,
            repetitive messages, and rapid sequential actions. Following these best practices
            ensures your 360airo campaigns operate within LinkedIn's guidelines, protecting your
            account health and maximising outreach performance.
          </p>

          <div className="flex items-start gap-3 p-4 rounded-xl mb-5 border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10">
            <span className="text-lg flex-shrink-0">⚠️</span>
            <div>
              <p className="text-xs font-semibold text-red-700 dark:text-red-300 mb-1">
                Important: Protect Your LinkedIn Account
              </p>
              <p className="text-xs leading-relaxed text-red-700 dark:text-red-300">
                LinkedIn actively enforces its limits and can restrict or permanently ban accounts
                that violate its policies. Always stay within the recommended daily and weekly
                limits below. 360airo enforces the limits you configure — it will never exceed
                them — but it is your responsibility to set safe values before launching a campaign.
              </p>
            </div>
          </div>
        </section>

        {/* Best Practices */}
        <section className="mb-10" id="best-practices">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            LinkedIn Best Practices
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Implement these five practices in your 360airo campaigns to comply with LinkedIn's
            guidelines and improve outreach results.
          </p>
          <div className="space-y-4">
            {bestPractices.map((bp) => (
              <div key={bp.num} className={`rounded-xl overflow-hidden border ${bp.borderColor}`}>
                {/* Header */}
                <div className={`flex items-center gap-4 px-5 py-4 ${bp.headerBg} border-b ${bp.borderColor}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${bp.badge}`}>
                    {bp.icon}
                  </div>
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      {String(bp.num).padStart(2, "0")}
                    </span>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">{bp.title}</h3>
                  </div>
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${bp.badge}`}>
                    Best Practice
                  </span>
                </div>

                {/* Body */}
                <div className="px-5 py-5 bg-slate-50 dark:bg-slate-800/20 space-y-4">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{bp.desc}</p>

                  {/* Steps */}
                  <ul className="space-y-2">
                    {bp.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className={`flex-shrink-0 mt-0.5 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center ${bp.badge}`}>
                          {i + 1}
                        </span>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{step}</p>
                      </li>
                    ))}
                  </ul>

                  {/* Example block */}
                  {bp.example && (
                    <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700/60">
                      <div className="px-4 py-2 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                          {bp.example.label}
                        </p>
                      </div>
                      <div className="px-4 py-3 bg-white dark:bg-slate-800/40">
                        <code className="text-xs font-mono text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                          {bp.example.text}
                        </code>
                      </div>
                    </div>
                  )}

                  {/* Warning */}
                  {bp.warning && (
                    <div className="flex items-start gap-2 p-3 rounded-lg border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10">
                      <span className="text-sm flex-shrink-0">⚠️</span>
                      <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">{bp.warning}</p>
                    </div>
                  )}

                  {/* Benefit */}
                  <div className="flex items-start gap-2 p-3 rounded-lg border border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10">
                    <span className="text-sm flex-shrink-0">✅</span>
                    <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
                      <strong>Benefit: </strong>{bp.benefit}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* LinkedIn Limits Table */}
        <section className="mb-10" id="linkedin-limits">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            LinkedIn Limits Reference
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            Use these limits when configuring your 360airo LinkedIn account settings. 360airo
            will never exceed the daily limits you set — always configure values at or below
            the recommended column.
          </p>

          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="grid grid-cols-4 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
              {[
                { label: "Action",                    icon: null },
                { label: "Free Account",              icon: null },
                { label: "Premium / Sales Navigator", icon: null },
                { label: "Recommended in 360airo",    icon: "🎯" },
              ].map((h) => (
                <div key={h.label} className="px-4 py-3 border-r border-slate-200 dark:border-slate-700/60 last:border-0">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    {h.icon && <span>{h.icon}</span>}
                    {h.label}
                  </p>
                </div>
              ))}
            </div>

            {limitsTable.map((row, i) => (
              <div
                key={row.action}
                className={`grid grid-cols-4 border-b border-slate-200 dark:border-slate-700/60 last:border-0 ${
                  i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"
                }`}
              >
                <div className="px-4 py-3.5 border-r border-slate-200 dark:border-slate-700/60">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{row.icon}</span>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{row.action}</p>
                  </div>
                </div>
                <div className="px-4 py-3.5 border-r border-slate-200 dark:border-slate-700/60">
                  <code className={`text-xs font-mono ${row.freeColor}`}>{row.free}</code>
                </div>
                <div className="px-4 py-3.5 border-r border-slate-200 dark:border-slate-700/60">
                  <code className={`text-xs font-mono ${row.premiumColor}`}>{row.premium}</code>
                </div>
                <div className="px-4 py-3.5">
                  <code className="text-xs font-mono font-bold text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-500/20 px-1.5 py-0.5 rounded">
                    {row.recommended}
                  </code>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-start gap-2 p-3 rounded-lg border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">💡</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              LinkedIn's official limits are not publicly published and change periodically. The
              values above are based on observed safe ranges as of April 2026. When in doubt,
              stay at the lower end of the recommended range and monitor your account for any
              security prompts or restriction warnings.
            </p>
          </div>
        </section>

        {/* Quick Tips */}
        <section className="mb-10" id="quick-tips">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Quick Safety Tips
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {quickTips.map((tip, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              >
                <span className="text-xl flex-shrink-0">{tip.icon}</span>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{tip.tip}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 mb-8 flex items-center justify-between border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500">Did this page help you?</p>
          <div className="flex gap-3">
            <button
              type="button"
              className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-green-500 hover:text-green-600 dark:hover:text-green-400"
            >
              👍 Yes
            </button>
            <button
              type="button"
              className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400"
            >
              👎 No
            </button>
          </div>
        </div>

      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#intro",           label: "Overview" },
            { href: "#best-practices",  label: "🏆 5 Best Practices" },
            { href: "#linkedin-limits", label: "📊 LinkedIn Limits Table" },
            { href: "#quick-tips",      label: "🛡️ Quick Safety Tips" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors text-slate-500 dark:text-slate-400 hover:text-green-600 dark:hover:text-green-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Limits quick reference in sidebar */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-slate-400 dark:text-slate-500">
            Safe Daily Limits
          </p>
          <div className="space-y-2">
            {[
              { label: "Profile Views", value: "20–50 / day",  icon: "👤" },
              { label: "Connections",   value: "10–20 / day",  icon: "🤝" },
              { label: "Messages",      value: "50–75 / day",  icon: "💬" },
              { label: "InMails",       value: "Use sparingly", icon: "📧" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-2 p-2 rounded-lg border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              >
                <span className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </span>
                <code className="text-xs font-mono font-bold text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-500/20 px-1.5 py-0.5 rounded">
                  {item.value}
                </code>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}