import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type SetupStep = {
  num: number;
  icon: string;
  title: string;
  platform: "Zapier" | "360airo" | "Monday.com";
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
  { icon: "🔄", text: "Eliminates manual data entry — leads and status updates sync automatically" },
  { icon: "⚡", text: "Real-time updates — Monday.com boards reflect 360airo campaign events instantly" },
  { icon: "🎯", text: "Focused selling — your team focuses on closing deals, not copying data" },
  { icon: "🧩", text: "No coding required — works with thousands of Zapier-connected apps" },
];

const setupSteps: SetupStep[] = [
  {
    num: 1,
    icon: "⚡",
    title: "Log in to Zapier and Create a Zap",
    platform: "Zapier",
    platformStyle: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30",
    desc: "Navigate to Zapier and log in to your account. Start building your 360airo → Monday.com automation by creating a new Zap.",
    substeps: [
      "Navigate to zapier.com and log in to your account",
      "Click Create Zap to begin building your automation",
    ],
    path: ["Zapier", "Create Zap"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 2,
    icon: "🎯",
    title: "Add a Trigger from 360airo",
    platform: "360airo",
    platformStyle: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
    desc: "Search for 360airo as the trigger app in Zapier. Select the trigger event that should kick off the automation — for example, when a prospect replies to a campaign email.",
    substeps: [
      "Search for and select 360airo as the trigger app",
      'Choose a trigger event such as "New Reply" (fires when a prospect replies to a campaign email)',
      "Zapier will automatically detect replies in 360airo and prepare to send data to Monday.com",
    ],
    path: ["Trigger App", "Search: 360airo", "New Reply"],
    noteType: "info" as const,
    note: "Only campaign replies are tracked as triggers — not general mailbox emails. Ensure the trigger event matches the 360airo campaign activity you want to monitor.",
  },
  {
    num: 3,
    icon: "🔑",
    title: "Connect 360airo to Zapier",
    platform: "360airo",
    platformStyle: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
    desc: "Authenticate the connection between Zapier and your 360airo account by copying your API key from Team Settings and pasting it into Zapier.",
    substeps: [
      "Log in to your 360airo dashboard",
      "Navigate to Team Settings → Integrations → Zapier",
      "Copy your API key",
      "Paste the API key into Zapier to authenticate and connect the accounts",
    ],
    path: ["Team Settings", "Integrations", "Zapier", "Copy API Key ✓"],
    noteType: "success" as const,
    note: "Your 360airo API key starts with uk_. Keep it secure and do not share it publicly. You can regenerate it from the same panel at any time without affecting active Zaps.",
  },
  {
    num: 4,
    icon: "📋",
    title: "Configure the Action in Monday.com",
    platform: "Monday.com",
    platformStyle: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30",
    desc: "Add an action module after the 360airo trigger and connect it to Monday.com. Select the board action you want to perform when the trigger fires.",
    substeps: [
      "Click + to add an action module after the 360airo trigger",
      "Search for and select Monday.com as the action app",
      'Choose an action such as "Create Item in Board" to add new prospects, or "Update Column Values" to update existing records',
    ],
    path: ["+ Action Module", "Search: Monday.com", "Create Item in Board"],
    noteType: "info" as const,
    note: 'Use "Create Item in Board" to add new replying prospects to a board column, or "Update Column Values" to update the status of an existing lead when they reply.',
  },
  {
    num: 5,
    icon: "🔗",
    title: "Connect Monday.com to Zapier",
    platform: "Monday.com",
    platformStyle: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30",
    desc: "Authenticate the connection between Zapier and your Monday.com account using your Monday.com API access token.",
    substeps: [
      "In Monday.com, click your profile photo in the top-right corner",
      "Navigate to Developers → My Access Token",
      "Copy the API token",
      "Paste it into Zapier to complete the Monday.com connection",
    ],
    path: ["Monday.com", "Profile Photo", "Developers", "My Access Token", "Copy ✓"],
    noteType: "warning" as const,
    note: "Ensure your Monday.com account has sufficient permissions to read and write to the boards you want to automate. Admin-level access is recommended for full board management.",
  },
  {
    num: 6,
    icon: "🗂️",
    title: "Select Board and Column Details",
    platform: "Monday.com",
    platformStyle: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30",
    desc: "Choose the specific Monday.com board and column where 360airo data should be written. Specify the column type to ensure the data format is compatible.",
    substeps: [
      "Choose the relevant Board ID and name from your Monday.com workspace",
      "Specify the Column Title where the data will be written",
      "Set the Column Type (e.g., text, status, email) to match the incoming 360airo data",
    ],
    path: undefined,
    noteType: "info" as const,
    note: "Match the column type in Monday.com exactly to the data type coming from 360airo. For example, use an Email column type for email addresses and a Status column for reply states.",
  },
  {
    num: 7,
    icon: "🗺️",
    title: "Map Data Fields",
    platform: "Zapier",
    platformStyle: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30",
    desc: "Use Zapier's mapping tools to match 360airo prospect data fields to the corresponding Monday.com board columns.",
    substeps: [
      "Map Prospect Email → Monday.com Email column",
      "Map Prospect Name → Monday.com Name or Title column",
      "Map Reply Details or Status → Monday.com Status column",
      "Map any additional fields relevant to your sales workflow",
    ],
    path: undefined,
    noteType: "warning" as const,
    note: "Double-check all field mappings before publishing. Mismatched data types (e.g., mapping a name field to a number column) are the most common cause of Zap errors after publishing.",
  },
  {
    num: 8,
    icon: "▶️",
    title: "Test and Publish the Zap",
    platform: "Zapier",
    platformStyle: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30",
    desc: "Run a test to verify the integration is working end-to-end, then publish the Zap to activate automatic execution.",
    substeps: [
      "Click Continue and run a test in Zapier",
      "Send a test reply in 360airo from an active campaign to trigger the event",
      "Verify the reply data appears correctly in the target Monday.com board",
      "Once the test is successful, click Publish to activate the Zap",
      "The Zap will now run automatically whenever the trigger event fires in 360airo",
    ],
    path: undefined,
    noteType: "success" as const,
    note: "Only campaign replies are tracked — not general mailbox emails. Ensure you test using a reply to an active 360airo campaign email, not a standalone email thread.",
  },
];

const troubleshootingItems = [
  {
    icon: "🔬",
    title: "Test individual Zap steps",
    desc: "If the full Zap fails, test each step individually in Zapier's editor to isolate which module is causing the issue.",
  },
  {
    icon: "🔑",
    title: "Check API keys for accuracy",
    desc: "Verify that both the 360airo API key (uk_...) and the Monday.com access token are entered correctly in Zapier. Regenerate and re-paste if unsure.",
  },
  {
    icon: "🔐",
    title: "Confirm permissions are granted",
    desc: "Ensure your Monday.com account has write access to the target board, and that your 360airo Zapier integration has the correct permissions enabled.",
  },
  {
    icon: "⚡",
    title: "Verify the trigger event matches",
    desc: "Confirm the trigger event configured in Zapier matches the actual activity in 360airo. Only campaign replies — not general mailbox emails — will fire the trigger.",
  },
  {
    icon: "🔄",
    title: "Retry connections if needed",
    desc: "If either connection shows as unauthorised, disconnect and reconnect the app in Zapier using fresh API credentials from both 360airo and Monday.com.",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Integrate Gmail using Make.com",          href: "/docs/integrations/make-gmail" },
  { label: "Integrate Google Sheets using Zapier",    href: "/docs/integrations/sheets-zapier" },
  { label: "Zapier Integration",                      href: "/docs/integrations/zapier" },
  { label: "Make.com Integration",                    href: "/docs/integrations/make" },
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
  accentLast = "bg-orange-200 dark:bg-orange-500/30 text-orange-800 dark:text-orange-200",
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
  "Zapier":     "Zapier",
  "360airo":    "360airo",
  "Monday.com": "Monday",
};

const platformShortStyle: Record<SetupStep["platform"], string> = {
  "Zapier":     "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30",
  "360airo":    "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
  "Monday.com": "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30",
};

// ─── Page Component ────────────────────────────────────────────────────────────

export default function MondayZapierIntegrationPage() {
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
          <span className="text-slate-500 dark:text-slate-400">Monday.com</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-rose-100 to-orange-200
            dark:from-rose-900/40 dark:to-orange-800/40 text-2xl">
            📅
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Integrate Monday.com using Zapier
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Connect Monday.com's project management boards with 360airo's outreach platform
          via Zapier. Automate lead flows and status updates between both platforms —
          no coding required.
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
            This integration connects Monday.com's project management boards with 360airo's
            outreach platform via Zapier. You can automate tasks like syncing new leads
            from Monday.com to 360airo campaigns, or updating Monday.com boards based on
            360airo events such as email replies — all without manual data entry.
          </p>

          {/* Benefits */}
          <div className="rounded-xl overflow-hidden border border-rose-200 dark:border-rose-500/30 mb-5">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-rose-200 dark:border-rose-500/30
              bg-rose-50 dark:bg-rose-500/10">
              <span className="text-xl">🚀</span>
              <p className="text-sm font-bold text-rose-700 dark:text-rose-300">
                Why integrate Monday.com with 360airo via Zapier?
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
              { icon: "🎯", label: "360airo",    style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
              { icon: "⚡", label: "Zapier",      style: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30" },
              { icon: "📅", label: "Monday.com",  style: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30" },
              { icon: "🗂️", label: "Your Board",  style: "bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-500/30" },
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
            Follow all 8 steps in order to connect 360airo and Monday.com via Zapier.
            Each step is colour-coded by platform.
          </p>

          {/* Platform legend */}
          <div className="flex flex-wrap gap-2 mb-5">
            {(["Zapier", "360airo", "Monday.com"] as SetupStep["platform"][]).map((p) => (
              <span key={p}
                className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1
                  rounded-full border ${platformShortStyle[p]}`}>
                {p === "Zapier"     && "⚡"}
                {p === "360airo"   && "🎯"}
                {p === "Monday.com" && "📅"}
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
                    bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300">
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
                Your Monday.com boards and 360airo campaigns are now connected. Lead flows
                and status updates will sync automatically whenever the trigger fires.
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
                Zap not working? Try these steps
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
          <div className="rounded-xl overflow-hidden border border-rose-200 dark:border-rose-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-rose-200 dark:border-rose-500/30
              bg-rose-50 dark:bg-rose-500/10">
              <span className="text-xl">🏁</span>
              <p className="text-sm font-bold text-rose-700 dark:text-rose-300">
                What you've built
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                With this Zapier integration, your Monday.com boards and 360airo campaigns
                work seamlessly together — automating lead flows and status updates for
                efficient sales processes. Customise triggers and actions as needed for
                your team's workflow, and explore additional Zapier-connected apps to
                extend the automation further.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { icon: "🔄", text: "Auto-sync 360airo campaign replies to Monday.com board items" },
                  { icon: "📊", text: "Update column values and board statuses based on prospect activity" },
                  { icon: "🧩", text: "Extend with 5,000+ Zapier apps for advanced custom workflows" },
                ].map((item) => (
                  <div key={item.text}
                    className="flex items-start gap-2 p-3 rounded-lg
                      border border-rose-200 dark:border-rose-500/30
                      bg-rose-50 dark:bg-rose-500/10">
                    <span className="text-base flex-shrink-0">{item.icon}</span>
                    <p className="text-xs leading-relaxed text-rose-700 dark:text-rose-300">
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
                icon: "📧",
                title: "Integrate Gmail using Make.com",
                desc: "Auto-import Gmail leads matching your filters directly into 360airo campaigns using Make.com's no-code scenario builder",
                href: "/docs/integrations/make-gmail",
                badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
                border: "border-red-200 dark:border-red-500/30",
                bg: "bg-red-50 dark:bg-red-500/10",
                chevron: "text-red-400 dark:text-red-500",
              },
              {
                icon: "📊",
                title: "Integrate Google Sheets using Zapier",
                desc: "Sync prospects from Google Sheets to 360airo automatically via Zapier — keep your campaign lists always up-to-date",
                href: "/docs/integrations/sheets-zapier",
                badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
                border: "border-green-200 dark:border-green-500/30",
                bg: "bg-green-50 dark:bg-green-500/10",
                chevron: "text-green-400 dark:text-green-500",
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
                  hover:border-rose-400/30 dark:hover:border-rose-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-rose-600 dark:group-hover:text-rose-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-rose-600 dark:group-hover:text-rose-400" />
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
            href="/docs/integrations/make-gmail"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Integrate Gmail via Make.com
          </Link>
          <Link
            href="/docs/integrations/sheets-zapier"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Google Sheets via Zapier <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",        label: "📅 Overview" },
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
                  hover:text-rose-600 dark:hover:text-rose-400">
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
            {(["Zapier", "360airo", "Monday.com"] as SetupStep["platform"][]).map((p) => (
              <div key={p}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  ${platformShortStyle[p]}`}>
                <span className="text-base">
                  {p === "Zapier"     && "⚡"}
                  {p === "360airo"   && "🎯"}
                  {p === "Monday.com" && "📅"}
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
                  hover:text-rose-600 dark:hover:text-rose-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300">
                  {step.num}
                </span>
                <span className={`flex-shrink-0 text-xs font-semibold px-1.5 py-0.5
                  rounded-full border ${platformShortStyle[step.platform]}`}>
                  {platformShortLabel[step.platform] === "Monday.com" ? "Mon" : platformShortLabel[step.platform]}
                </span>
                <span className="line-clamp-1 leading-snug">{step.icon}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Key tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Only campaign replies trigger the Zap — not general mailbox emails.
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
            border border-rose-200 dark:border-rose-500/30
            bg-rose-50 dark:bg-rose-500/10">
            <span className="text-sm flex-shrink-0">📅</span>
            <p className="text-xs leading-relaxed text-rose-700 dark:text-rose-300">
              Monday.com token found at Profile → Developers → My Access Token.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}