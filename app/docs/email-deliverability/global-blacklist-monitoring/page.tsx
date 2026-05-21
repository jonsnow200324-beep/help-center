import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const howItWorksSteps = [
  {
    step: "01",
    icon: "🔍",
    title: "Automated Weekly Checks",
    items: [
      "360airo performs an automated blacklist check for all your sending domains once every week.",
      "The system scans all major global blacklists to detect if any of your domains have been flagged.",
      "No manual action is required — the monitoring runs silently in the background on a fixed schedule.",
    ],
  },
  {
    step: "02",
    icon: "⏸️",
    title: "Automatic Campaign Pausing",
    items: [
      "If a domain that is part of an active campaign is found on a blacklist, 360airo automatically pauses that campaign.",
      "This ensures no further emails are dispatched using the blacklisted domain — preventing additional reputation damage.",
      "The pause is immediate and applies to all sequences within the affected campaign.",
    ],
  },
  {
    step: "03",
    icon: "🔔",
    title: "Instant Notification",
    items: [
      "Once the campaign is paused, you receive an immediate notification alerting you to the blacklisting issue.",
      "The notification identifies which domain was flagged and which campaigns were paused as a result.",
    ],
  },
  {
    step: "04",
    icon: "🛠️",
    title: "Corrective Action & Resume",
    items: [
      "Review the blacklist report in Team Settings → Domain Health.",
      "Work to remove your domain from the identified blacklist before resuming outreach.",
      "In some cases, domains are automatically delisted within 2–3 weeks — monitor their status regularly.",
      "Once delisted, resume your campaign from where it was paused.",
    ],
  },
];

const blacklists = [
  "ivmURI",
  "SORBS SPAM",
  "SORBS SMTP",
  "Nordspam DBL",
  "Spamhaus DBL",
  "0SPAM",
  "0SPAM RBL",
  "IMP SPAM",
  "MSRBL Spam",
  "Nordspam BL",
  "NIXSPAM",
  "RATS Spam",
  "SPAMCOP",
];

const whyItMatters = [
  {
    icon: "📬",
    title: "Inbox vs. Spam",
    desc: "If your domain is blacklisted, a high percentage — or even 100% — of your emails will land in the spam folder instead of the inbox.",
    color: "border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10",
    textColor: "text-red-700 dark:text-red-300",
  },
  {
    icon: "🏆",
    title: "Sender Reputation",
    desc: "A blacklisted domain damages your sender reputation over time, making it progressively harder to reach your intended audience.",
    color: "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10",
    textColor: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "⚖️",
    title: "Stricter Spam Regulations",
    desc: "With increasingly strict spam regulations from Gmail, Outlook, and global compliance bodies, proactive blacklist monitoring is no longer optional.",
    color: "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10",
    textColor: "text-blue-700 dark:text-blue-300",
  },
];



// ─── Component ───────────────────────────────────────────────────────────────

export default function GlobalBlacklistMonitoringPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-accounts" className="hover:text-blue-500 dark:hover:text-blue-400">Email Accounts</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Global Blacklist Monitoring AI Agent</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200
            dark:from-slate-800 dark:to-slate-700 text-2xl">
            🤖
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Global Blacklist Monitoring AI Agent
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          360airo automatically monitors all domains used in your email campaigns against major global blacklists — pausing campaigns instantly if a domain is flagged, so your sender reputation stays protected without any manual effort.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Why it matters */}
        <section className="mb-10" id="why-it-matters">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Why is Blacklist Monitoring Important?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-5">
            With stricter spam regulations now enforced by major email providers and global compliance bodies, blacklist monitoring has become essential for anyone running cold email outreach. A single domain blacklisting can silently destroy your entire campaign's deliverability.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {whyItMatters.map((item) => (
              <div key={item.title}
                className={`p-4 rounded-xl border ${item.color}`}>
                <span className="text-2xl block mb-2">{item.icon}</span>
                <p className={`text-xs font-bold mb-1 ${item.textColor}`}>{item.title}</p>
                <p className={`text-xs leading-relaxed ${item.textColor} opacity-90`}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="mb-10" id="how-it-works">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How Does 360airo's Blacklist Monitoring AI Agent Work?
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The entire process is automated — from detection to campaign pausing to notification.
          </p>

          {/* Visual flow */}
          <div className="p-5 rounded-xl mb-5
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs font-semibold uppercase tracking-widest mb-4
              text-slate-400 dark:text-slate-500">
              Automated Monitoring Flow
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                { icon: "📅", label: "Weekly Scan" },
                { icon: "🔍", label: "Check Blacklists" },
                { icon: "🚨", label: "Flag Detected" },
                { icon: "⏸️", label: "Auto-Pause Campaign" },
                { icon: "🔔", label: "Notify You" },
                { icon: "🛠️", label: "Fix & Resume" },
              ].map((step, i, arr) => (
                <span key={step.label} className="flex items-center gap-2">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xl">{step.icon}</span>
                    <span className="text-xs text-center text-slate-500 dark:text-slate-400 max-w-16">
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

          <div className="space-y-4">
            {howItWorksSteps.map((s) => (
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

        {/* Pro tip */}
        <section className="mb-10" id="pro-tip">
          <div className="p-5 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-2 text-green-700 dark:text-green-200">
              👍 Pro Tip — Keep Backup Domains Ready
            </h3>
            <p className="text-sm leading-relaxed text-green-700 dark:text-green-200">
              It's best practice to have backup domains and sending mailboxes ready at all times. If one of your domains gets blacklisted, you can immediately replace it with a clean backup domain and continue your outreach without interruption — while the blacklisted domain goes through the delisting process.
            </p>
          </div>
        </section>

        {/* Where to find the report */}
        <section className="mb-10" id="blacklist-report">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Where to Find the Global Blacklist Report
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Reports are auto-generated every week and are accessible inside your 360airo workspace.
          </p>
          <div className="p-4 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {["Team Settings", "Domain Health", "Blacklist Report"].map((seg, i, arr) => (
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

        {/* Domain Health UI mockup */}
        <section className="mb-10" id="ui-mockup">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Domain Health — Blacklist Report Interface
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            {/* Chrome bar */}
            <div className="px-4 py-2 flex items-center gap-2
              bg-slate-200 dark:bg-slate-700
              border-b border-slate-300 dark:border-slate-600">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 ml-2">
                360airo — Team Settings → Domain Health
              </span>
            </div>

            {/* Toolbar */}
            <div className="flex items-center justify-between px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Blacklist Report
                  <span className="ml-2 text-xs font-normal text-slate-400 dark:text-slate-500">
                    Auto-generated weekly
                  </span>
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Last scan: March 30, 2026</p>
              </div>
              <span className="text-xs font-bold px-2 py-1 rounded-full
                bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
                ✅ Scan Complete
              </span>
            </div>

            {/* Rows */}
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50 bg-white dark:bg-slate-900">

              {/* Clean domain */}
              <div className="px-5 py-3 flex items-center justify-between
                bg-slate-50 dark:bg-slate-800/20">
                <div className="flex items-center gap-3">
                  <span className="text-sm">🌐</span>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">outreach.yourdomain.com</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">Checked against 13 blacklists</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full
                  bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
                  ✅ Clean
                </span>
              </div>

              {/* Blacklisted domain */}
              <div className="px-5 py-3 flex items-center justify-between
                bg-red-50 dark:bg-red-500/5">
                <div className="flex items-center gap-3">
                  <span className="text-sm">🌐</span>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">mail.anotherdomain.com</p>
                    <p className="text-xs text-red-500 dark:text-red-400">Found on: Spamhaus DBL, SPAMCOP</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full
                    bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400">
                    🚨 Blacklisted
                  </span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full
                    bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400">
                    ⏸️ Campaign Paused
                  </span>
                </div>
              </div>

              {/* Clean domain 2 */}
              <div className="px-5 py-3 flex items-center justify-between
                bg-slate-50 dark:bg-slate-800/20">
                <div className="flex items-center gap-3">
                  <span className="text-sm">🌐</span>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">send.thirddomain.io</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">Checked against 13 blacklists</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full
                  bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
                  ✅ Clean
                </span>
              </div>

            </div>
            <div className="px-5 py-3
              border-t border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <p className="text-xs text-slate-400 dark:text-slate-500">
                🔍 You can also check domain blacklist status manually using{" "}
                <a href="https://mxtoolbox.com" target="_blank" rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline">
                  MXToolBox ↗
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* Major Blacklists */}
        <section className="mb-10" id="major-blacklists">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Major Blacklists Monitored
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            360airo automatically pauses your campaign if your domain is detected on any one of the following blacklists. You can also independently verify your domain's status using a tool like{" "}
            <a href="https://mxtoolbox.com" target="_blank" rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline">
              MXToolBox ↗
            </a>.
          </p>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                13 Blacklists Monitored
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-0 divide-y divide-slate-200 dark:divide-slate-700/50">
              {blacklists.map((bl, i) => (
                <div key={bl}
                  className={`flex items-center gap-2 px-4 py-3
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                  <p className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">{bl}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Auto-delist note */}
        <section className="mb-10" id="delisting">
          <div className="p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              💡 Auto-Delisting Timeline
            </h3>
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              In many cases, domains are automatically delisted from blacklists within <strong>2–3 weeks</strong> — particularly for lower-severity flags. However, do not wait passively. Actively monitor your domain's blacklist status through Team Settings → Domain Health and take steps to contact the relevant blacklist provider if the delisting window extends beyond 3 weeks.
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
            { href: "#why-it-matters",    label: "Why It Matters" },
            { href: "#how-it-works",      label: "How It Works" },
            { href: "#pro-tip",           label: "👍 Pro Tip" },
            { href: "#blacklist-report",  label: "Finding the Report" },
            { href: "#ui-mockup",         label: "Domain Health Interface" },
            { href: "#major-blacklists",  label: "13 Blacklists Monitored" },
            { href: "#delisting",         label: "💡 Auto-Delisting Timeline" },
           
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