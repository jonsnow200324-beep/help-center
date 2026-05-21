import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type WebhookStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  path?: string[];
  note?: string;
  noteType?: "info" | "warning" | "success";
};

type WebhookUseCase = {
  icon: string;
  label: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const webhookSteps: WebhookStep[] = [
  {
    num: 1,
    icon: "⚙️",
    title: "Open Settings",
    desc: "From your 360airo dashboard, click the Settings icon in the left sidebar or top navigation bar to open your account settings panel.",
    path: ["Settings"],
    note: "You must have admin or owner-level access to configure webhook integrations in 360airo.",
    noteType: "warning",
  },
  {
    num: 2,
    icon: "🔌",
    title: "Navigate to Integration Settings → Webhook / Slack",
    desc: "Inside Settings, select Integration Settings from the menu. Then click on the Webhook / Slack tab to open the webhook configuration panel.",
    path: ["Settings", "Integration Settings", "Webhook / Slack"],
  },
  {
    num: 3,
    icon: "➕",
    title: "Click Add Webhook",
    desc: "On the Webhook configuration panel, click the Add Webhook button to begin setting up a new webhook endpoint for your 360airo account.",
  },
  {
    num: 4,
    icon: "🆕",
    title: "Click + Add New Webhook",
    desc: "After clicking Add Webhook, a new tab will open showing the Webhook Settings screen. Click the + Add New Webhook button to open the webhook creation form.",
    note: "If you have previously configured webhooks, they will be listed here. You can add multiple webhooks to send data to different endpoints simultaneously.",
    noteType: "info",
  },
  {
    num: 5,
    icon: "🔗",
    title: "Paste your webhook endpoint URL and click Continue",
    desc: "A pop-up will appear prompting you to enter your webhook endpoint URL. Paste the destination URL where 360airo should send real-time event data, then click Continue to complete the webhook setup.",
    note: "Make sure your webhook endpoint URL is publicly accessible and capable of receiving HTTP POST requests. Test the endpoint before saving to confirm it is live.",
    noteType: "success",
  },
];

const webhookUseCases: WebhookUseCase[] = [
  {
    icon: "📊",
    label: "CRM Sync",
    desc: "Automatically push new prospect replies, campaign events, or prospect status changes to your CRM (HubSpot, Salesforce, Pipedrive, Zoho) in real time.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    accentText: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🔁",
    label: "Automation Workflows",
    desc: "Trigger n8n, Make (Integromat), or Zapier workflows when a prospect replies, opens an email, or a campaign reaches a certain step.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    accentText: "text-violet-700 dark:text-violet-300",
  },
  {
    icon: "🔔",
    label: "Slack Notifications",
    desc: "Send real-time Slack alerts to your team's channels when key campaign events occur — such as a positive reply or a prospect booking a meeting.",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    accentText: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "📈",
    label: "Analytics & Reporting",
    desc: "Stream campaign event data to your own analytics platform or data warehouse for custom reporting and performance dashboards.",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-500/30",
    bg: "bg-teal-50 dark:bg-teal-500/10",
    accentText: "text-teal-700 dark:text-teal-300",
  },
  {
    icon: "🤖",
    label: "Custom Integrations",
    desc: "Send 360airo event data to any custom endpoint — internal APIs, lead scoring engines, or bespoke internal tools built by your engineering team.",
    badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    border: "border-indigo-200 dark:border-indigo-500/30",
    bg: "bg-indigo-50 dark:bg-indigo-500/10",
    accentText: "text-indigo-700 dark:text-indigo-300",
  },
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
    success:  { border: "border-green-200 dark:border-green-500/30", bg: "bg-green-50 dark:bg-green-500/10", text: "text-green-700 dark:text-green-300", icon: "✅" },
  };
  const s = styles[noteType];
  return (
    <div className={`flex items-start gap-2 p-3 rounded-lg border ${s.border} ${s.bg}`}>
      <span className="text-sm flex-shrink-0">{s.icon}</span>
      <p className={`text-xs leading-relaxed ${s.text}`}>{note}</p>
    </div>
  );
}

