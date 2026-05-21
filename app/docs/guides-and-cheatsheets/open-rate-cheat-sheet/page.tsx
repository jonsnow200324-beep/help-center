import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type TrackingLimitation = {
  icon: string;
  label: string;
};

type LowRateReason = {
  icon: string;
  label: string;
  desc: string;
};

type StrategySection = {
  id: string;
  icon: string;
  label: string;
  items: StrategyItem[];
  border: string;
  bg: string;
  headerBg: string;
  style: string;
};

type StrategyItem = {
  icon: string;
  label: string;
  bullets: string[];
};

type SubjectLineTip = {
  icon: string;
  label: string;
  example?: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const trackingLimitations: TrackingLimitation[] = [
  { icon: "🖼️", label: "Email clients that block image loading by default" },
  { icon: "📄", label: "Text-only email preferences set by the recipient" },
  { icon: "📱", label: "Mobile email apps displaying only plain text versions" },
  { icon: "🔇", label: "Email applications that do not report open events" },
];

const lowRateReasons: LowRateReason[] = [
  { icon: "📝", label: "Weak subject lines",              desc: "Generic or uninspiring subject lines are the single biggest driver of low open rates — test multiple variations consistently." },
  { icon: "⏰", label: "Poor email timing",               desc: "Sending outside of working hours or on weekends reduces the chance your email is seen before it is buried by newer mail." },
  { icon: "👤", label: "Generic sender names",            desc: "Addresses like info@ or sales@ signal bulk mail to both spam filters and recipients — use a real personal name and address." },
  { icon: "🚫", label: "Emails landing in spam",          desc: "Missing SPF / DKIM / DMARC records, spam-trigger words, or a damaged sender reputation will route emails away from the inbox." },
  { icon: "📋", label: "Low-quality prospect lists",      desc: "Sending to unverified, outdated, or irrelevant lists wastes sends and drags down open rate averages — clean lists perform significantly better." },
  { icon: "🏷️", label: "Missing personalisation",        desc: "Emails that feel generic and untailored are ignored. Personalising the subject line alone can lift open rates by 20–30%." },
  { icon: "📱", label: "Mobile optimisation issues",      desc: "Over 60% of emails are opened on mobile. Poor mobile formatting causes immediate deletions before the email is fully read." },
  { icon: "⚠️", label: "Spam-triggering keywords",        desc: "Words like 'free', 'guaranteed', 'act now', or 'no risk' in subject lines trigger spam filters and suppress deliverability." },
  { icon: "📤", label: "Bounced addresses in your list",  desc: "High bounce rates damage sender reputation and cause ISPs to start routing all your emails to spam — clean bounces immediately." },
];

const strategySections: StrategySection[] = [
  {
    id: "ab-testing",
    icon: "🧪",
    label: "Set Up A/B Testing",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
    items: [
      {
        icon: "📊",
        label: "Test up to 5 subject line variations",
        bullets: [
          "Create up to 5 subject line variants per campaign in 360airo",
          "Analyse results by open rate per variant after sufficient volume",
          "Share winning variants with your team for future campaign planning",
          "Use the highest-performing variation as your default going forward",
        ],
      },
    ],
  },
  {
    id: "holiday-calendar",
    icon: "🗓️",
    label: "Configure Holiday Calendar",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
    items: [
      {
        icon: "🏖️",
        label: "Pause campaigns during holiday seasons",
        bullets: [
          "Configure the 360airo holiday calendar to auto-pause sends on public holidays",
          "Avoid sending emails when your target prospects are unavailable or out of office",
          "Resume campaigns the first working day after the holiday period for maximum visibility",
        ],
      },
    ],
  },
  {
    id: "send-timing",
    icon: "⏰",
    label: "Optimise Send Timing",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    headerBg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
    items: [
      {
        icon: "📈",
        label: "Use the Best Time to Send report",
        bullets: [
          "Use 360airo's 'Best Time to Send' report to identify optimal sending windows for your audience",
          "Schedule sends during working hours — typically Tuesday to Thursday, 9am–12pm in the prospect's timezone",
          "Upload prospect time zones to your list to ensure localised send timing per recipient",
        ],
      },
    ],
  },
  {
    id: "subject-personalisation",
    icon: "🏷️",
    label: "Personalise Subject Lines",
    border: "border-pink-200 dark:border-pink-500/30",
    bg: "bg-pink-50 dark:bg-pink-500/10",
    headerBg: "bg-pink-50 dark:bg-pink-500/10",
    style: "text-pink-700 dark:text-pink-300",
    items: [
      {
        icon: "✏️",
        label: "Use custom merge tags for personalisation",
        bullets: [
          "Create custom merge tags in 360airo for first name, company name, job title, and industry",
          "Reference something specific to the prospect — their company, role, or recent news — in the subject line",
          "Personalised subject lines consistently outperform generic ones by 20–30% in open rate",
        ],
      },
    ],
  },
  {
    id: "volume-limits",
    icon: "📊",
    label: "Limit Daily Email Volume",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
    items: [
      {
        icon: "📬",
        label: "Keep daily volume within safe limits",
        bullets: [
          "Send a maximum of 50 emails per day per email account to protect sender reputation",
          "Use 360airo's campaign soft-start feature for all new campaigns to ramp volume gradually",
          "Monitor open rates daily — a sudden drop often signals a deliverability issue before it becomes critical",
        ],
      },
    ],
  },
  {
    id: "follow-ups",
    icon: "🔁",
    label: "Set Up Smart Follow-Ups",
    border: "border-cyan-200 dark:border-cyan-500/30",
    bg: "bg-cyan-50 dark:bg-cyan-500/10",
    headerBg: "bg-cyan-50 dark:bg-cyan-500/10",
    style: "text-cyan-700 dark:text-cyan-300",
    items: [
      {
        icon: "📩",
        label: "Configure follow-up sequences correctly",
        bullets: [
          "Create unlimited follow-ups in 360airo with 3–5 day gaps between each step",
          "Limit campaigns to a maximum of 5 follow-up steps to avoid being marked as spam",
          "Follow-ups automatically stop sending as soon as a prospect replies — preventing over-sending",
        ],
      },
    ],
  },
];

const subjectLineTips: SubjectLineTip[] = [
  { icon: "🤔", label: "Generate curiosity",       example: "\"Have you tried this approach, {{first_name}}?\"" },
  { icon: "🏷️", label: "Add personalisation",      example: "\"Quick question for {{company_name}}\"" },
  { icon: "❓", label: "Ask a question",            example: "\"Is {{company_name}} facing this challenge?\"" },
  { icon: "✂️", label: "Keep it concise",           example: "Under 50 characters performs best on mobile" },
  { icon: "🚫", label: "Avoid spam trigger words", example: "Never use: free, guaranteed, act now, no risk" },
];

const generalBestPractices = [
  {
    icon: "✍️",
    label: "Create relevant content",
    bullets: [
      "Write content that is genuinely useful and relevant to your specific target audience",
      "Segment your prospect lists properly so messaging matches the recipient's industry, role, and pain points",
      "Never send irrelevant offers — low relevance is a primary driver of spam reports",
    ],
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
  },
  {
    icon: "👤",
    label: "Use professional sender names",
    bullets: [
      "Always send from a real personal email address — e.g. john@yourdomain.com",
      "Avoid generic sender addresses like info@, sales@, hello@, or support@",
      "A real personal name builds trust and increases the chance the email is opened",
    ],
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "📱",
    label: "Optimise for mobile",
    bullets: [
      "Ensure your emails display correctly on all major mobile email clients before launching",
      "Use short paragraphs, plain text, and minimal formatting for best mobile readability",
      "Over 60% of cold emails are first opened on a mobile device",
    ],
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
  {
    icon: "🧹",
    label: "Clean your email lists",
    bullets: [
      "Remove bounced email addresses from your 360airo campaigns immediately after each send",
      "Use 360airo's built-in email validation before every campaign launch",
      "Use double opt-in for inbound leads where possible to ensure address quality",
    ],
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Best Practices for Cold Emailing", href: "/docs/campaigns/cold-email-best-practices" },
  { label: "Bounce Rate Cheat Sheet",           href: "/docs/campaigns/bounce-rate-cheat-sheet" },
  { label: "Suspended Campaigns",               href: "/docs/campaigns/suspended-campaigns" },
  { label: "Campaign Emails Not Being Sent",    href: "/docs/campaigns/campaign-emails-not-sent" },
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

export default function OpenRateCheatSheetPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Open Rate Cheat Sheet</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-100 to-violet-200
            dark:from-emerald-900/40 dark:to-violet-800/40 text-2xl">
            📈
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Open Rate Cheat Sheet
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Open rate shows how many prospects opened your cold emails compared
          to the total number of emails sent. Use this cheat sheet to
          understand how open rate tracking works, why open rates drop, and
          exactly how to improve them inside 360airo.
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
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10
            text-emerald-700 dark:text-emerald-300 text-xs font-bold">
            📈 Available on all 360airo plans
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is Open Rate */}
        <section className="mb-10" id="what-is-open-rate">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Is Open Rate and Why Does It Matter?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            Open rate is the percentage of sent emails that were opened by
            recipients. It is the primary metric for measuring how effective
            your subject lines are and how well your emails are reaching the
            inbox rather than spam.
          </p>

          {/* Open rate formula card */}
          <div className="flex flex-col sm:flex-row items-center gap-4 p-5 rounded-xl mb-5
            border border-emerald-200 dark:border-emerald-500/30
            bg-gradient-to-r from-emerald-50 to-blue-50
            dark:from-emerald-500/10 dark:to-blue-500/10">
            <div className="flex-shrink-0 flex flex-col items-center gap-1
              px-5 py-3 rounded-xl
              bg-white dark:bg-slate-800/60
              border border-emerald-200 dark:border-emerald-500/30 shadow-sm">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Open Rate Formula</p>
              <p className="text-lg font-extrabold text-emerald-700 dark:text-emerald-300 font-mono">
                (Opens ÷ Sent) × 100
              </p>
            </div>
            <div className="flex-1 space-y-1">
              {[
                { icon: "📤", label: "Sent",   desc: "Total emails successfully delivered to recipient inboxes" },
                { icon: "👁️", label: "Opens",  desc: "Number of emails where the tracking pixel fired (image loaded)" },
                { icon: "📊", label: "Result", desc: "Expressed as a percentage — industry benchmark for cold email is 20–30%" },
              ].map((row) => (
                <div key={row.label} className="flex items-start gap-2">
                  <span className="text-sm flex-shrink-0">{row.icon}</span>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    <span className="font-bold text-slate-700 dark:text-slate-300">{row.label}: </span>
                    {row.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <NoteBlock
            noteType="info"
            note="Open rate tracking and improvement features — including A/B testing, Best Time to Send reports, and holiday calendar — are available on all 360airo plans."
          />
        </section>

        {/* How tracking works */}
        <section className="mb-10" id="how-tracking-works">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How Open Rate Tracking Works
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            Open rate tracking uses a small invisible pixel image embedded in
            your emails. When a prospect opens the email and their client
            loads the image, the open event is recorded. However, tracking
            is not always 100% accurate — understand the limitations before
            making decisions based on open rate data alone.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {trackingLimitations.map((lim) => (
              <div key={lim.label}
                className="flex items-start gap-3 p-3 rounded-xl
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                <span className="text-xl flex-shrink-0">{lim.icon}</span>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {lim.label}
                </p>
              </div>
            ))}
          </div>

          <NoteBlock
            noteType="warning"
            note="Apple Mail Privacy Protection (MPP) pre-loads all tracking pixels automatically — meaning every email sent to Apple Mail users will register as 'opened' regardless of whether the prospect actually read it. Treat open rate as a directional metric, not an absolute truth."
          />
        </section>

        {/* Common reasons for low open rates */}
        <section className="mb-10" id="low-open-rates">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Common Reasons for Low Open Rates
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            If your open rates fall below 20%, check each of these factors —
            most low open rate issues are caused by one or more of the
            following root causes.
          </p>

          <div className="space-y-2">
            {lowRateReasons.map((reason, i) => (
              <div key={reason.label}
                className={`flex items-start gap-4 px-4 py-3 rounded-xl border
                  border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-base
                  flex-shrink-0 bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300">
                  {reason.icon}
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                    {reason.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {reason.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* In-360airo strategies */}
        <section className="mb-10" id="strategies-360airo">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Strategies to Improve Open Rates in 360airo
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Use these built-in 360airo features to actively improve your
            open rates from within the platform.
          </p>

          <div className="space-y-4">
            {strategySections.map((section) => (
              <div key={section.id} id={section.id}
                className={`rounded-xl overflow-hidden border ${section.border}`}>
                {/* Section header */}
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${section.border} ${section.headerBg}`}>
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center text-xl
                    flex-shrink-0 ${section.bg}`}>
                    {section.icon}
                  </span>
                  <p className={`text-sm font-bold ${section.style}`}>{section.label}</p>
                </div>
                {/* Section body */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/30 space-y-3">
                  {section.items.map((item) => (
                    <div key={item.label}
                      className={`p-3 rounded-lg border ${section.border} ${section.bg}`}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-base">{item.icon}</span>
                        <p className={`text-xs font-bold ${section.style}`}>{item.label}</p>
                      </div>
                      <ul className="space-y-1 pl-1">
                        {item.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <span className={`flex-shrink-0 text-xs mt-0.5 font-bold ${section.style}`}>
                              →
                            </span>
                            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                              {b}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Subject line tips */}
        <section className="mb-10" id="subject-line-tips">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Craft Effective Subject Lines
          </h2>
          <div className="rounded-xl overflow-hidden border
            border-pink-200 dark:border-pink-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-pink-200 dark:border-pink-500/30
              bg-pink-50 dark:bg-pink-500/10">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300">
                ✍️
              </span>
              <p className="text-sm font-bold text-pink-700 dark:text-pink-300">
                5 subject line best practices
              </p>
            </div>
            <div className="divide-y divide-pink-100 dark:divide-pink-500/20">
              {subjectLineTips.map((tip, i) => (
                <div key={tip.label}
                  className={`flex items-start gap-4 px-5 py-3
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-pink-50/50 dark:bg-pink-500/5"}`}>
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center text-base
                    flex-shrink-0 mt-0.5
                    bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300">
                    {tip.icon}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                      {tip.label}
                    </p>
                    {tip.example && (
                      <p className="text-xs text-pink-600 dark:text-pink-400 font-mono">
                        {tip.example}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* General best practices */}
        <section className="mb-10" id="general-best-practices">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            General Best Practices
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Apply these general best practices consistently across all your
            360airo campaigns for a sustained improvement in open rates.
          </p>
          <div className="space-y-4">
            {generalBestPractices.map((bp) => (
              <div key={bp.label}
                className={`rounded-xl overflow-hidden border ${bp.border}`}>
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${bp.border} ${bp.bg}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-lg
                    flex-shrink-0 ${bp.bg}`}>
                    {bp.icon}
                  </span>
                  <p className={`text-xs font-bold ${bp.style}`}>{bp.label}</p>
                </div>
                <div className="px-5 py-3 bg-white dark:bg-slate-800/30 space-y-1">
                  {bp.bullets.map((b) => (
                    <div key={b} className="flex items-start gap-2">
                      <span className={`flex-shrink-0 text-xs mt-0.5 font-bold ${bp.style}`}>→</span>
                      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{b}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Plan availability */}
        <section className="mb-10" id="availability">
          <div className="flex items-center gap-4 p-5 rounded-xl
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-3xl flex-shrink-0">✅</span>
            <div>
              <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300 mb-1">
                Available on all 360airo plans
              </p>
              <p className="text-xs leading-relaxed text-emerald-600 dark:text-emerald-400">
                Open rate tracking and improvement features — including A/B
                testing, the Best Time to Send report, holiday calendar
                configuration, campaign soft-start, and unlimited follow-up
                sequences — are included in every 360airo plan at no
                additional cost.
              </p>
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
                  hover:border-emerald-400/30 dark:hover:border-emerald-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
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
            href="/docs/campaigns/cold-email-best-practices"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Best Practices for Cold Emailing
          </Link>
          <Link
            href="/docs/campaigns/bounce-rate-cheat-sheet"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Bounce Rate Cheat Sheet <ChevronRight className="w-4 h-4" />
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
            { href: "#what-is-open-rate",       label: "📈 What Is Open Rate" },
            { href: "#how-tracking-works",       label: "👁️ How Tracking Works" },
            { href: "#low-open-rates",           label: "⚠️ Low Open Rate Causes" },
            { href: "#strategies-360airo",       label: "🛠️ Strategies in 360airo" },
            { href: "#subject-line-tips",        label: "✍️ Subject Line Tips" },
            { href: "#general-best-practices",   label: "✅ General Best Practices" },
            { href: "#availability",             label: "🎁 Plan Availability" },
            { href: "#related",                  label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-emerald-600 dark:hover:text-emerald-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 6 strategies quick-nav */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            6 In-App Strategies
          </p>
          <div className="space-y-1.5">
            {strategySections.map((s) => (
              <a key={s.id} href={`#${s.id}`}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${s.border} ${s.bg}`}>
                <span className="text-base flex-shrink-0">{s.icon}</span>
                <span className={`text-xs font-bold line-clamp-1 ${s.style}`}>{s.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* 9 low rate causes quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            9 Low Rate Causes
          </p>
          <div className="space-y-1">
            {lowRateReasons.map((r) => (
              <a key={r.label} href="#low-open-rates"
                className="flex items-center gap-2 py-0.5 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-red-600 dark:hover:text-red-400">
                <span>{r.icon}</span>
                <span className="line-clamp-1">{r.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">📈</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              Industry benchmark for cold email open rate is 20–30% —
              stay above 20% to avoid 360airo campaign review.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Apple MPP pre-loads pixels — open rate is a directional
              metric, not an exact count of real opens.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">🧪</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              A/B test up to 5 subject line variants per campaign —
              the fastest way to improve open rates in 360airo.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}