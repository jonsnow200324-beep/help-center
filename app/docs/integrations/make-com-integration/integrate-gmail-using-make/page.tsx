import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type SetupStep = {
  num: number;
  icon: string;
  title: string;
  platform: "Make.com" | "Gmail" | "360airo" | "Google Cloud";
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
  { icon: "⏱️", text: "Saves time — no manual CSV uploads or copy-paste prospect entry" },
  { icon: "✅", text: "Reduces errors — data flows directly from Gmail to 360airo automatically" },
  { icon: "🎯", text: "Precision targeting — filter only relevant emails using subject, CC, BCC, or folders" },
  { icon: "🔄", text: "Always up-to-date — campaigns stay synced with qualified leads in real time" },
];

const setupSteps: SetupStep[] = [
  {
    num: 1,
    icon: "🌐",
    title: "Log in to Make.com and Create a New Scenario",
    platform: "Make.com",
    platformStyle: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30",
    desc: "Navigate to Make.com and log in to your account. Start building your Gmail → 360airo automation by creating a new scenario.",
    substeps: [
      "Navigate to make.com and log in to your account",
      "Click Create a New Scenario to open the scenario builder",
    ],
    path: ["Make.com", "Create New Scenario"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 2,
    icon: "📧",
    title: "Connect Your Gmail Account",
    platform: "Gmail",
    platformStyle: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-500/30",
    desc: "In the scenario builder, add the Gmail module as the trigger. Authorise Make.com to access your Gmail account to begin watching for incoming emails.",
    substeps: [
      "In the scenario builder, search for and select the Gmail module",
      "Choose Watch Emails as the trigger action",
      "Connect your Gmail account by authorising access when prompted",
    ],
    path: ["Scenario Builder", "Search: Gmail", "Watch Emails", "Authorise Access ✓"],
    noteType: "info" as const,
    note: "Make.com will request permission to read emails from your Gmail account. Only grant access to the account you want to monitor for 360airo prospects.",
  },
  {
    num: 3,
    icon: "☁️",
    title: "Set Up Google Cloud Platform",
    platform: "Google Cloud",
    platformStyle: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30",
    desc: "To enable Gmail access via Make.com, you need to create a Google Cloud project and enable the Gmail API. This is a one-time setup step.",
    substeps: [
      "Create a new project in Google Cloud Platform",
      "Enable the Gmail API for your project",
      "Configure the OAuth consent screen (refer to the Google Cloud setup guide for details)",
      "Grant all necessary permissions to allow Make.com to access your emails",
    ],
    path: ["Google Cloud Console", "New Project", "Enable Gmail API", "OAuth Consent Screen ✓"],
    noteType: "warning" as const,
    note: "Ensure all required OAuth scopes are granted during the consent screen setup. Missing permissions are the most common cause of Gmail connection failures in Make.com.",
  },
  {
    num: 4,
    icon: "🔍",
    title: "Apply Filters in Gmail",
    platform: "Gmail",
    platformStyle: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-500/30",
    desc: "Configure which Gmail emails should trigger the automation. Use folder selection and advanced query filters to import only relevant prospects into 360airo.",
    substeps: [
      "Select the Gmail folder to monitor (e.g., Inbox, Sent)",
      "Add criteria such as read/unread status",
      'Use advanced queries to filter by subject line (e.g., "360airo demo"), CC, BCC, or due date',
      "Click the small purple button to view and customise full query options",
      "Choose the sync start point: from now, all emails, or a specific date",
    ],
    path: undefined,
    noteType: "info" as const,
    note: 'Use specific subject line filters (e.g., "360airo demo" or "partnership inquiry") to avoid importing irrelevant emails as prospects. Precision filters keep your 360airo prospect lists clean.',
  },
  {
    num: 5,
    icon: "🔗",
    title: "Add the 360airo Module",
    platform: "Make.com",
    platformStyle: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30",
    desc: "After the Gmail trigger module, add a new module in the scenario and connect it to 360airo. Select the prospect action you want to perform when a matching email arrives.",
    substeps: [
      "Click the + button after the Gmail module to add a new module",
      "Search for 360airo in the module search panel",
      "Select Add or Update Prospect as the action",
    ],
    path: ["+ Add Module", "Search: 360airo", "Add or Update Prospect"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 6,
    icon: "🔑",
    title: "Obtain and Enter Your 360airo API Key",
    platform: "360airo",
    platformStyle: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
    desc: "Generate your 360airo API key from Team Settings and enter it into the Make.com module to authenticate the connection.",
    substeps: [
      "Open the 360airo Dashboard and navigate to Team Settings → Integrations → 360airo API Key",
      "Click Get API Key → Generate New API Key → Confirm",
      "Click the eye icon next to the API key to reveal it, then click Copy",
      "Paste the API key into the Make.com 360airo module",
      "Select the relevant Team ID from the dropdown",
    ],
    path: ["Team Settings", "Integrations", "360airo API Key", "Generate & Copy ✓"],
    noteType: "success" as const,
    note: "Your API key starts with uk_. Keep it secure — do not share it publicly. You can regenerate the key from the same panel at any time without affecting active scenarios.",
  },
  {
    num: 7,
    icon: "🗺️",
    title: "Map Gmail Data Fields to 360airo",
    platform: "Make.com",
    platformStyle: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30",
    desc: "Map the Gmail email data fields to the corresponding 360airo prospect fields. Use the arrows in Make.com to select and match the appropriate data from each Gmail email.",
    substeps: [
      "Map Recipient's Email Address → Email Address field in 360airo (required)",
      "Map First Name → First Name field in 360airo",
      "Map Last Name → Last Name field in 360airo",
      "Map any additional fields as needed for your campaign personalisation",
      "Click Save once all field mappings are configured",
    ],
    path: undefined,
    noteType: "warning" as const,
    note: "Email Address is the only required mapping. All other fields are optional but strongly recommended for personalised cold email campaigns. Unmapped fields will be left blank on the prospect record.",
  },
  {
    num: 8,
    icon: "▶️",
    title: "Test, Verify, and Schedule",
    platform: "Make.com",
    platformStyle: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30",
    desc: "Run the scenario manually with a test email to verify the integration is working, then schedule it to run automatically at regular intervals.",
    substeps: [
      "Send a test email that matches your filter criteria to your Gmail account",
      "Click Run Once in Make.com to manually trigger the scenario",
      "Check the Prospects section in 360airo to confirm the test prospect has appeared",
      "Make a small update to test data and verify changes are reflected in 360airo",
      "If everything works, click the green toggle button to activate automatic scheduling",
      "Set your preferred interval (e.g., every 5 or 15 minutes) for ongoing automation",
    ],
    path: undefined,
    noteType: "success" as const,
    note: "If the scenario fails during testing, right-click any individual module and select 'Run this module only' to isolate the issue. Check for API key errors, permission issues, or mismatched field mappings.",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Make.com Integration",               href: "/docs/integrations/make" },
  { label: "Integrate Monday.com using Zapier",   href: "/docs/integrations/monday-zapier" },
  { label: "Clay Integration",                    href: "/docs/integrations/clay" },
  { label: "Zapier Integration",                  href: "/docs/integrations/zapier" },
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

const platformShortLabel: Record<SetupStep["platform"], string> = {
  "Make.com":     "Make",
  "Gmail":        "Gmail",
  "360airo":      "360airo",
  "Google Cloud": "GCP",
};

const platformShortStyle: Record<SetupStep["platform"], string> = {
  "Make.com":     "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30",
  "Gmail":        "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-500/30",
  "360airo":      "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
  "Google Cloud": "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30",
};

// ─── Page Component ────────────────────────────────────────────────────────────

export default function GmailMakeIntegrationPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/integrations" className="hover:text-blue-500 dark:hover:text-blue-400">Integrations</Link>
          <span>/</span>
          <Link href="/docs/integrations/make" className="hover:text-blue-500 dark:hover:text-blue-400">Make.com</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Integrate Gmail</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-red-100 to-indigo-200
            dark:from-red-900/40 dark:to-indigo-800/40 text-2xl">
            📧
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Integrate Gmail using Make.com
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Automate prospect syncing from Gmail to 360airo using Make.com. This
          step-by-step guide shows you how to set up a no-code Gmail trigger that
          automatically imports matching email leads into your 360airo campaigns —
          no CSV uploads, no manual data entry.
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
            This integration enables you to automatically sync email leads from Gmail
            to 360airo without manual CSV uploads. Using Make.com, you can set up
            triggers based on email criteria like subject lines, CC/BCC, or folders to
            import only relevant prospects into your 360airo campaigns.
          </p>

          {/* Benefits list */}
          <div className="rounded-xl overflow-hidden border border-red-200 dark:border-red-500/30 mb-5">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-red-200 dark:border-red-500/30
              bg-red-50 dark:bg-red-500/10">
              <span className="text-xl">🚀</span>
              <p className="text-sm font-bold text-red-700 dark:text-red-300">
                Why automate Gmail → 360airo?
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
              { icon: "📧", label: "Gmail",        style: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-500/30" },
              { icon: "🔮", label: "Make.com",      style: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30" },
              { icon: "🎯", label: "360airo",       style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
              { icon: "📣", label: "Your Campaign", style: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-500/30" },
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
            Follow all 8 steps in order to complete the Gmail → Make.com → 360airo
            automation setup. Each step is colour-coded by platform.
          </p>

          {/* Platform legend */}
          <div className="flex flex-wrap gap-2 mb-5">
            {(["Make.com", "Gmail", "360airo", "Google Cloud"] as SetupStep["platform"][]).map((p) => (
              <span key={p}
                className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1
                  rounded-full border ${platformShortStyle[p]}`}>
                {p === "Make.com" && "🔮"}
                {p === "Gmail" && "📧"}
                {p === "360airo" && "🎯"}
                {p === "Google Cloud" && "☁️"}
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
                    {platformShortLabel[step.platform]}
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
                            bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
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
                Automation active!
              </p>
              <p className="text-xs leading-relaxed text-green-600 dark:text-green-400">
                Gmail leads matching your filters will now flow automatically into 360airo.
                Customise filters as needed for precision and monitor the automation
                regularly from your Make.com scenario dashboard to maintain efficiency.
              </p>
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
                Scenario not working? Try these steps
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              {[
                {
                  icon: "🖱️",
                  title: "Isolate the failing module",
                  desc: 'Right-click any individual module in the scenario builder and select "Run this module only" to identify exactly which step is failing.',
                },
                {
                  icon: "🔑",
                  title: "Check for API key errors",
                  desc: "Ensure the 360airo API key entered in Make.com is correct and has not expired. Regenerate it from Team Settings → Integrations if needed.",
                },
                {
                  icon: "🔐",
                  title: "Verify Gmail permissions",
                  desc: "Confirm that all required OAuth scopes were granted during the Google Cloud Platform setup. Incomplete permissions are the most common cause of Gmail trigger failures.",
                },
                {
                  icon: "🔍",
                  title: "Check filter mismatches",
                  desc: "Ensure the test email you sent exactly matches the subject line, folder, or other criteria defined in your Gmail filter. If no emails match the filter, the scenario will not trigger.",
                },
                {
                  icon: "☁️",
                  title: "Verify Google Cloud setup",
                  desc: "Confirm the Gmail API is enabled in your Google Cloud project and the OAuth consent screen is fully configured. Retry the Gmail connection in Make.com after verifying.",
                },
              ].map((item) => (
                <div key={item.title}
                  className="flex items-start gap-3 text-xs leading-relaxed
                    text-slate-600 dark:text-slate-400 pb-3
                    border-b border-slate-100 dark:border-slate-700/40 last:border-0 last:pb-0">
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
          <div className="rounded-xl overflow-hidden border border-indigo-200 dark:border-indigo-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-indigo-200 dark:border-indigo-500/30
              bg-indigo-50 dark:bg-indigo-500/10">
              <span className="text-xl">🏁</span>
              <p className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
                What you've built
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                With this setup, your Gmail leads will seamlessly flow into 360airo —
                allowing you to focus on outreach rather than data entry. Customise your
                Gmail filters as needed for precision targeting, and monitor the automation
                regularly from the Make.com scenario dashboard to maintain efficiency.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { icon: "🎯", text: "Precision filtering via Gmail subject, CC, BCC, and folder rules" },
                  { icon: "🔄", text: "Automatic prospect creation and updates in 360airo on every match" },
                  { icon: "📊", text: "Real-time execution monitoring from your Make.com dashboard" },
                ].map((item) => (
                  <div key={item.text}
                    className="flex items-start gap-2 p-3 rounded-lg
                      border border-indigo-200 dark:border-indigo-500/30
                      bg-indigo-50 dark:bg-indigo-500/10">
                    <span className="text-base flex-shrink-0">{item.icon}</span>
                    <p className="text-xs leading-relaxed text-indigo-700 dark:text-indigo-300">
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
                icon: "🔮",
                title: "Make.com Integration",
                desc: "Full guide to connecting 360airo with Make.com — all 10 available actions, triggers, and workflow configuration options",
                href: "/docs/integrations/make",
                badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
                border: "border-indigo-200 dark:border-indigo-500/30",
                bg: "bg-indigo-50 dark:bg-indigo-500/10",
                chevron: "text-indigo-400 dark:text-indigo-500",
              },
              {
                icon: "📅",
                title: "Integrate Monday.com using Zapier",
                desc: "Connect Monday.com boards to 360airo via Zapier — auto-sync tasks and board items as prospects in your outreach campaigns",
                href: "/docs/integrations/monday-zapier",
                badge: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300",
                border: "border-rose-200 dark:border-rose-500/30",
                bg: "bg-rose-50 dark:bg-rose-500/10",
                chevron: "text-rose-400 dark:text-rose-500",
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
            href="/docs/integrations/make"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Make.com Integration
          </Link>
          <Link
            href="/docs/integrations/monday-zapier"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Monday.com via Zapier <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",        label: "📧 Overview" },
            { href: "#setup",           label: "⚙️ Tutorial (8 steps)" },
            { href: "#troubleshooting", label: "🔧 Troubleshooting" },
            { href: "#conclusion",      label: "🏁 Conclusion" },
            { href: "#learn",           label: "📖 Learn About" },
            { href: "#related",         label: "Related Articles" },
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

        {/* Platform legend */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Platforms
          </p>
          <div className="space-y-1.5">
            {(["Make.com", "Gmail", "Google Cloud", "360airo"] as SetupStep["platform"][]).map((p) => (
              <div key={p}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  ${platformShortStyle[p]}`}>
                <span className="text-base">
                  {p === "Make.com" && "🔮"}
                  {p === "Gmail" && "📧"}
                  {p === "Google Cloud" && "☁️"}
                  {p === "360airo" && "🎯"}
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
                  hover:text-indigo-600 dark:hover:text-indigo-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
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

        {/* Troubleshooting tip */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">🔧</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Scenario failing? Right-click any module and select "Run this module only" to isolate the issue.
            </p>
          </div>
        </div>

        {/* API key tip */}
        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">🔑</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              360airo API key starts with <code className="font-mono">uk_</code> — found in Team Settings → Integrations.
            </p>
          </div>
        </div>

        {/* Filter tip */}
        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <span className="text-sm flex-shrink-0">📧</span>
            <p className="text-xs leading-relaxed text-red-700 dark:text-red-300">
              Use specific subject line filters in Gmail to avoid importing irrelevant emails as prospects.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}