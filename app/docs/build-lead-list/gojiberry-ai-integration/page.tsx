import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ComparisonRow = {
  capability: string;
  gojiberry: { has: boolean; label: string };
  airo: { has: boolean; label: string };
  bestPractice: string;
};

type TransferMethod = {
  num: number;
  icon: string;
  label: string;
  tag: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type FAQItem = {
  q: string;
  a: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const comparisonRows: ComparisonRow[] = [
  {
    capability: "Lead Identification",
    gojiberry: { has: true,  label: "AI-powered signal detection" },
    airo:      { has: false, label: "—" },
    bestPractice: "Use Gojiberry",
  },
  {
    capability: "LinkedIn Campaigns",
    gojiberry: { has: true,  label: "Basic outreach" },
    airo:      { has: true,  label: "Advanced LinkedIn Automation" },
    bestPractice: "Use 360airo",
  },
  {
    capability: "Cold Email at Scale",
    gojiberry: { has: false, label: "—" },
    airo:      { has: true,  label: "Unlimited sends" },
    bestPractice: "Use 360airo",
  },
  {
    capability: "Email Deliverability",
    gojiberry: { has: false, label: "—" },
    airo:      { has: true,  label: "Warming, rotation, reputation mgmt" },
    bestPractice: "Use 360airo",
  },
  {
    capability: "Multichannel Sequences",
    gojiberry: { has: false, label: "LinkedIn only" },
    airo:      { has: true,  label: "Email + LinkedIn + WhatsApp + Calls" },
    bestPractice: "Use 360airo",
  },
  {
    capability: "A/B Testing",
    gojiberry: { has: false, label: "—" },
    airo:      { has: true,  label: "Advanced split testing" },
    bestPractice: "Use 360airo",
  },
  {
    capability: "Team Features",
    gojiberry: { has: false, label: "—" },
    airo:      { has: true,  label: "Shared inbox, assignments, reporting" },
    bestPractice: "Use 360airo",
  },
  {
    capability: "Email Volume",
    gojiberry: { has: false, label: "Limited" },
    airo:      { has: true,  label: "Unlimited across multiple domains" },
    bestPractice: "Use 360airo",
  },
  {
    capability: "CRM Integration",
    gojiberry: { has: false, label: "—" },
    airo:      { has: true,  label: "HubSpot, Zoho, Salesforce, Pipedrive, Make, Clay, Zapier" },
    bestPractice: "Use 360airo",
  },
];

const transferMethods: TransferMethod[] = [
  {
    num: 1,
    icon: "🔗",
    label: "Direct Integration",
    tag: "Recommended",
    desc: "Automatically transfer new Gojiberry.ai contacts to your 360airo campaign in real time — no manual action required after initial setup.",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-500/30",
    bg: "bg-teal-50 dark:bg-teal-500/10",
    accentText: "text-teal-700 dark:text-teal-300",
  },
  {
    num: 2,
    icon: "👤",
    label: "Manual Push from Contacts",
    tag: "Selective",
    desc: "Review and handpick specific leads in Gojiberry.ai before pushing them to 360airo — ideal when you want quality control before leads enter your campaign.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    accentText: "text-blue-700 dark:text-blue-300",
  },
  {
    num: 3,
    icon: "📄",
    label: "Manual CSV Upload",
    tag: "One-off",
    desc: "Export a CSV from Gojiberry.ai and import it directly into 360airo Prospects — best for one-off transfers or when working with pre-existing lead files.",
    badge: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300",
    border: "border-slate-200 dark:border-slate-700/60",
    bg: "bg-slate-50 dark:bg-slate-800/40",
    accentText: "text-slate-600 dark:text-slate-400",
  },
];

const faqItems: FAQItem[] = [
  {
    q: "Is the Gojiberry integration available for my plan?",
    a: "The Gojiberry.ai integration works with all 360airo plans. You need an active 360airo account and an active Gojiberry.ai account. You can export unlimited leads from Gojiberry to 360airo via the integration or CSV.",
  },
  {
    q: "How do I get my 360airo API key?",
    a: "Log in to 360airo, go to Settings → Integrations → 360airo API, and click Get API Key. Copy the key and paste it into the Gojiberry.ai integration settings.",
  },
  {
    q: "Why not just run campaigns in Gojiberry if I'm already paying for it?",
    a: "Gojiberry is built for LinkedIn signal detection and basic outreach — not enterprise-scale email campaigns. 360airo adds email volume across multiple accounts, full deliverability infrastructure (warming, validation, spam testing), true multichannel sequences (email + LinkedIn + calls), team collaboration tools, and advanced conditional logic and webhooks.",
  },
  {
    q: "Can I use both Gojiberry and 360airo for LinkedIn outreach?",
    a: "Yes. Use Gojiberry for initial LinkedIn engagement with high-intent prospects, then transfer them to 360airo for multichannel follow-up via email, WhatsApp, and calls — creating a comprehensive touchpoint strategy.",
  },
  {
    q: "Can I send leads to multiple 360airo campaigns?",
    a: "Yes. When setting up the integration or manually pushing leads you can select a different campaign each time. For automatic sync, update the campaign selection in your Gojiberry integration settings.",
  },
  {
    q: "What happens if I don't enable Auto Enrich email addresses in Gojiberry?",
    a: "If you are using Option 1 (automatic integration), you must enable Auto Enrich email addresses in Gojiberry Settings → Company Preferences. Without this, contacts will not automatically sync to 360airo.",
  },
  {
    q: "How many signals should I add in Gojiberry.ai?",
    a: "Add 10–12 signals for best results. Fewer than 5 signals will slow down lead generation. More than 15 may create too much noise and reduce lead quality.",
  },
  {
    q: "Do enriched emails count against my Gojiberry.ai credits?",
    a: "Yes — emails only enrich when you push leads to 360airo or export them. This helps you save credits by filtering out low-quality leads before enrichment is triggered.",
  },
  {
    q: "What if the integration fails or leads don't transfer?",
    a: "Verify your 360airo API key in Gojiberry Settings → Integrations, ensure Auto Enrich email addresses is enabled, and check your campaign selection. Contact support@gojiberry.ai if the issue persists.",
  },
  {
    q: "How often should I review and push leads manually?",
    a: "If using Option 2 (Manual Push), process batches daily or weekly to avoid backlog and maintain lead quality before prospects enter your 360airo campaign.",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Task Creation from Inbox", href: "/docs/campaigns/task-creation-inbox" },
  { label: "Steps for Using Webhooks", href: "/docs/integrations/webhooks" },
  { label: "Campaign Inbox",           href: "/docs/campaigns/inbox" },
  { label: "Assign Tags to Prospects", href: "/docs/prospects/tags" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function NoteBlock({
  note,
  noteType,
}: {
  note: string;
  noteType: "info" | "warning" | "success" | "tip";
}) {
  const styles = {
    info:    { border: "border-blue-200 dark:border-blue-500/30",   bg: "bg-blue-50 dark:bg-blue-500/10",     text: "text-blue-700 dark:text-blue-300",     icon: "💡" },
    warning: { border: "border-amber-200 dark:border-amber-500/30", bg: "bg-amber-50 dark:bg-amber-500/10",   text: "text-amber-700 dark:text-amber-300",   icon: "⚠️" },
    success: { border: "border-green-200 dark:border-green-500/30", bg: "bg-green-50 dark:bg-green-500/10",   text: "text-green-700 dark:text-green-300",   icon: "✅" },
    tip:     { border: "border-teal-200 dark:border-teal-500/30",   bg: "bg-teal-50 dark:bg-teal-500/10",     text: "text-teal-700 dark:text-teal-300",     icon: "🚀" },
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
    <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              i === arr.length - 1
                ? "bg-teal-200 dark:bg-teal-500/30 text-teal-800 dark:text-teal-200 font-bold"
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

// ─── Numbered sub-step component ──────────────────────────────────────────────

function SubStep({
  num,
  icon,
  text,
  path,
  accent = "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
}: {
  num: string;
  icon: string;
  text: string;
  path?: string[];
  accent?: string;
}) {
  return (
    <div className="flex items-start gap-3 text-xs leading-relaxed
      text-slate-600 dark:text-slate-400">
      <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center
        justify-center text-xs font-bold mt-0.5 ${accent}`}>
        {num}
      </span>
      <div>
        <span className="flex items-center gap-1.5">
          <span>{icon}</span>
          <span>{text}</span>
        </span>
        {path && <PathBadges path={path} />}
      </div>
    </div>
  );
}

// ─── Page component ────────────────────────────────────────────────────────────

export default function GojiberryIntegrationPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/integrations" className="hover:text-blue-500 dark:hover:text-blue-400">Integrations</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Gojiberry.ai Integration</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-teal-100 to-green-200
            dark:from-teal-900/40 dark:to-green-800/40 text-2xl">
            🔗
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Gojiberry.ai Integration
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Connect Gojiberry.ai to 360airo and automatically transfer high-intent LinkedIn
          leads into your cold email campaigns. Gojiberry finds the right prospects —
          360airo converts them into customers.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is it */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Is the Gojiberry.ai Integration?
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            The Gojiberry.ai integration lets you build targeted lead lists from LinkedIn and
            automatically transfer them into your 360airo campaigns. Gojiberry.ai monitors
            real-time signals — content engagements, job changes, funding events, and
            competitor interactions — to identify high-intent prospects before your
            competitors do.
          </p>

          {/* What each platform does */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
            {[
              {
                icon: "🎯",
                platform: "Gojiberry.ai",
                role: "Lead Identification Engine",
                items: [
                  "AI-powered real-time signal detection",
                  "LinkedIn engagement, job changes, funding events",
                  "Competitor interaction tracking",
                  "Enriched prospect data with intent reasons",
                ],
                badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
                border: "border-green-200 dark:border-green-500/30",
                bg: "bg-green-50 dark:bg-green-500/10",
                accentText: "text-green-700 dark:text-green-300",
              },
              {
                icon: "🚀",
                platform: "360airo",
                role: "Outreach Conversion Engine",
                items: [
                  "Multichannel sequences: email, LinkedIn, WhatsApp, calls",
                  "Advanced warming, rotation, and deliverability",
                  "95%+ inbox placement with spam testing",
                  "Team inbox, assignments, and CRM integrations",
                ],
                badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                border: "border-teal-200 dark:border-teal-500/30",
                bg: "bg-teal-50 dark:bg-teal-500/10",
                accentText: "text-teal-700 dark:text-teal-300",
              },
            ].map((card) => (
              <div key={card.platform} className={`rounded-xl overflow-hidden border ${card.border}`}>
                <div className={`flex items-center gap-3 px-4 py-3 border-b ${card.border} ${card.bg}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${card.badge}`}>
                    {card.icon}
                  </span>
                  <div>
                    <p className={`text-xs font-bold ${card.accentText}`}>{card.platform}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{card.role}</p>
                  </div>
                </div>
                <div className="px-4 py-3 bg-white dark:bg-slate-800/40 space-y-1.5">
                  {card.items.map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <span className={`text-xs flex-shrink-0 mt-0.5 font-bold ${card.accentText}`}>✓</span>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Hero tagline */}
          <div className="flex items-center gap-3 p-4 rounded-xl
            border border-teal-200 dark:border-teal-500/30
            bg-gradient-to-r from-teal-50 to-green-50
            dark:from-teal-500/10 dark:to-green-500/10">
            <span className="text-2xl">🎯</span>
            <p className="text-sm font-bold text-teal-800 dark:text-teal-200">
              Gojiberry finds your ideal prospects.{" "}
              <span className="text-green-700 dark:text-green-300">
                360airo turns them into customers.
              </span>
            </p>
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-10" id="benefits">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Benefits of the Integration
          </h2>
          <div className="space-y-2">
            {[
              { icon: "⚡", text: "Transfer leads directly from Gojiberry.ai to 360airo campaigns" },
              { icon: "🚫", text: "Skip manual CSV exports and uploads entirely" },
              { icon: "🚀", text: "Launch LinkedIn outreach and multichannel campaigns faster" },
              { icon: "🔁", text: "Real-time automatic sync — new leads flow in without any manual action" },
              { icon: "🎯", text: "Only high-intent, signal-qualified leads enter your 360airo campaigns" },
            ].map((item) => (
              <div key={item.text}
                className="flex items-start gap-3 p-3 rounded-lg text-xs leading-relaxed
                  text-slate-600 dark:text-slate-400
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                <span className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center
                  justify-center text-base
                  bg-teal-100 dark:bg-teal-500/20">
                  {item.icon}
                </span>
                {item.text}
              </div>
            ))}
          </div>
        </section>

        {/* Platform comparison table */}
        <section className="mb-10" id="comparison">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Platform Capabilities Comparison
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Understanding what each platform does best helps you use them together more
            effectively. Here is how Gojiberry.ai and 360airo complement each other.
          </p>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {/* Table header */}
            <div className="grid grid-cols-4 bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              {["Capability", "Gojiberry.ai", "360airo", "Best Practice"].map((h, i) => (
                <div key={h} className={`px-4 py-3 text-xs font-bold ${
                  i === 2
                    ? "text-teal-700 dark:text-teal-300"
                    : i === 1
                    ? "text-green-700 dark:text-green-300"
                    : "text-slate-700 dark:text-slate-300"
                }`}>
                  {h}
                </div>
              ))}
            </div>
            {/* Rows */}
            {comparisonRows.map((row, i, arr) => (
              <div
                key={row.capability}
                className={`grid grid-cols-4
                  ${i < arr.length - 1 ? "border-b border-slate-200 dark:border-slate-700/60" : ""}
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50/60 dark:bg-slate-800/50"}`}
              >
                {/* Capability */}
                <div className="px-4 py-3 flex items-center">
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    {row.capability}
                  </span>
                </div>
                {/* Gojiberry */}
                <div className="px-4 py-3 flex items-start gap-1.5">
                  <span className={`text-xs font-bold flex-shrink-0 mt-0.5 ${
                    row.gojiberry.has
                      ? "text-green-600 dark:text-green-400"
                      : "text-slate-400"
                  }`}>
                    {row.gojiberry.has ? "✓" : "✗"}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {row.gojiberry.label}
                  </span>
                </div>
                {/* 360airo */}
                <div className="px-4 py-3 flex items-start gap-1.5">
                  <span className={`text-xs font-bold flex-shrink-0 mt-0.5 ${
                    row.airo.has
                      ? "text-teal-600 dark:text-teal-400"
                      : "text-slate-400"
                  }`}>
                    {row.airo.has ? "✓" : "✗"}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {row.airo.label}
                  </span>
                </div>
                {/* Best Practice */}
                <div className="px-4 py-3 flex items-center">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${
                    row.bestPractice === "Use Gojiberry"
                      ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30"
                      : "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-500/30"
                  }`}>
                    {row.bestPractice}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Exclusive offer */}
        <section className="mb-10" id="offer">
          <div className="rounded-xl overflow-hidden border border-amber-200 dark:border-amber-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-amber-200 dark:border-amber-500/30
              bg-amber-50 dark:bg-amber-500/10">
              <span className="text-xl">🎁</span>
              <p className="text-sm font-bold text-amber-700 dark:text-amber-300">
                Exclusive offer for 360airo users
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Use discount code{" "}
                <code className="px-2 py-0.5 rounded font-mono text-xs font-bold
                  bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-200">
                  SMARTGOJI
                </code>{" "}
                at signup on Gojiberry.ai for{" "}
                <strong className="text-amber-700 dark:text-amber-300">
                  10% off your first year.
                </strong>
              </p>
              <a
                href="https://gojiberry.ai/?ref=smartreach"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold
                  transition-all border border-amber-300 dark:border-amber-500/50
                  bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-200
                  hover:bg-amber-200 dark:hover:bg-amber-500/30"
              >
                Sign up for Gojiberry.ai →
              </a>
            </div>
          </div>
        </section>

        {/* Before you start */}
        <section className="mb-10" id="prerequisites">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Before You Start
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                📋 Requirements
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-2">
              {[
                { icon: "✅", text: "An active 360airo account (any plan)" },
                { icon: "✅", text: "An active Gojiberry.ai account — sign up at gojiberry.ai if you don't have one yet" },
                { icon: "🔑", text: "Your 360airo API key — found at Settings → Integrations → 360airo API → Get API Key" },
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
        </section>

        {/* Step 1: Build lead list */}
        <section className="mb-10" id="step1">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
              text-sm font-mono font-bold
              bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300">
              1
            </div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Build Your Lead List in Gojiberry.ai
            </h2>
          </div>

          {/* 1.1 Create AI agent */}
          <div className="rounded-xl overflow-hidden border border-teal-200 dark:border-teal-500/30 mb-4">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-teal-200 dark:border-teal-500/30
              bg-teal-50 dark:bg-teal-500/10">
              <span className="text-base font-bold text-teal-700 dark:text-teal-300
                flex-shrink-0 bg-teal-200 dark:bg-teal-500/30 px-2 py-0.5 rounded font-mono">
                1.1
              </span>
              <p className="text-sm font-bold text-teal-700 dark:text-teal-300">
                🤖 Create an AI Agent
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Set up your Gojiberry.ai Autopilot Agent — it runs 24/7 to find leads that
                match your ideal customer profile in real time.
              </p>
              <div className="space-y-2">
                <SubStep num="1" icon="🔑" text="Sign up or log in to Gojiberry.ai" />
                <SubStep num="2" icon="📡" text="Navigate to Signal Agents in the left sidebar" path={["Signal Agents"]} />
                <SubStep num="3" icon="🚀" text="Click Launch Agent and select Autopilot Agent — runs 24/7 to find leads matching your criteria" />
              </div>
            </div>
          </div>

          {/* 1.2 Define ICP */}
          <div className="rounded-xl overflow-hidden border border-teal-200 dark:border-teal-500/30 mb-4">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-teal-200 dark:border-teal-500/30
              bg-teal-50 dark:bg-teal-500/10">
              <span className="text-base font-bold text-teal-700 dark:text-teal-300
                flex-shrink-0 bg-teal-200 dark:bg-teal-500/30 px-2 py-0.5 rounded font-mono">
                1.2
              </span>
              <p className="text-sm font-bold text-teal-700 dark:text-teal-300">
                🎯 Define Your Ideal Customer Profile (ICP)
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Configure your ICP so Gojiberry's AI knows exactly which prospects to
                surface for your 360airo campaigns.
              </p>
              <div className="space-y-2">
                <SubStep num="1" icon="📋" text='Go to the ICP Setup tab' path={["ICP Setup"]} />
                <SubStep num="2" icon="💼" text='Enter Job Titles (e.g., "Founder", "CEO", "CMO") — Gojiberry handles variations automatically' />
                <SubStep num="3" icon="🏭" text='Select Industries from the dropdown or add custom prompts (e.g., "SaaS companies only")' />
                <SubStep num="4" icon="🏢" text="Choose Company Size ranges (e.g., 11–50 employees) — select multiple if needed" />
                <SubStep num="5" icon="📍" text='Specify Locations (e.g., "North America", "United States", "Canada")' />
                <SubStep num="6" icon="🏛️" text="Filter by Company Types — nonprofits, startups, public, or private" />
                <SubStep num="7" icon="🚫" text='Add Exclusions to filter out unwanted profiles (e.g., "Score very low: salespeople, agencies, freelancers")' />
              </div>
              <NoteBlock
                note="Refine your ICP over time based on the quality of leads you receive — the more precise your ICP, the better qualified your 360airo campaign prospects will be."
                noteType="tip"
              />
            </div>
          </div>

          {/* 1.3 Configure signals */}
          <div className="rounded-xl overflow-hidden border border-teal-200 dark:border-teal-500/30 mb-4">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-teal-200 dark:border-teal-500/30
              bg-teal-50 dark:bg-teal-500/10">
              <span className="text-base font-bold text-teal-700 dark:text-teal-300
                flex-shrink-0 bg-teal-200 dark:bg-teal-500/30 px-2 py-0.5 rounded font-mono">
                1.3
              </span>
              <p className="text-sm font-bold text-teal-700 dark:text-teal-300">
                📡 Configure Signals for Lead Detection
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Signals are triggers that alert Gojiberry's AI to potential high-intent
                prospects. Add 10–12 signals for best results.
              </p>
              <div className="space-y-2">
                <SubStep num="1" icon="📡" text="Go to the Signals tab" path={["Signals"]} />
                <SubStep num="2" icon="🏢" text="Company Page — link your LinkedIn company page to detect interactions (optional for low-activity pages). Also track profile visitors, new followers, and profile interactions (likes/comments)" />
                <SubStep num="3" icon="🔍" text='Engagement Keyword — enter terms related to your offering (e.g., "cold email", "lead generation", "CRM challenges")' />
                <SubStep num="4" icon="⭐" text="Expert Creators — add LinkedIn profiles of influencers or industry experts your ICP follows" />
                <SubStep num="5" icon="🔄" text='Change Events — track top 5% active ICP profiles (recent content posters). Exclude broad names like "Amazon" to avoid irrelevant leads' />
                <SubStep num="6" icon="💾" text="Click Save — your agent will launch within minutes and start logging activity" />
              </div>
              <NoteBlock
                note="Start with 10–12 signals for faster results. Using only 1–2 signals will significantly slow down lead generation."
                noteType="warning"
              />
            </div>
          </div>

          {/* 1.4 Review leads */}
          <div className="rounded-xl overflow-hidden border border-teal-200 dark:border-teal-500/30 mb-4">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-teal-200 dark:border-teal-500/30
              bg-teal-50 dark:bg-teal-500/10">
              <span className="text-base font-bold text-teal-700 dark:text-teal-300
                flex-shrink-0 bg-teal-200 dark:bg-teal-500/30 px-2 py-0.5 rounded font-mono">
                1.4
              </span>
              <p className="text-sm font-bold text-teal-700 dark:text-teal-300">
                🔍 Review and Manage Leads
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Before pushing leads to 360airo, review them in Gojiberry to ensure quality
                and train the AI for better results over time.
              </p>
              <div className="space-y-2">
                <SubStep num="1" icon="👥" text="Navigate to Contacts in Gojiberry.ai" path={["Contacts"]} />
                <SubStep num="2" icon="🕐" text="Filter by time (e.g., last 24 hours) to see the latest leads" />
                <SubStep num="3" icon="🔍" text="Review each lead — check interaction history, matching signals, and ICP score" />
                <SubStep num="4" icon="✅" text="Mark leads as Fit or Not Fit to continuously train the AI for better targeting" />
              </div>
              <NoteBlock
                note="Create separate lead lists based on your target segmentation — you can then automate the export of each list directly into a specific 360airo campaign."
                noteType="info"
              />
            </div>
          </div>

          {/* Pro tip */}
          <div className="rounded-xl overflow-hidden border border-teal-200 dark:border-teal-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-teal-200 dark:border-teal-500/30
              bg-teal-50 dark:bg-teal-500/10">
              <span className="text-xl">🚀</span>
              <p className="text-sm font-bold text-teal-700 dark:text-teal-300">
                Pro Tip: Use Gojiberry as Your Research Engine, 360airo as Your Conversion Engine
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Smart outbound teams follow this four-stage workflow:
              </p>
              <div className="space-y-2">
                {[
                  { icon: "🎯", step: "1", text: "Gojiberry identifies high-intent prospects based on real-time signals" },
                  { icon: "🔍", step: "2", text: "Manual review filters for quality — takes 1–2 minutes daily" },
                  { icon: "🚀", step: "3", text: "360airo automatically enrolls approved prospects in multichannel sequences" },
                  { icon: "💬", step: "4", text: "Your team focuses on conversations, not campaign management" },
                ].map((item) => (
                  <div key={item.step}
                    className="flex items-start gap-3 text-xs leading-relaxed
                      text-slate-600 dark:text-slate-400">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                      justify-center text-xs font-bold mt-0.5
                      bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300">
                      {item.step}
                    </span>
                    <span className="flex-shrink-0">{item.icon}</span>
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Step 2: Connect */}
        <section className="mb-10" id="step2">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
              text-sm font-mono font-bold
              bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300">
              2
            </div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Connect Gojiberry.ai to 360airo
            </h2>
          </div>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Transfer leads from Gojiberry.ai to 360airo using one of three methods. Choose
            the one that best fits your workflow.
          </p>

          {/* Method overview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {transferMethods.map((m) => (
              <div key={m.label} className={`p-4 rounded-xl border ${m.border} ${m.bg}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`w-7 h-7 rounded-lg flex items-center justify-center
                    text-base flex-shrink-0 ${m.badge}`}>
                    {m.icon}
                  </span>
                  <span className={`text-xs font-bold ${m.accentText}`}>
                    Option {m.num}
                  </span>
                </div>
                <p className={`text-xs font-bold mb-1 ${m.accentText}`}>{m.label}</p>
                <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium
                  border mb-2 ${m.border} ${m.badge}`}>
                  {m.tag}
                </span>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Option 1: Direct integration */}
          <div className="rounded-xl overflow-hidden border border-teal-200 dark:border-teal-500/30 mb-4">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-teal-200 dark:border-teal-500/30
              bg-teal-50 dark:bg-teal-500/10">
              <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center
                justify-center text-xs font-bold
                bg-teal-200 dark:bg-teal-500/30 text-teal-800 dark:text-teal-200">
                1
              </span>
              <span className="text-xl">🔗</span>
              <div>
                <p className="text-sm font-bold text-teal-700 dark:text-teal-300">
                  Option 1: Direct Integration
                </p>
                <span className="inline-block px-2 py-0.5 rounded-full text-xs font-bold
                  border border-teal-200 dark:border-teal-500/30
                  bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300">
                  Recommended
                </span>
              </div>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Automatically sends all new Gojiberry.ai contacts to your selected 360airo
                campaign without any manual steps after initial setup.
              </p>
              <div className="space-y-2">
                <SubStep num="1" icon="⚙️" text="In Gojiberry.ai, navigate to Integrations" path={["Integrations"]} />
                <SubStep num="2" icon="🔗" text="Select 360airo from the integrations list" />
                <SubStep num="3" icon="🔑" text="Enter your 360airo API Key — go to Settings → Integrations → 360airo API → Get API Key in your 360airo dashboard" />
                <SubStep num="4" icon="☑️" text="Check the box to automatically send new contacts to 360airo" />
                <SubStep num="5" icon="⚙️" text="Enable Auto Enrich email addresses in Gojiberry Settings → Company Preferences (required for automatic sync)" path={["Gojiberry Settings", "Company Preferences"]} />
                <SubStep num="6" icon="📋" text="Select your 360airo Team ID and the 360airo Campaign you want leads enrolled in" />
                <SubStep num="7" icon="✅" text="Click Connect 360airo — new contacts created in Gojiberry will now automatically transfer to your selected campaign" />
              </div>
              <NoteBlock
                note="After connecting, new contacts created in Gojiberry.ai will automatically appear in your selected 360airo campaign — no further action required."
                noteType="success"
              />
            </div>
          </div>

          {/* Option 2: Manual push */}
          <div className="rounded-xl overflow-hidden border border-blue-200 dark:border-blue-500/30 mb-4">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-500/10">
              <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center
                justify-center text-xs font-bold
                bg-blue-200 dark:bg-blue-500/30 text-blue-800 dark:text-blue-200">
                2
              </span>
              <span className="text-xl">👤</span>
              <div>
                <p className="text-sm font-bold text-blue-700 dark:text-blue-300">
                  Option 2: Manual Push from Contacts
                </p>
                <span className="inline-block px-2 py-0.5 rounded-full text-xs font-bold
                  border border-blue-200 dark:border-blue-500/30
                  bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                  Selective
                </span>
              </div>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Review and select specific leads in Gojiberry before sending them to 360airo.
                Ideal when you want full quality control before leads enter your campaign.
              </p>
              <div className="space-y-2">
                {[
                  { n: "1", icon: "👥", t: "Navigate to the Gojiberry Contacts section", p: ["Contacts"] },
                  { n: "2", icon: "🔍", t: "Filter leads by criteria (e.g., last 24 hours, ICP score)" },
                  { n: "3", icon: "📋", t: "Review each lead's interaction history, signals matched, and ICP score" },
                  { n: "4", icon: "☑️", t: "Select desired leads using checkboxes — 5–20 per batch works best" },
                  { n: "5", icon: "✅", t: "Mark leads as Good Fit or Not a Good Fit to refine your ICP over time" },
                  { n: "6", icon: "📧", t: "Click Enrich email address (mandatory before export)" },
                  { n: "7", icon: "📤", t: "Click Export at the top of the Contacts section" },
                  { n: "8", icon: "🔗", t: "In the export dialog, choose 360airo" },
                  { n: "9", icon: "📋", t: "Select your 360airo Team ID and Campaign Name, then click Export" },
                ].map((item) => (
                  <SubStep
                    key={item.n}
                    num={item.n}
                    icon={item.icon}
                    text={item.t}
                    path={item.p}
                    accent="bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300"
                  />
                ))}
              </div>
              <NoteBlock
                note="Process batches daily or weekly to avoid backlog. Emails enrich only on push — this helps filter out low-quality leads early and saves your Gojiberry credits."
                noteType="info"
              />
            </div>
          </div>

          {/* Option 3: CSV */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center
                justify-center text-xs font-bold
                bg-slate-300 dark:bg-slate-600 text-slate-700 dark:text-slate-200">
                3
              </span>
              <span className="text-xl">📄</span>
              <div>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  Option 3: Manual CSV Upload
                </p>
                <span className="inline-block px-2 py-0.5 rounded-full text-xs font-bold
                  border border-slate-300 dark:border-slate-600
                  bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                  One-off
                </span>
              </div>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Export a CSV from Gojiberry.ai and import it into 360airo Prospects — best
                for one-off transfers or when working with pre-existing lead files.
              </p>
              <div className="space-y-2">
                {[
                  { n: "1", icon: "👥", t: "In Gojiberry.ai, go to Contacts and select your leads", p: ["Contacts"] },
                  { n: "2", icon: "📥", t: "Click Export to download a CSV file" },
                  { n: "3", icon: "📤", t: "In 360airo, go to Prospects → Import Prospects", p: ["Prospects", "Import Prospects"] },
                  { n: "4", icon: "📎", t: "Upload your CSV file" },
                  { n: "5", icon: "🗺️", t: 'Map columns (e.g., match "Email" to 360airo\'s email field)' },
                  { n: "6", icon: "✅", t: "Click Import — 360airo will validate emails and automatically add tags" },
                ].map((item) => (
                  <SubStep
                    key={item.n}
                    num={item.n}
                    icon={item.icon}
                    text={item.t}
                    path={item.p}
                    accent="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                  />
                ))}
              </div>
              <NoteBlock
                note="LinkedIn profile URL imports to 360airo are unlimited on all plans. If you need enriched email addresses, those are charged as per your Gojiberry.ai credit balance."
                noteType="warning"
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10" id="faq">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div className="flex items-start gap-3 px-5 py-3
                  border-b border-slate-200 dark:border-slate-700/60
                  bg-slate-100 dark:bg-slate-800/60">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                    justify-center text-xs font-bold mt-0.5
                    bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300">
                    Q
                  </span>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-relaxed">
                    {item.q}
                  </p>
                </div>
                <div className="flex items-start gap-3 px-5 py-3
                  bg-white dark:bg-slate-800/40">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                    justify-center text-xs font-bold mt-0.5
                    bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                    A
                  </span>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.a}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Support */}
          <div className="mt-4 flex items-start gap-3 p-4 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <span className="text-xl flex-shrink-0">💬</span>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Need help? Contact the{" "}
              <strong className="text-slate-700 dark:text-slate-300">360airo support team</strong>{" "}
              for account questions, or reach out to{" "}
              <a href="mailto:support@gojiberry.ai"
                className="text-teal-600 dark:text-teal-400 underline hover:no-underline">
                support@gojiberry.ai
              </a>{" "}
              for Gojiberry-specific issues.
            </p>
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
                icon: "✅",
                title: "Task Creation from Inbox",
                desc: "Create follow-up tasks directly from a prospect's reply — assign Manual Email, Calling, LinkedIn, or WhatsApp actions without leaving the inbox",
                href: "/docs/campaigns/task-creation-inbox",
                badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
                border: "border-orange-200 dark:border-orange-500/30",
                bg: "bg-orange-50 dark:bg-orange-500/10",
                chevron: "text-orange-400 dark:text-orange-500",
              },
              {
                icon: "🔧",
                title: "Steps for Using Webhooks",
                desc: "Set up webhook integrations in 360airo to automate data flows between your campaigns and external tools or CRMs",
                href: "/docs/integrations/webhooks",
                badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                border: "border-teal-200 dark:border-teal-500/30",
                bg: "bg-teal-50 dark:bg-teal-500/10",
                chevron: "text-teal-400 dark:text-teal-500",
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
            href="/docs/campaigns/task-creation-inbox"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Task Creation from Inbox
          </Link>
          <Link
            href="/docs/integrations/webhooks"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Steps for Using Webhooks <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",      label: "🔗 What Is It?" },
            { href: "#benefits",      label: "✅ Benefits" },
            { href: "#comparison",    label: "📊 Capabilities Table" },
            { href: "#offer",         label: "🎁 Exclusive Offer" },
            { href: "#prerequisites", label: "📋 Before You Start" },
            { href: "#step1",         label: "1️⃣ Build Lead List (4 sub-steps)" },
            { href: "#step2",         label: "2️⃣ Connect to 360airo (3 options)" },
            { href: "#faq",           label: "❓ FAQ (10)" },
            { href: "#learn",         label: "📖 Learn About" },
            { href: "#related",       label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-teal-600 dark:hover:text-teal-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Transfer methods quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Transfer Methods
          </p>
          <div className="space-y-1.5">
            {transferMethods.map((m) => (
              <a
                key={m.label}
                href="#step2"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg
                  transition-colors border ${m.border} ${m.bg} hover:shadow-sm`}
              >
                <span className={`w-6 h-6 rounded-md flex items-center justify-center
                  text-base flex-shrink-0 ${m.badge}`}>
                  {m.icon}
                </span>
                <div>
                  <span className={`text-xs font-medium ${m.accentText}`}>{m.label}</span>
                  <span className={`block text-xs opacity-70 ${m.accentText}`}>{m.tag}</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Gojiberry workflow */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            The Workflow
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "🎯", label: "Gojiberry finds intent",     colour: "text-green-600 dark:text-green-400" },
              { icon: "🔍", label: "Review for quality",         colour: "text-blue-600 dark:text-blue-400" },
              { icon: "🔗", label: "Push to 360airo campaign",   colour: "text-teal-600 dark:text-teal-400" },
              { icon: "🚀", label: "360airo converts to customers", colour: "text-violet-600 dark:text-violet-400" },
            ].map((row) => (
              <div key={row.label} className="flex items-center gap-2 py-0.5">
                <span className="text-base flex-shrink-0">{row.icon}</span>
                <span className={`text-xs font-medium ${row.colour}`}>{row.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Key note */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-teal-200 dark:border-teal-500/30
            bg-teal-50 dark:bg-teal-500/10">
            <span className="text-sm flex-shrink-0">🚀</span>
            <p className="text-xs leading-relaxed text-teal-700 dark:text-teal-300">
              Add 10–12 Gojiberry signals for fastest lead generation results.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
} 