import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type APIKey = {
  id: string;
  icon: string;
  label: string;
  description: string;
  prefix: string;
  path: string[];
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type FieldRow = {
  clay: string;
  airo: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const apiKeys: APIKey[] = [
  {
    id: "user-key",
    icon: "🔑",
    label: "User-Level API Key",
    description: "Your personal user-level API key for authenticating 360airo API requests from Clay.",
    prefix: "uk_",
    path: ["Team Settings", "Integrations", "Your API key is"],
    badge: "bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300",
    border: "border-cyan-200 dark:border-cyan-500/30",
    bg: "bg-cyan-50 dark:bg-cyan-500/10",
    accentText: "text-cyan-700 dark:text-cyan-300",
  },
  {
    id: "team-id",
    icon: "🏢",
    label: "Team ID",
    description: "Your workspace team identifier used to route prospect data to the correct 360airo account.",
    prefix: "team_",
    path: ["Team Settings", "Integrations", "Your team id is"],
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-500/30",
    bg: "bg-teal-50 dark:bg-teal-500/10",
    accentText: "text-teal-700 dark:text-teal-300",
  },
  {
    id: "campaign-id",
    icon: "📣",
    label: "Campaign ID",
    description: "The ID of the specific 360airo campaign you want Clay-enriched prospects to be added to.",
    prefix: "cmp_",
    path: ["Campaign", "Settings", "Additional Settings"],
    badge: "bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300",
    border: "border-sky-200 dark:border-sky-500/30",
    bg: "bg-sky-50 dark:bg-sky-500/10",
    accentText: "text-sky-700 dark:text-sky-300",
  },
];

const defaultFieldMappings: FieldRow[] = [
  { clay: "First Name",   airo: "first_name" },
  { clay: "Last Name",    airo: "last_name" },
  { clay: "Company",      airo: "company_name" },
  { clay: "Email",        airo: "email" },
  { clay: "Job Title",    airo: "designation" },
  { clay: "LinkedIn URL", airo: "linkedin_url" },
  { clay: "Phone",        airo: "phone" },
  { clay: "Website",      airo: "website" },
];

const queryStringFields = [
  { key: "source",      value: "clay", note: "Lowercase 'c' — must be exactly clay" },
  { key: "team_id",     value: "team_...", note: "Your Team ID from 360airo — starts with team_" },
  { key: "campaign_id", value: "cmp_...",  note: "Your Campaign ID from 360airo — starts with cmp_" },
];

const headerFields = [
  { key: "accept",       value: "application/json", note: undefined },
  { key: "X-API-KEY",   value: "uk_...",            note: "Your User-Level API Key from 360airo — starts with uk_" },
  { key: "content-type", value: "application/json", note: undefined },
];

const relatedLinks: RelatedLink[] = [
  { label: "RB2B Integration",      href: "/docs/integrations/rb2b" },
  { label: "Zapier Integration",    href: "/docs/integrations/zapier" },
  { label: "Pipedrive Integration", href: "/docs/integrations/pipedrive" },
  { label: "HubSpot Integration",   href: "/docs/integrations/hubspot" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function NoteBlock({
  note,
  noteType,
}: {
  note: string;
  noteType: "info" | "warning" | "success";
}) {
  const styles = {
    info:    { border: "border-blue-200 dark:border-blue-500/30",   bg: "bg-blue-50 dark:bg-blue-500/10",   text: "text-blue-700 dark:text-blue-300",   icon: "💡" },
    warning: { border: "border-amber-200 dark:border-amber-500/30", bg: "bg-amber-50 dark:bg-amber-500/10", text: "text-amber-700 dark:text-amber-300", icon: "⚠️" },
    success: { border: "border-green-200 dark:border-green-500/30", bg: "bg-green-50 dark:bg-green-500/10", text: "text-green-700 dark:text-green-300", icon: "✅" },
  };
  const s = styles[noteType];
  return (
    <div className={`flex items-start gap-2 p-3 rounded-lg border ${s.border} ${s.bg}`}>
      <span className="text-sm flex-shrink-0">{s.icon}</span>
      <p className={`text-xs leading-relaxed ${s.text}`}>{note}</p>
    </div>
  );
}

function PathBadges({
  path,
  accentLast = "bg-cyan-200 dark:bg-cyan-500/30 text-cyan-800 dark:text-cyan-200",
}: {
  path: string[];
  accentLast?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 mt-2">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              i === arr.length - 1
                ? `${accentLast} font-bold`
                : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
            }`}
          >
            {seg}
          </code>
          {i < arr.length - 1 && (
            <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
          )}
        </span>
      ))}
    </div>
  );
}

function CodeBlock({ children }: { children: string }) {
  return (
    <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700/60">
      <div className="flex items-center justify-between px-4 py-2
        bg-slate-100 dark:bg-slate-800/80
        border-b border-slate-200 dark:border-slate-700/60">
        <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
          JSON
        </span>
        <div className="flex gap-1.5">
          {["bg-red-400", "bg-yellow-400", "bg-green-400"].map((c) => (
            <span key={c} className={`w-2.5 h-2.5 rounded-full ${c} opacity-60`} />
          ))}
        </div>
      </div>
      <pre className="px-4 py-3 text-xs font-mono leading-relaxed overflow-x-auto
        bg-slate-950 dark:bg-slate-900 text-slate-200">
        {children}
      </pre>
    </div>
  );
}

// ─── Page component ────────────────────────────────────────────────────────────

export default function ClayIntegrationPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/integrations" className="hover:text-blue-500 dark:hover:text-blue-400">Integrations</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Clay Integration</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-100 to-teal-200
            dark:from-cyan-900/40 dark:to-teal-800/40 text-2xl">
            🏺
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Clay Integration
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Connect Clay.com's data enrichment platform to 360airo for personalised cold
          email campaigns. This step-by-step guide walks you through the HTTP API
          integration to push Clay-enriched prospects directly into your 360airo campaigns.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is Clay */}
        <section className="mb-10" id="what-is-clay">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What is Clay.com?
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            Clay.com is a data-enrichment platform that helps businesses build personalised
            outreach by connecting with multiple data sources. It enables teams to gather
            insights on prospects, find relevant information, and create tailored outreach
            campaigns with ease.
          </p>

          {/* How it works */}
          <div className="rounded-xl overflow-hidden border border-cyan-200 dark:border-cyan-500/30 mb-5">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-cyan-200 dark:border-cyan-500/30
              bg-cyan-50 dark:bg-cyan-500/10">
              <span className="text-xl">⚙️</span>
              <p className="text-sm font-bold text-cyan-700 dark:text-cyan-300">
                How Clay.com Works
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-2">
              {[
                { icon: "🔗", text: "Collects and organises data from LinkedIn, social media, and company databases" },
                { icon: "✨", text: "Enriches prospect profiles with accurate, detailed contact and company information" },
                { icon: "📤", text: "Pushes enriched data into outreach tools like 360airo via HTTP API" },
                { icon: "🤖", text: "Automates data gathering and verification to minimise manual effort" },
              ].map((item) => (
                <div key={item.text}
                  className="flex items-start gap-3 text-xs leading-relaxed
                    text-slate-600 dark:text-slate-400">
                  <span className="flex-shrink-0 text-base -mt-0.5">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          {/* 3-tile overview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: "🏺", stat: "Clay HTTP API",    label: "Integration method used to connect Clay to 360airo",   badge: "bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300",   border: "border-cyan-200 dark:border-cyan-500/30",   bg: "bg-cyan-50 dark:bg-cyan-500/10" },
              { icon: "🔑", stat: "3 API Keys",       label: "User Key, Team ID, and Campaign ID required",           badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",   border: "border-teal-200 dark:border-teal-500/30",   bg: "bg-teal-50 dark:bg-teal-500/10" },
              { icon: "✅", stat: "200 Response",     label: "HTTP 200 confirms the integration is working correctly", badge: "bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300",       border: "border-sky-200 dark:border-sky-500/30",     bg: "bg-sky-50 dark:bg-sky-500/10" },
            ].map((item) => (
              <div key={item.stat}
                className={`flex items-center gap-3 p-4 rounded-xl border ${item.border} ${item.bg}`}>
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 ${item.badge}`}>
                  {item.icon}
                </span>
                <div>
                  <p className={`text-sm font-bold ${
                    item.badge.split(" ").filter(c =>
                      c.startsWith("text-") || c.startsWith("dark:text-")
                    ).join(" ")
                  }`}>{item.stat}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Requirements */}
        <section className="mb-10" id="requirements">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Integration Requirements
          </h2>
          <div className="rounded-xl overflow-hidden border border-cyan-200 dark:border-cyan-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-cyan-200 dark:border-cyan-500/30
              bg-cyan-50 dark:bg-cyan-500/10">
              <span className="text-xl">📋</span>
              <p className="text-sm font-bold text-cyan-700 dark:text-cyan-300">
                Before you begin
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <div className="flex items-start gap-3 text-xs leading-relaxed
                text-slate-600 dark:text-slate-400">
                <span className="flex-shrink-0 text-base -mt-0.5">✅</span>
                <span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Active Clay.com Account —
                  </span>{" "}
                  You need an active Clay.com subscription to enable the integration and
                  access the Clay HTTP API enrichment feature.
                </span>
              </div>
              <div className="flex items-start gap-3 text-xs leading-relaxed
                text-slate-600 dark:text-slate-400">
                <span className="flex-shrink-0 text-base -mt-0.5">✅</span>
                <span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Active 360airo Account —
                  </span>{" "}
                  You need a 360airo account with at least one active campaign to receive
                  the Clay-enriched prospects.
                </span>
              </div>
              <div className="flex items-start gap-3 text-xs leading-relaxed
                text-slate-600 dark:text-slate-400">
                <span className="flex-shrink-0 text-base -mt-0.5">✅</span>
                <span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Admin access —
                  </span>{" "}
                  You will need access to Team Settings in 360airo to retrieve your API
                  Key and Team ID.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* API Keys Section */}
        <section className="mb-10" id="api-keys">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Step 1 — Collect Your 360airo API Keys
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Three keys are required from your 360airo account to configure the Clay HTTP
            API connection. Gather all three before proceeding to Clay.
          </p>

          <div className="space-y-3">
            {apiKeys.map((key) => (
              <div key={key.id}
                className={`rounded-xl overflow-hidden border ${key.border}`}>
                <div className={`flex items-center justify-between gap-3 px-5 py-3
                  border-b ${key.border} ${key.bg}`}>
                  <div className="flex items-center gap-3">
                    <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                      text-xl flex-shrink-0 ${key.badge}`}>
                      {key.icon}
                    </span>
                    <p className={`text-sm font-bold ${key.accentText}`}>{key.label}</p>
                  </div>
                  <code className={`text-xs font-mono font-bold px-2 py-0.5 rounded
                    bg-white dark:bg-slate-800/60 border ${key.border} ${key.accentText}`}>
                    starts with: {key.prefix}
                  </code>
                </div>
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-2">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {key.description}
                  </p>
                  <div>
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                      Where to find it in 360airo:
                    </p>
                    <PathBadges path={key.path} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Clay HTTP API Setup */}
        <section className="mb-10" id="clay-setup">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Step 2 — Configure Clay HTTP API
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            With your three 360airo keys ready, open your Clay table and set up the HTTP
            API enrichment. Follow each sub-step below in order.
          </p>

          {/* Sub-step A: Add enrichment */}
          <div className="space-y-4">

            {/* A */}
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
              <div className="flex items-center gap-4 px-5 py-4
                border-b border-slate-200 dark:border-slate-700/60
                bg-slate-100 dark:bg-slate-800/60">
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                  justify-center text-sm font-mono font-bold
                  bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300">
                  A
                </div>
                <span className="text-lg">➕</span>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  Add the HTTP Enrichment in Clay
                </p>
              </div>
              <div className="px-5 py-4 bg-white dark:bg-slate-800/30 space-y-3">
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  In your Clay table, click <span className="font-semibold text-slate-700 dark:text-slate-300">Add Enrichment</span> and
                  search for <code className="bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded font-mono text-xs">http</code>.
                  Select <span className="font-semibold text-slate-700 dark:text-slate-300">Clay HTTP API</span> from
                  the results to open the configuration panel.
                </p>
                <PathBadges
                  path={["Clay Table", "Add Enrichment", "Search: http", "Clay HTTP API"]}
                />
              </div>
            </div>

            {/* B: Method + Endpoint */}
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
              <div className="flex items-center gap-4 px-5 py-4
                border-b border-slate-200 dark:border-slate-700/60
                bg-white dark:bg-slate-800/40">
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                  justify-center text-sm font-mono font-bold
                  bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300">
                  B
                </div>
                <span className="text-lg">🌐</span>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  Set Method and Endpoint
                </p>
              </div>
              <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Under the Configure section of the Clay HTTP API panel, set the request
                  method and the 360airo API endpoint as follows:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      label: "Method",
                      value: "POST",
                      badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
                      border: "border-green-200 dark:border-green-500/30",
                      bg: "bg-green-50 dark:bg-green-500/10",
                    },
                    {
                      label: "Endpoint",
                      value: "https://api.360airo.com/api/v3/prospects",
                      badge: "bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300",
                      border: "border-cyan-200 dark:border-cyan-500/30",
                      bg: "bg-cyan-50 dark:bg-cyan-500/10",
                    },
                  ].map((item) => (
                    <div key={item.label}
                      className={`rounded-lg border ${item.border} ${item.bg} overflow-hidden`}>
                      <p className={`text-xs font-bold px-3 py-2
                        border-b ${item.border}
                        ${item.badge.split(" ").filter(c =>
                          c.startsWith("text-") || c.startsWith("dark:text-")
                        ).join(" ")}`}>
                        {item.label}
                      </p>
                      <code className="block px-3 py-2 text-xs font-mono
                        text-slate-700 dark:text-slate-300 break-all">
                        {item.value}
                      </code>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* C: Query String */}
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
              <div className="flex items-center gap-4 px-5 py-4
                border-b border-slate-200 dark:border-slate-700/60
                bg-slate-100 dark:bg-slate-800/60">
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                  justify-center text-sm font-mono font-bold
                  bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300">
                  C
                </div>
                <span className="text-lg">🔗</span>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  Configure Query String Parameters
                </p>
              </div>
              <div className="px-5 py-4 bg-white dark:bg-slate-800/30 space-y-3">
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Under the Query String section, add the following three fields exactly
                  as shown. These route the request to the correct 360airo workspace and
                  campaign.
                </p>
                <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700/60">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-800/60
                        border-b border-slate-200 dark:border-slate-700/60">
                        <th className="px-4 py-2 text-left font-semibold
                          text-slate-600 dark:text-slate-400">
                          Key
                        </th>
                        <th className="px-4 py-2 text-left font-semibold
                          text-slate-600 dark:text-slate-400">
                          Value
                        </th>
                        <th className="px-4 py-2 text-left font-semibold
                          text-slate-600 dark:text-slate-400">
                          Note
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {queryStringFields.map((f, i) => (
                        <tr key={f.key}
                          className={`border-b border-slate-200 dark:border-slate-700/60
                            ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                          <td className="px-4 py-2.5">
                            <code className="font-mono font-bold text-cyan-700 dark:text-cyan-300">
                              {f.key}
                            </code>
                          </td>
                          <td className="px-4 py-2.5">
                            <code className="font-mono text-slate-600 dark:text-slate-400">
                              {f.value}
                            </code>
                          </td>
                          <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">
                            {f.note}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <NoteBlock
                  note='The source value must be exactly "clay" with a lowercase "c". Any other value will cause the integration to fail.'
                  noteType="warning"
                />
              </div>
            </div>

            {/* D: Body / Field Mapping */}
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
              <div className="flex items-center gap-4 px-5 py-4
                border-b border-slate-200 dark:border-slate-700/60
                bg-white dark:bg-slate-800/40">
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                  justify-center text-sm font-mono font-bold
                  bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300">
                  D
                </div>
                <span className="text-lg">🗺️</span>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  Map Body Fields
                </p>
              </div>
              <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-4">
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Under the Body section, map your Clay table columns to the corresponding
                  360airo prospect fields. Two types of fields must be mapped:
                </p>

                {/* Default fields table */}
                <div>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Default Field Mappings
                  </p>
                  <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700/60">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="bg-slate-100 dark:bg-slate-800/60
                          border-b border-slate-200 dark:border-slate-700/60">
                          <th className="px-4 py-2 text-left font-semibold
                            text-slate-600 dark:text-slate-400">
                            Clay Column
                          </th>
                          <th className="px-4 py-2 text-left font-semibold
                            text-slate-600 dark:text-slate-400">
                            360airo Prospect Field
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {defaultFieldMappings.map((row, i) => (
                          <tr key={row.clay}
                            className={`border-b border-slate-200 dark:border-slate-700/60
                              ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                            <td className="px-4 py-2.5">
                              <code className="font-mono text-slate-700 dark:text-slate-300">
                                {row.clay}
                              </code>
                            </td>
                            <td className="px-4 py-2.5">
                              <code className="font-mono font-bold text-cyan-700 dark:text-cyan-300">
                                {row.airo}
                              </code>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Custom fields */}
                <div>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Custom Field Mappings
                  </p>
                  <div className="rounded-xl overflow-hidden border border-teal-200 dark:border-teal-500/30">
                    <div className="flex items-center gap-3 px-4 py-3
                      border-b border-teal-200 dark:border-teal-500/30
                      bg-teal-50 dark:bg-teal-500/10">
                      <span className="text-lg">✨</span>
                      <p className="text-xs font-bold text-teal-700 dark:text-teal-300">
                        Custom field example
                      </p>
                    </div>
                    <div className="px-4 py-4 bg-white dark:bg-slate-800/40 space-y-3">
                      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        For a custom field (e.g. <code className="bg-slate-100 dark:bg-slate-700
                          px-1.5 py-0.5 rounded font-mono text-xs">Response</code>), the field
                        must be created in <span className="font-semibold">both</span> 360airo
                        and Clay before mapping. Use the same field name in both platforms.
                      </p>
                      <CodeBlock>{`{
  "custom_fields": {
    "Response": "{{clay_response_column}}"
  }
}`}</CodeBlock>
                    </div>
                  </div>
                </div>

                <NoteBlock
                  note="Custom fields must be created in both 360airo and Clay before mapping. If a custom field exists in only one platform, it will not sync correctly."
                  noteType="warning"
                />
              </div>
            </div>

            {/* E: Headers */}
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
              <div className="flex items-center gap-4 px-5 py-4
                border-b border-slate-200 dark:border-slate-700/60
                bg-slate-100 dark:bg-slate-800/60">
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                  justify-center text-sm font-mono font-bold
                  bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300">
                  E
                </div>
                <span className="text-lg">📬</span>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  Set Header Fields
                </p>
              </div>
              <div className="px-5 py-4 bg-white dark:bg-slate-800/30 space-y-3">
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Add the following three header fields in the Headers section of the Clay
                  HTTP API configuration. The <code className="bg-slate-100 dark:bg-slate-700
                    px-1.5 py-0.5 rounded font-mono text-xs">X-API-KEY</code> value is your
                  User-Level API Key copied from 360airo.
                </p>
                <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700/60">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-800/60
                        border-b border-slate-200 dark:border-slate-700/60">
                        <th className="px-4 py-2 text-left font-semibold
                          text-slate-600 dark:text-slate-400">Header Key</th>
                        <th className="px-4 py-2 text-left font-semibold
                          text-slate-600 dark:text-slate-400">Value</th>
                        <th className="px-4 py-2 text-left font-semibold
                          text-slate-600 dark:text-slate-400">Note</th>
                      </tr>
                    </thead>
                    <tbody>
                      {headerFields.map((f, i) => (
                        <tr key={f.key}
                          className={`border-b border-slate-200 dark:border-slate-700/60
                            ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                          <td className="px-4 py-2.5">
                            <code className="font-mono font-bold text-cyan-700 dark:text-cyan-300">
                              {f.key}
                            </code>
                          </td>
                          <td className="px-4 py-2.5">
                            <code className="font-mono text-slate-600 dark:text-slate-400">
                              {f.value}
                            </code>
                          </td>
                          <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">
                            {f.note ?? "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Run and verify */}
        <section className="mb-10" id="verify">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Step 3 — Run Enrichment & Verify
          </h2>

          <div className="space-y-4">
            {/* Run enrichment */}
            <div className="rounded-xl overflow-hidden border border-teal-200 dark:border-teal-500/30">
              <div className="flex items-center gap-3 px-5 py-3
                border-b border-teal-200 dark:border-teal-500/30
                bg-teal-50 dark:bg-teal-500/10">
                <span className="text-xl">▶️</span>
                <p className="text-sm font-bold text-teal-700 dark:text-teal-300">
                  Run the enrichment on Clay
                </p>
              </div>
              <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Once all configuration is saved, click Run on the Clay HTTP API
                  enrichment for your selected rows. Clay will send a POST request to
                  the 360airo API endpoint with the mapped prospect data.
                </p>

                {/* 200 vs error */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-lg overflow-hidden border border-green-200 dark:border-green-500/30">
                    <div className="flex items-center gap-2 px-3 py-2
                      border-b border-green-200 dark:border-green-500/30
                      bg-green-50 dark:bg-green-500/10">
                      <span className="text-base">✅</span>
                      <code className="text-xs font-mono font-bold
                        text-green-700 dark:text-green-300">
                        200 Response
                      </code>
                    </div>
                    <div className="px-3 py-3 bg-white dark:bg-slate-800/40">
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        A 200 HTTP response confirms the integration is successful.
                        Prospects are now being pushed into your 360airo campaign.
                      </p>
                    </div>
                  </div>
                  <div className="rounded-lg overflow-hidden border border-red-200 dark:border-red-500/30">
                    <div className="flex items-center gap-2 px-3 py-2
                      border-b border-red-200 dark:border-red-500/30
                      bg-red-50 dark:bg-red-500/10">
                      <span className="text-base">❌</span>
                      <code className="text-xs font-mono font-bold
                        text-red-700 dark:text-red-300">
                        Error Response
                      </code>
                    </div>
                    <div className="px-3 py-3 bg-white dark:bg-slate-800/40">
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        If the integration fails, ensure all field mappings in Clay use
                        the <code className="bg-slate-100 dark:bg-slate-700 px-1 rounded font-mono">
                        JSON.stringify</code> formula wrapper.
                      </p>
                    </div>
                  </div>
                </div>

                <NoteBlock
                  note="If the integration does not go through, ensure you are using JSON.stringify as the formula wrapper when mapping fields in Clay. This is the most common cause of failed requests."
                  noteType="warning"
                />
              </div>
            </div>

            {/* Completion banner */}
            <div className="flex items-center gap-3 p-4 rounded-xl
              border border-green-200 dark:border-green-500/30
              bg-green-50 dark:bg-green-500/10">
              <span className="text-xl flex-shrink-0">🎉</span>
              <div>
                <p className="text-sm font-bold text-green-700 dark:text-green-300 mb-0.5">
                  Integration complete!
                </p>
                <p className="text-xs leading-relaxed text-green-600 dark:text-green-400">
                  Clay-enriched prospects are now flowing into your 360airo campaign
                  automatically. Run enrichment on any Clay row to push new prospects
                  to 360airo in real time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Learn About */}
        <section className="mb-10" id="learn">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Learn About
          </h2>
          <div className="space-y-3">
            {[
              {
                icon: "🔍",
                title: "RB2B Integration",
                desc: "Connect RB2B to 360airo to identify anonymous website visitors and add them directly to your outreach campaigns",
                href: "/docs/integrations/rb2b",
                badge: "bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300",
                border: "border-pink-200 dark:border-pink-500/30",
                bg: "bg-pink-50 dark:bg-pink-500/10",
                chevron: "text-pink-400 dark:text-pink-500",
              },
            ].map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className={`group flex items-center justify-between p-4 rounded-xl
                  transition-all border ${card.border} ${card.bg} hover:shadow-md`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${card.badge}`}>
                    {card.icon}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-0.5">
                      {card.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{card.desc}</p>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform
                  group-hover:translate-x-0.5 ${card.chevron}`} />
              </Link>
            ))}
          </div>
        </section>

        {/* Related Articles */}
        <section className="mb-10" id="related">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Related Articles
          </h2>
          <div className="space-y-3">
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center justify-between p-4 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-cyan-400/30 dark:hover:border-cyan-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-cyan-600 dark:group-hover:text-cyan-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-cyan-600 dark:group-hover:text-cyan-400" />
              </Link>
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

        {/* Prev / Next */}
        <div className="flex items-center justify-between">
          <Link
            href="/docs/integrations/rb2b"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← RB2B Integration
          </Link>
          <Link
            href="/docs/integrations"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            All Integrations <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-1.5">
          {[
            { href: "#what-is-clay",  label: "🏺 What is Clay.com?" },
            { href: "#requirements",  label: "📋 Requirements" },
            { href: "#api-keys",      label: "🔑 Collect API Keys (3)" },
            { href: "#clay-setup",    label: "⚙️ Configure Clay (A–E)" },
            { href: "#verify",        label: "▶️ Run & Verify" },
            { href: "#learn",         label: "📖 Learn About" },
            { href: "#related",       label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-cyan-600 dark:hover:text-cyan-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 3 API Keys quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            3 API Keys Needed
          </p>
          <div className="space-y-1.5">
            {apiKeys.map((k) => (
              <a key={k.id} href="#api-keys"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg
                  transition-colors border ${k.border} ${k.bg} hover:shadow-sm`}>
                <span className={`w-6 h-6 rounded-md flex items-center justify-center
                  text-base flex-shrink-0 ${k.badge}`}>
                  {k.icon}
                </span>
                <div className="min-w-0">
                  <p className={`text-xs font-medium line-clamp-1 ${k.accentText}`}>
                    {k.label}
                  </p>
                  <code className="text-xs font-mono text-slate-400 dark:text-slate-500">
                    {k.prefix}...
                  </code>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Clay config sub-steps */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Clay Config Steps
          </p>
          <div className="space-y-1.5">
            {[
              { code: "A", icon: "➕", label: "Add HTTP Enrichment" },
              { code: "B", icon: "🌐", label: "Method & Endpoint" },
              { code: "C", icon: "🔗", label: "Query String Params" },
              { code: "D", icon: "🗺️", label: "Body Field Mapping" },
              { code: "E", icon: "📬", label: "Header Fields" },
            ].map((s) => (
              <a key={s.code} href="#clay-setup"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-cyan-600 dark:hover:text-cyan-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center font-mono font-bold text-xs
                  bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300">
                  {s.code}
                </span>
                <span className="flex-shrink-0">{s.icon}</span>
                <span className="line-clamp-1 leading-snug">{s.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* JSON.stringify warning */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Use <code className="font-mono">JSON.stringify</code> when mapping fields in Clay to avoid errors.
            </p>
          </div>
        </div>

        {/* 200 response tip */}
        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-sm flex-shrink-0">✅</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              A 200 response from Clay confirms the integration is working correctly.
            </p>
          </div>
        </div>

        {/* Custom fields note */}
        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-cyan-200 dark:border-cyan-500/30
            bg-cyan-50 dark:bg-cyan-500/10">
            <span className="text-sm flex-shrink-0">🏺</span>
            <p className="text-xs leading-relaxed text-cyan-700 dark:text-cyan-300">
              Custom fields must be created in both Clay and 360airo before mapping.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}