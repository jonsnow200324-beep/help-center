import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type UseCase = {
  icon: string;
  title: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type Benefit = {
  icon: string;
  title: string;
  desc: string;
  stat: string;
  statLabel: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const useCases: UseCase[] = [
  {
    icon: "🔄",
    title: "Update lead data in a CRM automatically",
    desc: "Create a Zap to automatically update lead data in a CRM when a prospect replies to a 360airo email. This ensures that lead data in your CRM is always up-to-date and accurate.",
    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
    border: "border-orange-200 dark:border-orange-500/30",
    bg: "bg-orange-50 dark:bg-orange-500/10",
    accentText: "text-orange-700 dark:text-orange-300",
  },
  {
    icon: "💬",
    title: "Send notifications to Slack when a prospect replies",
    desc: "Create a Zap to send a notification to a Slack channel when a prospect replies to a 360airo email. This ensures your sales team can respond to prospects quickly and effectively.",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    accentText: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "📋",
    title: "Add contacts to an email list automatically",
    desc: "Create a Zap to add contacts from a form submission or a CRM to a 360airo campaign automatically. This ensures contacts receive outreach emails without any manual effort.",
    badge: "bg-yellow-100 dark:bg-yellow-500/20 text-yellow-700 dark:text-yellow-300",
    border: "border-yellow-200 dark:border-yellow-500/30",
    bg: "bg-yellow-50 dark:bg-yellow-500/10",
    accentText: "text-yellow-700 dark:text-yellow-300",
  },
  {
    icon: "✅",
    title: "Create follow-up tasks automatically",
    desc: "Create a Zap to automatically create follow-up tasks in a to-do list app or CRM when a prospect doesn't reply to a 360airo email. This ensures your team never misses a follow-up opportunity.",
    badge: "bg-lime-100 dark:bg-lime-500/20 text-lime-700 dark:text-lime-300",
    border: "border-lime-200 dark:border-lime-500/30",
    bg: "bg-lime-50 dark:bg-lime-500/10",
    accentText: "text-lime-700 dark:text-lime-300",
  },
];

const benefits: Benefit[] = [
  {
    icon: "⚡",
    title: "Increased Productivity",
    desc: "Automating repetitive tasks like manually adding leads to campaigns frees up your team for high-value work.",
    stat: "520 hrs/yr",
    statLabel: "saved by automating 2 hrs/day of manual lead entry",
    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
    border: "border-orange-200 dark:border-orange-500/30",
    bg: "bg-orange-50 dark:bg-orange-500/10",
    accentText: "text-orange-700 dark:text-orange-300",
  },
  {
    icon: "🎯",
    title: "Improved Data Accuracy",
    desc: "Automating data entry and updates eliminates human error — keeping your CRM and 360airo data perfectly in sync.",
    stat: "100%",
    statLabel: "reduction in data entry errors when using Zap automation",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    accentText: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "🚀",
    title: "Faster Follow-Up Time",
    desc: "Automated follow-up tasks allow your team to respond to leads more quickly and increase the chances of closing a deal.",
    stat: "50% faster",
    statLabel: "follow-up time — from 2 days to 1 day average response",
    badge: "bg-yellow-100 dark:bg-yellow-500/20 text-yellow-700 dark:text-yellow-300",
    border: "border-yellow-200 dark:border-yellow-500/30",
    bg: "bg-yellow-50 dark:bg-yellow-500/10",
    accentText: "text-yellow-700 dark:text-yellow-300",
  },
  {
    icon: "💰",
    title: "Increased Revenue",
    desc: "By automating outreach campaigns and follow-up tasks, your team can close more deals with the same headcount.",
    stat: "+20% deals",
    statLabel: "closed per month — from 10 deals to 12 with automated follow-ups",
    badge: "bg-lime-100 dark:bg-lime-500/20 text-lime-700 dark:text-lime-300",
    border: "border-lime-200 dark:border-lime-500/30",
    bg: "bg-lime-50 dark:bg-lime-500/10",
    accentText: "text-lime-700 dark:text-lime-300",
  },
  {
    icon: "🤝",
    title: "Better Team Collaboration",
    desc: "Zaps that send automatic notifications to Slack and messaging platforms keep the whole team in sync without extra overhead.",
    stat: "260 hrs/yr",
    statLabel: "saved by automating internal team notifications via Zaps",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    accentText: "text-green-700 dark:text-green-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Pipedrive Integration",   href: "/docs/integrations/pipedrive" },
  { label: "RB2B Integration",        href: "/docs/integrations/rb2b" },
  { label: "HubSpot Integration",     href: "/docs/integrations/hubspot" },
  { label: "Salesforce Integration",  href: "/docs/integrations/salesforce" },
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

export default function ZapierIntegrationPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/integrations" className="hover:text-blue-500 dark:hover:text-blue-400">Integrations</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Zapier Integration</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-orange-100 to-amber-200
            dark:from-orange-900/40 dark:to-amber-800/40 text-2xl">
            ⚡
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Zapier Integration
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Connect 360airo to 5,000+ apps using Zapier automation. Automate cold email
          workflows, sync prospect data across tools, and streamline your entire
          outreach process — without writing a single line of code.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is Zapier */}
        <section className="mb-10" id="what-is-zapier">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What is Zapier?
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            Zapier is a web-based automation tool that connects various web applications
            to automate repetitive tasks. It allows users to create integrations —
            known as <span className="font-semibold text-orange-600 dark:text-orange-400">"Zaps"</span> — that link different web apps to trigger actions
            based on certain events.
          </p>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            For example, a Zap could be set up to automatically create a task in a
            to-do list app whenever an email is received in Gmail, or to save new
            customer data from a form to a spreadsheet. Zapier supports integrations
            with over 5,000 web applications — including popular tools like Slack,
            Trello, Salesforce, and Google Drive — and is designed to be user-friendly
            enough for non-technical users to set up without any coding knowledge.
          </p>

          {/* 3-tile overview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {[
              { icon: "⚡", stat: "5,000+ apps",    label: "Supported integrations via Zapier",     badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300", border: "border-orange-200 dark:border-orange-500/30", bg: "bg-orange-50 dark:bg-orange-500/10" },
              { icon: "🔗", stat: "Zaps",            label: "Automated workflows triggered by events", badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",   border: "border-amber-200 dark:border-amber-500/30",  bg: "bg-amber-50 dark:bg-amber-500/10" },
              { icon: "🧑‍💻", stat: "No code needed", label: "Set up and manage Zaps without coding", badge: "bg-yellow-100 dark:bg-yellow-500/20 text-yellow-700 dark:text-yellow-300", border: "border-yellow-200 dark:border-yellow-500/30", bg: "bg-yellow-50 dark:bg-yellow-500/10" },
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

        {/* Where to find */}
        <section className="mb-10" id="where">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Where to Find the Zapier Integration
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Access the Zapier integration from your 360airo account settings.
          </p>

          <div className="rounded-xl overflow-hidden border border-orange-200 dark:border-orange-500/30 mb-4">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-orange-200 dark:border-orange-500/30
              bg-orange-50 dark:bg-orange-500/10">
              <span className="w-9 h-9 rounded-lg flex items-center justify-center
                text-xl flex-shrink-0 bg-orange-100 dark:bg-orange-500/20">
                ⚙️
              </span>
              <p className="text-sm font-bold text-orange-700 dark:text-orange-300">
                Via Settings
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Navigate to your 360airo account settings and open the Integrations tab to
                find Zapier. You will see your unique API Key here — copy this key and
                enter it on the Zapier platform when setting up your 360airo connection.
              </p>
              <PathBadges
                path={["Settings", "Team Settings", "Integrations", "Zapier"]}
              />
            </div>
          </div>

          <NoteBlock
            note="On the 360airo Integrations page you will also find a set of pre-built sample Zaps towards the bottom of the page. These cover universally applicable triggers and are ready to use or customise for your specific workflow needs."
            noteType="info"
          />
        </section>

        {/* How the sync works */}
        <section className="mb-10" id="sync">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            360airo & Zapier Sync Functionality
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            The 360airo Zapier integration lets you connect your 360airo account with any
            app in the Zapier ecosystem. You can create Zaps that trigger actions in
            360airo based on events in other applications, or that trigger actions in
            other applications based on events in 360airo.
          </p>

          {/* Two-direction flow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {[
              {
                icon: "➡️",
                title: "Other app → 360airo",
                examples: [
                  "New lead added in CRM → auto-enroll in 360airo campaign",
                  "Form submission → add prospect to active sequence",
                  "Deal stage update in Pipedrive → trigger follow-up campaign",
                ],
                badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
                border: "border-orange-200 dark:border-orange-500/30",
                bg: "bg-orange-50 dark:bg-orange-500/10",
                accentText: "text-orange-700 dark:text-orange-300",
              },
              {
                icon: "⬅️",
                title: "360airo → Other app",
                examples: [
                  "Prospect replies to 360airo email → create lead in CRM",
                  "Campaign completed → notify team in Slack",
                  "Prospect unsubscribes → update record in HubSpot",
                ],
                badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
                border: "border-amber-200 dark:border-amber-500/30",
                bg: "bg-amber-50 dark:bg-amber-500/10",
                accentText: "text-amber-700 dark:text-amber-300",
              },
            ].map((dir) => (
              <div key={dir.title}
                className={`rounded-xl overflow-hidden border ${dir.border}`}>
                <div className={`flex items-center gap-3 px-4 py-3
                  border-b ${dir.border} ${dir.bg}`}>
                  <span className="text-xl">{dir.icon}</span>
                  <p className={`text-sm font-bold ${dir.accentText}`}>{dir.title}</p>
                </div>
                <div className="px-4 py-4 bg-white dark:bg-slate-800/40 space-y-2">
                  {dir.examples.map((ex) => (
                    <div key={ex}
                      className="flex items-start gap-2 text-xs leading-relaxed
                        text-slate-500 dark:text-slate-400">
                      <span className="flex-shrink-0 mt-0.5">•</span>
                      {ex}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <NoteBlock
            note="360airo natively integrates with popular CRMs (HubSpot, Salesforce, Zoho, Pipedrive), Email Clients, and Email Finder tools. You do not need Zapier for those integrations — use Zapier for connecting to apps not covered by a native integration."
            noteType="warning"
          />
        </section>

        {/* Use Cases */}
        <section className="mb-10" id="use-cases">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Potential Use Cases
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Here are the most common ways 360airo users leverage Zapier to automate
            their outreach and prospect management workflows.
          </p>
          <div className="space-y-3">
            {useCases.map((uc) => (
              <div key={uc.title}
                className={`rounded-xl overflow-hidden border ${uc.border}`}>
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${uc.border} ${uc.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${uc.badge}`}>
                    {uc.icon}
                  </span>
                  <p className={`text-sm font-bold ${uc.accentText}`}>{uc.title}</p>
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

        {/* Benefits */}
        <section className="mb-10" id="benefits">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Benefits of the Zapier Integration
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Here are concrete, quantified examples of the impact you can expect when
            automating 360airo workflows via Zapier.
          </p>
          <div className="space-y-3">
            {benefits.map((b) => (
              <div key={b.title}
                className={`rounded-xl overflow-hidden border ${b.border}`}>
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${b.border} ${b.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${b.badge}`}>
                    {b.icon}
                  </span>
                  <div className="flex items-center justify-between flex-1 gap-4 min-w-0">
                    <p className={`text-sm font-bold ${b.accentText}`}>{b.title}</p>
                    <span className={`flex-shrink-0 text-xs font-mono font-bold px-2 py-0.5 rounded
                      bg-white dark:bg-slate-800/60 border ${b.border} ${b.accentText}`}>
                      {b.stat}
                    </span>
                  </div>
                </div>
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-2">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {b.desc}
                  </p>
                  <div className={`flex items-center gap-2 p-2 rounded-lg
                    border ${b.border} ${b.bg}`}>
                    <span className="text-xs flex-shrink-0">📊</span>
                    <p className={`text-xs font-medium ${b.accentText}`}>{b.statLabel}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <NoteBlock
              note="The actual impact values may vary depending on the specific use case and the size of your organisation — but the benefits of automation are generally well-established and result in significant improvements in productivity, efficiency, and revenue."
              noteType="info"
            />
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
                icon: "📊",
                title: "Pipedrive Integration",
                desc: "Connect Pipedrive CRM to 360airo for bi-directional prospect syncing, activity logging, and automated contact status updates",
                href: "/docs/integrations/pipedrive",
                badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
                border: "border-violet-200 dark:border-violet-500/30",
                bg: "bg-violet-50 dark:bg-violet-500/10",
                chevron: "text-violet-400 dark:text-violet-500",
              },
              {
                icon: "🔍",
                title: "RB2B Integration",
                desc: "Connect RB2B to 360airo to identify and enrich anonymous website visitors and add them directly to your outreach campaigns",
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
                  hover:border-orange-400/30 dark:hover:border-orange-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-orange-600 dark:group-hover:text-orange-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-orange-600 dark:group-hover:text-orange-400" />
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
            href="/docs/integrations/pipedrive"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Pipedrive Integration
          </Link>
          <Link
            href="/docs/integrations/rb2b"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            RB2B Integration <ChevronRight className="w-4 h-4" />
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
            { href: "#what-is-zapier", label: "⚡ What is Zapier?" },
            { href: "#where",          label: "📍 Where to Find It" },
            { href: "#sync",           label: "🔄 Sync Functionality" },
            { href: "#use-cases",      label: "🛠️ Use Cases (4)" },
            { href: "#benefits",       label: "📈 Benefits (5)" },
            { href: "#learn",          label: "📖 Learn About" },
            { href: "#related",        label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-orange-600 dark:hover:text-orange-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Use cases quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Use Cases
          </p>
          <div className="space-y-1.5">
            {useCases.map((uc) => (
              <a key={uc.title} href="#use-cases"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg
                  transition-colors border ${uc.border} ${uc.bg} hover:shadow-sm`}>
                <span className={`w-6 h-6 rounded-md flex items-center justify-center
                  text-base flex-shrink-0 ${uc.badge}`}>
                  {uc.icon}
                </span>
                <span className={`text-xs font-medium line-clamp-1 ${uc.accentText}`}>
                  {uc.title.split(" ").slice(0, 4).join(" ")}…
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Benefits quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Benefits
          </p>
          <div className="space-y-1.5">
            {benefits.map((b) => (
              <a key={b.title} href="#benefits"
                className="flex items-center justify-between gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-orange-600 dark:hover:text-orange-400">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="flex-shrink-0 text-base">{b.icon}</span>
                  <span className="line-clamp-1 leading-snug">{b.title}</span>
                </div>
                <span className={`flex-shrink-0 text-xs font-mono font-bold
                  px-1.5 py-0.5 rounded ${b.badge}`}>
                  {b.stat}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* API Key note */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-orange-200 dark:border-orange-500/30
            bg-orange-50 dark:bg-orange-500/10">
            <span className="text-sm flex-shrink-0">🔑</span>
            <p className="text-xs leading-relaxed text-orange-700 dark:text-orange-300">
              Your API Key is on the Integrations page — copy it to Zapier to connect 360airo.
            </p>
          </div>
        </div>

        {/* Native integrations note */}
        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Use native integrations for HubSpot, Salesforce, Zoho & Pipedrive — not Zapier.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}