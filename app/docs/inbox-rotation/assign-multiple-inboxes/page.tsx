import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const steps = [
  {
    step: "01",
    icon: "📋",
    title: "Navigate to Channel Setup",
    desc: "During the campaign creation process, navigate to the Channel Setup step. Under the Email section, start by selecting your primary sending email account.",
    tip: "Your primary inbox is the first account 360airo will register for the campaign. You can always add more after selecting it.",
  },
  {
    step: "02",
    icon: "➕",
    title: "Click '+ Add More'",
    desc: "Once your primary inbox is selected, click the + Add More icon to begin adding additional sending accounts to the campaign.",
  },
  {
    step: "03",
    icon: "📧",
    title: "Click 'Add Emails'",
    desc: "Click on Add Emails to open the inbox selector. You can search for and select any connected email account from your 360airo workspace.",
  },
  {
    step: "04",
    icon: "⚙️",
    title: "Configure Max Emails Per Day & Save",
    desc: "Select the additional sending inbox and configure the Max emails per day from each sender email — the default is 50, and you can increase it up to 500 per inbox. Once done, click Save Changes.",
    tip: "Example: If you set the max to 100 emails per day and assign 10 inboxes, your campaign will send up to 1,000 emails per day in total.",
    highlight: true,
  },
];

const faqs = [
  {
    q: "What is Inbox Rotation?",
    a: "Inbox Rotation — or email rotation — means sending emails from multiple email addresses instead of just one. This helps you avoid hitting individual sending limits, increases inbox placement over spam folders, and lets you manage multiple sender identities for different outreach campaigns or team members.",
  },
  {
    q: "Does Inbox Rotation improve email deliverability?",
    a: "Yes. Sending from multiple addresses instead of one prevents any single account from being flagged for high-volume sending. It maintains a positive sender reputation for each inbox and significantly increases the likelihood of your emails landing in the primary inbox rather than spam.",
  },
  {
    q: "Can I add multiple email domains for sending from one campaign?",
    a: "Yes. You can include unlimited email domains when sending from a single campaign in 360airo — giving you full flexibility to rotate across multiple brands, entities, or domains.",
  },
  {
    q: "What email platforms support Inbox Rotation in 360airo?",
    a: "360airo natively supports inbox rotation for Google Workspace, Office 365, SendGrid, Mailgun, Rediffmail, NameCheap, Amazon SES, and any SMTP/IMAP-based email account.",
  },
  {
    q: "How many rotating inboxes can I add to a campaign?",
    a: "You can add up to 50 sender email accounts to a single campaign in 360airo.",
  },
  {
    q: "Is there an additional cost for using Inbox Rotation?",
    a: "No. Inbox Rotation is included in all 360airo plans at no additional cost.",
  },
  {
    q: "Can I track the performance of individual inboxes?",
    a: "Yes. 360airo's reporting lets you monitor the performance of each sender account individually — including send volume, bounce rates, and response rates — so you can identify which inboxes are performing best.",
  },
  {
    q: "What are the best practices for maintaining a healthy sending reputation?",
    a: "Ensure your emails contain genuinely useful content, avoid spammy language and excessive formatting, honour unsubscribe requests promptly, warm up new inboxes gradually before adding them to high-volume rotations, and keep bounce rates low by verifying your prospect list.",
  },
  {
    q: "What happens if one of my sending accounts has an issue?",
    a: "If an email account encounters a sending issue, 360airo will automatically pause the campaign for the prospects scheduled to receive emails from that account. Once the issue is resolved, the campaign will resume automatically for those prospects — no manual intervention needed.",
  },
];



// ─── Component ───────────────────────────────────────────────────────────────

