import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const connectSteps = [
  {
    num: 1,
    icon: "🧩",
    title: "Install the 360airo Chrome Extension",
    desc: "LinkedIn automations require the 360airo Chrome Extension to establish and maintain a secure session with your LinkedIn account.",
    action: {
      label: "Install 360airo Chrome Extension",
    },
    note: "Ensure the Chrome browser is logged into the correct LinkedIn account before proceeding. Using the wrong account will cause connection issues.",
    noteType: "warning" as const,
  },
  {
    num: 2,
    icon: "⚙️",
    title: "Navigate to LinkedIn Settings in 360airo",
    desc: "In 360airo, navigate to the LinkedIn Accounts settings panel.",
    path: ["Settings", "LinkedIn Accounts"],
  },
  {
    num: 3,
    icon: "➕",
    title: "Add Your LinkedIn Account",
    desc: "Click Add LinkedIn Account and fill in the required details:",
    fields: [
      { label: "LinkedIn URL",  value: "Your LinkedIn profile URL" },
      { label: "First Name",    value: "Your LinkedIn account first name" },
      { label: "Last Name",     value: "Your LinkedIn account last name" },
      { label: "Login Country", value: "The country from which you use this LinkedIn account" },
      { label: "Account Owner", value: "Select the 360airo team member who owns this account" },
    ],
    note: "The Login Country must match the location where you regularly use this LinkedIn account. A mismatch can trigger LinkedIn's security checks.",
    noteType: "info" as const,
  },
  {
    num: 4,
    icon: "🎚️",
    title: "Set Your Daily Action Limits",
    desc: "Configure daily limits for each LinkedIn action type — connection requests, profile views, and messages. Setting lower limits keeps your account safer and reduces the risk of LinkedIn restrictions.",
    limits: [
      { action: "Connection Requests", recommended: "10–20 per day", max: "Stay within LinkedIn's weekly invite limit" },
      { action: "Profile Views",       recommended: "20–50 per day", max: "Natural browsing behaviour" },
      { action: "Messages",            recommended: "10–30 per day", max: "Based on connection count" },
    ],
    note: "360airo will never send more actions than the limits you set. Stick to lower limits — especially when starting out — to protect your LinkedIn account health.",
    noteType: "warning" as const,
  },
  {
    num: 5,
    icon: "🔗",
    title: "Enable Automation and Connect",
    desc: 'Toggle on "Enable LinkedIn Automation for this Account" and click Connect LinkedIn Account. 360airo will establish a secure session with your LinkedIn account via the Chrome Extension.',
    note: "Once authorised, refresh the page. You should see 'Yes' under the Automations Enabled column next to your LinkedIn account. If it still shows 'No' after refreshing, ensure the Chrome Extension is active and you are logged into the correct LinkedIn account in the same browser.",
    noteType: "info" as const,
  },
];

