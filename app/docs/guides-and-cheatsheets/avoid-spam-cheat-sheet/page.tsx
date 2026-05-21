import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type CoreFeature = {
  id: string;
  icon: string;
  label: string;
  bullets: string[];
  border: string;
  bg: string;
  headerBg: string;
  style: string;
};

type AdvancedFeature = {
  id: string;
  icon: string;
  label: string;
  bullets: string[];
  border: string;
  bg: string;
  style: string;
};

type BestPracticeGroup = {
  id: string;
  icon: string;
  label: string;
  border: string;
  bg: string;
  headerBg: string;
  style: string;
  items: BestPracticeItem[];
};

type BestPracticeItem = {
  icon: string;
  label: string;
  bullets: string[];
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const coreFeatures: CoreFeature[] = [
  {
    id: "soft-start",
    icon: "🚀",
    label: "Campaign Soft Start",
    bullets: [
      "Gradually increases email sending volume over time rather than blasting full volume from day one",
      "Protects your sender reputation during the critical early phase of a new campaign or domain",
      "Avoids sudden volume spikes that spam filters are trained to detect and penalise",
    ],
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    id: "merge-tags",
    icon: "🏷️",
    label: "Personalisation with Merge Tags",
    bullets: [
      "Use dynamic fields like the recipient's first name, company name, job title, and custom variables",
      "Personalised emails feel more relevant and human — significantly reducing the chance of spam flagging",
      "Generic, templated bulk emails are the pattern spam filters are most aggressively trained to identify",
    ],
    border: "border-pink-200 dark:border-pink-500/30",
    bg: "bg-pink-50 dark:bg-pink-500/10",
    headerBg: "bg-pink-50 dark:bg-pink-500/10",
    style: "text-pink-700 dark:text-pink-300",
  },
  {
    id: "spam-test",
    icon: "🧪",
    label: "Spam Test",
    bullets: [
      "Checks SPF, DKIM, and DMARC authentication status before any campaign goes live",
      "Identifies harmful HTML, broken links, and phishing risk signals in your email content",
      "Monitors IP blacklistings and flags issues before they affect your campaign deliverability",
    ],
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
  },
  {
    id: "ab-testing",
    icon: "🧬",
    label: "A/B Testing",
    bullets: [
      "Test different subject lines and email body variations to identify which versions avoid spam filters",
      "Analyse performance data to determine which content resonates best with your target audience",
      "Use insights from winning variants to continuously improve open rates and reduce spam complaints",
    ],
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
];

const advancedFeatures: AdvancedFeature[] = [
  {
    id: "email-validation",
    icon: "✅",
    label: "Email Validation",
    bullets: [
      "Automatically checks all email addresses before sending to remove invalid or risky addresses",
      "Removes hard-bounced addresses to maintain a clean, high-quality prospect list",
    ],
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
  },
  {
    id: "unsubscribe",
    icon: "🚫",
    label: "Unsubscribe Management",
    bullets: [
      "Automatically removes unsubscribed recipients and marks them as 'Do Not Contact'",
      "Personalises unsubscribe links using merge tags for a professional opt-out experience",
    ],
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    style: "text-red-700 dark:text-red-300",
  },
  {
    id: "multi-channel",
    icon: "🔗",
    label: "Multi-Channel Outreach",
    bullets: [
      "Warm up prospects across LinkedIn and other channels before your cold email arrives",
      "Familiarity built across multiple channels reduces the risk of your email being marked as spam",
    ],
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    id: "inbox-rotation",
    icon: "🔁",
    label: "Inbox Rotation",
    bullets: [
      "Spreads email sends across multiple inboxes to avoid overusing any single email address",
      "Minimises spam filter detection risk that comes from high-volume single-account sending",
    ],
    border: "border-cyan-200 dark:border-cyan-500/30",
    bg: "bg-cyan-50 dark:bg-cyan-500/10",
    style: "text-cyan-700 dark:text-cyan-300",
  },
  {
    id: "esp-matching",
    icon: "📡",
    label: "ESP Matching",
    bullets: [
      "Matches the sending ESP with the recipient's ESP for better inbox placement probability",
      "Google-to-Google and Outlook-to-Outlook matching consistently improves primary inbox delivery",
    ],
    border: "border-indigo-200 dark:border-indigo-500/30",
    bg: "bg-indigo-50 dark:bg-indigo-500/10",
    style: "text-indigo-700 dark:text-indigo-300",
  },
  {
    id: "blacklist-monitoring",
    icon: "🛡️",
    label: "Global Blacklist Monitoring",
    bullets: [
      "Continuously monitors your sending IPs and domains against global blacklists",
      "Alerts you before your emails are blocked — enabling fast corrective action",
    ],
    border: "border-orange-200 dark:border-orange-500/30",
    bg: "bg-orange-50 dark:bg-orange-500/10",
    style: "text-orange-700 dark:text-orange-300",
  },
  {
    id: "email-warmup",
    icon: "🔥",
    label: "Email Warmup",
    bullets: [
      "Gradually increases send volume from new email addresses to build ESP trust over time",
      "Reduces the likelihood of spam flagging that comes from a cold, unwarmed sending account",
    ],
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    style: "text-red-700 dark:text-red-300",
  },
  {
    id: "spintax",
    icon: "🔀",
    label: "Spintax",
    bullets: [
      "Generates unique variations of your email copy across sends to avoid duplicate content detection",
      "Makes emails feel more natural and individual — improving engagement and avoiding bulk-mail flags",
    ],
    border: "border-teal-200 dark:border-teal-500/30",
    bg: "bg-teal-50 dark:bg-teal-500/10",
    style: "text-teal-700 dark:text-teal-300",
  },
  {
    id: "timezone-sending",
    icon: "🌍",
    label: "Timezone-Based Sending",
    bullets: [
      "Sends emails at the optimal local time for each individual prospect based on their timezone",
      "Emails arriving during working hours are far less likely to be buried, ignored, or marked as spam",
    ],
    border: "border-slate-300 dark:border-slate-600",
    bg: "bg-slate-100 dark:bg-slate-800/40",
    style: "text-slate-700 dark:text-slate-300",
  },
];

const bestPracticeGroups: BestPracticeGroup[] = [
  {
    id: "technical-setup",
    icon: "🔐",
    label: "Technical Setup",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
    items: [
      {
        icon: "🏢",
        label: "Use reputable email service providers",
        bullets: [
          "Choose established ESPs like Google Workspace or Outlook for sending accounts",
          "Benefit from their built-in spam prevention infrastructure and IP reputation",
          "Improved deliverability to primary inboxes comes as a baseline with reputable ESPs",
        ],
      },
      {
        icon: "🔑",
        label: "Implement email authentication",
        bullets: [
          "Set up SPF, DKIM, and DMARC DNS records for every domain used for cold outreach",
          "Authentication verifies your emails as legitimate and prevents spoofing and phishing flags",
          "Use 360airo's spam test tool to verify all three records are configured correctly",
        ],
      },
      {
        icon: "🌐",
        label: "Use custom business domains",
        bullets: [
          "Send from john@yourcompany.com instead of free providers like Gmail or Yahoo",
          "A business domain enhances professionalism and significantly reduces spam scoring",
          "Maintain a consistent sending domain to build long-term sender reputation with ISPs",
        ],
      },
      {
        icon: "📊",
        label: "Control sending volume",
        bullets: [
          "Start with low volume and increase gradually — never begin at full scale",
          "Set a limit of 50 emails per day per email address as a maximum",
          "Use 8–10 different email addresses per domain to distribute sending load safely",
        ],
      },
    ],
  },
  {
    id: "content-practices",
    icon: "✍️",
    label: "Content Best Practices",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
    items: [
      {
        icon: "📝",
        label: "Write clear subject lines",
        bullets: [
          "Keep subject lines straightforward, relevant, and under 50 characters",
          "Avoid all caps, excessive punctuation, and exclamation marks in subject lines",
          "Focus on genuine value rather than hype — subject lines that sound human perform best",
        ],
      },
      {
        icon: "✂️",
        label: "Create focused email content",
        bullets: [
          "Keep emails under 100 words — concise emails outperform long ones for cold outreach",
          "Provide clear, specific value to the recipient in every message",
          "Include one specific, low-friction call to action per email",
        ],
      },
      {
        icon: "🏷️",
        label: "Personalise your messages",
        bullets: [
          "Use the recipient's first name, company name, and job title throughout the email",
          "Reference specific details about their business, role, or recent activity",
          "Ask an engaging, specific question at the end to encourage a response",
        ],
      },
      {
        icon: "💬",
        label: "Use a conversational tone",
        bullets: [
          "Write like a human having a real conversation — not a sales robot reciting a script",
          "Avoid overly formal, promotional, or corporate language in cold outreach",
          "Sound personal, authentic, and genuinely curious about the prospect's situation",
        ],
      },
      {
        icon: "🔗",
        label: "Limit links and attachments",
        bullets: [
          "Avoid including any links in your first outreach email entirely",
          "Use a maximum of 1–2 links in follow-up emails — never more",
          "Never include attachments in any initial cold outreach email",
        ],
      },
      {
        icon: "🚨",
        label: "Avoid spam-trigger words",
        bullets: [
          "Skip words like 'free', 'guaranteed', 'winner', 'act now', 'click here'",
          "Use natural, professional language that a real person would use in conversation",
          "Focus on specific, credible benefits rather than exaggerated claims or hype",
        ],
      },
    ],
  },
  {
    id: "list-engagement",
    icon: "📋",
    label: "List Management & Engagement",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    headerBg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
    items: [
      {
        icon: "🎯",
        label: "Segment your prospect lists",
        bullets: [
          "Send relevant content to appropriate audience segments — never blast the same message to everyone",
          "Target specific roles and industries with tailored messages that address their unique challenges",
          "Proper segmentation improves relevance, reduces complaints, and improves sender reputation",
        ],
      },
      {
        icon: "📈",
        label: "Monitor engagement metrics",
        bullets: [
          "Track bounce rates, open rates, reply rates, and spam complaints for every active campaign",
          "Address issues immediately when metrics drop — do not wait for automated flags",
          "Clean your lists regularly to remove unengaged, invalid, and risky addresses",
        ],
      },
      {
        icon: "⏱️",
        label: "Manage follow-up frequency",
        bullets: [
          "Limit to 3–4 follow-ups per prospect — more than this increases spam complaint risk",
          "Space follow-up emails appropriately — a minimum of 3–5 days between each step",
          "Stop sequences automatically when a prospect responds — 360airo handles this by default",
        ],
      },
      {
        icon: "↩️",
        label: "Include clear unsubscribe options",
        bullets: [
          "Make the opt-out process simple, visible, and immediate in every email",
          "Honor all unsubscribe requests instantly — 360airo automates this process",
          "Maintaining a clean unsubscribe process preserves your reputation and avoids complaints",
        ],
      },
    ],
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Common Spam-Trigger Words",        href: "/docs/campaigns/common-spam-trigger-words" },
  { label: "Restart Campaign Paused Guide",    href: "/docs/campaigns/campaign-paused-high-bounces" },
  { label: "Best Practices for Cold Emailing", href: "/docs/campaigns/cold-email-best-practices" },
  { label: "Bounce Rate Cheat Sheet",          href: "/docs/campaigns/bounce-rate-cheat-sheet" },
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

export default function AvoidSpamCheatSheetPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Avoid Spam Cheat Sheet</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-orange-100 to-red-200
            dark:from-orange-900/40 dark:to-red-800/40 text-2xl">
            🛡️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Avoid Spam Cheat Sheet
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to stop your 360airo cold email campaigns from landing in
          spam folders. This cheat sheet covers 360airo's built-in anti-spam
          features, technical setup best practices, content guidelines, and
          list management strategies to maximise deliverability.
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
            border border-orange-200 dark:border-orange-500/30
            bg-orange-50 dark:bg-orange-500/10
            text-orange-700 dark:text-orange-300 text-xs font-bold">
            🛡️ 4 core features · 9 advanced features · 3 best practice groups
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is spam */}
        <section className="mb-10" id="what-is-spam">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Is Spam and How Does It Affect Your Campaigns?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            Spam email refers to unsolicited, irrelevant, or bulk messages that
            flood inboxes and waste recipients' time. Spam filters do not
            evaluate your intentions — they evaluate your behaviour, content,
            and technical setup. If your cold email campaign looks spammy by
            any measurable signal, your emails will be classified as spam and
            routed away from the primary inbox.
          </p>

          {/* How spam is classified */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {[
              { icon: "📝", label: "Content Quality",       desc: "Spam trigger words, aggressive CTAs, heavy HTML, multiple links, and attachments all raise spam scores.",                 border: "border-red-200 dark:border-red-500/30",    bg: "bg-red-50 dark:bg-red-500/10",    style: "text-red-700 dark:text-red-300" },
              { icon: "🏆", label: "Sender Reputation",     desc: "Your domain and IP reputation is scored by ISPs based on past sending behaviour, bounce rates, and complaints.",        border: "border-amber-200 dark:border-amber-500/30", bg: "bg-amber-50 dark:bg-amber-500/10", style: "text-amber-700 dark:text-amber-300" },
              { icon: "📊", label: "Recipient Engagement",  desc: "Low open rates, high bounce rates, and spam complaints are the strongest signals that damage deliverability.",          border: "border-violet-200 dark:border-violet-500/30",bg: "bg-violet-50 dark:bg-violet-500/10",style: "text-violet-700 dark:text-violet-300" },
              { icon: "🔐", label: "Technical Setup",       desc: "Missing or misconfigured SPF, DKIM, and DMARC records are an immediate spam signal to Google, Outlook, and all ISPs.", border: "border-blue-200 dark:border-blue-500/30",   bg: "bg-blue-50 dark:bg-blue-500/10",  style: "text-blue-700 dark:text-blue-300" },
            ].map((card) => (
              <div key={card.label}
                className={`flex items-start gap-3 p-4 rounded-xl border ${card.border} ${card.bg}`}>
                <span className="text-xl flex-shrink-0">{card.icon}</span>
                <div>
                  <p className={`text-xs font-bold mb-0.5 ${card.style}`}>{card.label}</p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <NoteBlock
            noteType="warning"
            note="Spam filters check multiple factors simultaneously — content, sender reputation, recipient engagement, and technical authentication. A clean email with a damaged sender reputation will still land in spam. All four factors must be addressed together."
          />
        </section>

        {/* Core anti-spam features */}
        <section className="mb-10" id="core-features">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Core Anti-Spam Features in 360airo
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            These four 360airo features form the foundation of spam avoidance
            and should be configured for every campaign before launch.
          </p>

          <div className="space-y-4">
            {coreFeatures.map((feature) => (
              <div key={feature.id} id={feature.id}
                className={`rounded-xl overflow-hidden border ${feature.border}`}>
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${feature.border} ${feature.headerBg}`}>
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center
                    text-xl flex-shrink-0 ${feature.bg}`}>
                    {feature.icon}
                  </span>
                  <p className={`text-sm font-bold ${feature.style}`}>{feature.label}</p>
                </div>
                <div className="px-5 py-4 bg-white dark:bg-slate-800/30 space-y-1">
                  {feature.bullets.map((b) => (
                    <div key={b} className="flex items-start gap-2">
                      <span className={`flex-shrink-0 text-xs mt-0.5 font-bold ${feature.style}`}>→</span>
                      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{b}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Advanced deliverability features */}
        <section className="mb-10" id="advanced-features">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Advanced Deliverability Features
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            These 9 additional 360airo features provide deeper control over
            your deliverability at scale — each one targeting a specific
            spam classification signal.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {advancedFeatures.map((feature) => (
              <div key={feature.id}
                className={`rounded-xl overflow-hidden border ${feature.border}`}>
                <div className={`flex items-center gap-2 px-4 py-3
                  border-b ${feature.border} ${feature.bg}`}>
                  <span className="text-lg flex-shrink-0">{feature.icon}</span>
                  <p className={`text-xs font-bold ${feature.style}`}>{feature.label}</p>
                </div>
                <div className="px-4 py-3 bg-white dark:bg-slate-800/30 space-y-1">
                  {feature.bullets.map((b) => (
                    <div key={b} className="flex items-start gap-2">
                      <span className={`flex-shrink-0 text-xs mt-0.5 font-bold ${feature.style}`}>→</span>
                      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{b}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* General best practices */}
        <section className="mb-10" id="best-practices">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            General Best Practices to Avoid Spam
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Apply these best practices consistently across all your 360airo
            campaigns — organised across three key areas: technical setup,
            content, and list management.
          </p>

          <div className="space-y-6">
            {bestPracticeGroups.map((group) => (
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

        {/* Pre-send checklist */}
        <section className="mb-10" id="checklist">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Pre-Send Anti-Spam Checklist
          </h2>
          <div className="rounded-xl overflow-hidden border
            border-emerald-200 dark:border-emerald-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-emerald-200 dark:border-emerald-500/30
              bg-emerald-50 dark:bg-emerald-500/10">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                ✅
              </span>
              <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                Check every item before launching any 360airo campaign
              </p>
            </div>
            <div className="divide-y divide-emerald-100 dark:divide-emerald-500/20">
              {[
                { icon: "🔐", label: "SPF, DKIM, and DMARC configured and verified",             bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🧪", label: "360airo spam test run — no flags or warnings",             bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "✅", label: "Email validation completed — invalid addresses removed",   bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🔥", label: "Sending account warmed up — not brand new",               bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "🚀", label: "Campaign soft-start enabled for new campaigns",           bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🏷️", label: "Merge tags tested — all personalisation renders correctly",bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "🔗", label: "No links in first email — maximum 1–2 in follow-ups",    bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🚨", label: "Subject line checked for spam-trigger words",             bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "📊", label: "Daily send limit set to 50 per email account maximum",   bg: "bg-white dark:bg-slate-800/30" },
                { icon: "📋", label: "Prospect list segmented and relevant to email content",   bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "↩️", label: "Unsubscribe link present and functional",                bg: "bg-white dark:bg-slate-800/30" },
                { icon: "✍️", label: "Email proofread — no typos or grammatical errors",       bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
              ].map((row) => (
                <div key={row.label}
                  className={`flex items-center gap-4 px-5 py-3 ${row.bg}`}>
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center
                    text-base flex-shrink-0
                    bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                    {row.icon}
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{row.label}</p>
                  <span className="ml-auto flex-shrink-0 w-5 h-5 rounded border-2
                    border-emerald-300 dark:border-emerald-500/50" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Support CTA */}
        <section className="mb-10" id="support">
          <div className="flex items-center gap-4 p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-3xl flex-shrink-0">💬</span>
            <div className="flex-1">
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300 mb-1">
                Still landing in spam after applying these steps?
              </p>
              <p className="text-xs leading-relaxed text-blue-600 dark:text-blue-400 mb-3">
                The 360airo support team can review your domain setup,
                sending configuration, and campaign content to diagnose
                exactly what is causing spam classification.
              </p>
              <Link
                href="/support"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs
                  font-bold transition-all
                  bg-blue-600 dark:bg-blue-500 text-white
                  hover:bg-blue-700 dark:hover:bg-blue-600">
                Contact 360airo Support →
              </Link>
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
            href="/docs/campaigns/common-spam-trigger-words"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Common Spam-Trigger Words
          </Link>
          <Link
            href="/docs/campaigns/campaign-paused-high-bounces"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Restart Campaign Paused Guide <ChevronRight className="w-4 h-4" />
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
            { href: "#what-is-spam",    label: "🚨 What Is Spam" },
            { href: "#core-features",   label: "🛡️ 4 Core Features" },
            { href: "#advanced-features",label: "⚙️ 9 Advanced Features" },
            { href: "#best-practices",  label: "✅ Best Practices" },
            { href: "#checklist",       label: "📋 Pre-Send Checklist" },
            { href: "#support",         label: "💬 Support" },
            { href: "#related",         label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-orange-600 dark:hover:text-orange-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 4 spam factors */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            4 Spam Factors
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "📝", label: "Content Quality",    style: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-500/30" },
              { icon: "🏆", label: "Sender Reputation",  style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "📊", label: "Engagement",         style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
              { icon: "🔐", label: "Technical Setup",    style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
            ].map((f) => (
              <div key={f.label}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border ${f.style}`}>
                <span className="text-base">{f.icon}</span>
                <span className="text-xs font-bold">{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Core features quick-nav */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Core Features
          </p>
          <div className="space-y-1.5">
            {coreFeatures.map((f) => (
              <a key={f.id} href={`#${f.id}`}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${f.border} ${f.bg}`}>
                <span className="text-base flex-shrink-0">{f.icon}</span>
                <span className={`text-xs font-bold line-clamp-1 ${f.style}`}>{f.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">🧪</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Run the 360airo spam test before every campaign —
              it checks SPF, DKIM, DMARC, and content in one scan.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <span className="text-sm flex-shrink-0">🚫</span>
            <p className="text-xs leading-relaxed text-red-700 dark:text-red-300">
              Claiming "not spam" in your email is itself one of
              the strongest spam signals — never include it.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">📋</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              Use the pre-send checklist above before every
              campaign launch — 12 items to verify every time.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}