function PathBadges({ path }: { path: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 mt-2">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              i === arr.length - 1
                ? "bg-indigo-200 dark:bg-indigo-500/30 text-indigo-800 dark:text-indigo-200 font-bold"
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

// ─── Page component ────────────────────────────────────────────────────────────

export default function WebhooksPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb — plain text, no links */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <span>Home</span>
          <span>/</span>
          <span>Integrations</span>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Steps for Using Webhooks</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-100 to-violet-200 dark:from-indigo-900/40 dark:to-violet-800/40 text-2xl">
            🔧
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Steps for Using Webhooks
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Step-by-step guide to add webhooks in 360airo. Configure webhook endpoints for
          automated data transfer and real-time notifications to your external tools,
          CRMs, and automation platforms.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What are webhooks */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Are Webhooks in 360airo?
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            Webhooks in 360airo allow you to automatically send real-time event data from
            your campaigns to any external endpoint — such as a CRM, a Slack channel, an
            automation platform like n8n or Make, or a custom internal API. Instead of
            manually exporting data or polling the 360airo API, webhooks push data to your
            systems the moment a campaign event occurs.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {[
              {
                icon: "⚡",
                stat: "Real-time",
                label: "Data pushed instantly on event",
                badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
                border: "border-indigo-200 dark:border-indigo-500/30",
                bg: "bg-indigo-50 dark:bg-indigo-500/10",
              },
              {
                icon: "🔁",
                stat: "Any endpoint",
                label: "CRM, Slack, n8n, Make, Zapier, API",
                badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
                border: "border-violet-200 dark:border-violet-500/30",
                bg: "bg-violet-50 dark:bg-violet-500/10",
              },
              {
                icon: "🔧",
                stat: "5-step setup",
                label: "Configured in under 2 minutes",
                badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                border: "border-teal-200 dark:border-teal-500/30",
                bg: "bg-teal-50 dark:bg-teal-500/10",
              },
            ].map((item) => (
              <div
                key={item.stat}
                className={`flex items-center gap-3 p-4 rounded-xl border ${item.border} ${item.bg}`}
              >
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 ${item.badge}`}>
                  {item.icon}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                    {item.stat}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
                </div>
              </div>
            ))}
          </div>

          <NoteBlock
            note="Webhooks in 360airo support the Webhook / Slack integration path — you can configure both webhook endpoints and Slack notification URLs from the same settings panel."
            noteType="info"
          />
        </section>

        {/* Use cases */}
        <section className="mb-10" id="use-cases">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Can You Do with 360airo Webhooks?
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Once a webhook is configured, 360airo will automatically POST event data to
            your endpoint whenever a campaign event is triggered. Here are the most common
            use cases.
          </p>
          <div className="space-y-3">
            {webhookUseCases.map((uc) => (
              <div key={uc.label} className={`rounded-xl overflow-hidden border ${uc.border}`}>
                <div className={`flex items-center gap-3 px-5 py-3 border-b ${uc.border} ${uc.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center text-xl flex-shrink-0 ${uc.badge}`}>
                    {uc.icon}
                  </span>
                  <p className={`text-sm font-bold ${uc.accentText}`}>{uc.label}</p>
                </div>
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {uc.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Add a Webhook in 360airo
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these 5 steps to configure a webhook endpoint in 360airo. The entire
            process takes under 2 minutes.
          </p>

          <div className="flex items-start gap-3 p-4 rounded-xl mb-6 border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/10">
            <span className="text-lg flex-shrink-0">🗂️</span>
            <div>
              <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-1.5">
                Navigation path
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  "Settings",
                  "Integration Settings",
                  "Webhook / Slack",
                  "Add Webhook",
                  "+ Add New Webhook",
                  "Paste URL → Continue ✓",
                ].map((seg, i, arr) => (
                  <span key={seg} className="flex items-center gap-1.5">
                    <code
                      className={`text-xs font-mono px-2 py-0.5 rounded ${
                        i === arr.length - 1
                          ? "bg-indigo-200 dark:bg-indigo-500/30 text-indigo-800 dark:text-indigo-200 font-bold"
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
            </div>
          </div>

          <div className="space-y-4">
            {webhookSteps.map((step, i) => (
              <div
                key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div
                  className={`flex items-start gap-4 px-5 py-4 border-b border-slate-200 dark:border-slate-700/60 ${
                    i % 2 === 0 ? "bg-slate-100 dark:bg-slate-800/60" : "bg-white dark:bg-slate-800/40"
                  }`}
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-mono font-bold mt-0.5 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                    {step.num}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-lg">{step.icon}</span>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                        {step.title}
                      </p>
                    </div>
                    {step.path && <PathBadges path={step.path} />}
                  </div>
                </div>
                <div
                  className={`px-5 py-4 space-y-3 ${
                    i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"
                  }`}
                >
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                  {step.note && step.noteType && (
                    <NoteBlock note={step.note} noteType={step.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tips for webhook endpoints */}
        <section className="mb-10" id="tips">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Tips for Configuring Webhook Endpoints
          </h2>
          <div className="rounded-xl overflow-hidden border border-indigo-200 dark:border-indigo-500/30">
            <div className="flex items-center gap-3 px-5 py-3 border-b border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/10">
              <span className="text-xl">💡</span>
              <p className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
                Best practices for reliable webhook configuration
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-2">
              {[
                { icon: "🌐", text: "Your webhook endpoint URL must be publicly accessible — local or private URLs (e.g., localhost) will not work" },
                { icon: "📬", text: "Your endpoint must be able to accept HTTP POST requests and return a 2xx status code to acknowledge receipt" },
                { icon: "🔐", text: "Use HTTPS endpoints wherever possible to ensure data transmitted via the webhook is encrypted in transit" },
                { icon: "⚡", text: "Respond to incoming webhook requests as quickly as possible — process data asynchronously if your handler is slow" },
                { icon: "🔁", text: "Test your endpoint with a tool like Webhook.site or RequestBin before pasting the URL into 360airo to confirm it is receiving data correctly" },
                { icon: "📋", text: "You can add multiple webhooks in 360airo to send event data to different endpoints simultaneously — for example, one for your CRM and one for Slack" },
                { icon: "🔑", text: "If your endpoint requires authentication, ensure the URL includes the necessary token or key parameter, or configure your server to accept requests from 360airo's IP range" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-start gap-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                >
                  <span className="flex-shrink-0 text-base -mt-0.5">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Slack note */}
        <section className="mb-10" id="slack">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Setting Up Slack Notifications
          </h2>
          <div className="rounded-xl overflow-hidden border border-amber-200 dark:border-amber-500/30">
            <div className="flex items-center gap-3 px-5 py-3 border-b border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10">
              <span className="text-xl">🔔</span>
              <p className="text-sm font-bold text-amber-700 dark:text-amber-300">
                Webhook / Slack — same settings panel
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Slack incoming webhooks are configured from the same{" "}
                <code className="px-1.5 py-0.5 rounded text-xs font-mono bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                  Settings → Integration Settings → Webhook / Slack
                </code>{" "}
                panel as standard webhooks. To send 360airo campaign notifications directly
                to a Slack channel, create an Incoming Webhook in your Slack workspace and
                paste the generated Slack webhook URL into 360airo exactly as you would any
                other webhook endpoint.
              </p>
              <div className="space-y-2">
                {[
                  { icon: "1️⃣", text: "In Slack, go to your workspace Apps and search for Incoming Webhooks" },
                  { icon: "2️⃣", text: "Create a new Incoming Webhook and select the channel where 360airo notifications should appear" },
                  { icon: "3️⃣", text: "Copy the generated Slack Webhook URL" },
                  { icon: "4️⃣", text: "In 360airo, follow Steps 1–5 above and paste the Slack Webhook URL as your endpoint" },
                ].map((item) => (
                  <div
                    key={item.text}
                    className="flex items-start gap-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                  >
                    <span className="flex-shrink-0 text-base -mt-0.5">{item.icon}</span>
                    {item.text}
                  </div>
                ))}
              </div>
              <NoteBlock
                note="Slack Incoming Webhook URLs follow the format [https://hooks.slack.com/services/](https://hooks.slack.com/services/)... — paste this directly into the 360airo webhook endpoint field."
                noteType="info"
              />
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
                icon: "🔗",
                title: "Gojiberry.ai Integration",
                desc: "Connect Gojiberry.ai to 360airo and automatically transfer high-intent LinkedIn leads into your cold email campaigns",
                badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                border: "border-teal-200 dark:border-teal-500/30",
                bg: "bg-teal-50 dark:bg-teal-500/10",
              },
              {
                icon: "🟠",
                title: "HubSpot Integration",
                desc: "Sync 360airo prospects and campaign activity directly with HubSpot CRM — keep your sales pipeline automatically up to date",
                badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
                border: "border-orange-200 dark:border-orange-500/30",
                bg: "bg-orange-50 dark:bg-orange-500/10",
              },
            ].map((card) => (
              <div
                key={card.title}
                className={`group flex items-center justify-between p-4 rounded-xl transition-all border ${card.border} ${card.bg} hover:shadow-md`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center text-xl flex-shrink-0 ${card.badge}`}>
                    {card.icon}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-0.5">
                      {card.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{card.desc}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 flex-shrink-0 text-slate-400 dark:text-slate-600" />
              </div>
            ))}
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 mb-8 flex items-center justify-between border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500">Did this page help you?</p>
          <div className="flex gap-3">
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-green-500 hover:text-green-600 dark:hover:text-green-400">
              👍 Yes
            </button>
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400">
              👎 No
            </button>
          </div>
        </div>

      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-1.5">
          {[
            { href: "#overview",  label: "🔧 What Are Webhooks?" },
            { href: "#use-cases", label: "⚡ Use Cases (5)" },
            { href: "#steps",     label: "📋 Steps to Add Webhook (5)" },
            { href: "#tips",      label: "💡 Configuration Tips (7)" },
            { href: "#slack",     label: "🔔 Slack Notifications" },
            { href: "#learn",     label: "📖 Learn About" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Steps quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-slate-400 dark:text-slate-500">
            Steps
          </p>
          <div className="space-y-1.5">
            {webhookSteps.map((step) => (
              <a
                key={step.num}
                href="#steps"
                className="flex items-center gap-2 py-1 text-xs transition-colors text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                  {step.num}
                </span>
                <span className="flex-shrink-0">{step.icon}</span>
                <span className="line-clamp-1 leading-snug">
                  {step.title.length > 22 ? step.title.slice(0, 22) + "…" : step.title}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Navigation path widget */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-slate-400 dark:text-slate-500">
            Navigation Path
          </p>
          <div className="space-y-1.5">
            {[
              "Settings",
              "Integration Settings",
              "Webhook / Slack",
              "Add Webhook",
              "+ Add New Webhook",
              "Paste URL → Continue ✓",
            ].map((seg, i, arr) => (
              <div key={seg} className="flex items-center gap-1.5">
                {i > 0 && (
                  <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                )}
                <code
                  className={`text-xs font-mono px-2 py-0.5 rounded ${
                    i === arr.length - 1
                      ? "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 font-bold"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {seg}
                </code>
              </div>
            ))}
          </div>
        </div>

        {/* Key note */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/10">
            <span className="text-sm flex-shrink-0">⚡</span>
            <p className="text-xs leading-relaxed text-indigo-700 dark:text-indigo-300">
              Webhook endpoint must be publicly accessible and return a 2xx response to confirm receipt.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}