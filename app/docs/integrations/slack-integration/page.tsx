import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type NotificationEvent = {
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
  platform: "Slack" | "360airo";
  platformStyle: string;
  desc: string;
  substeps: string[];
  path?: string[];
  noteType?: "info" | "warning" | "success";
  note?: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const notificationEvents: NotificationEvent[] = [
  {
    icon: "📤",
    label: "Emails Sent",
    desc: "Get notified each time 360airo sends a campaign email to a prospect.",
    style: "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
  },
  {
    icon: "💬",
    label: "Replies Received",
    desc: "Instant alert when a prospect replies to any campaign email in 360airo.",
    style: "border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
  },
  {
    icon: "🏷️",
    label: "Prospect Categorisation",
    desc: "Alerts for prospect category changes — Interested, Not Interested, or custom categories.",
    style: "border-violet-200 dark:border-violet-500/30 bg-violet-50 dark:bg-violet-500/10",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
  },
  {
    icon: "🧠",
    label: "Reply Sentiments",
    desc: "Notifications based on AI-detected reply sentiment — Positive, Objection, and more.",
    style: "border-purple-200 dark:border-purple-500/30 bg-purple-50 dark:bg-purple-500/10",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
  },
  {
    icon: "🔔",
    label: "Alerts",
    desc: "General platform alerts and system-level notifications from 360airo.",
    style: "border-orange-200 dark:border-orange-500/30 bg-orange-50 dark:bg-orange-500/10",
    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
  },
  {
    icon: "📥",
    label: "Prospect Uploads",
    desc: "Get notified when new prospect lists are uploaded into your 360airo workspace.",
    style: "border-cyan-200 dark:border-cyan-500/30 bg-cyan-50 dark:bg-cyan-500/10",
    badge: "bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300",
  },
  {
    icon: "✅",
    label: "New Tasks Created",
    desc: "Slack alert whenever a new task is created for a prospect in 360airo.",
    style: "border-teal-200 dark:border-teal-500/30 bg-teal-50 dark:bg-teal-500/10",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
  },
  {
    icon: "⏰",
    label: "Tasks Due",
    desc: "Reminders when prospect tasks are due so your team never misses a follow-up.",
    style: "border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10",
    badge: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300",
  },
];

const setupSteps: SetupStep[] = [
  {
    num: 1,
    icon: "💬",
    title: "Add Incoming Webhooks to Your Slack Account",
    platform: "Slack",
    platformStyle: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-500/30",
    desc: "Log in to Slack and install the Incoming Webhooks app from the Slack Marketplace. This app enables external services like 360airo to post messages into your Slack channels.",
    substeps: [
      "Log in to your Slack account",
      "Navigate to the Slack Marketplace and search for Incoming Webhooks",
      "Click Add to Slack to install the Incoming Webhooks app",
    ],
    path: ["Slack Marketplace", "Incoming Webhooks", "Add to Slack ✓"],
    noteType: "info" as const,
    note: "You need Slack workspace admin permissions to install new apps. Contact your Slack workspace administrator if you cannot add apps to the workspace.",
  },
  {
    num: 2,
    icon: "⚙️",
    title: "Configure the Webhook in Slack",
    platform: "Slack",
    platformStyle: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-500/30",
    desc: "After installing Incoming Webhooks, configure it by selecting the target channel, copying the webhook URL, and customising the bot display name that will appear in your Slack channel.",
    substeps: [
      "Select the Slack channel where you want to receive 360airo alerts",
      "Copy the generated Webhook URL — you will need this in 360airo",
      "Customise the bot name — alerts will appear in Slack under this name",
      "Click Save Settings to complete the Slack webhook configuration",
    ],
    path: ["Select Channel", "Copy Webhook URL", "Customise Name", "Save Settings ✓"],
    noteType: "success" as const,
    note: "Choose a dedicated channel (e.g., #360airo-alerts or #outreach-notifications) rather than a general channel to avoid cluttering team conversations with automated webhook messages.",
  },
  {
    num: 3,
    icon: "🔑",
    title: "Navigate to Webhook Settings in 360airo",
    platform: "360airo",
    platformStyle: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
    desc: "Log in to your 360airo account and open the Webhook/Slack integration settings from Team Settings.",
    substeps: [
      "Log in to your 360airo account",
      "Navigate to Team Settings",
      "Click on Webhook / Slack under the Integrations section",
    ],
    path: ["Team Settings", "Integrations", "Webhook / Slack"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 4,
    icon: "🔗",
    title: "Connect Slack to 360airo",
    platform: "360airo",
    platformStyle: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
    desc: "Enter the Slack webhook URL you copied in Step 2 to link your Slack channel to 360airo.",
    substeps: [
      "Click Connect Slack",
      "Paste the Webhook URL copied from Slack into the endpoint field",
      "Click Continue to validate and save the connection",
    ],
    path: ["Connect Slack", "Paste Webhook URL", "Continue ✓"],
    noteType: "warning" as const,
    note: "Ensure you paste the full webhook URL exactly as copied from Slack — including the https:// prefix. Truncated or modified URLs will result in a failed connection.",
  },
  {
    num: 5,
    icon: "🔔",
    title: "Select Events and Activate",
    platform: "360airo",
    platformStyle: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
    desc: "Choose which 360airo activity events should trigger Slack notifications, save your settings, and start the webhook. Your team will now receive real-time alerts for all selected events.",
    substeps: [
      "Select the events you want to receive Slack alerts for (see the full event list above)",
      "Click Save to store your event preferences",
      "Click Start Webhook to activate the integration",
    ],
    path: ["Select Events", "Save", "Start Webhook ✓"],
    noteType: "success" as const,
    note: "You can return to this settings panel at any time to enable or disable individual event notifications, or to update the connected Slack webhook URL.",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Clay Integration",                    href: "/docs/integrations/clay" },
  { label: "Calling",                             href: "/docs/features/calling" },
  { label: "Make.com Integration",                href: "/docs/integrations/make" },
  { label: "Integrate Google Sheets via Zapier",  href: "/docs/integrations/sheets-zapier" },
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
  accentLast = "bg-purple-200 dark:bg-purple-500/30 text-purple-800 dark:text-purple-200",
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
  "Slack":   "Slack",
  "360airo": "360airo",
};

const platformShortStyle: Record<SetupStep["platform"], string> = {
  "Slack":   "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-500/30",
  "360airo": "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30",
};

// ─── Page Component ────────────────────────────────────────────────────────────

export default function SlackIntegrationPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/integrations" className="hover:text-blue-500 dark:hover:text-blue-400">Integrations</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Slack Integration</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-purple-100 to-violet-200
            dark:from-purple-900/40 dark:to-violet-800/40 text-2xl">
            💬
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Slack Integration
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Get real-time Slack alerts for 360airo activities. Configure a webhook
          integration to receive instant notifications for email sends, replies, prospect
          updates, and more — directly in your Slack channel.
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
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            You can now receive real-time notifications on Slack whenever there's activity
            in 360airo. Simply create a webhook to connect 360airo with Slack and keep
            your entire team in sync — never miss an important prospect update, reply, or
            task deadline again.
          </p>

          {/* Flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 mb-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            {[
              { icon: "🎯", label: "360airo",         style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
              { icon: "🌐", label: "Webhook",          style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "💬", label: "Slack",            style: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-500/30" },
              { icon: "🔔", label: "Your Channel",     style: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30" },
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

        {/* Notification Events */}
        <section className="mb-10" id="events">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Events You Can Be Notified For
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Once connected, you can choose which of the following 360airo activity
            events trigger a Slack notification. Select only the events relevant to
            your team's workflow.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {notificationEvents.map((ev) => (
              <div key={ev.label}
                className={`flex items-start gap-3 p-4 rounded-xl border ${ev.style}`}>
                <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                  text-xl flex-shrink-0 ${ev.badge}`}>
                  {ev.icon}
                </span>
                <div>
                  <p className={`text-xs font-bold mb-0.5 ${
                    ev.badge.split(" ").filter(c =>
                      c.startsWith("text-") || c.startsWith("dark:text-")
                    ).join(" ")
                  }`}>
                    {ev.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {ev.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Tagline */}
          <div className="mt-4 flex items-center gap-3 p-4 rounded-xl
            border border-purple-200 dark:border-purple-500/30
            bg-purple-50 dark:bg-purple-500/10">
            <span className="text-xl flex-shrink-0">🤝</span>
            <p className="text-xs leading-relaxed text-purple-700 dark:text-purple-300">
              Keep your team in sync and never miss an important update. All 8 event
              types can be enabled or disabled independently from the 360airo webhook
              settings panel at any time.
            </p>
          </div>
        </section>

        {/* Setup Steps */}
        <section className="mb-10" id="setup">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Steps to Integrate Slack with 360airo
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow all 5 steps in order to connect Slack with 360airo via webhook.
            Each step is colour-coded by platform.
          </p>

          {/* Platform legend */}
          <div className="flex flex-wrap gap-2 mb-5">
            {(["Slack", "360airo"] as SetupStep["platform"][]).map((p) => (
              <span key={p}
                className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1
                  rounded-full border ${platformShortStyle[p]}`}>
                {p === "Slack"   && "💬"}
                {p === "360airo" && "🎯"}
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
                    bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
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
                Webhook active — Slack alerts enabled!
              </p>
              <p className="text-xs leading-relaxed text-green-600 dark:text-green-400">
                360airo will now post real-time notifications to your configured Slack
                channel whenever the selected events occur. Return to Team Settings →
                Integrations → Webhook / Slack at any time to update your preferences.
              </p>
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
                desc: "Connect Clay.com to 360airo via HTTP API — push enriched prospect data directly into your outreach campaigns with no manual data entry",
                href: "/docs/integrations/clay",
                badge: "bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300",
                border: "border-cyan-200 dark:border-cyan-500/30",
                bg: "bg-cyan-50 dark:bg-cyan-500/10",
                chevron: "text-cyan-400 dark:text-cyan-500",
              },
              {
                icon: "📞",
                title: "Calling",
                desc: "Use 360airo's built-in Power Caller to make and log calls directly from prospect records — seamlessly integrated with your outreach sequences",
                href: "/docs/features/calling",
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
                  hover:border-purple-400/30 dark:hover:border-purple-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-purple-600 dark:group-hover:text-purple-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-purple-600 dark:group-hover:text-purple-400" />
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
            href="/docs/integrations/sheets-zapier"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Google Sheets via Zapier
          </Link>
          <Link
            href="/docs/integrations/clay"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Clay Integration <ChevronRight className="w-4 h-4" />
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
            { href: "#overview", label: "💬 Overview" },
            { href: "#events",   label: "🔔 Notification Events (8)" },
            { href: "#setup",    label: "⚙️ Setup Steps (5)" },
            { href: "#learn",    label: "📖 Learn About" },
            { href: "#related",  label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-purple-600 dark:hover:text-purple-400">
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
            {(["Slack", "360airo"] as SetupStep["platform"][]).map((p) => (
              <div key={p}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  ${platformShortStyle[p]}`}>
                <span className="text-base">
                  {p === "Slack"   && "💬"}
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
            All 5 Steps
          </p>
          <div className="space-y-1.5">
            {setupSteps.map((step) => (
              <a key={step.num} href="#setup"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-purple-600 dark:hover:text-purple-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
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

        {/* Events quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Notification Events
          </p>
          <div className="space-y-1">
            {notificationEvents.map((ev) => (
              <a key={ev.label} href="#events"
                className="flex items-center gap-2 py-0.5 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-purple-600 dark:hover:text-purple-400">
                <span className="flex-shrink-0 text-sm">{ev.icon}</span>
                <span className="line-clamp-1">{ev.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-purple-200 dark:border-purple-500/30
            bg-purple-50 dark:bg-purple-500/10">
            <span className="text-sm flex-shrink-0">💡</span>
            <p className="text-xs leading-relaxed text-purple-700 dark:text-purple-300">
              Use a dedicated Slack channel like #360airo-alerts to keep notifications
              separate from team conversations.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">🔗</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Webhook URL found at Team Settings → Integrations → Webhook / Slack.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Paste the full webhook URL including https:// — truncated URLs will
              fail to connect.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}