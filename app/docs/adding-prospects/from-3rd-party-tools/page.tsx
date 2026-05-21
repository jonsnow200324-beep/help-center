import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Integration = {
  icon: string;
  name: string;
  badge: string;
  badgeColor: string;
  desc: string;
  howTo: string[];
};

const integrations: Integration[] = [
  {
    icon: "🟠",
    name: "HubSpot",
    badge: "CRM",
    badgeColor: "bg-orange-100 dark:bg-orange-500/15 text-orange-600 dark:text-orange-400",
    desc: "HubSpot is one of the most popular CRM platforms. Integrate it with 360airo to sync your contacts and automatically push HubSpot leads into active campaigns.",
    howTo: [
      "Go to Settings → Integrations → CRM in 360airo.",
      "Click Connect next to HubSpot and authorize via OAuth.",
      "Map HubSpot contact fields (First Name, Last Name, Email, etc.) to 360airo prospect fields.",
      "Choose a campaign to push imported contacts into, then click Sync.",
    ],
  },
  {
    icon: "☁️",
    name: "Salesforce",
    badge: "CRM",
    badgeColor: "bg-blue-100 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400",
    desc: "Salesforce is an enterprise-grade CRM. Use the 360airo integration to pull leads and contacts from Salesforce directly into your outreach campaigns without any CSV exports.",
    howTo: [
      "Navigate to Settings → Integrations → CRM.",
      "Select Salesforce and authenticate using your Salesforce credentials.",
      "Choose the Salesforce object (Leads or Contacts) to import from.",
      "Map the fields and select your target campaign in 360airo.",
    ],
  },
  {
    icon: "🔵",
    name: "Zoho CRM",
    badge: "CRM",
    badgeColor: "bg-blue-100 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400",
    desc: "Zoho CRM users can connect their account to 360airo to import leads and contacts. Keep your sales pipeline in sync with your outreach efforts in real time.",
    howTo: [
      "Go to Settings → Integrations → CRM and select Zoho CRM.",
      "Authorize the connection via Zoho OAuth.",
      "Select which module to import from — Leads, Contacts, or custom modules.",
      "Map fields and assign to a 360airo campaign.",
    ],
  },
  {
    icon: "🔵",
    name: "Pipedrive",
    badge: "CRM",
    badgeColor: "bg-blue-100 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400",
    desc: "Pipedrive is a sales-focused CRM. Connect it to 360airo to pull people and deals into your cold email sequences, keeping your pipeline and outreach perfectly aligned.",
    howTo: [
      "Go to Settings → Integrations → CRM and click Pipedrive.",
      "Enter your Pipedrive API token to authorize.",
      "Choose to import People or Deals from your Pipedrive account.",
      "Map fields to 360airo prospect attributes and select a campaign.",
    ],
  },
  {
    icon: "⚡",
    name: "Zapier",
    badge: "Automation",
    badgeColor: "bg-amber-100 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400",
    desc: "Zapier lets you connect 360airo to 5,000+ apps without writing any code. Automatically add prospects from tools like Google Sheets, Typeform, Calendly, and more whenever a trigger event occurs.",
    howTo: [
      "Log in to your Zapier account and search for 360airo.",
      "Create a new Zap — choose a trigger app (e.g., Google Sheets row added).",
      "Set the action to 360airo → Add Prospect to Campaign.",
      "Map the trigger fields to prospect fields and turn the Zap on.",
    ],
  },
  {
    icon: "🔄",
    name: "Workflow Automation",
    badge: "Automation",
    badgeColor: "bg-amber-100 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400",
    desc: "360airo's native workflow automation lets you build trigger-based rules inside the platform — such as moving prospects between campaigns, updating statuses, or sending follow-ups based on specific conditions.",
    howTo: [
      "Go to Campaigns → select a campaign → Automation Rules.",
      "Click Add Rule and choose a trigger (e.g., Prospect Replied, Email Opened).",
      "Define the action — Move to Campaign, Update Tag, Stop Sequence, etc.",
      "Save and activate the rule. It runs automatically going forward.",
    ],
  },
  {
    icon: "🔍",
    name: "Find Email Addresses",
    badge: "Tool",
    badgeColor: "bg-purple-100 dark:bg-purple-500/15 text-purple-600 dark:text-purple-400",
    desc: "360airo integrates with email finder tools like Hunter.io, Snov.io, and Apollo to let you discover verified email addresses for prospects and add them to campaigns directly — no manual copy-paste needed.",
    howTo: [
      "Go to Settings → Integrations → Email Finders.",
      "Connect your preferred finder tool (Hunter.io, Snov.io, or Apollo) using an API key.",
      "While viewing a prospect or company in 360airo, click Find Email to trigger a lookup.",
      "Verified emails are automatically saved to the prospect record.",
    ],
  },
  {
    icon: "👤",
    name: "RB2B",
    badge: "Tool",
    badgeColor: "bg-purple-100 dark:bg-purple-500/15 text-purple-600 dark:text-purple-400",
    desc: "RB2B identifies anonymous website visitors and reveals their LinkedIn profiles and contact information. Connect it to 360airo to automatically add high-intent visitors as prospects the moment they land on your site.",
    howTo: [
      "Install the RB2B pixel on your website.",
      "In RB2B, go to Integrations and connect your 360airo account using the API key.",
      "Set up a push rule — e.g., when a visitor is identified, add them to a 360airo campaign.",
      "360airo receives the prospect data automatically and begins the outreach sequence.",
    ],
  },
  {
    icon: "🧱",
    name: "Clay",
    badge: "Tool",
    badgeColor: "bg-purple-100 dark:bg-purple-500/15 text-purple-600 dark:text-purple-400",
    desc: "Clay is a powerful data enrichment platform that lets you build prospect lists by pulling data from 50+ sources. Push your enriched Clay tables directly into 360airo campaigns via webhook or native integration.",
    howTo: [
      "In Clay, build your prospect table and enrich it with the data sources you need.",
      "Add a 360airo action in your Clay workflow — choose Add to Campaign.",
      "Authenticate Clay with your 360airo API key.",
      "Map Clay columns to 360airo fields (Email, First Name, Company, etc.) and run the workflow.",
    ],
  },
];

