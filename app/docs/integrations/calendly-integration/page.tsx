import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type AutomationBehavior = {
  icon: string;
  label: string;
  desc: string;
  style: string;
  badge: string;
};

type SetupStep = {
  num: number;
  icon: string;
  title: string;
  platform: "Calendly" | "360airo";
  platformStyle: string;
  desc: string;
  substeps: string[];
  path?: string[];
  noteType?: "info" | "warning" | "success";
  note?: string;
};

type FAQItem = {
  q: string;
  a: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const automationBehaviors: AutomationBehavior[] = [
  {
    icon: "⏹️",
    label: "Stops the Sequence",
    desc: "The prospect's active campaign sequence is immediately paused when a meeting is booked.",
    style: "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🚫",
    label: "Prevents Further Follow-Ups",
    desc: "No additional follow-up emails are sent to the prospect after a booking is detected.",
    style: "border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
  },
  {
    icon: "📊",
    label: "Tracks Booking Conversions",
    desc: "Meeting bookings are tracked as campaign conversions so you can measure outreach ROI.",
    style: "border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
  },
  {
    icon: "🏷️",
    label: "Updates Prospect Category",
    desc: "The prospect's category is automatically updated to Meeting Booked in 360airo.",
    style: "border-violet-200 dark:border-violet-500/30 bg-violet-50 dark:bg-violet-500/10",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
  },
];

const setupSteps: SetupStep[] = [
  {
    num: 1,
    icon: "🔗",
    title: "Connect Your Calendly Account",
    platform: "360airo",
    platformStyle: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
    desc: "Log in to 360airo and navigate to the Integrations section to find and connect your Calendly account.",
    substeps: [
      "Log in to your 360airo account",
      "Click Settings in the left sidebar",
      "Select Integrations from the menu",
      "Find Calendly in the integrations list and click Connect",
    ],
    path: ["Settings", "Integrations", "Calendly", "Connect"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 2,
    icon: "🔐",
    title: "Authorise Access",
    platform: "Calendly",
    platformStyle: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-500/30",
    desc: "A pop-up window will open asking you to log in to Calendly. Grant 360airo permission to access your Calendly account via secure OAuth authentication.",
    substeps: [
      "Enter your Calendly credentials in the pop-up window",
      "Click Allow to grant 360airo permission to access your Calendly account",
    ],
    path: ["Calendly Pop-up", "Enter Credentials", "Allow ✓"],
    noteType: "success" as const,
    note: "360airo uses secure OAuth authentication to connect with Calendly — your Calendly credentials are never stored in 360airo. You can revoke access at any time from your Calendly account settings.",
  },
  {
    num: 3,
    icon: "⚙️",
    title: "Configure Integration Settings",
    platform: "360airo",
    platformStyle: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
    desc: "Once connected, configure how 360airo should handle prospects when they book a meeting via your Calendly link.",
    substeps: [
      "Return to 360airo and go to the Integrations section",
      "Click Check Setting next to the Calendly integration",
      "Choose how 360airo should handle prospects who book meetings:",
      "Option A — Mark prospect's campaign as completed in all campaigns (default)",
      "Option B — Mark prospect's domain / account as completed in all campaigns",
      "Click Confirm to save your settings",
    ],
    path: ["Integrations", "Calendly", "Check Setting", "Confirm ✓"],
    noteType: "info" as const,
    note: 'The default setting "Mark prospect\'s campaign as completed in all campaigns" is recommended for most outreach workflows. Use the domain/account option only if you want to stop outreach to all contacts at the same company when any one of them books a meeting.',
  },
  {
    num: 4,
    icon: "✉️",
    title: "Add Calendly Links to Email Templates",
    platform: "360airo",
    platformStyle: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
    desc: "Insert your Calendly scheduling link into your campaign email templates so prospects can book meetings directly from your outreach emails.",
    substeps: [
      "Go to Campaigns in 360airo",
      "Open an existing campaign or create a new one",
      'In the email editor, add text such as "Book a meeting with me"',
      "Highlight the text and click the link button in the editor toolbar",
      "Paste your Calendly scheduling link and confirm",
    ],
    path: ["Campaigns", "Email Editor", "Highlight Text", "Link Button", "Paste Calendly URL ✓"],
    noteType: "info" as const,
    note: "You can insert different Calendly event type links into different email steps within the same campaign sequence — for example, a 15-min intro call link in Step 1 and a 30-min demo link in Step 3.",
  },
  {
    num: 5,
    icon: "🧪",
    title: "Test Your Integration",
    platform: "360airo",
    platformStyle: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
    desc: "Before going live, send a test email to yourself and complete a test booking to verify the full automation flow is working correctly.",
    substeps: [
      "Send a test email to yourself from the 360airo campaign",
      "Click the Calendly link in the test email to confirm it opens correctly",
      "Book a test meeting to confirm that the automation triggers in 360airo",
      "Verify the prospect is marked as Complete and the category updates to Meeting Booked",
    ],
    path: undefined,
    noteType: "success" as const,
    note: "After booking the test meeting, check 360airo's Prospects section to confirm the prospect status changed to Complete and the category was updated to Meeting Booked. If not, re-check the Calendly connection and configured settings.",
  },
];

const disconnectSteps = [
  { num: 1, icon: "⚙️",  text: "Click Settings in your 360airo dashboard" },
  { num: 2, icon: "🔗",  text: "In the left sidebar, scroll to Integration Settings and click Integrations" },
  { num: 3, icon: "📅",  text: "Locate the Calendly integration — it shows a Connected status with a green checkmark" },
  { num: 4, icon: "🔴",  text: "Click the red Disconnect button next to the Calendly integration" },
  { num: 5, icon: "✅",  text: "Confirm the disconnection when prompted" },
  { num: 6, icon: "👁️",  text: "Verify the status changes from Connected to Disconnected" },
];

const faqs: FAQItem[] = [
  {
    q: "Do I need a paid Calendly account to use this integration?",
    a: "No — you can use a free Calendly trial account to integrate with 360airo. However, once the trial period ends, you will need to purchase a Calendly plan to continue using the integration.",
  },
  {
    q: "Can I use multiple Calendly event types in one campaign?",
    a: "Yes. You can configure multiple event types in 360airo and insert different scheduling links into your email templates as needed — for example, a 15-min intro call in one step and a 30-min demo in another.",
  },
  {
    q: "How do I know if a prospect booked a meeting?",
    a: "Bookings sync automatically and appear in your Calendly account as usual. In 360airo, the prospect is automatically marked as Complete and their category changes to Meeting Booked — so they exit the sequence immediately.",
  },
  {
    q: "Is the integration secure?",
    a: "Yes. 360airo uses secure OAuth authentication to connect with Calendly, ensuring your credentials and data remain fully protected at all times.",
  },
  {
    q: "Can I use Calendly links in LinkedIn outreach or other channels?",
    a: "Yes — you can insert Calendly links into any outreach channel supported by 360airo. 360airo will still track the booking as long as the prospect exists in your 360airo account and your Calendly account is properly linked. It works by matching the prospect's email address against meetings booked in your connected Calendly account.",
  },
  {
    q: "How do I troubleshoot if the integration fails?",
    a: "Ensure your Calendly account is active, then reauthorise the connection from Settings → Integrations → Calendly in 360airo. If issues persist, contact the 360airo support team.",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Slack Integration",     href: "/docs/integrations/slack" },
  { label: "CRM Integration FAQs",  href: "/docs/integrations/crm-faqs" },
  { label: "Make.com Integration",  href: "/docs/integrations/make" },
  { label: "Zapier Integration",    href: "/docs/integrations/zapier" },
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
  accentLast = "bg-teal-200 dark:bg-teal-500/30 text-teal-800 dark:text-teal-200",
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
  "Calendly": "Calendly",
  "360airo":  "360airo",
};

const platformShortStyle: Record<SetupStep["platform"], string> = {
  "Calendly": "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-500/30",
  "360airo":  "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
};

// ─── Page Component ────────────────────────────────────────────────────────────

export default function CalendlyIntegrationPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/integrations" className="hover:text-blue-500 dark:hover:text-blue-400">Integrations</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Calendly Integration</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-teal-100 to-violet-200
            dark:from-teal-900/40 dark:to-violet-800/40 text-2xl">
            📅
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Calendly Integration
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Connect Calendly to 360airo for automated meeting booking in cold email
          campaigns. Let prospects schedule directly from your emails and LinkedIn
          outreach — and have 360airo handle the rest automatically.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is the integration */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What is the Calendly Integration?
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            The Calendly integration adds scheduling links to your cold email campaigns
            so prospects can book meetings directly from your emails or LinkedIn outreach.
            360airo matches the prospect's email with meetings in your Calendly account —
            saving you time and improving your cold email workflow.
          </p>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            When a prospect schedules a meeting via your Calendly link, 360airo
            automatically takes the following actions:
          </p>

          {/* Automation behavior grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {automationBehaviors.map((b) => (
              <div key={b.label}
                className={`flex items-start gap-3 p-4 rounded-xl border ${b.style}`}>
                <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                  text-xl flex-shrink-0 ${b.badge}`}>
                  {b.icon}
                </span>
                <div>
                  <p className={`text-xs font-bold mb-0.5 ${
                    b.badge.split(" ").filter(c =>
                      c.startsWith("text-") || c.startsWith("dark:text-")
                    ).join(" ")
                  }`}>
                    {b.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            {[
              { icon: "✉️", label: "Email / LinkedIn",  style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "📅", label: "Calendly Link",      style: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-500/30" },
              { icon: "🤝", label: "Meeting Booked",     style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
              { icon: "🎯", label: "360airo Auto-Acts",  style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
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
            How to Set Up the Calendly Integration
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow all 5 steps in order to connect Calendly to 360airo and activate
            automated meeting booking in your campaigns.
          </p>

          {/* Platform legend */}
          <div className="flex flex-wrap gap-2 mb-5">
            {(["360airo", "Calendly"] as SetupStep["platform"][]).map((p) => (
              <span key={p}
                className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1
                  rounded-full border ${platformShortStyle[p]}`}>
                {p === "360airo"  && "🎯"}
                {p === "Calendly" && "📅"}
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
                    bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300">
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
                Calendly integration active!
              </p>
              <p className="text-xs leading-relaxed text-green-600 dark:text-green-400">
                Prospects who book meetings via your Calendly links will automatically
                be marked as Complete and categorised as Meeting Booked in 360airo —
                with all follow-up emails stopped immediately.
              </p>
            </div>
          </div>
        </section>

        {/* How to Disconnect */}
        <section className="mb-10" id="disconnect">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Disconnect Calendly
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            You can disconnect your Calendly integration at any time from 360airo's
            Integration Settings. You can reconnect later by following the setup steps
            above.
          </p>
          <div className="rounded-xl overflow-hidden border border-red-200 dark:border-red-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-red-200 dark:border-red-500/30
              bg-red-50 dark:bg-red-500/10">
              <span className="text-xl">🔌</span>
              <p className="text-sm font-bold text-red-700 dark:text-red-300">
                Disconnect Calendly from 360airo
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-2">
              {disconnectSteps.map((s) => (
                <div key={s.num}
                  className="flex items-start gap-3 text-xs leading-relaxed
                    text-slate-600 dark:text-slate-400">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                    justify-center text-xs font-mono font-bold mt-0.5
                    bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300">
                    {s.num}
                  </span>
                  <span className="flex-shrink-0 text-base -mt-0.5">{s.icon}</span>
                  {s.text}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Plan Availability */}
        <section className="mb-10" id="plans">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Plan Availability
          </h2>
          <div className="rounded-xl overflow-hidden border border-violet-200 dark:border-violet-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-violet-200 dark:border-violet-500/30
              bg-violet-50 dark:bg-violet-500/10">
              <span className="text-xl">💎</span>
              <p className="text-sm font-bold text-violet-700 dark:text-violet-300">
                Who can use the Calendly integration?
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-2">
              {[
                { icon: "✅", text: "Available on 360airo Plus plans and above", positive: true },
                { icon: "❌", text: "Not available on 360airo Basic plans", positive: false },
                { icon: "📅", text: "Requires a valid Calendly account (free trial or paid)", positive: true },
              ].map((item) => (
                <div key={item.text}
                  className="flex items-start gap-3 text-xs leading-relaxed
                    text-slate-600 dark:text-slate-400">
                  <span className="flex-shrink-0 text-base -mt-0.5">{item.icon}</span>
                  <span className={item.positive
                    ? "text-slate-600 dark:text-slate-400"
                    : "text-slate-500 dark:text-slate-500"}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10" id="faq">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Common questions about the 360airo + Calendly integration.
          </p>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={faq.q}
                className={`rounded-xl overflow-hidden border ${
                  i % 2 === 0
                    ? "border-teal-200 dark:border-teal-500/30"
                    : "border-violet-200 dark:border-violet-500/30"
                }`}>
                {/* Question */}
                <div className={`flex items-start gap-3 px-5 py-3
                  border-b ${
                    i % 2 === 0
                      ? "border-teal-200 dark:border-teal-500/30 bg-teal-50 dark:bg-teal-500/10"
                      : "border-violet-200 dark:border-violet-500/30 bg-violet-50 dark:bg-violet-500/10"
                  }`}>
                  <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center
                    justify-center text-xs font-bold mt-0.5 ${
                      i % 2 === 0
                        ? "bg-teal-200 dark:bg-teal-500/30 text-teal-700 dark:text-teal-300"
                        : "bg-violet-200 dark:bg-violet-500/30 text-violet-700 dark:text-violet-300"
                    }`}>
                    Q
                  </span>
                  <p className={`text-xs font-bold leading-relaxed ${
                    i % 2 === 0
                      ? "text-teal-700 dark:text-teal-300"
                      : "text-violet-700 dark:text-violet-300"
                  }`}>
                    {faq.q}
                  </p>
                </div>
                {/* Answer */}
                <div className="flex items-start gap-3 px-5 py-3
                  bg-white dark:bg-slate-800/30">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                    justify-center text-xs font-bold mt-0.5
                    bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                    A
                  </span>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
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
                icon: "💬",
                title: "Slack Integration",
                desc: "Get real-time Slack notifications for 360airo campaign events — replies, bookings, prospect uploads, and tasks",
                href: "/docs/integrations/slack",
                badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
                border: "border-purple-200 dark:border-purple-500/30",
                bg: "bg-purple-50 dark:bg-purple-500/10",
                chevron: "text-purple-400 dark:text-purple-500",
              },
              {
                icon: "❓",
                title: "CRM Integration FAQs",
                desc: "Answers to common questions about connecting your CRM to 360airo — HubSpot, Salesforce, Pipedrive, and more",
                href: "/docs/integrations/crm-faqs",
                badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
                chevron: "text-blue-400 dark:text-blue-500",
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
                  hover:border-teal-400/30 dark:hover:border-teal-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-teal-600 dark:group-hover:text-teal-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-teal-600 dark:group-hover:text-teal-400" />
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
            href="/docs/integrations/slack"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Slack Integration
          </Link>
          <Link
            href="/docs/integrations/crm-faqs"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            CRM Integration FAQs <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",    label: "📅 What is it?" },
            { href: "#setup",       label: "⚙️ Setup Steps (5)" },
            { href: "#disconnect",  label: "🔌 Disconnect (6 steps)" },
            { href: "#plans",       label: "💎 Plan Availability" },
            { href: "#faq",         label: "❓ FAQ (6 questions)" },
            { href: "#learn",       label: "📖 Learn About" },
            { href: "#related",     label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-teal-600 dark:hover:text-teal-400">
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
            {(["360airo", "Calendly"] as SetupStep["platform"][]).map((p) => (
              <div key={p}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  ${platformShortStyle[p]}`}>
                <span className="text-base">
                  {p === "360airo"  && "🎯"}
                  {p === "Calendly" && "📅"}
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

        {/* Automation behaviors quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            On Booking, 360airo:
          </p>
          <div className="space-y-1">
            {automationBehaviors.map((b) => (
              <a key={b.label} href="#overview"
                className="flex items-center gap-2 py-0.5 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-teal-600 dark:hover:text-teal-400">
                <span className="flex-shrink-0 text-sm">{b.icon}</span>
                <span className="line-clamp-1">{b.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* FAQ quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            FAQ Topics
          </p>
          <div className="space-y-1">
            {[
              "Paid Calendly required?",
              "Multiple event types?",
              "How to track bookings?",
              "Is it secure?",
              "LinkedIn / other channels?",
              "Troubleshoot failures?",
            ].map((q) => (
              <a key={q} href="#faq"
                className="flex items-center gap-1.5 py-0.5 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-teal-600 dark:hover:text-teal-400">
                <span className="flex-shrink-0 text-teal-400 dark:text-teal-600">›</span>
                <span className="line-clamp-1">{q}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Plan tip */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">💎</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Available on 360airo Plus plans and above. Not available on Basic plans.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-teal-200 dark:border-teal-500/30
            bg-teal-50 dark:bg-teal-500/10">
            <span className="text-sm flex-shrink-0">📅</span>
            <p className="text-xs leading-relaxed text-teal-700 dark:text-teal-300">
              Free Calendly trial accounts are supported. A paid Calendly plan is
              required after the trial ends.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <span className="text-sm flex-shrink-0">🔌</span>
            <p className="text-xs leading-relaxed text-red-700 dark:text-red-300">
              To disconnect, go to Settings → Integrations → Calendly → Disconnect.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}