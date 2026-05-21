import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const removalSteps = [
  {
    step: "01",
    icon: "🔍",
    title: "Identify Which Blacklist Your Domain Is On",
    items: [
      "Use a blacklist lookup tool to check which blacklists your domain has been added to.",
      "Recommended tools: MX Toolbox, Blacklist Master, or Spamhaus.",
      "Check all your sending domains — not just your primary domain.",
    ],
  },
  {
    step: "02",
    icon: "🕵️",
    title: "Investigate the Reason for Blacklisting",
    items: [
      "Review the blacklist's website or contact their support team to determine why your domain was listed.",
      "Common reasons include: sending spam, malware on your website, phishing activity, or poor email authentication practices.",
    ],
  },
  {
    step: "03",
    icon: "🔧",
    title: "Resolve the Underlying Issue",
    items: [
      "Remove spam or invalid email addresses from your mailing list.",
      "Scan your website and infrastructure for malware or security vulnerabilities.",
      "Improve your email authentication setup — ensure SPF, DKIM, and DMARC records are correctly configured.",
      "Review your sending practices and volume to identify and fix any patterns that triggered the blacklist.",
    ],
  },
  {
    step: "04",
    icon: "📬",
    title: "Request Removal from the Blacklist",
    items: [
      "Follow the delisting process specific to the blacklist you are listed on.",
      "This may involve filling out a removal form, providing documentation of the corrective steps taken, or emailing the blacklist's support team directly.",
      "Each blacklist has its own process — refer to their website for exact instructions.",
    ],
  },
  {
    step: "05",
    icon: "📊",
    title: "Monitor Your Domain Reputation",
    items: [
      "After delisting, continue to monitor your email deliverability and domain reputation.",
      "Recommended tools: Google Postmaster Tools, SenderScore, or Cisco Talos Intelligence.",
      "Set up regular monitoring checks — at least once per week during active campaign periods.",
    ],
  },
  {
    step: "06",
    icon: "✅",
    title: "Maintain Good Email Practices",
    items: [
      "Only send emails to contacts who have opted in or given permission to be contacted.",
      "Provide a clear and functional unsubscribe option in every email.",
      "Regularly update and clean your mailing list — remove inactive, invalid, or bounced addresses.",
    ],
  },
];

const adminSteps = [
  {
    icon: "🔐",
    title: "Implement Email Authentication Protocols",
    desc: "Set up SPF, DKIM, and DMARC records for your domain to prevent spammers from spoofing your domain name and sending fraudulent emails on your behalf.",
  },
  {
    icon: "📡",
    title: "Monitor Email Traffic",
    desc: "Monitor your outgoing email traffic for suspicious activity or unexpected spamming attempts. Take immediate action to block any anomalous traffic patterns.",
  },
  {
    icon: "🏢",
    title: "Use a Reputable Email Service Provider",
    desc: "Send your cold email campaigns through a reputable platform — like 360airo — that has bounce handling, feedback loops, and deliverability monitoring built in.",
  },
  {
    icon: "📝",
    title: "Check Your Email Content",
    desc: "Avoid spam trigger patterns: excessive capitalisation, misleading subject lines, too many hyperlinks, or aggressive promotional language. Keep content clean and relevant.",
  },
  {
    icon: "🧹",
    title: "Maintain a Clean Email List",
    desc: "Regularly remove inactive or invalid addresses from your list. Never purchase email lists or use outdated contact data — these are leading causes of blacklisting.",
  },
];

const coldEmailPrevention = [
  {
    icon: "📧",
    title: "Use a Reputable Sending Platform",
    desc: "Send through 360airo which enforces best practices, handles bounces automatically, and monitors your sending reputation in real time.",
  },
  {
    icon: "✋",
    title: "Get Permission Before Sending",
    desc: "Only send to contacts who have given permission or clear intent to receive your outreach. Never send to purchased or scraped email lists.",
  },
  {
    icon: "🧹",
    title: "Keep Your List Clean",
    desc: "Remove inactive, invalid, and bounced addresses regularly. Use 360airo's built-in email validation agent to catch bad addresses before they impact deliverability.",
  },
  {
    icon: "✍️",
    title: "Optimise Email Content",
    desc: "Avoid spam trigger words (\"free\", \"urgent\", \"limited time offer\"), excessive punctuation, all-caps subject lines, and too many hyperlinks in a single email.",
  },
  {
    icon: "🔐",
    title: "Authenticate Your Emails",
    desc: "Ensure SPF, DKIM, and DMARC records are correctly configured for every sending domain — this is a baseline requirement for modern cold email deliverability.",
  },
  {
    icon: "📈",
    title: "Monitor Your Email Metrics",
    desc: "Track open rates, click-through rates, and bounce rates. A high bounce rate or sustained low engagement signals to ESPs that your emails are unwanted — a direct path to blacklisting.",
  },
];

