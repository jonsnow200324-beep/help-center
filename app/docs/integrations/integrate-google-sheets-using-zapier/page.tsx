import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type SetupStep = {
  num: number;
  icon: string;
  title: string;
  platform: "Zapier" | "360airo" | "Google Sheets";
  platformStyle: string;
  desc: string;
  substeps: string[];
  path?: string[];
  noteType?: "info" | "warning" | "success";
  note?: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const overviewBenefits = [
  { icon: "📋", text: "Automatic prospect syncing — new or updated Sheet rows create prospects in 360airo instantly" },
  { icon: "⏱️", text: "Saves time — no manual CSV uploads or copy-paste data entry required" },
  { icon: "🎯", text: "Multi-channel ready — keeps cold email, calling, LinkedIn, and WhatsApp campaigns organised" },
  { icon: "🧩", text: "No coding required — ideal for sales teams scaling outreach without technical resources" },
];

const setupSteps: SetupStep[] = [
  {
    num: 1,
    icon: "🔑",
    title: "Obtain Your 360airo API Key",
    platform: "360airo",
    platformStyle: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
    desc: "Log in to your 360airo dashboard and generate your API key from Team Settings. You will need this key to authenticate the connection in Zapier.",
    substeps: [
      "Log in to your 360airo dashboard",
      "Navigate to Team Settings → Integrations",
      "Scroll to the Zapier section and click Get API Key",
      "View or generate a new API key if necessary, then click Copy",
    ],
    path: ["Team Settings", "Integrations", "Zapier", "Get API Key", "Copy ✓"],
    noteType: "success" as const,
    note: "Your API key starts with uk_. Keep it secure — do not share it publicly. You can regenerate it from the same panel at any time without breaking existing Zaps.",
  },
  {
    num: 2,
    icon: "🔗",
    title: "Connect 360airo in Zapier",
    platform: "Zapier",
    platformStyle: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30",
    desc: "Add 360airo as a connected app in your Zapier account by pasting the API key you copied. This creates a reusable connection you can use across multiple Zaps.",
    substeps: [
      "Go to zapier.com and log in to your account",
      "Click Apps in the left-hand menu",
      "Select Add Connection and search for 360airo",
      "Paste your API key into the field and confirm the connection",
    ],
    path: ["Zapier", "Apps", "Add Connection", "Search: 360airo", "Paste API Key ✓"],
    noteType: "info" as const,
    note: "Once connected, the 360airo app will appear in your Zapier app connections list. You can reuse this connection across all future Zaps without re-entering the API key.",
  },
  {
    num: 3,
    icon: "⚡",
    title: "Create a New Zap",
    platform: "Zapier",
    platformStyle: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30",
    desc: "Start building your Google Sheets → 360airo automation by creating a new Zap in Zapier.",
    substeps: [
      "In Zapier, click Create Zap to start a new workflow",
    ],
    path: ["Zapier", "Create Zap"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 4,
    icon: "📊",
    title: "Set Up the Trigger in Google Sheets",
    platform: "Google Sheets",
    platformStyle: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30",
    desc: "Configure Google Sheets as the trigger app. Set the trigger to fire whenever a new row is added or an existing row is updated in your prospect spreadsheet.",
    substeps: [
      "Search for and select Google Sheets as the trigger app",
      "Choose New or Updated Spreadsheet Row as the trigger event",
      "Connect your Google account and grant the required permissions",
      "Configure the trigger by selecting the spreadsheet, worksheet, and trigger column",
      "Click Test Trigger to confirm it detects rows correctly",
    ],
    path: ["Trigger App", "Google Sheets", "New or Updated Spreadsheet Row", "Test Trigger ✓"],
    noteType: "warning" as const,
    note: "Ensure the Trigger Column is set to the correct column in your spreadsheet — typically the column that changes when a new prospect is added or updated. Incorrect trigger column settings are the most common cause of missed Zap executions.",
  },
  {
    num: 5,
    icon: "🎯",
    title: "Set Up the Action in 360airo",
    platform: "360airo",
    platformStyle: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
    desc: "Add 360airo as the action module in the Zap. Select the prospect action you want to perform each time the Google Sheets trigger fires.",
    substeps: [
      "Click + to add an action module after the Google Sheets trigger",
      "Search for and select 360airo as the action app",
      "Select Create Prospect as the action event",
    ],
    path: ["+ Action Module", "Search: 360airo", "Create Prospect"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 6,
    icon: "🗺️",
    title: "Map Data Fields",
    platform: "Zapier",
    platformStyle: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30",
    desc: "Map your Google Sheets column headers to the corresponding 360airo prospect fields. Use the plus icon to add fields and the dropdown to select the matching Sheet column for each.",
    substeps: [
      "Click the plus icon next to the Email field and select the Email column from Google Sheets (required)",
      "Map the First Name field to the First Name column from Google Sheets",
      "Map the Last Name field to the Last Name column from Google Sheets",
      "Add and map any additional prospect fields relevant to your campaign",
      "Review all mappings to ensure accuracy before proceeding",
    ],
    path: undefined,
    noteType: "warning" as const,
    note: "Email is the only required mapping — all other fields are optional but strongly recommended for personalised outreach. Double-check all mappings before publishing to avoid blank prospect records.",
  },
  {
    num: 7,
    icon: "🧪",
    title: "Test the Action",
    platform: "Zapier",
    platformStyle: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30",
    desc: "Run a test of the action step to verify that the Google Sheets data maps correctly to 360airo prospect fields before publishing.",
    substeps: [
      "Click Test Step to run a test of the 360airo action module",
      "Wait a few seconds for the test to complete",
      "Verify the test prospect appears correctly in 360airo's Prospects section",
    ],
    path: undefined,
    noteType: "success" as const,
    note: "After running the test, open 360airo and check the Prospects section to confirm the test record was created with all fields mapped correctly. If any fields are missing, go back and update the mappings.",
  },
  {
    num: 8,
    icon: "▶️",
    title: "Publish and Transfer Existing Data",
    platform: "Zapier",
    platformStyle: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30",
    desc: "Publish the Zap to activate ongoing automation. Optionally, use Zapier's Transfer Data feature to bulk-import existing rows from your Google Sheet into 360airo.",
    substeps: [
      "Click Publish to activate the Zap for automatic ongoing execution",
      "For existing Sheet data, select Transfer Data in Zapier",
      "Wait for the rows to load, check the boxes for contacts you want to transfer, and send to 360airo",
      "Expect an email notification when the bulk transfer completes (may take a few minutes)",
      "Add a new row in Google Sheets to verify real-time prospect creation in 360airo",
    ],
    path: undefined,
    noteType: "info" as const,
    note: "Bulk data transfers via Zapier's Transfer Data feature may take several minutes depending on the number of rows. You will receive an email notification when the transfer is complete.",
  },
];

const troubleshootingItems = [
  {
    icon: "🔑",
    title: "Check API key validity",
    desc: "Ensure the 360airo API key entered in Zapier is current and has not been regenerated since the connection was made. Copy a fresh key from Team Settings → Integrations → Zapier.",
  },
  {
    icon: "🔐",
    title: "Verify Google account permissions",
    desc: "Confirm that your Google account has granted Zapier permission to read the target spreadsheet. Revoke and re-authorise the Google Sheets connection in Zapier if permissions appear incomplete.",
  },
  {
    icon: "📊",
    title: "Check the trigger column setting",
    desc: "The Trigger Column in Google Sheets must be correctly set to the column that changes when a new prospect row is added. An incorrect trigger column is the most common cause of missed Zap executions.",
  },
  {
    icon: "🗺️",
    title: "Review field mappings",
    desc: "Confirm all required field mappings — especially Email — are correctly set and pointing to the right Google Sheets columns. Empty or mismatched mappings result in blank prospect records in 360airo.",
  },
  {
    icon: "⏱️",
    title: "Allow time for updates to reflect",
    desc: "Zapier-triggered updates may take a few minutes to appear in 360airo depending on your Zapier plan's polling interval. Upgrade your Zapier plan for faster trigger speeds if needed.",
  },
];

const fieldMappings = [
  { sheet: "Email",       airo: "email",        required: true },
  { sheet: "First Name",  airo: "first_name",   required: false },
  { sheet: "Last Name",   airo: "last_name",    required: false },
  { sheet: "Company",     airo: "company_name", required: false },
  { sheet: "Job Title",   airo: "designation",  required: false },
  { sheet: "Phone",       airo: "phone",        required: false },
  { sheet: "LinkedIn URL", airo: "linkedin_url", required: false },
  { sheet: "Website",     airo: "website",      required: false },
];

const relatedLinks: RelatedLink[] = [
  { label: "Integrate Monday.com using Zapier",  href: "/docs/integrations/monday-zapier" },
  { label: "Slack Integration",                  href: "/docs/integrations/slack" },
  { label: "Zapier Integration",                 href: "/docs/integrations/zapier" },
  { label: "Make.com Integration",              href: "/docs/integrations/make" },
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
  accentLast = "bg-green-200 dark:bg-green-500/30 text-green-800 dark:text-green-200",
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

const platformShortLabel: Record<SetupStep["platform"], string> = {
  "Zapier":        "Zapier",
  "360airo":       "360airo",
  "Google Sheets": "Sheets",
};

const platformShortStyle: Record<SetupStep["platform"], string> = {
  "Zapier":        "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30",
  "360airo":       "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
  "Google Sheets": "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30",
};

// ─── Page Component ────────────────────────────────────────────────────────────

export default function GoogleSheetsZapierPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/integrations" className="hover:text-blue-500 dark:hover:text-blue-400">Integrations</Link>
          <span>/</span>
          <Link href="/docs/integrations/zapier" className="hover:text-blue-500 dark:hover:text-blue-400">Zapier</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Google Sheets</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-green-100 to-orange-200
            dark:from-green-900/40 dark:to-orange-800/40 text-2xl">
            📊
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Integrate Google Sheets using Zapier
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Connect Google Sheets with 360airo via Zapier to automate prospect data updates
          and outreach workflows effortlessly. Sync new or updated Sheet rows directly
          into 360airo campaigns — no manual uploads, no coding required.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Overview
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            This integration connects Google Sheets with 360airo via Zapier, allowing
            automatic syncing of prospect data. Set triggers for new or updated rows in
            your Sheet to create prospects in 360airo — saving time on manual uploads and
            keeping your cold email, calling, LinkedIn, and WhatsApp campaigns organised.
          </p>

          {/* Benefits */}
          <div className="rounded-xl overflow-hidden border border-green-200 dark:border-green-500/30 mb-5">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-green-200 dark:border-green-500/30
              bg-green-50 dark:bg-green-500/10">
              <span className="text-xl">🚀</span>
              <p className="text-sm font-bold text-green-700 dark:text-green-300">
                Why integrate Google Sheets with 360airo?
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-2">
              {overviewBenefits.map((b) => (
                <div key={b.text}
                  className="flex items-start gap-3 text-xs leading-relaxed
                    text-slate-600 dark:text-slate-400">
                  <span className="flex-shrink-0 text-base -mt-0.5">{b.icon}</span>
                  {b.text}
                </div>
              ))}
            </div>
          </div>

          {/* Flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            {[
              { icon: "📊", label: "Google Sheets", style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
              { icon: "⚡", label: "Zapier",         style: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30" },
              { icon: "🎯", label: "360airo",        style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
              { icon: "📣", label: "Your Campaign",  style: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-500/30" },
            ].map((node, i, arr) => (
              <div key={node.label} className="flex items-center gap-2">
                <div className={`flex flex-col items-center gap-1 px-3 py-2
                  rounded-xl border ${node.style}`}>
                  <span className="text-xl">{node.icon}</span>
                  <span className="text-xs font-bold">{node.label}</span>
                </div>
                {i < arr.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Setup Steps */}
        <section className="mb-10" id="setup">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Step-by-Step Tutorial
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow all 8 steps in order to connect Google Sheets and 360airo via Zapier.
            Each step is colour-coded by platform.
          </p>

          {/* Platform legend */}
          <div className="flex flex-wrap gap-2 mb-5">
            {(["360airo", "Zapier", "Google Sheets"] as SetupStep["platform"][]).map((p) => (
              <span key={p}
                className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1
                  rounded-full border ${platformShortStyle[p]}`}>
                {p === "360airo"       && "🎯"}
                {p === "Zapier"        && "⚡"}
                {p === "Google Sheets" && "📊"}
                {p}
              </span>
            ))}
          </div>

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
                    bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
                    {step.num}
                  </div>
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-lg flex-shrink-0">{step.icon}</span>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {step.title}
                    </p>
                  </div>
                  <span className={`ml-auto flex-shrink-0 text-xs font-semibold
                    px-2 py-0.5 rounded-full border ${step.platformStyle}`}>
                    {platformShortLabel[step.platform]}
                  </span>
                </div>

                {/* Step body */}
                <div className={`px-5 py-4 space-y-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>

                  {step.substeps.length > 0 && (
                    <div className="space-y-1.5">
                      {step.substeps.map((sub, si) => (
                        <div key={sub}
                          className="flex items-start gap-3 text-xs leading-relaxed
                            text-slate-600 dark:text-slate-400">
                          <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                            justify-center text-xs font-mono font-bold mt-0.5
                            bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                            {si + 1}
                          </span>
                          {sub}
                        </div>
                      ))}
                    </div>
                  )}

                  {step.path && <PathBadges path={step.path} />}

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
                Zap published and active!
              </p>
              <p className="text-xs leading-relaxed text-green-600 dark:text-green-400">
                New and updated rows in your Google Sheet will now automatically create
                or update prospects in 360airo. Add a new row to your Sheet to verify
                the real-time sync is working.
              </p>
            </div>
          </div>
        </section>

        {/* Field Mapping Reference */}
        <section className="mb-10" id="field-mapping">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Field Mapping Reference
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            Use this reference table when mapping Google Sheets columns to 360airo
            prospect fields in Step 6. The Email field is the only required mapping.
          </p>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">🗺️</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Google Sheets → 360airo Field Mappings
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/40
                    border-b border-slate-200 dark:border-slate-700/60">
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400">
                      Google Sheets Column
                    </th>
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400">
                      360airo Prospect Field
                    </th>
                    <th className="px-4 py-2.5 text-left font-semibold
                      text-slate-600 dark:text-slate-400">
                      Required
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {fieldMappings.map((row, i) => (
                    <tr key={row.sheet}
                      className={`border-b border-slate-200 dark:border-slate-700/60
                        ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                      <td className="px-4 py-2.5">
                        <code className="font-mono text-slate-700 dark:text-slate-300">
                          {row.sheet}
                        </code>
                      </td>
                      <td className="px-4 py-2.5">
                        <code className="font-mono font-bold text-green-700 dark:text-green-300">
                          {row.airo}
                        </code>
                      </td>
                      <td className="px-4 py-2.5">
                        {row.required ? (
                          <span className="px-2 py-0.5 rounded-full text-xs font-bold
                            bg-green-100 dark:bg-green-500/20
                            text-green-700 dark:text-green-300
                            border border-green-200 dark:border-green-500/30">
                            ✅ Required
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full text-xs
                            bg-slate-100 dark:bg-slate-700
                            text-slate-500 dark:text-slate-400
                            border border-slate-200 dark:border-slate-600">
                            Optional
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Troubleshooting */}
        <section className="mb-10" id="troubleshooting">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Troubleshooting
          </h2>
          <div className="rounded-xl overflow-hidden border border-amber-200 dark:border-amber-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-amber-200 dark:border-amber-500/30
              bg-amber-50 dark:bg-amber-500/10">
              <span className="text-xl">🔧</span>
              <p className="text-sm font-bold text-amber-700 dark:text-amber-300">
                Zap not triggering? Try these steps
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              {troubleshootingItems.map((item, i) => (
                <div key={item.title}
                  className={`flex items-start gap-3 text-xs leading-relaxed
                    text-slate-600 dark:text-slate-400 pb-3
                    ${i < troubleshootingItems.length - 1
                      ? "border-b border-slate-100 dark:border-slate-700/40"
                      : ""}`}>
                  <span className="flex-shrink-0 text-base -mt-0.5">{item.icon}</span>
                  <div>
                    <p className="font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                      {item.title}
                    </p>
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mb-10" id="conclusion">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Conclusion
          </h2>
          <div className="rounded-xl overflow-hidden border border-green-200 dark:border-green-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-green-200 dark:border-green-500/30
              bg-green-50 dark:bg-green-500/10">
              <span className="text-xl">🏁</span>
              <p className="text-sm font-bold text-green-700 dark:text-green-300">
                What you've built
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                This Zapier integration streamlines prospect management by automating
                data flow from Google Sheets to 360airo — allowing you to focus on
                outreach rather than manual entry. Customise triggers and field mappings
                as needed for your workflows, and explore additional Zapier-connected
                apps to extend the automation further.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { icon: "📊", text: "Auto-create prospects from new or updated Google Sheets rows" },
                  { icon: "🔄", text: "Bulk transfer existing Sheet data to 360airo via Zapier Transfer" },
                  { icon: "📣", text: "Keep all campaign channels — email, LinkedIn, WhatsApp — up to date" },
                ].map((item) => (
                  <div key={item.text}
                    className="flex items-start gap-2 p-3 rounded-lg
                      border border-green-200 dark:border-green-500/30
                      bg-green-50 dark:bg-green-500/10">
                    <span className="text-base flex-shrink-0">{item.icon}</span>
                    <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
                      {item.text}
                    </p>
                  </div>
                ))}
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
                icon: "📅",
                title: "Integrate Monday.com using Zapier",
                desc: "Sync 360airo campaign replies to Monday.com boards automatically — update column values and create board items based on prospect activity",
                href: "/docs/integrations/monday-zapier",
                badge: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300",
                border: "border-rose-200 dark:border-rose-500/30",
                bg: "bg-rose-50 dark:bg-rose-500/10",
                chevron: "text-rose-400 dark:text-rose-500",
              },
              {
                icon: "💬",
                title: "Slack Integration",
                desc: "Send automatic Slack notifications to your team when prospects reply to 360airo campaigns — keep everyone aligned on active leads",
                href: "/docs/integrations/slack",
                badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
                border: "border-purple-200 dark:border-purple-500/30",
                bg: "bg-purple-50 dark:bg-purple-500/10",
                chevron: "text-purple-400 dark:text-purple-500",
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
                  hover:border-green-400/30 dark:hover:border-green-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-green-600 dark:group-hover:text-green-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-green-600 dark:group-hover:text-green-400" />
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
            href="/docs/integrations/monday-zapier"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Monday.com via Zapier
          </Link>
          <Link
            href="/docs/integrations/slack"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Slack Integration <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",       label: "📊 Overview" },
            { href: "#setup",          label: "⚙️ Tutorial (8 steps)" },
            { href: "#field-mapping",  label: "🗺️ Field Mapping Table" },
            { href: "#troubleshooting",label: "🔧 Troubleshooting" },
            { href: "#conclusion",     label: "🏁 Conclusion" },
            { href: "#learn",          label: "📖 Learn About" },
            { href: "#related",        label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-green-600 dark:hover:text-green-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Platform legend */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Platforms
          </p>
          <div className="space-y-1.5">
            {(["360airo", "Zapier", "Google Sheets"] as SetupStep["platform"][]).map((p) => (
              <div key={p}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  ${platformShortStyle[p]}`}>
                <span className="text-base">
                  {p === "360airo"       && "🎯"}
                  {p === "Zapier"        && "⚡"}
                  {p === "Google Sheets" && "📊"}
                </span>
                <span className={`text-xs font-medium ${
                  platformShortStyle[p].split(" ").filter(c =>
                    c.startsWith("text-") || c.startsWith("dark:text-")
                  ).join(" ")
                }`}>{p}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Steps quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            All 8 Steps
          </p>
          <div className="space-y-1.5">
            {setupSteps.map((step) => (
              <a key={step.num} href="#setup"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-green-600 dark:hover:text-green-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
                  {step.num}
                </span>
                <span className={`flex-shrink-0 text-xs font-semibold px-1.5 py-0.5
                  rounded-full border ${platformShortStyle[step.platform]}`}>
                  {platformShortLabel[step.platform]}
                </span>
                <span className="line-clamp-1 leading-snug">{step.icon}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Field mapping quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Key Field Mappings
          </p>
          <div className="space-y-1">
            {fieldMappings.slice(0, 5).map((row) => (
              <a key={row.sheet} href="#field-mapping"
                className="flex items-center justify-between py-0.5 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-green-600 dark:hover:text-green-400">
                <span className="flex items-center gap-1.5">
                  {row.required && (
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                  )}
                  <code className="font-mono">{row.sheet}</code>
                </span>
                <ChevronRight className="w-3 h-3 flex-shrink-0" />
                <code className="font-mono text-green-700 dark:text-green-400">
                  {row.airo}
                </code>
              </a>
            ))}
            <a href="#field-mapping"
              className="text-xs text-slate-400 dark:text-slate-500
                hover:text-green-600 dark:hover:text-green-400 transition-colors">
              + 3 more mappings →
            </a>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Set the Trigger Column correctly — it must be the column that changes when a new row is added.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">🔑</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              360airo API key found at Team Settings → Integrations → Zapier.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-sm flex-shrink-0">📊</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              Use Transfer Data in Zapier to bulk-import existing Sheet rows to 360airo.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}