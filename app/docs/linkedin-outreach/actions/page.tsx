import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const linkedInActions = [
  {
    icon: "👤",
    title: "Profile Visit",
    desc: "Automatically visit a prospect's LinkedIn profile. This appears in their 'Who viewed your profile' notifications — creating awareness before any direct contact.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    tip: "Best used as the first step in a sequence — 1 to 2 days before sending a connection request or cold email.",
  },
  {
    icon: "🤝",
    title: "Connection Request",
    desc: "Send a personalised connection request to a prospect. You can include a short note (up to 300 characters) to introduce yourself and improve acceptance rates.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    tip: "Keep connection notes short and personal. Avoid generic sales pitches — prospects accept requests from people who feel genuine.",
  },
  {
    icon: "💬",
    title: "LinkedIn Message",
    desc: "Send a direct LinkedIn message to 1st-degree connections (prospects already connected with you). Supports personalisation tokens for name, company, and more.",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    tip: "Messages to 1st-degree connections have high open rates. Use them for warm follow-ups after a connection is accepted.",
  },
  {
    icon: "📧",
    title: "InMail",
    desc: "Send a LinkedIn InMail to prospects you are not yet connected with. InMails can reach anyone on LinkedIn and are effective for senior or hard-to-reach prospects.",
    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
    tip: "InMails have a limited monthly credit allocation. Use them strategically for high-value prospects who are not responding to email.",
  },
];

const executionModes = [
  {
    icon: "⚡",
    title: "Full Automation",
    desc: "360airo executes all LinkedIn actions automatically at the scheduled sequence step — no manual intervention required. Set it up once and let the sequence run.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    borderColor: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    pros: ["High-volume outreach", "Zero manual effort", "Runs 24/7 on schedule"],
    cta: "Set Up Full Automation",
    ctaColor: "bg-blue-600 text-white",
  },
  {
    icon: "🎯",
    title: "Semi-Automation (Co-Pilot Mode)",
    desc: "360airo creates LinkedIn tasks in your to-do list when an action is due. You review and complete each action manually — giving full control over every touchpoint.",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    borderColor: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
    pros: ["Full manual control", "No automation risk", "Best for high-value accounts"],
    cta: "Set Up Co-Pilot Mode",
    ctaColor: "bg-purple-600 text-white",
  },
];

const dripConditions = [
  {
    condition: "Has LinkedIn URL",
    icon: "🔗",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    desc: "Checks whether the prospect has a LinkedIn profile URL in their contact record. Use this condition to branch your sequence — sending LinkedIn actions only to prospects with a known LinkedIn profile, and routing others down an email-only path.",
    example: "If Has LinkedIn URL → proceed with LinkedIn steps\nElse → email-only sequence branch",
  },
  {
    condition: "LinkedIn Message Failed",
    icon: "❌",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    desc: "Triggers when a LinkedIn message or InMail could not be delivered — for example, if the prospect's messaging settings are restricted or the InMail credit was not available. Use this to fall back to email automatically.",
    example: "If LinkedIn Message Failed → send follow-up email instead",
  },
  {
    condition: "LinkedIn Profile Connected",
    icon: "✅",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    desc: "Triggers when the prospect has accepted your connection request and is now a 1st-degree connection. Use this to unlock direct messaging steps that require a connection — or to personalise your follow-up messaging accordingly.",
    example: "If LinkedIn Profile Connected → send direct message\nElse → send InMail or follow-up email",
  },
];

const planFeatures = [
  "LinkedIn profile visits",
  "LinkedIn connection requests",
  "LinkedIn direct messages",
  "LinkedIn InMails",
  "Full automation mode",
  "Co-pilot (semi-automation) mode",
  "LinkedIn-specific drip conditions",
  "Unified multichannel sequence builder",
];

// ─── Page component ───────────────────────────────────────────────────────────

