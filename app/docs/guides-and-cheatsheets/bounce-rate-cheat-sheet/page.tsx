import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type BounceType = {
  id: "soft" | "hard";
  icon: string;
  label: string;
  sublabel: string;
  desc: string;
  reasons: string[];
  border: string;
  bg: string;
  headerBg: string;
  style: string;
  badge: string;
};

type StrategySection = {
  id: string;
  icon: string;
  label: string;
  border: string;
  bg: string;
  headerBg: string;
  style: string;
  items: StrategyItem[];
};

type StrategyItem = {
  icon: string;
  label: string;
  bullets: string[];
};

type GeneralPractice = {
  icon: string;
  label: string;
  bullets: string[];
  border: string;
  bg: string;
  style: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const bounceTypes: BounceType[] = [
  {
    id: "soft",
    icon: "🟡",
    label: "Soft Bounce",
    sublabel: "Temporary delivery failures — may succeed on retry",
    desc: "Soft bounces are temporary failures where delivery was not possible at the time of sending but may succeed if retried. 360airo will automatically retry soft-bounced emails before marking them as failed.",
    reasons: [
      "Full inbox or mail server capacity reached",
      "Recipient's server temporarily down or overloaded",
      "Email size too large for the recipient's server",
      "Server temporarily blocking due to poor sender reputation",
      "Sender's server being blacklisted temporarily",
      "Recipient is using an auto-responder",
    ],
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
  },
  {
    id: "hard",
    icon: "🔴",
    label: "Hard Bounce",
    sublabel: "Permanent delivery failures — will not succeed on retry",
    desc: "Hard bounces are permanent failures where the email cannot be delivered under any circumstances. These addresses must be removed from your lists immediately — continuing to send to them will damage your sender reputation.",
    reasons: [
      "Incorrect or non-existent email address",
      "Failed email validation before sending",
      "Suspended or deactivated email account",
      "Email address blocked by the recipient or their provider",
      "Organisation blocking all external emails",
      "Recipient's domain policy filtering your emails",
      "Mail server for the domain does not exist",
    ],
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    headerBg: "bg-red-50 dark:bg-red-500/10",
    style: "text-red-700 dark:text-red-300",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
  },
];

const strategySections: StrategySection[] = [
  {
    id: "spf-dkim",
    icon: "🔐",
    label: "Check SPF and DKIM Status",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
    items: [
      {
        icon: "🧪",
        label: "Run spam test reports regularly",
        bullets: [
          "Use 360airo's built-in spam test tool to check your authentication setup before every campaign",
          "Set up SPF records correctly for all Office365 sending accounts",
          "Configure SPF, DKIM, and DMARC for all Google Workspace sending accounts",
          "Verify your records using MXToolbox after any DNS changes",
        ],
      },
    ],
  },
  {
    id: "content",
    icon: "✍️",
    label: "Optimise Campaign Content",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
    items: [
      {
        icon: "📝",
        label: "Write clean, relevant, professional content",
        bullets: [
          "Avoid spam-trigger keywords in subject lines and email body — e.g. 'free', 'guaranteed', 'act now'",
          "Keep content relevant, concise, and professional for your target audience",
          "Use proper plain-text formatting — avoid heavy HTML, large images, or multiple links in first emails",
        ],
      },
    ],
  },
  {
    id: "volume",
    icon: "📊",
    label: "Control Sending Volume",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
    items: [
      {
        icon: "📬",
        label: "Stay within safe daily sending limits",
        bullets: [
          "Send a maximum of 50 emails per day per email address to protect sender reputation",
          "Maintain time gaps between consecutive emails — do not batch-send large volumes in a short window",
          "Use 360airo's campaign soft-start feature for all new campaigns to ramp volume up gradually",
        ],
      },
    ],
  },
  {
    id: "validation",
    icon: "✅",
    label: "Use Email Validation",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    headerBg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
    items: [
      {
        icon: "🔍",
        label: "Validate every email address before sending",
        bullets: [
          "Enable automatic email validation in 360airo before launching any campaign",
          "Never force-send to email addresses that have been flagged or blocked by the validation check",
          "Remove all invalid emails from your prospect lists immediately after validation",
          "Use 360airo's built-in validation or integrate with NeverBounce / ZeroBounce for additional verification",
        ],
      },
    ],
  },
];

const generalPractices: GeneralPractice[] = [
  {
    icon: "🧹",
    label: "Clean your email lists",
    bullets: [
      "Remove inactive prospects and all hard-bounced addresses from your lists regularly",
      "Eliminate all email addresses from domains with consistently high bounce rates",
      "Keep your prospect lists active, verified, and healthy before every campaign send",
    ],
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
  },
  {
    icon: "🎯",
    label: "Use proper segmentation",
    bullets: [
      "Send relevant, targeted content to the right audience segments — relevance reduces spam complaints",
      "Avoid sending irrelevant offers to the wrong prospects regardless of list size",
      "Target specific roles with tailored messages that match their industry and pain points",
    ],
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "✅",
    label: "Implement double opt-in",
    bullets: [
      "Use double opt-in for all inbound leads to prevent invalid email addresses entering your lists",
      "Ensure recipients have actively confirmed they want to receive your emails before adding them",
      "Double opt-in significantly reduces both spam complaints and hard bounce rates",
    ],
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
  {
    icon: "🌐",
    label: "Use verified business domains",
    bullets: [
      "Always send from company-owned, properly authenticated email domains",
      "Avoid free email service providers (Gmail.com, Outlook.com, Yahoo.com) for cold outreach",
      "A consistent, verified business domain builds long-term sender reputation with ISPs",
    ],
    border: "border-cyan-200 dark:border-cyan-500/30",
    bg: "bg-cyan-50 dark:bg-cyan-500/10",
    style: "text-cyan-700 dark:text-cyan-300",
  },
  {
    icon: "💬",
    label: "Create engaging content",
    bullets: [
      "Send regular, genuinely valuable emails — not just promotional or sales-heavy messages",
      "Avoid overly promotional, spammy, or aggressive language throughout your campaigns",
      "Optimise image sizes and keep formatting lightweight — heavy HTML emails trigger filters",
    ],
    border: "border-pink-200 dark:border-pink-500/30",
    bg: "bg-pink-50 dark:bg-pink-500/10",
    style: "text-pink-700 dark:text-pink-300",
  },
  {
    icon: "📈",
    label: "Monitor sender reputation",
    bullets: [
      "Regularly track your sending domain's reputation score using tools like Google Postmaster Tools",
      "Address any deliverability warnings or flags immediately — do not wait for suspension",
      "Never purchase email lists — purchased lists are a primary driver of high bounce rates and blacklisting",
    ],
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Open Rate Cheat Sheet",            href: "/docs/campaigns/open-rate-cheat-sheet" },
  { label: "Reply Rate Cheat Sheet",           href: "/docs/campaigns/reply-rate-cheat-sheet" },
  { label: "Best Practices for Cold Emailing", href: "/docs/campaigns/cold-email-best-practices" },
  { label: "Suspended Campaigns",              href: "/docs/campaigns/suspended-campaigns" },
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

export default function BounceRateCheatSheetPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Bounce Rate Cheat Sheet</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-red-100 to-amber-200
            dark:from-red-900/40 dark:to-amber-800/40 text-2xl">
            📉
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Bounce Rate Cheat Sheet
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn what email bounces are, why they happen, and how to reduce
          your bounce rate in 360airo using email validation, proper
          authentication, and list hygiene best practices.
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
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10
            text-red-700 dark:text-red-300 text-xs font-bold">
            📉 2 bounce types · 4 in-app strategies · 6 best practices
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is email bounce */}
        <section className="mb-10" id="what-is-bounce">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Is Email Bounce?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            An email bounce is an error message returned when your cold email
            fails to deliver. Your email server — or the recipient's mail
            server — sends a Non-Delivery Report (NDR) explaining why the
            email could not be delivered. In 360airo, you can view all bounced
            emails and their NDR reasons directly from your campaign reports.
          </p>

          {/* Bounce rate formula card */}
          <div className="flex flex-col sm:flex-row items-center gap-4 p-5 rounded-xl mb-5
            border border-red-200 dark:border-red-500/30
            bg-gradient-to-r from-red-50 to-amber-50
            dark:from-red-500/10 dark:to-amber-500/10">
            <div className="flex-shrink-0 flex flex-col items-center gap-1
              px-5 py-3 rounded-xl
              bg-white dark:bg-slate-800/60
              border border-red-200 dark:border-red-500/30 shadow-sm">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Bounce Rate Formula</p>
              <p className="text-lg font-extrabold text-red-700 dark:text-red-300 font-mono">
                (Bounces ÷ Sent) × 100
              </p>
            </div>
            <div className="flex-1 space-y-1.5">
              {[
                { icon: "📤", label: "Sent",    desc: "Total emails successfully dispatched from your sending accounts" },
                { icon: "↩️", label: "Bounces", desc: "Emails that returned a Non-Delivery Report (NDR) from any server" },
                { icon: "🎯", label: "Target",  desc: "Keep bounce rate below 2% — above 5% will seriously damage sender reputation" },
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
            noteType="warning"
            note="A bounce rate above 5% is a critical signal — ISPs will begin routing all your emails to spam. Address high bounce rates immediately by cleaning your list and validating emails before sending."
          />
        </section>

        {/* Bounce types */}
        <section className="mb-10" id="bounce-types">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Types of Email Bounces
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Understanding the difference between soft and hard bounces is
            critical — they require completely different responses and have
            different impacts on your sender reputation.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
            {bounceTypes.map((type) => (
              <div key={type.id}
                className={`rounded-xl overflow-hidden border ${type.border}`}>
                {/* Type header */}
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${type.border} ${type.headerBg}`}>
                  <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                    text-2xl flex-shrink-0 ${type.badge}`}>
                    {type.icon}
                  </span>
                  <div>
                    <p className={`text-sm font-bold ${type.style}`}>{type.label}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-tight">
                      {type.sublabel}
                    </p>
                  </div>
                </div>
                {/* Type body */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/30 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {type.desc}
                  </p>
                  <div className="space-y-1">
                    {type.reasons.map((r) => (
                      <div key={r} className="flex items-start gap-2">
                        <span className={`flex-shrink-0 text-xs mt-0.5 font-bold ${type.style}`}>
                          →
                        </span>
                        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                          {r}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Soft vs Hard comparison table */}
          <div className="rounded-xl overflow-hidden border
            border-slate-200 dark:border-slate-700/60 mb-5">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <p className="text-xs font-bold text-slate-600 dark:text-slate-400">
                📊 Soft vs Hard Bounce — key differences
              </p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700/40">
              {[
                { aspect: "Delivery failure type", soft: "Temporary", hard: "Permanent",  softStyle: "text-amber-600 dark:text-amber-400", hardStyle: "text-red-600 dark:text-red-400" },
                { aspect: "Auto-retry by 360airo", soft: "✅ Yes",    hard: "❌ No",      softStyle: "text-emerald-600 dark:text-emerald-400", hardStyle: "text-red-600 dark:text-red-400" },
                { aspect: "Remove from list",      soft: "After repeated failures", hard: "Immediately", softStyle: "text-amber-600 dark:text-amber-400", hardStyle: "text-red-600 dark:text-red-400" },
                { aspect: "Reputation impact",     soft: "Low if occasional", hard: "High — remove immediately", softStyle: "text-emerald-600 dark:text-emerald-400", hardStyle: "text-red-600 dark:text-red-400" },
              ].map((row, i) => (
                <div key={row.aspect}
                  className={`grid grid-cols-3 gap-2 px-5 py-3
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {row.aspect}
                  </p>
                  <p className={`text-xs font-bold ${row.softStyle}`}>{row.soft}</p>
                  <p className={`text-xs font-bold ${row.hardStyle}`}>{row.hard}</p>
                </div>
              ))}
            </div>
          </div>

          <NoteBlock
            noteType="info"
            note="In 360airo, navigate to your campaign reports to view all bounced emails and their specific NDR reason codes. Filter by bounce type to identify whether you have a soft or hard bounce pattern to address."
          />
        </section>

        {/* In-360airo strategies */}
        <section className="mb-10" id="strategies-360airo">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Strategies to Reduce Bounce Rates in 360airo
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Use these built-in 360airo features to actively reduce bounce
            rates from within the platform before and during your campaigns.
          </p>

          <div className="space-y-4">
            {strategySections.map((section) => (
              <div key={section.id} id={section.id}
                className={`rounded-xl overflow-hidden border ${section.border}`}>
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${section.border} ${section.headerBg}`}>
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center text-xl
                    flex-shrink-0 ${section.bg}`}>
                    {section.icon}
                  </span>
                  <p className={`text-sm font-bold ${section.style}`}>{section.label}</p>
                </div>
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

        {/* General best practices */}
        <section className="mb-10" id="general-best-practices">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            General Best Practices
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Apply these general practices consistently across all your 360airo
            accounts to maintain a low bounce rate and strong sender
            reputation over the long term.
          </p>
          <div className="space-y-4">
            {generalPractices.map((bp) => (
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

        {/* Support CTA */}
        <section className="mb-10" id="support">
          <div className="flex items-center gap-4 p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-3xl flex-shrink-0">💬</span>
            <div className="flex-1">
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300 mb-1">
                Experiencing high bounce rates?
              </p>
              <p className="text-xs leading-relaxed text-blue-600 dark:text-blue-400 mb-3">
                If your bounce rates remain high after applying the strategies
                above, reach out to the 360airo support team. We can help
                diagnose authentication issues, list quality problems, and
                infrastructure configuration.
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
                  hover:border-red-400/30 dark:hover:border-red-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-red-600 dark:group-hover:text-red-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-red-600 dark:group-hover:text-red-400" />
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
            href="/docs/campaigns/open-rate-cheat-sheet"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Open Rate Cheat Sheet
          </Link>
          <Link
            href="/docs/campaigns/reply-rate-cheat-sheet"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Reply Rate Cheat Sheet <ChevronRight className="w-4 h-4" />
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
            { href: "#what-is-bounce",         label: "📉 What Is Email Bounce" },
            { href: "#bounce-types",           label: "🟡 Bounce Types" },
            { href: "#strategies-360airo",     label: "🛠️ Strategies in 360airo" },
            { href: "#general-best-practices", label: "✅ General Best Practices" },
            { href: "#support",                label: "💬 Support" },
            { href: "#related",                label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-red-600 dark:hover:text-red-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Bounce types quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Bounce Types
          </p>
          <div className="space-y-2">
            {[
              { icon: "🟡", label: "Soft Bounce", sub: "Temporary — auto-retry", style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "🔴", label: "Hard Bounce", sub: "Permanent — remove now", style: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-500/30" },
            ].map((t) => (
              <a key={t.label} href="#bounce-types"
                className={`flex items-center gap-2 px-2 py-2 rounded-lg border
                  transition-all hover:shadow-sm ${t.style}`}>
                <span className="text-base flex-shrink-0">{t.icon}</span>
                <div>
                  <p className="text-xs font-bold leading-none">{t.label}</p>
                  <p className="text-xs opacity-70 mt-0.5">{t.sub}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* 4 in-app strategies quick-nav */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            4 In-App Strategies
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

        {/* Bounce rate threshold tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Bounce Rate Thresholds
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "✅", label: "Healthy",  value: "< 2%",  style: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30" },
              { icon: "⚠️", label: "Warning",  value: "2–5%",  style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "🚫", label: "Critical", value: "> 5%",  style: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-500/30" },
            ].map((t) => (
              <div key={t.label}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border ${t.style}`}>
                <span className="text-base">{t.icon}</span>
                <span className="text-xs font-bold flex-1">{t.label}</span>
                <span className="text-xs font-mono font-bold opacity-80">{t.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <span className="text-sm flex-shrink-0">🔴</span>
            <p className="text-xs leading-relaxed text-red-700 dark:text-red-300">
              Remove hard-bounced addresses immediately — every
              hard bounce further damages your sender reputation.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">✅</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              Use 360airo's built-in email validation before every
              campaign to catch invalid addresses in advance.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">🚫</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Never purchase email lists — they are the primary
              driver of high bounce rates and blacklisting.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}