const campaignSteps = [
  {
    num: 1,
    icon: "📋",
    title: "Create a New Drip Campaign",
    desc: "In 360airo, click Create New Campaign and select Drip Campaign. LinkedIn automation steps are configured inside the sequence builder of a drip campaign.",
  },
  {
    num: 2,
    icon: "👥",
    title: "Add Prospects",
    desc: "Import or select the prospects you want to target in this campaign. Ensure your prospect records include a LinkedIn URL — this is required for LinkedIn automation steps to execute.",
  },
  {
    num: 3,
    icon: "🔗",
    title: "Add LinkedIn Automation Steps",
    desc: "In the Content step of the campaign builder, add LinkedIn automation actions to your sequence. Available actions include:",
    bullets: [
      "Auto Connection Request — send a personalised connection request automatically",
      "View Profile — visit the prospect's LinkedIn profile to boost visibility",
      "Send Message — send a direct message to 1st-degree connections automatically",
      "Send InMail — send an InMail to non-connected prospects",
    ],
  },
  {
    num: 4,
    icon: "🌿",
    title: "Add Drip Conditions (Optional)",
    desc: "Add drip conditions after LinkedIn steps to branch your sequence based on prospect behaviour. For example:",
    sequence: [
      { day: "Day 1",  action: "Send automated cold email",           channel: "Email",    icon: "📧", color: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300" },
      { day: "Day 2",  action: "Send connection request",             channel: "LinkedIn", icon: "🤝", color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" },
      { day: "Day 5a", action: "Send LinkedIn message (if connected)", channel: "LinkedIn", icon: "💬", color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" },
      { day: "Day 5b", action: "Create call task (if not connected)",  channel: "Task",     icon: "📞", color: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300" },
    ],
  },
  {
    num: 5,
    icon: "⚡",
    title: "Select Auto LinkedIn Steps",
    desc: 'When configuring each LinkedIn step in the sequence builder, ensure you select "Auto" (not Co-Pilot) to enable fully automated execution. Then save and launch your campaign.',
  },
];

const faqs = [
  {
    q: "Why is my LinkedIn account not connecting to 360airo?",
    a: "Ensure you are logged into the correct LinkedIn account in the same Chrome browser where you have the 360airo Extension installed. Clear your browser cache and try again. Using a different browser or being logged into a different LinkedIn account are the most common causes.",
  },
  {
    q: "Can I combine LinkedIn automations with cold email campaigns?",
    a: "Yes. Use 360airo's multichannel drip campaign builder to integrate LinkedIn actions with cold email sequences in a single campaign. This is the recommended approach for maximum outreach effectiveness.",
  },
  {
    q: "How do I know if my connection requests are being accepted?",
    a: "Check the Campaigns dashboard in 360airo. It displays per-campaign metrics including connection acceptance rates, message reply rates, and LinkedIn action status for every prospect.",
  },
  {
    q: "What happens if I exceed LinkedIn's invitation limits?",
    a: "360airo enforces the daily limits you configure — it will never send more connection requests than your set limit. Stick to 10–20 requests per day. If you hit LinkedIn's weekly invite limit, 360airo will pause connection requests automatically until the limit resets.",
  },
  {
    q: "Can I edit a drip campaign after launching it?",
    a: "Currently, you cannot edit the sequence of an active drip campaign once it has been launched. Plan your sequence carefully before activating. You can pause the campaign, but editing the sequence requires starting a new campaign.",
  },
  {
    q: "Do I need a LinkedIn Premium account for automations?",
    a: "No. LinkedIn automations in 360airo work with free LinkedIn accounts. LinkedIn Premium, Sales Navigator, or Recruiter accounts are all supported as well.",
  },
  {
    q: "Can I connect LinkedIn Recruiter and Sales Navigator accounts?",
    a: "Yes. 360airo supports connecting LinkedIn Recruiter and Sales Navigator accounts for full automation. The same setup process applies — install the extension, add the account, and enable automation.",
  },
  {
    q: "Can I automate my LinkedIn account if I have two-step verification active?",
    a: "Yes. You can connect and automate a LinkedIn account with two-step verification enabled. Just ensure that the LinkedIn account is connected in the same Chrome browser where you are using 360airo.",
  },
  {
    q: "How many LinkedIn accounts can I automate?",
    a: "You can automate as many LinkedIn accounts as the add-ons included in your plan allow. Each additional LinkedIn account costs $29/month as an add-on to your 360airo subscription.",
  },
];

// ─── Types ────────────────────────────────────────────────────────────────────

type NoteType = "info" | "warning";

// ─── StepCard ─────────────────────────────────────────────────────────────────

function StepCard({
  s,
}: {
  s: {
    num: number;
    icon: string;
    title: string;
    desc: string;
    path?: string[];
    fields?: { label: string; value: string }[];
    limits?: { action: string; recommended: string; max: string }[];
    bullets?: string[];
    sequence?: { day: string; action: string; channel: string; icon: string; color: string }[];
    action?: { label: string };
    note?: string;
    noteType?: NoteType;
  };
}) {
  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
      {/* Header */}
      <div className="flex items-center gap-4 px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0 bg-blue-100 dark:bg-blue-500/20">
          {s.icon}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
            Step {String(s.num).padStart(2, "0")}
          </span>
          <h4 className="font-semibold text-sm text-slate-900 dark:text-white">{s.title}</h4>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>

        {/* Action button — plain div, no redirect */}
        {s.action && (
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-600 text-white">
            {s.action.label}
            <ChevronRight className="w-3 h-3" />
          </div>
        )}

        {/* Nav path */}
        {s.path && (
          <div className="flex flex-wrap items-center gap-1.5">
            {s.path.map((seg, i, arr) => (
              <span key={seg} className="flex items-center gap-1.5">
                <code className={`text-xs font-mono px-2 py-1 rounded ${
                  i === arr.length - 1
                    ? "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 font-bold"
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

        {/* Fields table */}
        {s.fields && (
          <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {s.fields.map((f, i) => (
              <div
                key={f.label}
                className={`flex items-start gap-4 px-4 py-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < s.fields!.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
              >
                <span className="text-xs font-semibold w-28 flex-shrink-0 pt-0.5 text-blue-600 dark:text-blue-400">
                  {f.label}
                </span>
                <code className="text-xs font-mono text-slate-700 dark:text-slate-300 break-all">
                  {f.value}
                </code>
              </div>
            ))}
          </div>
        )}

        {/* Limits table */}
        {s.limits && (
          <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="grid grid-cols-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
              {["Action", "Recommended Daily Limit", "Note"].map((h) => (
                <div key={h} className="px-3 py-2">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{h}</p>
                </div>
              ))}
            </div>
            {s.limits.map((row, i) => (
              <div
                key={row.action}
                className={`grid grid-cols-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < s.limits!.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
              >
                <div className="px-3 py-2.5">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{row.action}</p>
                </div>
                <div className="px-3 py-2.5">
                  <code className="text-xs font-mono font-bold text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-500/20 px-1.5 py-0.5 rounded">
                    {row.recommended}
                  </code>
                </div>
                <div className="px-3 py-2.5">
                  <p className="text-xs text-slate-500 dark:text-slate-400 italic">{row.max}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bullets */}
        {s.bullets && (
          <ul className="space-y-1.5">
            {s.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="flex-shrink-0 mt-0.5 w-4 h-4 rounded-full text-xs font-bold flex items-center justify-center bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                  ✓
                </span>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{b}</p>
              </li>
            ))}
          </ul>
        )}

        {/* Inline sequence example */}
        {s.sequence && (
          <div className="space-y-2">
            {s.sequence.map((step, i, arr) => (
              <div key={step.day} className="flex items-start gap-3">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm ${step.color}`}>
                    {step.icon}
                  </div>
                  {i < arr.length - 1 && (
                    <div className="w-px h-4 bg-slate-200 dark:bg-slate-700 mt-1" />
                  )}
                </div>
                <div className="flex items-center justify-between flex-1 pb-1 gap-4">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-mono font-bold px-1.5 py-0.5 rounded ${step.color}`}>
                      {step.day}
                    </span>
                    <p className="text-xs text-slate-700 dark:text-slate-300">{step.action}</p>
                  </div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded flex-shrink-0 ${step.color}`}>
                    {step.channel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Note */}
        {s.note && (
          <div className={`flex items-start gap-2 p-3 rounded-lg border ${
            s.noteType === "warning"
              ? "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10"
              : "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10"
          }`}>
            <span className="text-sm flex-shrink-0">
              {s.noteType === "warning" ? "⚠️" : "💡"}
            </span>
            <p className={`text-xs leading-relaxed ${
              s.noteType === "warning"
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

export default function LinkedInAutomationPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb — plain text, no links */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <span>Home</span>
          <span>/</span>
          <span>LinkedIn</span>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">LinkedIn Automation</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/40 dark:to-blue-800/40 text-2xl">
            ⚡
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            LinkedIn Automation
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Set up fully automated LinkedIn outreach in 360airo — connect your LinkedIn account,
          configure daily limits, and run hands-free connection requests, profile views, and
          messages as part of your multichannel campaigns.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Plan requirements */}
        <section className="mb-8" id="plan-requirements">
          <div className="rounded-xl overflow-hidden border border-amber-200 dark:border-amber-500/30">
            <div className="px-5 py-3 bg-amber-50 dark:bg-amber-500/10 border-b border-amber-200 dark:border-amber-500/30">
              <div className="flex items-center gap-2">
                <span className="text-base">🏷️</span>
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 uppercase tracking-widest">
                  Plan Requirements
                </p>
              </div>
            </div>
            <div className="px-5 py-5 bg-amber-50/40 dark:bg-amber-500/5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { icon: "📦", title: "Required Plan", value: "Sales Engagement plan (any tier)" },
                  { icon: "💳", title: "Add-On Cost",   value: "$29 / LinkedIn account / month" },
                  { icon: "🚫", title: "Trial Users",   value: "Automations not available on trial" },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-3 rounded-lg border border-amber-200 dark:border-amber-500/30 bg-white dark:bg-slate-800/40 space-y-1"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="text-base">{item.icon}</span>
                      <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">{item.title}</p>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Connect account steps */}
        <section className="mb-10" id="connect-account">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Connect a LinkedIn Account for Full Automation
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these five steps to connect your LinkedIn account to 360airo and enable full automation.
          </p>

          {/* Progress indicator */}
          <div className="flex items-center gap-1 mb-6 overflow-x-auto pb-1">
            {connectSteps.map((s, i) => (
              <div key={s.num} className="flex items-center gap-1 flex-shrink-0">
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-blue-100 dark:bg-blue-500/20">
                  <span className="text-xs font-mono font-bold text-blue-700 dark:text-blue-300">
                    {s.num}
                  </span>
                  <span className="text-xs text-blue-700 dark:text-blue-300 hidden sm:block">
                    {s.icon}
                  </span>
                </div>
                {i < connectSteps.length - 1 && (
                  <div className="w-6 h-px bg-slate-300 dark:bg-slate-600 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>

          <div className="space-y-3">
            {connectSteps.map((s) => (
              <StepCard key={`connect-${s.num}`} s={s} />
            ))}
          </div>

          {/* Verify connection */}
          <div className="mt-4 rounded-xl overflow-hidden border border-green-200 dark:border-green-500/30">
            <div className="px-5 py-3 bg-green-50 dark:bg-green-500/10 border-b border-green-200 dark:border-green-500/30">
              <p className="text-xs font-semibold text-green-700 dark:text-green-300 uppercase tracking-widest">
                ✅ Verify Your Connection
              </p>
            </div>
            <div className="px-5 py-4 bg-green-50/50 dark:bg-green-500/5 space-y-2">
              {[
                "After clicking Connect LinkedIn Account, wait for authorisation to complete.",
                "Refresh the page in 360airo.",
                'Navigate to Settings → LinkedIn Accounts and confirm the "Automations Enabled" column shows Yes for your account.',
                "If it shows No after refreshing, ensure the 360airo Chrome Extension is active and you are logged into the correct LinkedIn account in the same browser.",
              ].map((inst, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center bg-green-200 dark:bg-green-500/30 text-green-700 dark:text-green-300">
                    {i + 1}
                  </span>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{inst}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Create automation campaign */}
        <section className="mb-10" id="create-campaign">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Create a LinkedIn Automation Campaign
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            LinkedIn automation steps are built inside 360airo's multichannel drip campaign
            builder. Follow these five steps to set up your first automated LinkedIn campaign.
          </p>
          <div className="space-y-3">
            {campaignSteps.map((s) => (
              <StepCard key={`campaign-${s.num}`} s={s} />
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-10" id="faq">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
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

        {/* Support CTA — plain div, no redirect */}
        <section className="mb-10" id="support">
          <div className="flex items-start gap-4 p-5 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <span className="text-2xl flex-shrink-0">🤝</span>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Need Help?</p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-3">
                If your LinkedIn account is not connecting, automations are not triggering, or
                you have questions about plan add-ons — reach out to the 360airo support team
                via in-app chat or email.
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900">
                Contact Support
                <ChevronRight className="w-3 h-3" />
              </div>
            </div>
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
            { href: "#plan-requirements", label: "🏷️ Plan Requirements" },
            { href: "#connect-account",   label: "🔗 Connect LinkedIn Account" },
            { href: "#create-campaign",   label: "📋 Create Automation Campaign" },
            { href: "#faq",              label: "FAQ (9 questions)" },
            { href: "#support",          label: "Need Help?" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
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