export default function LinkedInActionsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb — plain text, no links */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <span>Home</span>
          <span>/</span>
          <span>LinkedIn</span>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">LinkedIn Actions</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/40 dark:to-blue-800/40 text-2xl">
            🔗
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            LinkedIn Actions
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Add targeted LinkedIn steps — profile visits, connection requests, InMails, and direct
          messages — into your 360airo campaign sequences. Combine them with cold email to build
          a true multichannel strategy that boosts prospect visibility and increases reply rates.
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
            LinkedIn actions in 360airo let you embed LinkedIn touchpoints directly into your
            outreach sequences alongside emails and other channels. By reaching prospects on
            multiple platforms in a coordinated flow, you build familiarity before your email
            lands — improving open rates, acceptance rates, and overall campaign performance.
          </p>

          {/* Multichannel value banner */}
          <div className="flex items-start gap-3 p-4 rounded-xl mb-5 border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10">
            <span className="text-lg flex-shrink-0">💡</span>
            <div>
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-300 mb-1">
                Why LinkedIn Actions Improve Your Campaigns
              </p>
              <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
                Prospects who see your LinkedIn profile and receive a connection request before
                your cold email recognise your name — significantly increasing open rates and
                reply rates compared to email-only outreach. LinkedIn actions in 360airo
                sequences create this effect automatically.
              </p>
            </div>
          </div>

          {/* Action pills row */}
          <div className="flex flex-wrap gap-2">
            {[
              { label: "Profile Visit",       color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",       icon: "👤" },
              { label: "Connection Request",  color: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",   icon: "🤝" },
              { label: "LinkedIn Message",    color: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300", icon: "💬" },
              { label: "InMail",              color: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300", icon: "📧" },
            ].map((pill) => (
              <span
                key={pill.label}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${pill.color}`}
              >
                {pill.icon} {pill.label}
              </span>
            ))}
          </div>
        </section>

        {/* Plan availability */}
        <section className="mb-8" id="plan-availability">
          <div className="rounded-xl overflow-hidden border border-amber-200 dark:border-amber-500/30">
            <div className="px-5 py-3 bg-amber-50 dark:bg-amber-500/10 border-b border-amber-200 dark:border-amber-500/30">
              <div className="flex items-center gap-2">
                <span className="text-base">🏷️</span>
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 uppercase tracking-widest">
                  Plan Availability
                </p>
              </div>
            </div>
            <div className="px-5 py-5 bg-amber-50/40 dark:bg-amber-500/5">
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
                LinkedIn actions are available on 360airo's{" "}
                <strong>Sales Engagement plans</strong> that include multichannel outreach
                features. The following LinkedIn capabilities are included:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {planFeatures.map((feat) => (
                  <div key={feat} className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 text-xs">
                      ✓
                    </span>
                    <span className="text-xs text-slate-700 dark:text-slate-300">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* LinkedIn actions detail */}
        <section className="mb-10" id="actions">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Available LinkedIn Actions
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            All four LinkedIn actions can be added as steps in any 360airo campaign sequence alongside email steps.
          </p>
          <div className="space-y-3">
            {linkedInActions.map((action) => (
              <div
                key={action.title}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div className="flex items-center gap-4 px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0 ${action.badge}`}>
                    {action.icon}
                  </div>
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{action.title}</h3>
                  <span className={`ml-auto text-xs font-mono font-bold px-2 py-0.5 rounded ${action.badge}`}>
                    Action
                  </span>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{action.desc}</p>
                  <div className="flex items-start gap-2 p-3 rounded-lg border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10">
                    <span className="text-sm flex-shrink-0">💡</span>
                    <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">{action.tip}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Execution modes */}
        <section className="mb-10" id="execution-modes">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Execution Modes
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            All LinkedIn actions can be executed in two modes. Choose based on your outreach
            volume and how much manual control you prefer.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {executionModes.map((mode) => (
              <div
                key={mode.title}
                className={`rounded-xl overflow-hidden border ${mode.borderColor}`}
              >
                <div className={`px-5 py-4 ${mode.headerBg} border-b ${mode.borderColor}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">{mode.icon}</span>
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full ${mode.badge}`}>
                      {mode.title}
                    </span>
                  </div>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{mode.desc}</p>
                  <div className="space-y-1.5">
                    {mode.pros.map((pro) => (
                      <div key={pro} className="flex items-center gap-2">
                        <span className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-xs ${mode.badge}`}>
                          ✓
                        </span>
                        <span className="text-xs text-slate-600 dark:text-slate-400">{pro}</span>
                      </div>
                    ))}
                  </div>
                  {/* CTA — plain div, no redirect */}
                  <div className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg ${mode.ctaColor}`}>
                    {mode.cta}
                    <ChevronRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Drip conditions */}
        <section className="mb-10" id="drip-conditions">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            LinkedIn Drip Conditions
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo provides specialised drip conditions tailored for LinkedIn outreach. Use
            these to build intelligent sequence branches that adapt based on each prospect's
            LinkedIn status.
          </p>

          <div className="flex items-start gap-3 p-4 rounded-xl mb-5 border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <span className="text-lg flex-shrink-0">ℹ️</span>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              <strong className="text-slate-800 dark:text-slate-200">What is a drip condition?</strong>{" "}
              A drip condition is a branching logic rule in your 360airo sequence. When a
              condition is met — such as a connection being accepted or a message failing — the
              sequence automatically routes the prospect down a different path, ensuring the
              right action is taken at the right time without any manual effort.
            </p>
          </div>

          <div className="space-y-3">
            {dripConditions.map((dc) => (
              <div
                key={dc.condition}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div className="flex items-center gap-3 px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
                  <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0 ${dc.badge}`}>
                    {dc.icon}
                  </span>
                  <div className="flex items-center gap-2 flex-1">
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{dc.condition}</h3>
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${dc.badge}`}>
                      Condition
                    </span>
                  </div>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{dc.desc}</p>
                  <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-700/60 bg-slate-100 dark:bg-slate-800/40">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">
                      Example
                    </p>
                    <code className="text-xs font-mono text-slate-700 dark:text-slate-300 whitespace-pre-line">
                      {dc.example}
                    </code>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How to add LinkedIn actions to a sequence */}
        <section className="mb-10" id="add-to-sequence">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            How to Add LinkedIn Actions to a Sequence
          </h2>
          <div className="space-y-3">
            {[
              { num: 1, icon: "➕", title: "Create or Open a Campaign",       desc: "In 360airo, go to Campaigns → Create Campaign or open an existing campaign you want to add LinkedIn steps to." },
              { num: 2, icon: "📋", title: "Open the Sequence Builder",       desc: "Navigate to the Sequence tab inside your campaign. This is where you add, reorder, and configure all outreach steps." },
              { num: 3, icon: "🔗", title: "Add a LinkedIn Action Step",      desc: 'Click "Add Step" and select LinkedIn from the step type options. Choose the specific action — Profile Visit, Connection Request, Message, or InMail.' },
              { num: 4, icon: "⚙️", title: "Configure the Step",              desc: "Set the step timing (delay from the previous step), personalise the message or connection note using tokens, and select Full Automation or Co-Pilot (semi-automation) mode." },
              { num: 5, icon: "🌿", title: "Add Drip Conditions (Optional)",  desc: "After a LinkedIn step, add a drip condition branch — such as LinkedIn Profile Connected or LinkedIn Message Failed — to route prospects intelligently based on their response." },
              { num: 6, icon: "✅", title: "Save and Activate",               desc: "Save your sequence. Activate the campaign to start executing LinkedIn actions alongside your email steps." },
            ].map((step) => (
              <div
                key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div className="flex items-center gap-4 px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0 bg-blue-100 dark:bg-blue-500/20">
                    {step.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      Step {String(step.num).padStart(2, "0")}
                    </span>
                    <h4 className="font-semibold text-sm text-slate-900 dark:text-white">{step.title}</h4>
                  </div>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{step.desc}</p>
                </div>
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
            { href: "#intro",             label: "Overview" },
            { href: "#plan-availability", label: "🏷️ Plan Availability" },
            { href: "#actions",           label: "🔗 Available Actions (4)" },
            { href: "#execution-modes",   label: "⚡ Execution Modes" },
            { href: "#drip-conditions",   label: "🌿 Drip Conditions (3)" },
            { href: "#add-to-sequence",   label: "📋 Add to a Sequence" },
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