const lookupProviders = [
  {
    name: "MX Toolbox",
    url: "https://mxtoolbox.com/blacklists.aspx",
    desc: "Checks 100+ blacklists simultaneously — the most widely used blacklist lookup tool.",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
  },
  {
    name: "Spamhaus",
    url: "https://www.spamhaus.org/lookup/",
    desc: "Industry-standard blacklist authority. Listed here is one of the most damaging blacklist entries.",
    badge: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300",
  },
  {
    name: "Barracuda Central",
    url: "https://www.barracudacentral.org/lookups/",
    desc: "Barracuda's Reputation Block List — widely used by corporate email filters.",
    badge: "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300",
  },
  {
    name: "Cisco Talos Intelligence",
    url: "https://talosintelligence.com/reputation_center/",
    desc: "Cisco's threat intelligence platform — used by enterprise-grade email security gateways.",
    badge: "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300",
  },
  {
    name: "SURBL",
    url: "http://www.surbl.org/surbl-analysis",
    desc: "URI-based blacklist used heavily by spam filters to block domains found in email body links.",
    badge: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
  },
  {
    name: "Invaluement",
    url: "https://www.invaluement.com/lookup/",
    desc: "Focuses on spam sent from low-reputation senders — common in high-volume cold email.",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
  },
  {
    name: "MultiRBL",
    url: "http://multirbl.valli.org/lookup/",
    desc: "Queries multiple real-time blackhole lists simultaneously for comprehensive coverage.",
    badge: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  },
];



// ─── Component ───────────────────────────────────────────────────────────────

export default function DomainInBlacklistPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-accounts" className="hover:text-blue-500 dark:hover:text-blue-400">Email Accounts</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Domain In Blacklist</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Domain In Blacklist
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          If your sending domain has been added to an email blacklist, your cold emails will fail to reach inboxes — regardless of your campaign quality. This guide walks you through identifying the blacklist, resolving the root cause, requesting removal, and preventing future blacklisting.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Alert banner */}
        <section className="mb-10" id="alert">
          <div className="p-5 rounded-xl
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <h3 className="font-semibold text-sm mb-2 text-red-700 dark:text-red-200">
              🚨 Is Your Domain Blacklisted?
            </h3>
            <p className="text-sm leading-relaxed text-red-700 dark:text-red-200">
              Signs your domain may be blacklisted include: sudden drops in open rates, emails landing in spam folders across Gmail and Outlook, high bounce rates, or direct bounce messages mentioning blacklist rejection. Run a lookup immediately using the tools listed in this guide.
            </p>
          </div>
        </section>

        {/* Removal steps */}
        <section className="mb-10" id="removal-steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Steps to Get Your Domain Off a Blacklist
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these steps in order. Skipping the root cause investigation (Step 2–3) before requesting removal often results in re-blacklisting within days.
          </p>
          <div className="space-y-4">
            {removalSteps.map((s) => (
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

        {/* Lookup providers */}
        <section className="mb-10" id="lookup-providers">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Reputable Blacklist Lookup Tools
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Use these tools to check whether your domain or IP address appears on any major blacklists. Check regularly — at least once per week during active campaign periods.
          </p>
          <div className="space-y-2">
            {lookupProviders.map((provider) => (
              <a
                key={provider.name}
                href={provider.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${provider.badge}`}>
                    {provider.name}
                  </span>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{provider.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors flex-shrink-0
                  text-slate-400 dark:text-slate-600
                  group-hover:text-blue-600 dark:group-hover:text-blue-400" />
              </a>
            ))}
          </div>
          <div className="mt-4 p-4 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-200">
              💡 <strong>Tip:</strong> Start with <strong>MX Toolbox</strong> — it checks 100+ blacklists in a single query and is the fastest way to get a comprehensive picture of your domain's blacklist status.
            </p>
          </div>
        </section>

        {/* Admin steps */}
        <section className="mb-10" id="admin-steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Additional Steps for Email Administrators
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Once you've been delisted, your email administrator should implement these measures to prevent future blacklisting.
          </p>
          <div className="space-y-3">
            {adminSteps.map((s) => (
              <div key={s.title} className="flex items-start gap-4 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-2xl flex-shrink-0">{s.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{s.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cold email prevention */}
        <section className="mb-10" id="cold-email-prevention">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Cold Email Best Practices to Prevent Blacklisting
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            From a cold outreach perspective, these practices are your first line of defence against getting blacklisted.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {coldEmailPrevention.map((item) => (
              <div key={item.title} className="flex items-start gap-3 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-0.5">{item.title}</p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Authentication callout */}
        <section className="mb-10" id="authentication">
          <div className="p-5 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-3 text-green-700 dark:text-green-200">
              ✅ Email Authentication Baseline — SPF, DKIM & DMARC
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { protocol: "SPF", desc: "Specifies which mail servers are authorised to send email on behalf of your domain." },
                { protocol: "DKIM", desc: "Adds a cryptographic signature to every email — proving it hasn't been tampered with in transit." },
                { protocol: "DMARC", desc: "Tells receiving servers what to do with emails that fail SPF or DKIM checks — reject, quarantine, or monitor." },
              ].map((item) => (
                <div key={item.protocol} className="p-3 rounded-lg
                  border border-green-200 dark:border-green-500/20
                  bg-green-100/50 dark:bg-green-500/5">
                  <p className="text-xs font-bold font-mono text-green-700 dark:text-green-300 mb-1">{item.protocol}</p>
                  <p className="text-xs leading-relaxed text-green-700 dark:text-green-200">{item.desc}</p>
                </div>
              ))}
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
            { href: "#alert",                  label: "🚨 Is Your Domain Blacklisted?" },
            { href: "#removal-steps",          label: "Removal Steps" },
            { href: "#lookup-providers",       label: "Blacklist Lookup Tools" },
            { href: "#admin-steps",            label: "Steps for Admins" },
            { href: "#cold-email-prevention",  label: "Cold Email Best Practices" },
            { href: "#authentication",         label: "✅ SPF, DKIM & DMARC" },
           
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