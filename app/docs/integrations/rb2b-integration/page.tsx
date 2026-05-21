import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type CapabilityItem = {
  icon: string;
  text: string;
};

type FAQ = {
  id: string;
  q: string;
  a: string;
  icon: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const capabilities: CapabilityItem[] = [
  { icon: "👁️", text: "Turn anonymous website traffic into actionable prospect lists" },
  { icon: "🎯", text: "Target companies already showing interest in your product" },
  { icon: "✉️", text: "Create personalised cold email campaigns based on visitor behaviour" },
  { icon: "🔗", text: "Build more effective multichannel outreach strategies" },
];

const setupSteps = [
  {
    num: 1,
    icon: "⚙️",
    title: "Open 360airo Integrations",
    desc: "Navigate to your 360airo account settings and open the Integrations tab to find the RB2B integration.",
    path: ["Settings", "Integrations"],
    noteType: "info" as const,
    note: "Only workspace admins can configure the RB2B integration. Once set up, all team members automatically gain access to the integrated visitor data.",
  },
  {
    num: 2,
    icon: "🔑",
    title: "Generate your API Key",
    desc: 'Find the RB2B card on the Integrations page and click "Get API Key" to open the key management panel.',
    path: ["Integrations", "RB2B", "Get API Key"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 3,
    icon: "👁️",
    title: "Copy the API Key",
    desc: "Click the eye icon to reveal and generate your unique API key. Copy this key — you will need it in RB2B to complete the connection.",
    path: undefined,
    noteType: "success" as const,
    note: "Keep your API key secure. Do not share it publicly or commit it to version control. You can regenerate the key at any time from this panel if it becomes compromised.",
  },
  {
    num: 4,
    icon: "🌐",
    title: "Log into RB2B and open Integrations",
    desc: "Switch to your RB2B account. Log in and navigate to the Integrations section from the left sidebar.",
    path: ["RB2B Account", "Integrations (left sidebar)"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 5,
    icon: "🔗",
    title: "Paste your API Key and Connect",
    desc: 'Scroll down the RB2B integrations list to find "360airo". Paste your copied API key into the field and click "Connect" to complete the integration.',
    path: ["RB2B Integrations", "360airo", "Paste API Key", "Connect ✓"],
    noteType: "success" as const,
    note: "Once connected, website visitor data will begin syncing to your 360airo account within 15–30 minutes. Real-time sync speed depends on your RB2B plan and API limits.",
  },
];

const faqs: FAQ[] = [
  {
    id: "abm",
    q: "Can I use RB2B data for account-based marketing campaigns?",
    a: "Yes. RB2B helps you identify high-value companies visiting your website. You can create targeted cold email sequences for these prospects, personalise your messaging based on pages they visited, and coordinate multichannel outreach through LinkedIn and email — all from within 360airo.",
    icon: "🏢",
    badge: "bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300",
    border: "border-pink-200 dark:border-pink-500/30",
    bg: "bg-pink-50 dark:bg-pink-500/10",
    accentText: "text-pink-700 dark:text-pink-300",
  },
  {
    id: "sync-speed",
    q: "How quickly does RB2B data appear in 360airo?",
    a: "Website visitor data typically syncs within 15–30 minutes after the integration is active. Real-time sync speed depends on your RB2B plan and API limits.",
    icon: "⏱️",
    badge: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300",
    border: "border-rose-200 dark:border-rose-500/30",
    bg: "bg-rose-50 dark:bg-rose-500/10",
    accentText: "text-rose-700 dark:text-rose-300",
  },
  {
    id: "data-provided",
    q: "What information does RB2B provide about website visitors?",
    a: "RB2B identifies company names, employee contact details, job titles, and browsing behaviour. This data helps you create more targeted and personalised cold email campaigns inside 360airo.",
    icon: "📋",
    badge: "bg-fuchsia-100 dark:bg-fuchsia-500/20 text-fuchsia-700 dark:text-fuchsia-300",
    border: "border-fuchsia-200 dark:border-fuchsia-500/30",
    bg: "bg-fuchsia-50 dark:bg-fuchsia-500/10",
    accentText: "text-fuchsia-700 dark:text-fuchsia-300",
  },
  {
    id: "admin-access",
    q: "Do I need admin access to set up this integration?",
    a: "Yes, only workspace admins can configure the RB2B integration in 360airo. Once set up, all other team members automatically gain access to the integrated visitor data — no per-user setup required.",
    icon: "🔐",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    border: "border-purple-200 dark:border-purple-500/30",
    bg: "bg-purple-50 dark:bg-purple-500/10",
    accentText: "text-purple-700 dark:text-purple-300",
  },
  {
    id: "filtering",
    q: "Can I filter RB2B prospects directly in 360airo?",
    a: "Yes. You can view RB2B visitor data in 360airo by applying a filter with Source → RB2B, and further refine your prospect lists using filters like company size, industry, or pages visited to build highly targeted campaign audiences.",
    icon: "🔍",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    accentText: "text-violet-700 dark:text-violet-300",
  },
  {
    id: "expiry",
    q: "What happens if my RB2B subscription expires?",
    a: "The integration will stop syncing new visitor data once your RB2B subscription expires. However, all previously imported prospects remain safely in your 360airo account and you can continue to use them for cold email campaigns.",
    icon: "⚠️",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    accentText: "text-amber-700 dark:text-amber-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Zapier Integration",       href: "/docs/integrations/zapier" },
  { label: "Clay Integration",         href: "/docs/integrations/clay" },
  { label: "Pipedrive Integration",    href: "/docs/integrations/pipedrive" },
  { label: "Steps for Using Webhooks", href: "/docs/integrations/webhooks" },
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
  accentLast = "bg-pink-200 dark:bg-pink-500/30 text-pink-800 dark:text-pink-200",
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

// ─── Page component ────────────────────────────────────────────────────────────

export default function RB2BIntegrationPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/integrations" className="hover:text-blue-500 dark:hover:text-blue-400">Integrations</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">RB2B Integration</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-pink-100 to-rose-200
            dark:from-pink-900/40 dark:to-rose-800/40 text-2xl">
            🔍
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            RB2B Integration
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Connect RB2B with 360airo to identify website visitors and enhance your cold
          email campaigns with better targeting. Turn anonymous website traffic into
          actionable prospect lists — automatically.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is RB2B */}
        <section className="mb-10" id="what-is-rb2b">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What is RB2B and How Does It Help?
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            RB2B identifies companies visiting your website and provides contact details
            for key decision-makers. When integrated with 360airo, your anonymous website
            traffic becomes a live, enriched prospect list you can immediately enrol in
            targeted cold email campaigns.
          </p>

          {/* Capability list */}
          <div className="rounded-xl overflow-hidden border border-pink-200 dark:border-pink-500/30 mb-5">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-pink-200 dark:border-pink-500/30
              bg-pink-50 dark:bg-pink-500/10">
              <span className="text-xl">🚀</span>
              <p className="text-sm font-bold text-pink-700 dark:text-pink-300">
                What you can do with RB2B + 360airo
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-2">
              {capabilities.map((cap) => (
                <div key={cap.text}
                  className="flex items-start gap-3 text-xs leading-relaxed
                    text-slate-600 dark:text-slate-400">
                  <span className="flex-shrink-0 text-base -mt-0.5">{cap.icon}</span>
                  {cap.text}
                </div>
              ))}
            </div>
          </div>

          {/* 3-tile overview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {[
              { icon: "🏢", stat: "Company ID",      label: "Identifies companies visiting your site",      badge: "bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300",     border: "border-pink-200 dark:border-pink-500/30",   bg: "bg-pink-50 dark:bg-pink-500/10" },
              { icon: "👤", stat: "Decision-makers", label: "Contact details for key personnel provided",    badge: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300",     border: "border-rose-200 dark:border-rose-500/30",   bg: "bg-rose-50 dark:bg-rose-500/10" },
              { icon: "⏱️", stat: "15–30 min sync",  label: "Visitor data appears in 360airo within minutes", badge: "bg-fuchsia-100 dark:bg-fuchsia-500/20 text-fuchsia-700 dark:text-fuchsia-300", border: "border-fuchsia-200 dark:border-fuchsia-500/30", bg: "bg-fuchsia-50 dark:bg-fuchsia-500/10" },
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

        {/* Plan availability */}
        <section className="mb-10" id="plans">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Plan Availability
          </h2>
          <div className="rounded-xl overflow-hidden border border-pink-200 dark:border-pink-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-pink-200 dark:border-pink-500/30
              bg-pink-50 dark:bg-pink-500/10">
              <span className="text-xl">📦</span>
              <p className="text-sm font-bold text-pink-700 dark:text-pink-300">
                Available plans
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                The RB2B integration is available on the following 360airo plans:
              </p>
              <div className="flex flex-wrap gap-2">
                {["Trial", "PLUS", "All plans above PLUS"].map((plan) => (
                  <span key={plan}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold
                      bg-pink-100 dark:bg-pink-500/20
                      text-pink-700 dark:text-pink-300
                      border border-pink-200 dark:border-pink-500/30">
                    {plan}
                  </span>
                ))}
              </div>
              <NoteBlock
                note="Only workspace admins can configure the RB2B integration. Once set up, all team members automatically gain access to the integrated visitor data."
                noteType="info"
              />
            </div>
          </div>
        </section>

        {/* Setup Steps */}
        <section className="mb-10" id="setup">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Set Up the RB2B Integration
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The setup spans both 360airo and your RB2B account — follow all 5 steps in
            order to complete the connection.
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
                    bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300">
                    {step.num}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{step.icon}</span>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {step.title}
                    </p>
                  </div>

                  {/* Platform badge */}
                  <span className={`ml-auto flex-shrink-0 text-xs font-semibold px-2 py-0.5
                    rounded-full border ${
                      step.num <= 3
                        ? "bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-500/30"
                        : "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30"
                    }`}>
                    {step.num <= 3 ? "360airo" : "RB2B"}
                  </span>
                </div>

                {/* Step body */}
                <div className={`px-5 py-4 space-y-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                  {step.path && (
                    <PathBadges path={step.path} />
                  )}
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
                Integration complete!
              </p>
              <p className="text-xs leading-relaxed text-green-600 dark:text-green-400">
                Your RB2B visitor data will begin appearing in 360airo within 15–30
                minutes. Filter your prospects using Source → RB2B to see all synced
                visitor data.
              </p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-10" id="faqs">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Common questions about using the RB2B integration with 360airo.
          </p>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div key={faq.id}
                className={`rounded-xl overflow-hidden border ${faq.border}`}>
                <div className={`flex items-start gap-3 px-5 py-3
                  border-b ${faq.border} ${faq.bg}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 flex-shrink-0 ${faq.badge}`}>
                    {faq.icon}
                  </span>
                  <p className={`text-sm font-bold leading-snug ${faq.accentText}`}>
                    {faq.q}
                  </p>
                </div>
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40">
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
                icon: "⚡",
                title: "Zapier Integration",
                desc: "Connect 360airo to 5,000+ apps via Zapier — automate lead transfers, notifications, and campaign triggers without any code",
                href: "/docs/integrations/zapier",
                badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
                border: "border-orange-200 dark:border-orange-500/30",
                bg: "bg-orange-50 dark:bg-orange-500/10",
                chevron: "text-orange-400 dark:text-orange-500",
              },
              {
                icon: "🏺",
                title: "Clay Integration",
                desc: "Connect Clay to 360airo to enrich prospect data and build highly personalised outreach sequences using Clay's waterfall enrichment",
                href: "/docs/integrations/clay",
                badge: "bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300",
                border: "border-cyan-200 dark:border-cyan-500/30",
                bg: "bg-cyan-50 dark:bg-cyan-500/10",
                chevron: "text-cyan-400 dark:text-cyan-500",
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
                  hover:border-pink-400/30 dark:hover:border-pink-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-pink-600 dark:group-hover:text-pink-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-pink-600 dark:group-hover:text-pink-400" />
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
            href="/docs/integrations/zapier"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Zapier Integration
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
            { href: "#what-is-rb2b", label: "🔍 What is RB2B?" },
            { href: "#plans",        label: "📦 Plan Availability" },
            { href: "#setup",        label: "🛠️ Setup (5 steps)" },
            { href: "#faqs",         label: "❓ FAQs (6)" },
            { href: "#learn",        label: "📖 Learn About" },
            { href: "#related",      label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-pink-600 dark:hover:text-pink-400"
              >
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
                  hover:text-pink-600 dark:hover:text-pink-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300">
                  {step.num}
                </span>
                <span className={`flex-shrink-0 text-xs font-semibold px-1.5 py-0.5
                  rounded-full border ${
                    step.num <= 3
                      ? "bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-500/30"
                      : "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30"
                  }`}>
                  {step.num <= 3 ? "360airo" : "RB2B"}
                </span>
                <span className="line-clamp-1 leading-snug">{step.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* FAQs quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            FAQs
          </p>
          <div className="space-y-1.5">
            {faqs.map((faq) => (
              <a key={faq.id} href="#faqs"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg
                  transition-colors border ${faq.border} ${faq.bg} hover:shadow-sm`}>
                <span className={`w-6 h-6 rounded-md flex items-center justify-center
                  text-base flex-shrink-0 ${faq.badge}`}>
                  {faq.icon}
                </span>
                <span className={`text-xs font-medium line-clamp-1 ${faq.accentText}`}>
                  {faq.q.split(" ").slice(0, 4).join(" ")}…
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Admin access note */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-pink-200 dark:border-pink-500/30
            bg-pink-50 dark:bg-pink-500/10">
            <span className="text-sm flex-shrink-0">🔐</span>
            <p className="text-xs leading-relaxed text-pink-700 dark:text-pink-300">
              Only workspace admins can configure the RB2B integration.
            </p>
          </div>
        </div>

        {/* Sync time note */}
        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-rose-200 dark:border-rose-500/30
            bg-rose-50 dark:bg-rose-500/10">
            <span className="text-sm flex-shrink-0">⏱️</span>
            <p className="text-xs leading-relaxed text-rose-700 dark:text-rose-300">
              Visitor data syncs to 360airo within 15–30 minutes of integration.
            </p>
          </div>
        </div>

        {/* Filter tip */}
        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-fuchsia-200 dark:border-fuchsia-500/30
            bg-fuchsia-50 dark:bg-fuchsia-500/10">
            <span className="text-sm flex-shrink-0">🔍</span>
            <p className="text-xs leading-relaxed text-fuchsia-700 dark:text-fuchsia-300">
              Filter prospects via Source → RB2B to view all synced visitor data.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}