function IntegrationCard({ t }: { t: Integration }) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/60
      bg-slate-50 dark:bg-slate-800/40 overflow-hidden">

      {/* Header row */}
      <div className="flex items-center gap-4 px-5 py-4">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0
          bg-slate-200 dark:bg-slate-700">
          {t.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-sm font-semibold text-slate-900 dark:text-white">{t.name}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${t.badgeColor}`}>
              {t.badge}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{t.desc}</p>
        </div>
      </div>

      {/* How to connect */}
      <div className="border-t border-slate-200 dark:border-slate-700/60
        bg-white dark:bg-slate-800/60 px-5 py-4">
        <p className="text-xs font-semibold uppercase tracking-wider mb-3
          text-slate-400 dark:text-slate-500">
          How to connect
        </p>
        <ol className="space-y-2">
          {t.howTo.map((step, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5
                bg-blue-100 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400">
                {idx + 1}
              </span>
              <span className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">{step}</span>
            </li>
          ))}
        </ol>
      </div>

    </div>
  );
}

export default function From3rdPartyToolsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/adding-prospects" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Adding Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">From 3rd Party Tools</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          From 3rd Party Tools
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to integrate CRM systems and third-party tools with 360airo to upload prospects and streamline your cold email workflow with automated data transfer.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>
        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="leading-relaxed text-base mb-4 text-slate-700 dark:text-slate-300">
            Integrating CRM systems in 360airo offers several benefits — more efficient and personalized
            communication with customers, better tracking of customer interactions and behaviors, and
            automation of certain outreach efforts. This can ultimately lead to increased sales, valuable
            insights for future marketing efforts, and saved time and resources.
          </p>
          <div className="p-4 rounded-xl
            border border-blue-300 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <p className="text-sm text-blue-700 dark:text-blue-200">
              💡 This section covers all supported integrations. Each card below explains what the tool
              does and how to connect it to 360airo.
            </p>
          </div>
        </section>

        {/* CRM Integrations */}
        <section className="mb-10" id="crm">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">CRM Integrations</h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Sync leads and contacts from your CRM directly into 360airo campaigns.
          </p>
          <div className="space-y-4">
            {integrations.filter((i) => i.badge === "CRM").map((t) => (
              <IntegrationCard key={t.name} t={t} />
            ))}
          </div>
        </section>

        {/* Automation Tools */}
        <section className="mb-10" id="automation">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">Automation Tools</h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Trigger prospect additions and workflow actions automatically from external apps.
          </p>
          <div className="space-y-4">
            {integrations.filter((i) => i.badge === "Automation").map((t) => (
              <IntegrationCard key={t.name} t={t} />
            ))}
          </div>
        </section>

        {/* Prospecting & Enrichment Tools */}
        <section className="mb-10" id="tools">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Prospecting &amp; Enrichment Tools
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Find, enrich, and push prospect data into 360airo from specialized tools.
          </p>
          <div className="space-y-4">
            {integrations.filter((i) => i.badge === "Tool").map((t) => (
              <IntegrationCard key={t.name} t={t} />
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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/docs/adding-prospects/from-csv"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← From CSV
          </Link>
          <Link
            href="/docs/adding-prospects/using-prospectdaddy"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Using ProspectDaddy <ChevronRight className="w-4 h-4" />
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
        <ul className="space-y-2">
          {[
            { href: "#overview",   label: "Overview" },
            { href: "#crm",        label: "CRM Integrations" },
            { href: "#automation", label: "Automation Tools" },
            { href: "#tools",      label: "Prospecting Tools" },
          ].map((i) => (
            <li key={i.href}>
              <a
                href={i.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400">
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}