import Link from "next/link";
import { ChevronRight } from "lucide-react";

const settingsSections = [
  {
    icon: "📧",
    title: "Email Settings",
    color: "from-blue-500 to-blue-700",
    items: [
      { title: "Email Accounts",          desc: "Manage all connected inboxes, check health, daily limits, and warmup status." },
      { title: "Email Report",            desc: "See performance stats (deliverability, open/click/reply rates) for each inbox." },
      { title: "Email Warmup",            desc: "Enable or monitor warmup status to improve deliverability." },
      { title: "Buy Domains + Emails",    desc: "Purchase authenticated, warm-ready domains and inboxes within 360airo." },
      { title: "Team Inbox Settings",     desc: "Control reply assignment, tagging, and shared inbox behavior." },
      { title: "Domain Health",           desc: "Check and verify SPF, DKIM, DMARC setup for better deliverability." },
    ],
  },
  {
    icon: "📞",
    title: "Call Settings",
    color: "from-orange-500 to-orange-700",
    items: [
      { title: "Phone Numbers",       desc: "Add/manage virtual phone numbers for cold calling." },
      { title: "Call Balance Usage",  desc: "Track how your calling credits are being used across the team." },
    ],
  },
  {
    icon: "🔗",
    title: "Channels",
    color: "from-purple-500 to-purple-700",
    items: [
      { title: "LinkedIn Accounts",  desc: "Connect LinkedIn profiles to run multichannel campaigns." },
      { title: "WhatsApp Accounts",  desc: "Add WhatsApp numbers for chat-based follow-ups." },
      { title: "SMS Accounts",       desc: "Set up SMS gateways for sending text messages." },
    ],
  },
  {
    icon: "📋",
    title: "Logs",
    color: "from-slate-500 to-slate-700",
    items: [
      { title: "360airo Credit Usage", desc: "See how credits are consumed (leads, emails, tasks, etc.)." },
      { title: "CSV Import",           desc: "Track and view history of uploaded prospect lists." },
    ],
  },
  {
    icon: "🔌",
    title: "Integration Settings",
    color: "from-green-500 to-green-700",
    items: [
      { title: "Integrations",        desc: "Connect with CRMs (HubSpot, Pipedrive, Salesforce) or tools like Slack, Zapier, Make.com, Calendly, Clay.com." },
      { title: "Workflow Automation", desc: "Build automations like task creation, movement based on triggers." },
      { title: "Webhook / Slack",     desc: "Configure webhooks or push events into Slack." },
      { title: "AI Automations",      desc: "Use AI to create replies, tasks, or personalize content automatically." },
    ],
  },
  {
    icon: "👥",
    title: "Team Settings",
    color: "from-indigo-500 to-indigo-700",
    items: [
      { title: "User Management",                desc: "Add or remove users, and manage access." },
      { title: "Roles & Permissions",            desc: "Set role-based access to campaigns and settings." },
      { title: "Internal Emails and Domains",    desc: "Mark internal domains to avoid sending outreach emails to them." },
      { title: "Additional Security",            desc: "Enable 2FA, login restrictions, and other security settings." },
    ],
  },
  {
    icon: "⚙️",
    title: "Prospect Settings",
    color: "from-pink-500 to-pink-700",
    items: [
      { title: "Prospect Categories",        desc: "Classify prospects into groups like customers, leads, etc." },
      { title: "Prospect Settings",          desc: "Set default fields and behaviors for newly added prospects." },
      { title: "Custom Fields",              desc: "Add custom data fields (e.g., LinkedIn URL, Product Interest)." },
      { title: "Saved Filters",              desc: "Save commonly used filter combinations for prospect views." },
      { title: "Block List",                 desc: "Manage domains or emails you never want to contact." },
      { title: "Sending Holiday Calendars",  desc: "Pause email sends on specific holidays by country or region." },
      { title: "Duplicate Prospects",        desc: "Auto-detect and merge or block duplicate contacts." },
    ],
  },
];

export default function SettingsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/app-section" className="hover:text-blue-500 dark:hover:text-blue-400">App Section</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Settings</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Settings
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Take full control of your 360airo account. Manage connected channels, customize data fields, set security, and integrate third-party tools.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>
        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="leading-relaxed text-base text-slate-700 dark:text-slate-300">
            The Settings section gives you full control over your 360airo account — from managing connected email and calling channels, to customizing prospect fields, setting security preferences, and integrating with your favorite tools. This is where you configure key outreach behaviors, monitor usage, and fine-tune the platform to match your team&apos;s workflow.
          </p>
        </section>

        {/* All Settings */}
        <section className="mb-12" id="all-settings">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            All Settings
          </h2>
          <div className="space-y-6">
            {settingsSections.map((section) => (
              <div
                key={section.title}
                id={section.title.toLowerCase().replace(/\s+/g, "-")}
                className="rounded-xl overflow-hidden
                  border border-slate-200 dark:border-slate-700/60"
              >
                {/* Section Header */}
                <div className={`flex items-center gap-3 px-6 py-4 bg-gradient-to-r ${section.color}`}>
                  <span className="text-xl">{section.icon}</span>
                  <h3 className="font-semibold text-base text-white">{section.title}</h3>
                  <span className="ml-auto text-xs text-white/60 bg-white/10 px-2 py-0.5 rounded-full">
                    {section.items.length} options
                  </span>
                </div>

                {/* Items */}
                <div className="p-4 space-y-2 bg-white dark:bg-transparent">
                  {section.items.map((item) => (
                    <div key={item.title} className="flex items-start gap-3 p-3 rounded-lg transition-all
                      bg-slate-50 dark:bg-slate-800/40
                      hover:bg-slate-100 dark:hover:bg-slate-800">
                      <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-green-500 dark:text-green-400"
                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
                      </svg>
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{item.title}</p>
                        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
                      </div>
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
          <p className="text-sm text-slate-500 dark:text-slate-500">Did this page help you?</p>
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

        {/* Prev / Next */}
        <div className="flex items-center justify-between">
          <Link href="/docs/app-section/lead-finder"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← LeadFinder
          </Link>
          <Link href="/docs/email-campaign"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Email Campaign <ChevronRight className="w-4 h-4" />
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
            <a href="#overview" className="text-xs block py-0.5 transition-colors
              text-slate-500 dark:text-slate-400
              hover:text-blue-600 dark:hover:text-blue-400">
              Overview
            </a>
          </li>
          <li>
            <a href="#all-settings" className="text-xs block py-0.5 font-medium transition-colors
              text-slate-700 dark:text-slate-300
              hover:text-blue-600 dark:hover:text-blue-400">
              All Settings
            </a>
          </li>
          {settingsSections.map((s) => (
            <li key={s.title} className="pl-3">
              <a
                href={`#${s.title.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-xs flex items-center gap-1 py-0.5 transition-colors
                  text-slate-500 dark:text-slate-500
                  hover:text-blue-600 dark:hover:text-blue-400"
              >
                <span>{s.icon}</span>
                <span>{s.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}