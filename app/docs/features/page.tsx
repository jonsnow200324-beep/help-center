import Link from "next/link";
import { ChevronRight } from "lucide-react";

const featureCategories = [
  {
    title: "Channels & Campaigns",
    icon: "📡",
    gradient: "from-blue-500 to-blue-700",
    features: [
      "Email Campaigns", "LinkedIn Outreach", "WhatsApp Messaging", "Phone / Calling",
      "Multichannel Drips", "Unlimited Sequences", "Unified Campaign Inbox", "Team Inbox",
      "Task Manager", "Editable Preview", "Magic Content", "A/B Testing",
    ],
  },
  {
    title: "Email Deliverability",
    icon: "📬",
    gradient: "from-emerald-500 to-emerald-700",
    features: [
      "Email Throttling", "Gradual Campaign Rampup", "Spam Monitoring", "Email Warmup",
      "Free Email Verifications", "Inbox Rotation", "ESP Matching", "Do Not Contact List",
      "Domain Blacklist Monitoring", "Out-of-Office Rescheduler", "Auto-pause on Meetings Booked",
      "One-click Unsubscribe Link",
    ],
  },
  {
    title: "AI & Automation",
    icon: "🤖",
    gradient: "from-purple-500 to-purple-700",
    features: [
      "Smart Email AI Agent", "AI Email Copywriting Agent", "AI Replies Agent",
      "AI Sentiment Analysis Agent", "Email Sequence AI Agent", "AI Response Classifier Agent",
      "Out-of-Office Rescheduler AI Agent", "AI Automations", "Auto-pause on Meetings Booked",
    ],
  },
  {
    title: "Campaign Monitoring",
    icon: "📊",
    gradient: "from-cyan-500 to-cyan-700",
    features: [
      "Intelligent Auto-Pause", "Reply Detection", "Same Domain Reply Detection",
      "Spam Keyword Detection", "Broken Links Detection", "Missing Merge-Tags Detection",
      "Invalid Email Detection", "Email Bounce Threshold", "Open and Click Tracking",
      "Domain-level Limits", "Global Blacklist Monitoring",
    ],
  },
  {
    title: "LinkedIn Automation",
    icon: "💼",
    gradient: "from-indigo-500 to-indigo-700",
    features: [
      "Full LinkedIn Automation", "Co-pilot Mode", "Connection Request",
      "Send Message", "Send InMail", "LinkedIn Activity Tracking",
    ],
  },
  {
    title: "Phone & Calling",
    icon: "📞",
    gradient: "from-orange-500 to-orange-700",
    features: [
      "Manual Calling Tasks", "Power Dialer", "Mobile App", "Transfer and Forward",
      "Personalized Caller ID", "Listen, Whisper and Barge-In", "Call Recording and Review",
      "Country Code Numbers", "Local Area Code Numbers", "Call Dispositions",
    ],
  },
  {
    title: "Prospect Management",
    icon: "👥",
    gradient: "from-pink-500 to-pink-700",
    features: [
      "Max Emails/Day per Account", "CSV Upload", "Import from CRM",
      "Find Prospects (LeadFinder)", "Enrich from Tools (Clay)", "Inbound Leads (RB2B)",
      "Prospect Category", "Prospect Tags", "List Performance",
      "Hot Prospects", "Best Time to Send", "Add to DNC List",
    ],
  },
  {
    title: "Prospect Personalization",
    icon: "✍️",
    gradient: "from-amber-500 to-amber-700",
    features: [
      "Prospect Timezone Sending", "Merge Tags", "Add Custom Fields",
      "Personalization with Spintax", "Liquid Syntax (Advanced)", "Hyper-personalized Messaging",
      "Sending Holiday Calendar", "Data Enrichment",
    ],
  },
  {
    title: "Email Infrastructure",
    icon: "🏗️",
    gradient: "from-red-500 to-red-700",
    features: [
      "Buy Pre-setup Domains", "Buy Google Mailboxes", "Buy Microsoft 365 Mailboxes",
      "Buy SMTP Mailboxes", "O-Auth Setup", "Email Authentication Check", "Spam Test Reports",
    ],
  },
  {
    title: "Reports & Analytics",
    icon: "📈",
    gradient: "from-teal-500 to-teal-700",
    features: [
      "Campaign Dashboard", "Team Leaderboard", "Email Activity", "Sending Email Performance",
      "Link Clicks", "Click Tracking", "Email Tracking", "Calling Activity",
      "Call Dispositions", "LinkedIn Activity", "A/B Test Reports", "Templates Performance",
    ],
  },
  {
    title: "Team Management & Security",
    icon: "🔐",
    gradient: "from-slate-500 to-slate-700",
    features: ["Roles & Permissions", "2-Factor Authentication", "Enforce 2FA for Team"],
  },
  {
    title: "Integrations",
    icon: "🔗",
    gradient: "from-violet-500 to-violet-700",
    features: ["Salesforce", "HubSpot", "Pipedrive", "Zoho CRM", "Zapier", "Calendly", "Email Finder Tools"],
  },
  {
    title: "Agency Features",
    icon: "🏢",
    gradient: "from-fuchsia-500 to-fuchsia-700",
    features: [
      "Single Login for Multiple Clients", "Add DNC to Multiple Clients",
      "Add Unsubscribes to DNC", "Global Blocklist",
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-5xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/about" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Quick Start</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Features Snapshot</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Features Snapshot
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Explore all 360airo features including email outreach, LinkedIn automation,
          AI content, deliverability tools, calling, and team management capabilities.
        </p>

        {/* Updated */}
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Stats bar */}
        <section className="mb-10" id="stats">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Total Features", value: "100+", icon: "⚡" },
              { label: "Categories",     value: "13",   icon: "📂" },
              { label: "Integrations",   value: "7+",   icon: "🔗" },
              { label: "AI Agents",      value: "7",    icon: "🤖" },
            ].map((stat) => (
              <div key={stat.label} className="p-4 rounded-xl text-center
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {stat.value}
                </div>
                <div className="text-xs mt-0.5 text-slate-500 dark:text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Feature Categories Grid */}
        <section className="mb-12" id="all-features">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            All Features
          </h2>
          <div className="space-y-6">
            {featureCategories.map((cat) => (
              <div
                key={cat.title}
                id={cat.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}
                className="rounded-xl overflow-hidden
                  border border-slate-200 dark:border-slate-700/60
                  bg-white dark:bg-slate-800/30"
              >
                {/* Category Header */}
                <div className={`flex items-center gap-3 px-6 py-4 bg-gradient-to-r ${cat.gradient} bg-opacity-20`}>
                  <span className="text-xl">{cat.icon}</span>
                  <h3 className="font-semibold text-base text-white">{cat.title}</h3>
                  <span className="ml-auto text-xs text-white/60 bg-white/10 px-2 py-0.5 rounded-full">
                    {cat.features.length} features
                  </span>
                </div>

                {/* Features Grid */}
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {cat.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm
                      text-slate-700 dark:text-slate-300">
                      <svg
                        className="w-4 h-4 flex-shrink-0 text-green-500 dark:text-green-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="p-8 rounded-2xl text-center mb-10
          border border-blue-300 dark:border-blue-500/30
          bg-blue-50 dark:bg-blue-600/10"
          id="get-started"
        >
          <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Ready to explore all features?
          </h3>
          <p className="mb-6 text-slate-600 dark:text-slate-400">
            Start your 14-day free trial — no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://360airo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-lg text-sm font-medium transition-colors
                bg-blue-600 hover:bg-blue-700 text-white"
            >
              Start Free Trial
            </a>
            <Link
              href="/docs/app-section"
              className="px-6 py-2.5 rounded-lg text-sm font-medium transition-all
                border border-slate-300 dark:border-slate-600
                text-slate-700 dark:text-slate-300
                hover:border-slate-400 dark:hover:border-slate-500
                hover:text-slate-900 dark:hover:text-white"
            >
              Explore App Section →
            </Link>
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 mb-8 flex items-center justify-between
          border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-500">Did this page help you?</p>
          <div className="flex items-center gap-3">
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

        {/* Prev / Next */}
        <div className="flex items-center justify-between">
          <Link
            href="/docs/free-trial"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Free Trial Features
          </Link>
          <Link
            href="/docs/app-section"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            App Section <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      {/* Table of Contents */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-1.5">
          <li>
            <a href="#stats" className="text-xs block py-0.5 transition-colors
              text-slate-500 dark:text-slate-400
              hover:text-blue-600 dark:hover:text-blue-400">
              Overview Stats
            </a>
          </li>
          <li>
            <a href="#all-features" className="text-xs block py-0.5 font-medium transition-colors
              text-slate-700 dark:text-slate-300
              hover:text-blue-600 dark:hover:text-blue-400">
              All Features
            </a>
          </li>
          {featureCategories.map((cat) => (
            <li key={cat.title} className="pl-3">
              <a
                href={`#${cat.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`}
                className="text-xs flex items-center gap-1 py-0.5 transition-colors
                  text-slate-500 dark:text-slate-500
                  hover:text-blue-600 dark:hover:text-blue-400"
              >
                <span>{cat.icon}</span>
                <span className="truncate">{cat.title}</span>
              </a>
            </li>
          ))}
          <li>
            <a href="#get-started" className="text-xs block py-0.5 mt-1 transition-colors
              text-slate-500 dark:text-slate-400
              hover:text-blue-600 dark:hover:text-blue-400">
              Get Started
            </a>
          </li>
        </ul>
      </aside>

    </div>
  );
}