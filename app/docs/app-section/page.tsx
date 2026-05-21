import Link from "next/link";
import { ChevronRight } from "lucide-react";

const appSections = [
  {
    icon: "🚀",
    title: "Quick Start",
    description: "Get started quickly with 360airo. Access onboarding guides, setup checklists, and walkthrough videos to launch your first campaign in minutes.",
    links: [
      { label: "About 360airo",       href: "/docs/about" },
      { label: "Our USP",             href: "/docs/usp" },
      { label: "Free Trial Features", href: "/docs/free-trial" },
    ],
  },
  {
    icon: "📊",
    title: "Campaign Dashboard",
    description: "Your central command center. View all active, paused, and completed campaigns. Monitor real-time stats including sent, opened, clicked, and replied counts.",
    links: [
      { label: "Email Campaign",    href: "/docs/email-campaign" },
      { label: "Multichannel Drip", href: "/docs/multichannel" },
      { label: "Campaign Settings", href: "/docs/campaign-settings" },
    ],
  },
  {
    icon: "👥",
    title: "Prospects",
    description: "Manage all your leads and contacts in one place. Upload via CSV, import from CRM, find new leads using LeadFinder, and track each prospect's status and activity.",
    links: [
      { label: "Prospects Overview",  href: "/docs/prospects" },
      { label: "Prospect Category",   href: "/docs/prospect-category" },
    ],
  },
  {
    icon: "🏢",
    title: "Companies",
    description: "View and manage company-level data. Group prospects by company, track engagement at the account level, and assign owners for ABM-style outreach.",
    links: [
      { label: "Companies Section", href: "/docs/companies" },
    ],
  },
  {
    icon: "📈",
    title: "Reports",
    description: "Deep-dive into your outreach performance. Access campaign dashboards, team leaderboards, email activity, calling reports, LinkedIn stats, and A/B test results.",
    links: [
      { label: "Analytics Overview", href: "/docs/analytics" },
    ],
  },
  {
    icon: "📥",
    title: "Campaign Inbox",
    description: "Handle all replies in one unified inbox. View, respond, and manage prospect conversations without switching between email accounts or tools.",
    links: [
      { label: "Inbox Rotation", href: "/docs/inbox-rotation" },
      { label: "Connect Gmail",   href: "/docs/gmail" },
      { label: "Connect Outlook", href: "/docs/outlook" },
    ],
  },
  {
    icon: "✅",
    title: "Tasks",
    description: "Manage your daily outreach tasks — manual emails, LinkedIn actions, phone calls, and WhatsApp messages — all organized in a single task manager view.",
    links: [
      { label: "Multichannel Drip", href: "/docs/multichannel" },
      { label: "Channel Setup",     href: "/docs/channel-setup" },
    ],
  },
  {
    icon: "🔍",
    title: "LeadFinder",
    description: "Discover and import new prospects directly inside 360airo. Search by job title, company, industry, location, and more to build targeted prospect lists instantly.",
    links: [
      { label: "LeadFinder Guide", href: "/docs/lead-finder" },
    ],
  },
  {
    icon: "⚙️",
    title: "Settings",
    description: "Configure your 360airo workspace. Manage email accounts, warmup settings, team members, roles, billing, integrations, API keys, and security preferences.",
    links: [
      { label: "Settings Overview", href: "/docs/settings" },
      { label: "Team & Roles",      href: "/docs/team" },
      { label: "Billing",           href: "/docs/billing" },
    ],
  },
];

export default function AppSectionPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/docs/about" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
            Quick Start
          </Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">App Section</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          App Section
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to use the 360airo app section to access campaigns, prospects,
          reports, settings, and integrations for comprehensive cold email outreach.
        </p>

        {/* Updated */}
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Intro */}
        <section className="mb-10" id="overview">
          <p className="leading-relaxed text-base mb-4 text-slate-700 dark:text-slate-300">
            The App Section in{" "}
            <a
              href="https://360airo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              360airo
            </a>{" "}
            serves as your centralized hub for accessing all platform features,
            tools, and integrations. It provides organized access to campaign
            management, prospect tools, reporting, settings, and third-party
            integrations — helping you efficiently navigate and utilize all
            360airo capabilities for your cold email outreach.
          </p>

          {/* App nav preview */}
          <div className="p-4 rounded-xl
            border border-slate-200 dark:border-slate-700
            bg-slate-50 dark:bg-slate-800/50">
            <p className="text-xs uppercase tracking-widest mb-3 font-semibold
              text-slate-400 dark:text-slate-500">
              App Navigation Overview
            </p>
            <div className="flex flex-wrap gap-2">
              {appSections.map((s) => (
                <span key={s.title} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                  bg-slate-200 dark:bg-slate-700
                  text-slate-700 dark:text-slate-300">
                  {s.icon} {s.title}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* App Section Cards */}
        <section className="mb-12" id="sections">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Inside the App
          </h2>
          <div className="space-y-5">
            {appSections.map((section, index) => (
              <div
                key={section.title}
                id={section.title.toLowerCase().replace(/\s+/g, "-")}
                className="p-6 rounded-xl transition-all duration-200
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0
                    bg-slate-200 dark:bg-slate-700">
                    {section.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-400 dark:text-slate-600">
                      0{index + 1}
                    </span>
                    <h3 className="font-semibold text-base text-slate-900 dark:text-white">
                      {section.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
                  {section.description}
                </p>

                {/* Related Links */}
                {section.links.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {section.links.map((link) => (
                      <Link key={link.href} href={link.href}
                        className="flex items-center gap-1 px-3 py-1 rounded-md text-xs transition-all
                          border border-slate-300 dark:border-slate-600
                          text-slate-500 dark:text-slate-400
                          hover:text-blue-600 dark:hover:text-blue-400
                          hover:border-blue-400 dark:hover:border-blue-500/50">
                        {link.label}
                        <ChevronRight className="w-3 h-3" />
                      </Link>
                    ))}
                  </div>
                )}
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
            Ready to explore 360airo?
          </h3>
          <p className="mb-6 text-slate-600 dark:text-slate-400">
            Log in to your 360airo workspace and start navigating the app sections.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://360airo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-lg text-sm font-medium transition-colors
                bg-blue-600 hover:bg-blue-700 text-white"
            >
              Open 360airo App →
            </a>
            <Link
              href="/docs/email-campaign"
              className="px-6 py-2.5 rounded-lg text-sm font-medium transition-all
                border border-slate-300 dark:border-slate-600
                text-slate-700 dark:text-slate-300
                hover:border-slate-400 dark:hover:border-slate-500
                hover:text-slate-900 dark:hover:text-white"
            >
              Create Your First Campaign →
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
          <Link href="/docs/features"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Features Snapshot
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
            <a href="#sections" className="text-xs block py-0.5 font-medium transition-colors
              text-slate-700 dark:text-slate-300
              hover:text-blue-600 dark:hover:text-blue-400">
              Inside the App
            </a>
          </li>
          {appSections.map((s) => (
            <li key={s.title} className="pl-3">
              <a
                href={`#${s.title.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-xs flex items-center gap-1.5 py-0.5 transition-colors
                  text-slate-500 dark:text-slate-500
                  hover:text-blue-600 dark:hover:text-blue-400"
              >
                <span>{s.icon}</span>
                <span>{s.title}</span>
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