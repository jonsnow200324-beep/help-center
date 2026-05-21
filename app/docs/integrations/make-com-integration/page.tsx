import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Feature = {
  icon: string;
  title: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type Action = {
  num: number;
  label: string;
  desc: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const features: Feature[] = [
  {
    icon: "🖱️",
    title: "Visual Workflow Builder",
    desc: "Create automated workflows using a simple drag-and-drop interface — no coding required at any step.",
    badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    border: "border-indigo-200 dark:border-indigo-500/30",
    bg: "bg-indigo-50 dark:bg-indigo-500/10",
    accentText: "text-indigo-700 dark:text-indigo-300",
  },
  {
    icon: "🔗",
    title: "Extensive App Integrations",
    desc: "Connect 360airo with 2,000+ apps including Gmail, Zoho, Slack, Google Sheets, Google Docs, and more.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    accentText: "text-violet-700 dark:text-violet-300",
  },
  {
    icon: "📡",
    title: "Real-Time Execution Monitoring",
    desc: "Monitor workflows in real time to ensure they function as intended and quickly address any issues.",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    border: "border-purple-200 dark:border-purple-500/30",
    bg: "bg-purple-50 dark:bg-purple-500/10",
    accentText: "text-purple-700 dark:text-purple-300",
  },
  {
    icon: "🔄",
    title: "Advanced Data Transformation",
    desc: "Manipulate and transform data within applications to fit specific requirements, enhancing flexibility.",
    badge: "bg-fuchsia-100 dark:bg-fuchsia-500/20 text-fuchsia-700 dark:text-fuchsia-300",
    border: "border-fuchsia-200 dark:border-fuchsia-500/30",
    bg: "bg-fuchsia-50 dark:bg-fuchsia-500/10",
    accentText: "text-fuchsia-700 dark:text-fuchsia-300",
  },
  {
    icon: "⏰",
    title: "Scheduling and Triggers",
    desc: "Schedule scenarios to run at specific times or trigger them based on particular events to automate processes efficiently.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    accentText: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🔐",
    title: "Security and Compliance",
    desc: "Two-factor authentication, GDPR compliance, and SOC2 Type 1 compliance ensure data security throughout integration.",
    badge: "bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300",
    border: "border-sky-200 dark:border-sky-500/30",
    bg: "bg-sky-50 dark:bg-sky-500/10",
    accentText: "text-sky-700 dark:text-sky-300",
  },
  {
    icon: "🤝",
    title: "Collaboration Features",
    desc: "Share workflows with team members, allowing for collaborative development and management of automation scenarios.",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-500/30",
    bg: "bg-teal-50 dark:bg-teal-500/10",
    accentText: "text-teal-700 dark:text-teal-300",
  },
];

const benefits = [
  { icon: "🔄", title: "Automated Prospect Updates",  desc: "Keep your prospect lists in 360airo updated without manual effort — Make.com handles the sync automatically." },
  { icon: "🌱", title: "Efficient Lead Nurturing",    desc: "Automatically add, update, or remove prospects based on Google Sheets data or any connected app trigger." },
  { icon: "⚡", title: "Increased Productivity",      desc: "Save time and focus on higher-priority tasks by reducing repetitive manual work across your outreach stack." },
  { icon: "✅", title: "Error Reduction",             desc: "Minimise data entry mistakes by automating the transfer of information between 360airo and your other tools." },
];

const actions: Action[] = [
  { num: 1,  label: "Create / Update Prospect",                    desc: "API to create a new prospect or update an existing prospect record." },
  { num: 2,  label: "Add Domain to DNC",                          desc: "API that adds an entire domain to your Do Not Contact list." },
  { num: 3,  label: "Add Email to DNC",                           desc: "API to add a specific email address to your Do Not Contact list." },
  { num: 4,  label: "Add Tag to Prospect",                        desc: "API that adds a tag to an existing prospect record in 360airo." },
  { num: 5,  label: "Assign Prospect to Campaign by Email",        desc: "API to assign a prospect to a specific campaign, identified by their email address." },
  { num: 6,  label: "Get Prospect by Email",                      desc: "API to retrieve a single prospect record using their email address." },
  { num: 7,  label: "Get Prospects",                              desc: "API to retrieve a paginated list of all prospects in your 360airo workspace." },
  { num: 8,  label: "Mark Prospect as Complete & Pause Campaign",  desc: "API to mark a prospect as complete and pause them from receiving further campaign emails." },
  { num: 9,  label: "Remove Tag from Prospect",                   desc: "API to remove an existing tag from a prospect record in 360airo." },
  { num: 10, label: "Unassign Prospect by Email",                 desc: "API to unassign a prospect from a campaign, identified by their email address." },
];

const setupSteps = [
  {
    num: 1,
    icon: "🔑",
    title: "Generate your 360airo API Key",
    platform: "360airo",
    platformStyle: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30",
    desc: "Log in to your 360airo account and navigate to Team Settings to generate and copy your API key.",
    substeps: [
      "Open the 360airo Dashboard",
      "Navigate to Team Settings → Integrations → 360airo API Key",
      'Click Get API Key → Generate New API Key → Confirm',
      "Click the eye icon next to the API key to reveal it, then click Copy",
    ],
    path: ["Team Settings", "Integrations", "360airo API Key", "Generate & Copy ✓"],
    noteType: "info" as const,
    note: "Keep your API key secure. Do not share it publicly or commit it to version control. You can regenerate the key at any time from this panel.",
  },
  {
    num: 2,
    icon: "🌐",
    title: "Create a New Scenario on Make.com",
    platform: "Make.com",
    platformStyle: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30",
    desc: "Open your Make.com account and create a new scenario to begin building your 360airo automation workflow.",
    substeps: [
      "Open Make.com and log in to your account",
      "Click Create a New Scenario",
      "Search for 360airo in the list of applications",
    ],
    path: ["Make.com", "Create New Scenario", "Search: 360airo"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 3,
    icon: "⚡",
    title: "Select a 360airo Action or Trigger",
    platform: "Make.com",
    platformStyle: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30",
    desc: "Select the 360airo application from the search results and choose the action or trigger you want to use in your workflow. See the full list of available actions below.",
    substeps: [],
    path: undefined,
    noteType: "info" as const,
    note: "See the 'Available Actions & Triggers' section below for the full list of 10 available 360airo API actions you can use in your Make.com scenarios.",
  },
  {
    num: 4,
    icon: "🔗",
    title: "Create the Connection",
    platform: "Make.com",
    platformStyle: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30",
    desc: "Connect Make.com to your 360airo account by entering your API key and selecting your team workspace.",
    substeps: [
      "Click Create a Connection",
      "Enter the API Key copied from your 360airo account",
      "Under Team ID, select the relevant team for which you want to enable the integration",
      "Click Save to confirm the connection",
    ],
    path: ["Create a Connection", "Enter API Key", "Select Team ID", "Save ✓"],
    noteType: "success" as const,
    note: "Once saved, the connection appears in your Make.com connections list. You can reuse this same 360airo connection across multiple scenarios without re-entering the API key.",
  },
  {
    num: 5,
    icon: "⚙️",
    title: "Configure Your Workflow",
    platform: "Make.com",
    platformStyle: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30",
    desc: "Depending on the selected action, enter the relevant details for your prospect. The email field is compulsory — all other fields (first name, last name, and custom columns) are optional but recommended for personalisation.",
    substeps: [
      "Enter the prospect's email address (required)",
      "Add first name and last name for personalisation",
      "Fill in any additional prospect fields relevant to your campaign",
      "Map data from connected apps (e.g., Google Sheets columns) to 360airo fields",
    ],
    path: undefined,
    noteType: "warning" as const,
    note: "The email field is the only compulsory field when creating or updating a prospect. All other fields are optional but strongly recommended for personalised outreach.",
  },
  {
    num: 6,
    icon: "💾",
    title: "Save and Activate",
    platform: "Make.com",
    platformStyle: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30",
    desc: "Click Save to finalise your scenario. Your 360airo connection is now established — you can add additional apps to your workflow to further customise the automation process.",
    substeps: [
      "Click Save to finalise the scenario configuration",
      "Toggle the scenario to Active to enable automatic execution",
      "Add additional app modules to build more complex workflows",
    ],
    path: undefined,
    noteType: "success" as const,
    note: "Once active, your scenario will run automatically based on the trigger or schedule you configured. You can monitor execution history in real time from the Make.com scenario dashboard.",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Clay Integration",                 href: "/docs/integrations/clay" },
  { label: "Integrate Gmail using Make.com",   href: "/docs/integrations/make-gmail" },
  { label: "Zapier Integration",               href: "/docs/integrations/zapier" },
  { label: "RB2B Integration",                 href: "/docs/integrations/rb2b" },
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
  accentLast = "bg-indigo-200 dark:bg-indigo-500/30 text-indigo-800 dark:text-indigo-200",
}: {
  path: string[];
  accentLast?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 mt-2">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code className={`text-xs font-mono px-2 py-0.5 rounded ${
            i === arr.length - 1
              ? `${accentLast} font-bold`
              : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
          }`}>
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

// ─── Page component ────────────────────────────────────────────────────────────

export default function MakeIntegrationPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/integrations" className="hover:text-blue-500 dark:hover:text-blue-400">Integrations</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Make.com Integration</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-100 to-violet-200
            dark:from-indigo-900/40 dark:to-violet-800/40 text-2xl">
            🔮
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Make.com Integration
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Connect Make.com to 360airo for automated cold email workflows. Use Make.com's
          no-code visual builder to connect 2,000+ apps with your 360airo campaigns —
          automate prospect management, lead nurturing, and outreach data sync without
          writing a single line of code.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is Make.com */}
        <section className="mb-10" id="what-is-make">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What is Make.com?
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            Make.com is a powerful no-code automation tool that connects different apps
            and automates tasks without requiring any coding. It helps move data smoothly
            between applications using a visual drag-and-drop scenario builder.
          </p>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            You can use 360airo with Make.com to automate email outreach campaigns, track
            prospects, and manage your entire outreach workflow. This integration saves
            time by automating tasks like tracking emails, managing prospects, and
            updating data across applications — without any manual intervention.
          </p>

          {/* 3-tile overview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: "🔮", stat: "2,000+ apps",   label: "Connected via Make.com scenarios",         badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300", border: "border-indigo-200 dark:border-indigo-500/30", bg: "bg-indigo-50 dark:bg-indigo-500/10" },
              { icon: "🖱️", stat: "No-code",        label: "Drag-and-drop visual workflow builder",    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300", border: "border-violet-200 dark:border-violet-500/30", bg: "bg-violet-50 dark:bg-violet-500/10" },
              { icon: "⚡", stat: "10 actions",     label: "360airo triggers & actions in Make.com",   badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300", border: "border-purple-200 dark:border-purple-500/30", bg: "bg-purple-50 dark:bg-purple-500/10" },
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

        {/* Features */}
        <section className="mb-10" id="features">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Make.com Features
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Make.com is a versatile platform for automating business processes. These
            features — combined with 360airo — allow you to automate and streamline email
            outreach, lead management, and marketing workflows without coding.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {features.map((f) => (
              <div key={f.title}
                className={`rounded-xl overflow-hidden border ${f.border}`}>
                <div className={`flex items-center gap-3 px-4 py-3
                  border-b ${f.border} ${f.bg}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 ${f.badge}`}>
                    {f.icon}
                  </span>
                  <p className={`text-xs font-bold ${f.accentText}`}>{f.title}</p>
                </div>
                <div className="px-4 py-3 bg-white dark:bg-slate-800/40">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why integrate */}
        <section className="mb-10" id="why">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Why Integrate 360airo with Make.com?
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Integrating 360airo with Make.com allows for seamless automation of email
            outreach processes, keeps information updated across all apps in your
            workflow, and eliminates repetitive manual work.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {benefits.map((b, i) => (
              <div key={b.title}
                className={`flex items-start gap-3 p-4 rounded-xl border ${
                  i === 0 ? "border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/10" :
                  i === 1 ? "border-violet-200 dark:border-violet-500/30 bg-violet-50 dark:bg-violet-500/10" :
                  i === 2 ? "border-purple-200 dark:border-purple-500/30 bg-purple-50 dark:bg-purple-500/10" :
                            "border-fuchsia-200 dark:border-fuchsia-500/30 bg-fuchsia-50 dark:bg-fuchsia-500/10"
                }`}>
                <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                  text-xl flex-shrink-0 flex-shrink-0 ${
                    i === 0 ? "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300" :
                    i === 1 ? "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300" :
                    i === 2 ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300" :
                              "bg-fuchsia-100 dark:bg-fuchsia-500/20 text-fuchsia-700 dark:text-fuchsia-300"
                  }`}>
                  {b.icon}
                </span>
                <div>
                  <p className={`text-xs font-bold mb-1 ${
                    i === 0 ? "text-indigo-700 dark:text-indigo-300" :
                    i === 1 ? "text-violet-700 dark:text-violet-300" :
                    i === 2 ? "text-purple-700 dark:text-purple-300" :
                              "text-fuchsia-700 dark:text-fuchsia-300"
                  }`}>{i + 1}. {b.title}</p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Prerequisites */}
        <section className="mb-10" id="prerequisites">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Prerequisites
          </h2>
          <div className="rounded-xl overflow-hidden border border-indigo-200 dark:border-indigo-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-indigo-200 dark:border-indigo-500/30
              bg-indigo-50 dark:bg-indigo-500/10">
              <span className="text-xl">📋</span>
              <p className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
                Before you begin
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              {[
                {
                  icon: "✅",
                  title: "Active 360airo Account",
                  desc: "Required on all plans except the Email Outreach Basic and Sales Engagement Basic plans.",
                },
                {
                  icon: "✅",
                  title: "Make.com Account",
                  desc: "Sign up for a free or paid Make.com account at make.com to access the scenario builder.",
                },
              ].map((item) => (
                <div key={item.title}
                  className="flex items-start gap-3 text-xs leading-relaxed
                    text-slate-600 dark:text-slate-400">
                  <span className="flex-shrink-0 text-base -mt-0.5">{item.icon}</span>
                  <span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {item.title} —{" "}
                    </span>
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Setup Steps */}
        <section className="mb-10" id="setup">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Connecting 360airo to Make.com
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow all 6 steps in order to complete the connection between 360airo and
            Make.com.
          </p>

          <div className="space-y-4">
            {setupSteps.map((step, i) => (
              <div key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">

                {/* Step header */}
                <div className={`flex items-start gap-4 px-5 py-4
                  border-b border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0 ? "bg-slate-100 dark:bg-slate-800/60" : "bg-white dark:bg-slate-800/40"}`}>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold mt-0.5
                    bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                    {step.num}
                  </div>
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-lg flex-shrink-0">{step.icon}</span>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {step.title}
                    </p>
                  </div>
                  {/* Platform badge */}
                  <span className={`ml-auto flex-shrink-0 text-xs font-semibold
                    px-2 py-0.5 rounded-full border ${step.platformStyle}`}>
                    {step.platform}
                  </span>
                </div>

                {/* Step body */}
                <div className={`px-5 py-4 space-y-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>

                  {/* Sub-steps */}
                  {step.substeps.length > 0 && (
                    <div className="space-y-1.5">
                      {step.substeps.map((sub, si) => (
                        <div key={sub}
                          className="flex items-start gap-3 text-xs leading-relaxed
                            text-slate-600 dark:text-slate-400">
                          <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                            justify-center text-xs font-mono font-bold mt-0.5
                            bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                            {si + 1}
                          </span>
                          {sub}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Path badges */}
                  {step.path && (
                    <PathBadges path={step.path} />
                  )}

                  {/* Note */}
                  {step.noteType && step.note && (
                    <NoteBlock note={step.note} noteType={step.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Completion banner */}
          <div className="mt-5 flex items-center gap-3 p-4 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-xl flex-shrink-0">🎉</span>
            <div>
              <p className="text-sm font-bold text-green-700 dark:text-green-300 mb-0.5">
                Connection established!
              </p>
              <p className="text-xs leading-relaxed text-green-600 dark:text-green-400">
                Your 360airo account is now connected to Make.com. Add additional app
                modules to your scenario to further customise and extend your automation
                workflow.
              </p>
            </div>
          </div>
        </section>

        {/* Available Actions */}
        <section className="mb-10" id="actions">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Available Actions & Triggers
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The following 10 actions and triggers are available when you select 360airo
            in your Make.com scenario. Each maps to a specific 360airo API endpoint.
          </p>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">⚡</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                360airo Actions in Make.com
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/60">
              {actions.map((action, i) => (
                <div key={action.num}
                  className={`flex items-start gap-4 px-5 py-3
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center
                    justify-center text-xs font-mono font-bold mt-0.5
                    bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                    {action.num}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                      {action.label}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {action.desc}
                    </p>
                  </div>
                </div>
              ))}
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
                icon: "🏺",
                title: "Clay Integration",
                desc: "Connect Clay.com to 360airo via HTTP API to push enriched prospect data directly into your outreach campaigns",
                href: "/docs/integrations/clay",
                badge: "bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300",
                border: "border-cyan-200 dark:border-cyan-500/30",
                bg: "bg-cyan-50 dark:bg-cyan-500/10",
                chevron: "text-cyan-400 dark:text-cyan-500",
              },
              {
                icon: "📧",
                title: "Integrate Gmail using Make.com",
                desc: "Use Make.com to connect Gmail with 360airo — automate email-triggered prospect actions and campaign updates",
                href: "/docs/integrations/make-gmail",
                badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
                border: "border-red-200 dark:border-red-500/30",
                bg: "bg-red-50 dark:bg-red-500/10",
                chevron: "text-red-400 dark:text-red-500",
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
                  hover:border-indigo-400/30 dark:hover:border-indigo-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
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
            href="/docs/integrations/clay"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Clay Integration
          </Link>
          <Link
            href="/docs/integrations/make-gmail"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Integrate Gmail via Make.com <ChevronRight className="w-4 h-4" />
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
            { href: "#what-is-make",  label: "🔮 What is Make.com?" },
            { href: "#features",      label: "✨ Features (7)" },
            { href: "#why",           label: "💡 Why Integrate? (4)" },
            { href: "#prerequisites", label: "📋 Prerequisites" },
            { href: "#setup",         label: "⚙️ Setup Steps (6)" },
            { href: "#actions",       label: "⚡ Actions & Triggers (10)" },
            { href: "#learn",         label: "📖 Learn About" },
            { href: "#related",       label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-indigo-600 dark:hover:text-indigo-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Setup steps quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Setup Steps
          </p>
          <div className="space-y-1.5">
            {setupSteps.map((step) => (
              <a key={step.num} href="#setup"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-indigo-600 dark:hover:text-indigo-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                  {step.num}
                </span>
                <span className={`flex-shrink-0 text-xs font-semibold px-1.5 py-0.5
                  rounded-full border ${step.platformStyle}`}>
                  {step.platform === "360airo" ? "360" : "Make"}
                </span>
                <span className="line-clamp-1 leading-snug">{step.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Actions quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Available Actions
          </p>
          <div className="space-y-1">
            {actions.map((action) => (
              <a key={action.num} href="#actions"
                className="flex items-center gap-2 py-0.5 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-indigo-600 dark:hover:text-indigo-400">
                <span className="flex-shrink-0 w-4 h-4 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                  {action.num}
                </span>
                <span className="line-clamp-1 leading-snug">{action.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Key note */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-indigo-200 dark:border-indigo-500/30
            bg-indigo-50 dark:bg-indigo-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-indigo-700 dark:text-indigo-300">
              Email is the only required field when creating or updating a prospect in Make.com.
            </p>
          </div>
        </div>

        {/* Plans note */}
        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">📦</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Not available on Email Outreach Basic or Sales Engagement Basic plans.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}