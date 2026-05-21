import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type LowReplyReason = {
  icon: string;
  label: string;
  desc: string;
};

type InAppFeature = {
  id: string;
  icon: string;
  label: string;
  what: string;
  why: string;
  border: string;
  bg: string;
  headerBg: string;
  style: string;
};

type ExternalTip = {
  icon: string;
  label: string;
  desc: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const lowReplyReasons: LowReplyReason[] = [
  { icon: "⏰", label: "Poor time of sending",            desc: "Emails sent outside working hours or at low-activity times are buried before the prospect ever sees them." },
  { icon: "📣", label: "Over-promotion",                  desc: "Emails that read like sales pitches rather than genuine conversations are ignored or deleted immediately." },
  { icon: "📜", label: "Content too long",                desc: "Long emails overwhelm prospects — short, focused, clear messages consistently outperform lengthy ones." },
  { icon: "🔀", label: "Confusing or wrong CTAs",        desc: "Unclear, multiple, or aggressive calls-to-action confuse the reader and reduce the chance of a reply." },
  { icon: "🏷️", label: "No personalisation",             desc: "Generic, templated emails that feel mass-sent are the fastest way to kill reply rates — personalise every send." },
  { icon: "📰", label: "Not updated with outreach trends",desc: "Cold email best practices evolve — strategies that worked two years ago may actively hurt reply rates today." },
  { icon: "🔧", label: "No initial content test",        desc: "Sending without previewing how the email renders can result in broken formatting, missing merge tags, or garbled content." },
  { icon: "✍️", label: "No proofreading",                desc: "Grammatical errors and typos signal low effort and damage credibility — always proofread before launching." },
  { icon: "🔄", label: "No consistency in follow-ups",   desc: "One-off emails rarely generate replies — a consistent, well-timed follow-up sequence is essential for results." },
  { icon: "📉", label: "Low open rates",                 desc: "If your emails are not being opened, replies are impossible — fix open rates first before optimising reply rates." },
  { icon: "📤", label: "Bad email deliverability",       desc: "Emails routed to spam or promotions are never seen. Strong authentication, warmup, and list hygiene are prerequisites." },
];

const inAppFeatures: InAppFeature[] = [
  {
    id: "merge-tags",
    icon: "🏷️",
    label: "Personalisation with Merge Tags",
    what: "360airo's merge tags let you dynamically personalise every email with the recipient's name, company, job title, and any custom fields you add to your prospect records.",
    why: "Personalised emails feel human and relevant — dramatically increasing engagement and reply rates compared to generic, templated outreach.",
    border: "border-pink-200 dark:border-pink-500/30",
    bg: "bg-pink-50 dark:bg-pink-500/10",
    headerBg: "bg-pink-50 dark:bg-pink-500/10",
    style: "text-pink-700 dark:text-pink-300",
  },
  {
    id: "ab-testing",
    icon: "🧪",
    label: "A/B Testing for Optimised Content",
    what: "With A/B testing in 360airo, you can test multiple versions of subject lines, email body copy, and CTAs to find what resonates best with your audience.",
    why: "Optimising email elements based on real performance data ensures your messages are engaging — directly driving higher reply rates over time.",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
  {
    id: "multi-channel",
    icon: "🔗",
    label: "Multi-Channel Outreach",
    what: "360airo's multi-channel outreach feature lets you reach prospects across different touchpoints — including LinkedIn and phone — before your email lands in their inbox.",
    why: "Familiarity built through multiple channels before the email significantly increases the likelihood the prospect recognises your name and replies.",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    id: "smart-scheduling",
    icon: "⏰",
    label: "Smart Scheduling & Timezone-Based Sending",
    what: "Use 360airo's timezone-based sending to ensure emails are delivered at the most optimal local time for each individual recipient based on their timezone.",
    why: "Emails that arrive during a prospect's working hours are far less likely to be buried — maximising the chance they are read and replied to.",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    headerBg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
  },
  {
    id: "conversational-tone",
    icon: "💬",
    label: "Conversational Email Tone",
    what: "360airo encourages and supports a conversational tone in campaign emails — writing that sounds like a genuine human message rather than a cold sales pitch.",
    why: "Emails that feel like real conversations rather than templates are significantly more likely to trigger a response from recipients.",
    border: "border-cyan-200 dark:border-cyan-500/30",
    bg: "bg-cyan-50 dark:bg-cyan-500/10",
    headerBg: "bg-cyan-50 dark:bg-cyan-500/10",
    style: "text-cyan-700 dark:text-cyan-300",
  },
  {
    id: "response-tracking",
    icon: "📊",
    label: "Response Tracking & Engagement Insights",
    what: "360airo's response tracking lets you monitor how prospects engage with your emails — who opened, who clicked, and who replied — in your campaign analytics.",
    why: "By identifying your most engaged prospects, you can prioritise follow-ups and craft more targeted messages that drive even more responses.",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
  },
  {
    id: "inbox-rotation",
    icon: "🔁",
    label: "Inbox Rotation for Fresh Outreach",
    what: "360airo's inbox rotation feature distributes sends across multiple email addresses under the same domain — preventing any single account from being overused.",
    why: "Rotating inboxes prevents spam flagging from high-volume sending patterns, keeping your emails visible and increasing reply likelihood.",
    border: "border-orange-200 dark:border-orange-500/30",
    bg: "bg-orange-50 dark:bg-orange-500/10",
    headerBg: "bg-orange-50 dark:bg-orange-500/10",
    style: "text-orange-700 dark:text-orange-300",
  },
  {
    id: "email-warmup",
    icon: "🔥",
    label: "Email Warmup for New Domains",
    what: "360airo's email warmup feature gradually builds the reputation of new domains and email accounts before launching full cold outreach campaigns.",
    why: "A strong sender reputation leads to better inbox placement — which directly increases the number of prospects who see and reply to your emails.",
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    headerBg: "bg-red-50 dark:bg-red-500/10",
    style: "text-red-700 dark:text-red-300",
  },
  {
    id: "unsubscribe",
    icon: "🚫",
    label: "Unsubscribe & Opt-Out Management",
    what: "360airo automatically removes prospects who opt-out from your lists — keeping your campaign contact base clean and compliant.",
    why: "Fewer unsubscribes and spam complaints improve your sender reputation, increasing the chance your emails reach prospects who are likely to reply.",
    border: "border-slate-300 dark:border-slate-600",
    bg: "bg-slate-100 dark:bg-slate-800/40",
    headerBg: "bg-slate-100 dark:bg-slate-800/40",
    style: "text-slate-700 dark:text-slate-300",
  },
  {
    id: "ai-sequences",
    icon: "🤖",
    label: "AI-Powered Email Sequences",
    what: "360airo's AI sequence generator uses machine learning to craft optimised email sequences based on patterns most likely to drive engagement and replies.",
    why: "By analysing spam triggers and response behaviours, the AI helps you avoid common mistakes and build sequences that consistently generate more replies.",
    border: "border-indigo-200 dark:border-indigo-500/30",
    bg: "bg-indigo-50 dark:bg-indigo-500/10",
    headerBg: "bg-indigo-50 dark:bg-indigo-500/10",
    style: "text-indigo-700 dark:text-indigo-300",
  },
  {
    id: "holiday-calendar",
    icon: "🗓️",
    label: "Holiday Calendar — Avoid Sending on Holidays",
    what: "Configure 360airo's holiday calendar to automatically pause campaigns on public holidays and low-activity periods — preventing your emails from landing in crowded inboxes.",
    why: "Thoughtful scheduling ensures emails arrive when prospects are active and attentive — maximising engagement and the chance of a reply.",
    border: "border-teal-200 dark:border-teal-500/30",
    bg: "bg-teal-50 dark:bg-teal-500/10",
    headerBg: "bg-teal-50 dark:bg-teal-500/10",
    style: "text-teal-700 dark:text-teal-300",
  },
];

const externalTips: ExternalTip[] = [
  {
    icon: "✂️",
    label: "Keep email body short, crisp, and to the point",
    desc: "Engaging, concise emails consistently outperform long-form ones. Respect your prospect's time — make your value proposition clear in the first 2–3 sentences.",
  },
  {
    icon: "🎯",
    label: "Segment your prospect list properly",
    desc: "Sending the wrong message to the wrong person guarantees no reply. Imagine sending accounting software proposals to a Head of Content — proper segmentation is non-negotiable.",
  },
  {
    icon: "🎁",
    label: "Have a compelling, relevant offer",
    desc: "Your offer does not have to be a discount — it could be a free tool, resource, audit, or insight. Make it immediately relevant to the specific person you are emailing.",
  },
  {
    icon: "🎥",
    label: "Use personalised video",
    desc: "A short personalised video (15–30 seconds) recorded specifically for the prospect stands out dramatically in a crowded inbox and significantly boosts reply rates.",
  },
  {
    icon: "🤝",
    label: "Build soft trust via LinkedIn first",
    desc: "Connect with and engage your prospects on LinkedIn before the cold email lands. A recognised name in the sender field is far more likely to get a reply than a cold unknown.",
  },
  {
    icon: "❓",
    label: "End with an interactive question",
    desc: "Close every email with a specific, low-friction question that invites a response. E.g. 'Would you like to reduce your sales cycle? I'd love to hear your take on this.'",
  },
  {
    icon: "🏢",
    label: "Use a business email address",
    desc: "Always send from a professional, company-owned domain — never a free provider like Gmail.com or Outlook.com. A business address builds credibility and trust immediately.",
  },
  {
    icon: "✍️",
    label: "Include a professional email signature",
    desc: "A well-crafted email signature with your name, title, company, and website makes your email look professional, builds brand recognition, and increases reply confidence.",
  },
  {
    icon: "🔤",
    label: "Eliminate grammar mistakes and typos",
    desc: "Grammatical errors and typos signal low effort and immediately undermine credibility. Always proofread manually and use a grammar tool before launching any campaign.",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Bounce Rate Cheat Sheet",          href: "/docs/campaigns/bounce-rate-cheat-sheet" },
  { label: "Common Spam-Trigger Words",        href: "/docs/campaigns/common-spam-trigger-words" },
  { label: "Open Rate Cheat Sheet",            href: "/docs/campaigns/open-rate-cheat-sheet" },
  { label: "Best Practices for Cold Emailing", href: "/docs/campaigns/cold-email-best-practices" },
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

export default function ReplyRateCheatSheetPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Reply Rate Cheat Sheet</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-100 to-pink-200
            dark:from-indigo-900/40 dark:to-pink-800/40 text-2xl">
            💬
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Reply Rate Cheat Sheet
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Reply rate is the ratio of replies received to the total number of
          prospects contacted during a campaign. The higher your reply rate,
          the more effective your cold outreach. Use this cheat sheet to
          understand why reply rates drop and exactly how to increase them
          using 360airo's built-in features and external best practices.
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
            border border-indigo-200 dark:border-indigo-500/30
            bg-indigo-50 dark:bg-indigo-500/10
            text-indigo-700 dark:text-indigo-300 text-xs font-bold">
            💬 11 causes · 11 in-app features · 9 external tips
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is reply rate */}
        <section className="mb-10" id="what-is-reply-rate">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Is Reply Rate?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            A "reply" is any response received from a prospect during a
            campaign period. Reply rate is the percentage of contacted
            prospects who replied — making it the most direct measure of how
            well your cold email content, targeting, and personalisation are
            working.
          </p>

          {/* Reply rate formula card */}
          <div className="flex flex-col sm:flex-row items-center gap-4 p-5 rounded-xl mb-5
            border border-indigo-200 dark:border-indigo-500/30
            bg-gradient-to-r from-indigo-50 to-pink-50
            dark:from-indigo-500/10 dark:to-pink-500/10">
            <div className="flex-shrink-0 flex flex-col items-center gap-1
              px-5 py-3 rounded-xl
              bg-white dark:bg-slate-800/60
              border border-indigo-200 dark:border-indigo-500/30 shadow-sm">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Reply Rate Formula</p>
              <p className="text-lg font-extrabold text-indigo-700 dark:text-indigo-300 font-mono">
                (Replies ÷ Contacted) × 100
              </p>
            </div>
            <div className="flex-1 space-y-1.5">
              {[
                { icon: "📤", label: "Contacted", desc: "Total number of prospects who received your campaign emails" },
                { icon: "💬", label: "Replies",   desc: "Number of prospects who responded to any email in the sequence" },
                { icon: "🎯", label: "Target",    desc: "Above 20% is excellent — even 5–10% is strong for cold outreach at scale" },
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
            note="To drive better reply rates, first focus on improving your open rates. If your emails are not being opened, they cannot be replied to. Read the 360airo Open Rate Cheat Sheet and Best Practices to Avoid Spam before optimising for replies."
          />
        </section>

        {/* Reasons for low reply rates */}
        <section className="mb-10" id="low-reply-reasons">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Reasons for Low or Declining Reply Rates
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            While achieving a reply rate above 20% is challenging, it is
            critical to understand the root causes of low replies before
            trying to fix them. Check each factor below against your current
            campaigns.
          </p>

          <div className="space-y-2">
            {lowReplyReasons.map((reason, i) => (
              <div key={reason.label}
                className={`flex items-start gap-4 px-4 py-3 rounded-xl border
                  border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-base
                  flex-shrink-0 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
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

        {/* In-app features */}
        <section className="mb-10" id="in-app-features">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Increase Reply Rates Using 360airo Features
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo provides 11 built-in features specifically designed to
            improve reply rates — from personalisation and A/B testing to
            AI-powered sequences and smart scheduling.
          </p>

          <div className="space-y-4">
            {inAppFeatures.map((feature) => (
              <div key={feature.id} id={feature.id}
                className={`rounded-xl overflow-hidden border ${feature.border}`}>
                {/* Feature header */}
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${feature.border} ${feature.headerBg}`}>
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center text-xl
                    flex-shrink-0 ${feature.bg}`}>
                    {feature.icon}
                  </span>
                  <p className={`text-sm font-bold ${feature.style}`}>{feature.label}</p>
                </div>
                {/* Feature body */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/30 space-y-2">
                  <div className={`p-3 rounded-lg border ${feature.border} ${feature.bg}`}>
                    <p className={`text-xs font-bold mb-1 ${feature.style}`}>⚙️ What it does</p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {feature.what}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg border
                    border-slate-200 dark:border-slate-700/60
                    bg-slate-50 dark:bg-slate-800/40">
                    <p className="text-xs font-bold mb-1 text-slate-600 dark:text-slate-400">
                      📈 Why it improves reply rate
                    </p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {feature.why}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* External factors */}
        <section className="mb-10" id="external-tips">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            External Factors That Improve Reply Rates
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Beyond 360airo's platform features, these external best practices
            have a direct and proven impact on cold email reply rates.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {externalTips.map((tip) => (
              <div key={tip.label}
                className="flex items-start gap-3 p-4 rounded-xl
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                <span className="w-9 h-9 rounded-xl flex items-center justify-center
                  text-xl flex-shrink-0
                  bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                  {tip.icon}
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                    {tip.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {tip.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Example CTA question */}
          <div className="mt-4 flex items-start gap-3 p-4 rounded-xl
            border border-indigo-200 dark:border-indigo-500/30
            bg-indigo-50 dark:bg-indigo-500/10">
            <span className="text-2xl flex-shrink-0">💬</span>
            <div>
              <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-1">
                Example closing question
              </p>
              <p className="text-xs leading-relaxed text-indigo-600 dark:text-indigo-400 font-mono">
                "So do you want to reduce your sales cycle? I'd love to get
                your take on this — would a quick 10-min call make sense?"
              </p>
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
                Need help improving your reply rates?
              </p>
              <p className="text-xs leading-relaxed text-blue-600 dark:text-blue-400 mb-3">
                The 360airo support team can help you review your campaign
                setup, content strategy, and personalisation approach to
                identify what is holding back your reply rates.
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
                  hover:border-indigo-400/30 dark:hover:border-indigo-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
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
            href="/docs/campaigns/bounce-rate-cheat-sheet"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Bounce Rate Cheat Sheet
          </Link>
          <Link
            href="/docs/campaigns/common-spam-trigger-words"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Common Spam-Trigger Words <ChevronRight className="w-4 h-4" />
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
            { href: "#what-is-reply-rate",  label: "💬 What Is Reply Rate" },
            { href: "#low-reply-reasons",   label: "⚠️ 11 Low Rate Causes" },
            { href: "#in-app-features",     label: "🛠️ 11 In-App Features" },
            { href: "#external-tips",       label: "💡 9 External Tips" },
            { href: "#support",             label: "💬 Support" },
            { href: "#related",             label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-indigo-600 dark:hover:text-indigo-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 11 features quick-nav */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            11 In-App Features
          </p>
          <div className="space-y-1.5">
            {inAppFeatures.map((f) => (
              <a key={f.id} href={`#${f.id}`}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${f.border} ${f.bg}`}>
                <span className="text-base flex-shrink-0">{f.icon}</span>
                <span className={`text-xs font-bold line-clamp-1 ${f.style}`}>
                  {f.label.split(" ").slice(0, 3).join(" ")}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Reply rate targets */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Reply Rate Targets
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "🏆", label: "Excellent", value: "> 20%",  style: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30" },
              { icon: "✅", label: "Good",      value: "10–20%", style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "⚠️", label: "Average",   value: "5–10%",  style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "🚫", label: "Low",       value: "< 5%",   style: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-500/30" },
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
            border border-indigo-200 dark:border-indigo-500/30
            bg-indigo-50 dark:bg-indigo-500/10">
            <span className="text-sm flex-shrink-0">🏷️</span>
            <p className="text-xs leading-relaxed text-indigo-700 dark:text-indigo-300">
              Personalised emails using merge tags consistently
              outperform generic templates — use them in every send.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-pink-200 dark:border-pink-500/30
            bg-pink-50 dark:bg-pink-500/10">
            <span className="text-sm flex-shrink-0">🤝</span>
            <p className="text-xs leading-relaxed text-pink-700 dark:text-pink-300">
              Connect on LinkedIn before the cold email — a
              recognised name in the sender field gets far more replies.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">📉</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Fix open rates first — if emails are not opened,
              they can never be replied to.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}