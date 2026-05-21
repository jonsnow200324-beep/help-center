import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type PracticeGroup = {
  id: string;
  icon: string;
  label: string;
  border: string;
  bg: string;
  headerBg: string;
  style: string;
  items: PracticeItem[];
};

type PracticeItem = {
  icon: string;
  label: string;
  bullets: string[];
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const humanSignals = [
  {
    icon: "⏱️",
    label: "Variable Send Timing",
    desc: "Real humans don't send emails at perfectly regular intervals. 360airo adds natural random delays between sends to mimic genuine human behaviour.",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "📊",
    label: "Gradual Volume Ramp",
    desc: "Humans don't suddenly send 500 emails on day one. Ramping up volume gradually over days and weeks is a core human-like sending signal.",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
  {
    icon: "✍️",
    label: "Varied Email Content",
    desc: "Identical emails sent at scale are the clearest automated-sending signal. Spintax and personalisation create unique content per send.",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
  },
  {
    icon: "🕐",
    label: "Business-Hours Sending",
    desc: "Emails sent at 3am are an automated system red flag. Timezone-based sending ensures emails arrive during normal working hours.",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
  },
];

const practiceGroups: PracticeGroup[] = [
  {
    id: "avoid-spam-triggers",
    icon: "🚨",
    label: "Avoid Spam Triggers",
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    headerBg: "bg-red-50 dark:bg-red-500/10",
    style: "text-red-700 dark:text-red-300",
    items: [
      {
        icon: "📝",
        label: "Write clear subject lines",
        bullets: [
          "Keep subject lines to a maximum of 4–5 words — shorter is consistently more effective for cold outreach",
          "Make them directly relevant to your email content — deceptive or misleading subjects destroy trust and trigger complaints",
          "Focus on genuine value rather than hype — avoid exclamation marks, emoji clusters, and urgency language",
        ],
      },
      {
        icon: "🗣️",
        label: "Use professional language",
        bullets: [
          "Minimise spammy words and phrases — refer to the 360airo Common Spam-Trigger Words guide for the full list",
          "Avoid excessive punctuation — multiple exclamation marks (!!!) are one of the strongest spam signals",
          "Never use ALL CAPS anywhere in your subject line or email body — it reads as shouting and triggers filters",
        ],
      },
      {
        icon: "✂️",
        label: "Keep content concise",
        bullets: [
          "Write short, focused email content — under 100 words is ideal for cold outreach",
          "Use simple, clean formatting that is easy to read on any device or email client",
          "Get straight to the point — remove all unnecessary filler, pleasantries, and background context",
        ],
      },
    ],
  },
  {
    id: "personalisation",
    icon: "🏷️",
    label: "Write Engaging & Personalised Content",
    border: "border-pink-200 dark:border-pink-500/30",
    bg: "bg-pink-50 dark:bg-pink-500/10",
    headerBg: "bg-pink-50 dark:bg-pink-500/10",
    style: "text-pink-700 dark:text-pink-300",
    items: [
      {
        icon: "👤",
        label: "Personalise every email",
        bullets: [
          "Include the recipient's first name, company name, and job title using 360airo's merge tags",
          "Reference specific information about their business, recent activity, or industry context",
          "Show you have researched their needs — generic emails that could go to anyone get ignored",
        ],
      },
      {
        icon: "💡",
        label: "Provide valuable content",
        bullets: [
          "Match your message specifically to the recipient's role, industry, and likely challenges",
          "Offer useful insights, resources, or a specific perspective that is genuinely relevant to them",
          "Focus on helping the prospect rather than just selling — lead with their problem, not your product",
        ],
      },
    ],
  },
  {
    id: "design-formatting",
    icon: "🎨",
    label: "Optimise Email Design & Formatting",
    border: "border-cyan-200 dark:border-cyan-500/30",
    bg: "bg-cyan-50 dark:bg-cyan-500/10",
    headerBg: "bg-cyan-50 dark:bg-cyan-500/10",
    style: "text-cyan-700 dark:text-cyan-300",
    items: [
      {
        icon: "📱",
        label: "Use responsive design",
        bullets: [
          "Ensure your emails render correctly on both desktop and mobile devices before launching",
          "Test formatting across different email clients — Gmail, Outlook, Apple Mail, and mobile apps all render differently",
          "Keep your layout simple and professional — complex HTML templates are a spam-risk for cold outreach",
        ],
      },
      {
        icon: "📄",
        label: "Include plain-text versions",
        bullets: [
          "Always provide a plain-text alternative alongside any HTML email in your 360airo campaigns",
          "Plain-text emails consistently achieve better deliverability — they appear more human-written to spam filters",
          "Many recipients actively prefer plain-text emails for cold outreach — they feel more personal and genuine",
        ],
      },
    ],
  },
  {
    id: "cta",
    icon: "🎯",
    label: "Include a Clear Call to Action",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
    items: [
      {
        icon: "📣",
        label: "State your desired action clearly",
        bullets: [
          "Be specific and direct about what you want the recipient to do — reply, click a link, or schedule a call",
          "Use action-oriented language that makes the next step completely obvious and low-friction",
          "Frame your CTA as a question or soft suggestion — 'Would a 10-min call make sense?' outperforms 'Book a demo now'",
        ],
      },
      {
        icon: "⚖️",
        label: "Make CTAs prominent but balanced",
        bullets: [
          "Ensure your call to action stands out within the email without dominating or overwhelming the content",
          "Use one single primary CTA per email — multiple competing asks reduce response rates and increase friction",
          "Place your CTA strategically at the natural end of your message — after you have established relevance and value",
        ],
      },
    ],
  },
  {
    id: "sender-consistency",
    icon: "🏢",
    label: "Maintain Consistent Sender Information",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    headerBg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
    items: [
      {
        icon: "📋",
        label: "Keep contact details current",
        bullets: [
          "Include up-to-date contact information in every email — name, company, business address, and phone number",
          "A complete, current email signature with real contact details is a strong human-sending trust signal",
          "Ensure your unsubscribe link works correctly on every email in every sequence before launching",
        ],
      },
      {
        icon: "🔁",
        label: "Maintain consistent sender details",
        bullets: [
          "Use the same sender name and email address consistently across all emails in a sequence",
          "Consistency builds recognition and trust with recipients — they are more likely to open and reply",
          "Avoid frequently changing your sender name or email address — it disrupts reputation signals and looks automated",
        ],
      },
    ],
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "New Campaign Review Guide",   href: "/docs/campaigns/new-campaign-launch-review" },
  { label: "Bounce Shield Cheat Sheet",   href: "/docs/campaigns/bounce-shield-best-practices" },
  { label: "Avoid Spam Cheat Sheet",      href: "/docs/campaigns/avoid-spam-cheat-sheet" },
  { label: "Common Spam-Trigger Words",   href: "/docs/campaigns/common-spam-trigger-words" },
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

// ─── Page Component ────────────────────────────────────────────────────────────

export default function HumanLikeSendingCheatSheetPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Human-Like Sending Cheat Sheet</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-100 to-blue-200
            dark:from-cyan-900/40 dark:to-blue-800/40 text-2xl">
            🧑‍💻
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Human-Like Sending Cheat Sheet
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Human-like sending replicates natural email behaviour to improve
          deliverability and avoid spam filters. Email providers analyse
          sending patterns to determine whether emails come from real humans
          or automated systems — by mimicking genuine human sending behaviour,
          your 360airo campaigns appear more legitimate and consistently
          achieve better inbox placement.
        </p>

        <div className="flex items-center gap-4 mb-8 flex-wrap">
          <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Updated April 2026
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full
            border border-cyan-200 dark:border-cyan-500/30
            bg-cyan-50 dark:bg-cyan-500/10
            text-cyan-700 dark:text-cyan-300 text-xs font-bold">
            🧑‍💻 4 human signals · 5 practice groups · 10 actionable items
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is human-like sending */}
        <section className="mb-10" id="what-is-human-like">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Is Human-Like Sending?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            Modern email providers — Google, Microsoft, and all major ISPs —
            use sophisticated behavioural analysis to distinguish genuine
            human-sent emails from automated bulk systems. Human-like sending
            means deliberately configuring your 360airo campaigns to match
            the patterns of a real person sending individual emails, rather
            than a system blasting thousands at once.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {humanSignals.map((signal) => (
              <div key={signal.label}
                className={`flex items-start gap-3 p-4 rounded-xl border
                  ${signal.border} ${signal.bg}`}>
                <span className="text-xl flex-shrink-0">{signal.icon}</span>
                <div>
                  <p className={`text-xs font-bold mb-0.5 ${signal.style}`}>
                    {signal.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {signal.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <NoteBlock
            noteType="info"
            note="360airo's Campaign Soft Start, Inbox Rotation, Spintax, and Timezone-Based Sending features handle the technical side of human-like sending automatically. The best practices in this guide cover the content and behavioural side that you control directly."
          />
        </section>

        {/* Human vs automated comparison */}
        <section className="mb-10" id="human-vs-automated">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Human Sending vs Automated Sending — Key Differences
          </h2>

          <div className="rounded-xl overflow-hidden border
            border-slate-200 dark:border-slate-700/60">
            <div className="grid grid-cols-2 border-b
              border-slate-200 dark:border-slate-700/60">
              <div className="px-4 py-3 flex items-center gap-2
                bg-emerald-50 dark:bg-emerald-500/10
                border-r border-slate-200 dark:border-slate-700/60">
                <span className="text-base">🧑</span>
                <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  Human-Like (Inbox ✅)
                </p>
              </div>
              <div className="px-4 py-3 flex items-center gap-2
                bg-red-50 dark:bg-red-500/10">
                <span className="text-base">🤖</span>
                <p className="text-xs font-bold text-red-700 dark:text-red-300">
                  Automated Pattern (Spam ❌)
                </p>
              </div>
            </div>
            {[
              { human: "Variable delays between sends (30s–5min)",     auto: "Identical send intervals (every 60 seconds exactly)",     bg: "bg-white dark:bg-slate-800/30" },
              { human: "20–50 emails per day per account",             auto: "500+ emails per day from a single account",              bg: "bg-slate-50 dark:bg-slate-800/20" },
              { human: "Unique personalised content per email",        auto: "Identical email body sent to every prospect",            bg: "bg-white dark:bg-slate-800/30" },
              { human: "Sent during recipient's business hours",       auto: "Sent at 3am or at perfectly regular clock intervals",    bg: "bg-slate-50 dark:bg-slate-800/20" },
              { human: "4–5 word conversational subject line",         auto: "ALL CAPS subject with exclamation marks!!!",             bg: "bg-white dark:bg-slate-800/30" },
              { human: "Single plain-text or minimal HTML email",      auto: "Heavy HTML template with multiple images and banners",   bg: "bg-slate-50 dark:bg-slate-800/20" },
              { human: "One clear CTA per email",                      auto: "Multiple CTAs, buttons, and links per email",            bg: "bg-white dark:bg-slate-800/30" },
              { human: "Consistent sender name across all emails",     auto: "Rotating sender names and addresses between emails",     bg: "bg-slate-50 dark:bg-slate-800/20" },
            ].map((row) => (
              <div key={row.human}
                className={`grid grid-cols-2 ${row.bg}
                  border-b border-slate-200 dark:border-slate-700/60 last:border-b-0`}>
                <div className="flex items-center gap-2 px-4 py-2.5
                  border-r border-slate-200 dark:border-slate-700/60">
                  <span className="text-emerald-500 dark:text-emerald-400 text-xs font-bold flex-shrink-0">✓</span>
                  <span className="text-xs font-mono text-emerald-700 dark:text-emerald-300">
                    {row.human}
                  </span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2.5">
                  <span className="text-red-500 dark:text-red-400 text-xs font-bold flex-shrink-0">✕</span>
                  <span className="text-xs font-mono text-red-600 dark:text-red-400">
                    {row.auto}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Best practices */}
        <section className="mb-10" id="best-practices">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Best Practices for Human-Like Sending
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Apply these five practice groups consistently across all your
            360airo campaigns to ensure your sending behaviour matches
            genuine human patterns.
          </p>

          <div className="space-y-5">
            {practiceGroups.map((group) => (
              <div key={group.id} id={group.id}
                className={`rounded-xl overflow-hidden border ${group.border}`}>
                {/* Group header */}
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${group.border} ${group.headerBg}`}>
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center
                    text-xl flex-shrink-0 ${group.bg}`}>
                    {group.icon}
                  </span>
                  <p className={`text-sm font-bold ${group.style}`}>{group.label}</p>
                </div>
                {/* Group items */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/30 space-y-3">
                  {group.items.map((item, i) => (
                    <div key={item.label}
                      className={`p-3 rounded-lg border ${group.border}
                        ${i % 2 === 0 ? group.bg : "bg-white dark:bg-slate-800/20"}`}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-base">{item.icon}</span>
                        <p className={`text-xs font-bold ${group.style}`}>{item.label}</p>
                      </div>
                      <div className="space-y-1 pl-1">
                        {item.bullets.map((b) => (
                          <div key={b} className="flex items-start gap-2">
                            <span className={`flex-shrink-0 text-xs mt-0.5 font-bold ${group.style}`}>→</span>
                            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{b}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick reference checklist */}
        <section className="mb-10" id="checklist">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Human-Like Sending Checklist
          </h2>
          <div className="rounded-xl overflow-hidden border
            border-cyan-200 dark:border-cyan-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-cyan-200 dark:border-cyan-500/30
              bg-cyan-50 dark:bg-cyan-500/10">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300">
                🧑‍💻
              </span>
              <p className="text-sm font-bold text-cyan-700 dark:text-cyan-300">
                Apply every item below to every 360airo campaign
              </p>
            </div>
            <div className="divide-y divide-cyan-100 dark:divide-cyan-500/20">
              {[
                { icon: "📝", label: "Subject line is 4–5 words, relevant, and lowercase",                  bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🚨", label: "No ALL CAPS, excessive punctuation, or spam-trigger words",           bg: "bg-cyan-50/50 dark:bg-cyan-500/5" },
                { icon: "✂️", label: "Email body is under 100 words — concise and to the point",           bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🏷️", label: "Personalised with merge tags — name, company, and custom fields",    bg: "bg-cyan-50/50 dark:bg-cyan-500/5" },
                { icon: "📄", label: "Plain-text version included alongside any HTML version",             bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🎯", label: "One single CTA per email — specific, soft, and action-oriented",    bg: "bg-cyan-50/50 dark:bg-cyan-500/5" },
                { icon: "📱", label: "Email tested and renders correctly on mobile and desktop",           bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🏢", label: "Complete, current email signature with real contact details",        bg: "bg-cyan-50/50 dark:bg-cyan-500/5" },
                { icon: "🔁", label: "Consistent sender name and email address across all sequence steps", bg: "bg-white dark:bg-slate-800/30" },
                { icon: "↩️", label: "Unsubscribe link present, visible, and functioning correctly",      bg: "bg-cyan-50/50 dark:bg-cyan-500/5" },
                { icon: "⏰", label: "Timezone-based sending enabled — emails arrive during business hours", bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🔀", label: "Spintax applied to create unique content variation across sends",    bg: "bg-cyan-50/50 dark:bg-cyan-500/5" },
              ].map((row) => (
                <div key={row.label}
                  className={`flex items-center gap-4 px-5 py-3 ${row.bg}`}>
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center
                    text-base flex-shrink-0
                    bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300">
                    {row.icon}
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 flex-1">{row.label}</p>
                  <span className="flex-shrink-0 w-5 h-5 rounded border-2
                    border-cyan-300 dark:border-cyan-500/50" />
                </div>
              ))}
            </div>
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
                  hover:border-cyan-400/30 dark:hover:border-cyan-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-cyan-600 dark:group-hover:text-cyan-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-cyan-600 dark:group-hover:text-cyan-400" />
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
            href="/docs/campaigns/new-campaign-launch-review"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← New Campaign Review Guide
          </Link>
          <Link
            href="/docs/campaigns/bounce-shield-best-practices"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Bounce Shield Cheat Sheet <ChevronRight className="w-4 h-4" />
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
            { href: "#what-is-human-like",  label: "🧑‍💻 What Is Human-Like" },
            { href: "#human-vs-automated",  label: "⚖️ Human vs Automated" },
            { href: "#best-practices",      label: "✅ 5 Practice Groups" },
            { href: "#checklist",           label: "📋 12-Item Checklist" },
            { href: "#related",             label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-cyan-600 dark:hover:text-cyan-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 4 human signals quick-nav */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            4 Human Signals
          </p>
          <div className="space-y-1.5">
            {humanSignals.map((s) => (
              <a key={s.label} href="#what-is-human-like"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${s.border} ${s.bg}`}>
                <span className="text-base flex-shrink-0">{s.icon}</span>
                <span className={`text-xs font-bold line-clamp-1 ${s.style}`}>{s.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* 5 practice groups quick-nav */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            5 Practice Groups
          </p>
          <div className="space-y-1.5">
            {practiceGroups.map((g) => (
              <a key={g.id} href={`#${g.id}`}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${g.border} ${g.bg}`}>
                <span className="text-base flex-shrink-0">{g.icon}</span>
                <span className={`text-xs font-bold line-clamp-1 ${g.style}`}>{g.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-cyan-200 dark:border-cyan-500/30
            bg-cyan-50 dark:bg-cyan-500/10">
            <span className="text-sm flex-shrink-0">🧑‍💻</span>
            <p className="text-xs leading-relaxed text-cyan-700 dark:text-cyan-300">
              360airo's Spintax and Timezone Sending handle
              the technical human-like signals automatically.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">🎯</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              One CTA per email. Framed as a question.
              Placed at the end. Every time, no exceptions.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">📄</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              Always include a plain-text version — it
              consistently outperforms HTML for cold outreach.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}