export default function AssignMultipleInboxesPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Assign Multiple Inboxes</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200
            dark:from-slate-800 dark:to-slate-700 text-2xl">
            📥
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Assign Multiple Inboxes
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to assign multiple email inboxes to your 360airo campaigns. Set up Inbox Rotation for better deliverability, higher daily sending volumes, and automatic load distribution across all your sending accounts.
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
        <section className="mb-10" id="intro">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            How to Assign Multiple Inboxes to a Campaign
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            While creating any campaign in 360airo, you can assign multiple inboxes during the Channel Setup step. This enables Inbox Rotation — where 360airo distributes sends across all assigned accounts automatically and randomly, keeping your sending patterns natural and your deliverability high.
          </p>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            It is important to note that you cannot specify which prospects receive emails from which sending account — the distribution is entirely random across all assigned inboxes. This is by design, as randomisation prevents predictable patterns that spam filters look for.
          </p>
        </section>

        {/* Navigation path */}
        <section className="mb-8" id="nav-path">
          <div className="p-4 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {["Campaigns", "Create / Edit Campaign", "Channel Setup", "Email Section", "+ Add More"].map((seg, i, arr) => (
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
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step}
                className={`rounded-xl overflow-hidden border
                  ${s.highlight
                    ? "border-blue-200 dark:border-blue-500/30"
                    : "border-slate-200 dark:border-slate-700/60"
                  }`}>
                {/* Header */}
                <div className={`flex items-center gap-4 px-5 py-3 border-b
                  ${s.highlight
                    ? "bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/30"
                    : "bg-slate-100 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/60"
                  }`}>
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                    ${s.highlight
                      ? "bg-blue-100 dark:bg-blue-500/20"
                      : "bg-slate-200 dark:bg-slate-700"
                    }`}>
                    {s.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      Step {s.step}
                    </span>
                    <h3 className={`font-semibold text-sm
                      ${s.highlight
                        ? "text-blue-700 dark:text-blue-300"
                        : "text-slate-900 dark:text-white"
                      }`}>
                      {s.title}
                    </h3>
                  </div>
                </div>
                {/* Body */}
                <div className={`px-5 py-4 space-y-3
                  ${s.highlight
                    ? "bg-blue-50/40 dark:bg-blue-500/5"
                    : "bg-slate-50 dark:bg-slate-800/20"
                  }`}>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>
                  {s.tip && (
                    <div className="flex items-start gap-2 p-3 rounded-lg
                      border border-amber-200 dark:border-amber-500/30
                      bg-amber-50 dark:bg-amber-500/10">
                      <span className="text-sm flex-shrink-0">💡</span>
                      <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">{s.tip}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How distribution works */}
        <section className="mb-10" id="distribution">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            How Send Distribution Works
          </h2>

          {/* Example callout */}
          <div className="p-5 rounded-xl mb-5
            border border-purple-200 dark:border-purple-500/30
            bg-purple-50 dark:bg-purple-500/10">
            <p className="text-xs font-bold text-purple-700 dark:text-purple-300 mb-2 uppercase tracking-widest">
              📖 Example
            </p>
            <p className="text-sm leading-relaxed text-purple-700 dark:text-purple-300">
              If you have <strong>100 prospects</strong>, <strong>5 rotating inboxes</strong>, and a max of <strong>20 emails per day</strong> per sender — 360airo will distribute the sends randomly. Each inbox will reach out to approximately 20 prospects per day in a random order. No single inbox dominates the send volume, and no prospect is guaranteed to receive from a specific account.
            </p>
          </div>

          {/* Visual distribution diagram */}
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="px-4 py-2 flex items-center gap-2
              bg-slate-200 dark:bg-slate-700
              border-b border-slate-300 dark:border-slate-600">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 ml-2">
                360airo — Channel Setup → Inbox Rotation Distribution
              </span>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6">
              <div className="flex flex-col items-center gap-3">

                {/* Prospect pool */}
                <div className="w-full max-w-sm px-4 py-3 rounded-xl text-center
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    👥 100 Prospects
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Assigned to campaign
                  </p>
                </div>

                {/* Arrow */}
                <div className="flex flex-col items-center">
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600" />
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {/* Rotation engine */}
                <div className="w-full max-w-sm px-4 py-3 rounded-xl text-center
                  border border-blue-200 dark:border-blue-500/30
                  bg-blue-50 dark:bg-blue-500/10">
                  <p className="text-xs font-bold text-blue-700 dark:text-blue-300">
                    🔄 360airo Random Distribution Engine
                  </p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 opacity-80 mt-0.5">
                    Max 20 emails/day per inbox
                  </p>
                </div>

                {/* Arrow */}
                <div className="flex flex-col items-center">
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600" />
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {/* 5 inboxes */}
                <div className="w-full grid grid-cols-5 gap-2">
                  {["Inbox 1", "Inbox 2", "Inbox 3", "Inbox 4", "Inbox 5"].map((inbox, i) => (
                    <div key={inbox}
                      className="p-2 rounded-xl text-center
                        border border-green-200 dark:border-green-500/30
                        bg-green-50 dark:bg-green-500/10">
                      <p className="text-xs font-bold text-green-700 dark:text-green-300">📧</p>
                      <p className="text-xs text-green-600 dark:text-green-400 mt-0.5">{inbox}</p>
                      <p className="text-xs font-mono text-green-600 dark:text-green-400 opacity-70">
                        ~20/day
                      </p>
                    </div>
                  ))}
                </div>

                {/* Result */}
                <div className="w-full max-w-sm px-4 py-3 rounded-xl text-center
                  border border-teal-200 dark:border-teal-500/30
                  bg-teal-50 dark:bg-teal-500/10 mt-1">
                  <p className="text-xs font-bold text-teal-700 dark:text-teal-300">
                    ✅ 100 emails sent per day total
                  </p>
                  <p className="text-xs text-teal-600 dark:text-teal-400 opacity-80 mt-0.5">
                    Distributed randomly — natural, inbox-safe sending
                  </p>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Sending limit calculator */}
        <section className="mb-10" id="calculator">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Daily Send Volume Calculator
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Total Daily Sends = Inboxes × Max Emails Per Day Per Inbox
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {[
                { inboxes: 5,  maxPerDay: 50,  total: 250,   label: "Starter setup" },
                { inboxes: 10, maxPerDay: 100, total: 1000,  label: "Growth setup" },
                { inboxes: 20, maxPerDay: 200, total: 4000,  label: "Scale setup" },
                { inboxes: 50, maxPerDay: 500, total: 25000, label: "Enterprise setup" },
              ].map((row, i) => (
                <div key={row.label}
                  className={`flex items-center gap-4 px-5 py-3
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                  <p className="text-xs text-slate-500 dark:text-slate-400 w-28 flex-shrink-0">{row.label}</p>
                  <div className="flex items-center gap-2 flex-1 flex-wrap">
                    <code className="text-xs font-mono px-2 py-1 rounded
                      bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                      {row.inboxes} inboxes
                    </code>
                    <span className="text-xs text-slate-400">×</span>
                    <code className="text-xs font-mono px-2 py-1 rounded
                      bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                      {row.maxPerDay}/day
                    </code>
                    <span className="text-xs text-slate-400">=</span>
                    <code className="text-xs font-mono px-2 py-1 rounded font-bold
                      bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
                      {row.total.toLocaleString()} emails/day
                    </code>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-10" id="faqs">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                <div className="px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Q: {faq.q}
                  </p>
                </div>
                <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/20">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    A: {faq.a}
                  </p>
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
            { href: "#intro",        label: "Overview" },
            { href: "#nav-path",     label: "Navigation Path" },
            { href: "#steps",        label: "4-Step Setup Guide" },
            { href: "#distribution", label: "How Distribution Works" },
            { href: "#calculator",   label: "Send Volume Calculator" },
            { href: "#faqs",         label: "FAQs (9)" },
          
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