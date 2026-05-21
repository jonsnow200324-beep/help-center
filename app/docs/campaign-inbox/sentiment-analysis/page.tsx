import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type SentimentTag = {
  icon: string;
  label: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type SentimentBenefit = {
  icon: string;
  title: string;
  desc: string;
  example: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const sentimentTags: SentimentTag[] = [
  {
    icon: "😊",
    label: "Positive",
    desc: "The prospect has responded favourably — expressing interest, asking to learn more, or requesting a call or demo. These replies should be your highest follow-up priority.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    accentText: "text-green-700 dark:text-green-300",
  },
  {
    icon: "🚧",
    label: "Objection",
    desc: "The prospect has raised a concern — such as pricing, timing, or fit. These replies are opportunities to address objections and re-engage the prospect with targeted messaging.",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    accentText: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "🔁",
    label: "Referral",
    desc: "The prospect has referred you to another contact at their company or elsewhere. Tag these replies as Referral so you can follow up with the referred contact promptly.",
    badge: "bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300",
    border: "border-sky-200 dark:border-sky-500/30",
    bg: "bg-sky-50 dark:bg-sky-500/10",
    accentText: "text-sky-700 dark:text-sky-300",
  },
  {
    icon: "🚫",
    label: "Do Not Contact",
    desc: "The prospect has asked to be removed from your outreach or opted out. Tag these as Do Not Contact to pause all campaigns for that prospect and stay compliant.",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    accentText: "text-red-700 dark:text-red-300",
  },
  {
    icon: "📋",
    label: "Other",
    desc: "The reply doesn't clearly fit any of the above categories — such as an out-of-office auto-reply, a general enquiry, or an ambiguous response that needs manual review.",
    badge: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300",
    border: "border-slate-200 dark:border-slate-700/60",
    bg: "bg-slate-50 dark:bg-slate-800/40",
    accentText: "text-slate-600 dark:text-slate-400",
  },
];

const sentimentSteps = [
  {
    num: 1,
    icon: "📥",
    title: "Navigate to the Inbox tab",
    desc: "From your 360airo dashboard, click Shared Inbox in the left sidebar to open the unified campaign inbox.",
    path: ["Shared Inbox"],
  },
  {
    num: 2,
    icon: "✉️",
    title: "Select the email conversation to tag",
    desc: "Find the prospect reply you want to tag and click on it to open the full conversation thread.",
  },
  {
    num: 3,
    icon: "💬",
    title: "Click 'Choose Reply Sentiment'",
    desc: "In the conversation panel, click the Choose Reply Sentiment tab or button to open the sentiment selector.",
  },
  {
    num: 4,
    icon: "🎯",
    title: "Assign the sentiment",
    desc: "Select the sentiment that best reflects the nature of the reply — Positive, Objection, Referral, Do Not Contact, or Other.",
  },
  {
    num: 5,
    icon: "✅",
    title: "Sentiment populates beside the reply",
    desc: "Once selected, the sentiment label will appear directly beside the prospect's response in the inbox — making it instantly visible to your whole team.",
  },
];

const sentimentBenefits: SentimentBenefit[] = [
  {
    icon: "📈",
    title: "Improved Campaign Effectiveness",
    desc: "By analysing the sentiment of the replies you receive, you can quickly identify what is and isn't working in your campaigns.",
    example: "You run a campaign and receive 100 replies. Using Reply Sentiment, you find 70 are positive, 10 are negative, and 20 are neutral — a 70% positive rate. Your conversion rate rises to 10%, compared to your typical 5%. Tracking these metrics over time reveals the direct correlation between positive sentiment and campaign performance.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    accentText: "text-green-700 dark:text-green-300",
  },
  {
    icon: "🔍",
    title: "Identify Customer Pain Points",
    desc: "Understanding the pain points of your prospects is key to developing effective messaging. Sentiment analysis surfaces these patterns automatically.",
    example: "You receive 100 replies and find 40 are objections — with most related to pricing. This tells you pricing is a key pain point. By adjusting your pricing narrative, you see an increase in positive replies and a higher conversion rate over the following campaigns.",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    accentText: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "🎯",
    title: "Refine Sales Outreach",
    desc: "Reply Sentiment provides valuable insights into what messaging resonates with your prospects — so you can double down on what works.",
    example: "You receive 100 replies and find 30 are positive — with most of the positive replies related to a particular product feature. By focusing your messaging on that feature across future campaigns, you see a sustained increase in positive replies and conversion rates.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    accentText: "text-violet-700 dark:text-violet-300",
  },
  {
    icon: "⚡",
    title: "Streamline Follow-Up",
    desc: "By analysing the sentiment of your replies, you can immediately identify which prospects need follow-up and prioritise your outreach accordingly.",
    example: "A negative reply signals an objection to address — you respond with targeted messaging to re-engage. A positive reply triggers a follow-up call or meeting to move the prospect further down the funnel. Sentiment-driven prioritisation increases your team's efficiency and overall conversion rate.",
    badge: "bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300",
    border: "border-sky-200 dark:border-sky-500/30",
    bg: "bg-sky-50 dark:bg-sky-500/10",
    accentText: "text-sky-700 dark:text-sky-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Campaign Inbox",           href: "/docs/campaigns/inbox" },
  { label: "Task Creation from Inbox", href: "/docs/campaigns/task-creation-inbox" },
  { label: "Assign Tags to Prospects", href: "/docs/prospects/tags" },
  { label: "Prospect History / Timeline", href: "/docs/prospects/history-timeline" },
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

function PathBadges({ path }: { path: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              i === arr.length - 1
                ? "bg-purple-200 dark:bg-purple-500/30 text-purple-800 dark:text-purple-200 font-bold"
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

export default function SentimentAnalysisPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Sentiment Analysis</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-purple-100 to-violet-200
            dark:from-purple-900/40 dark:to-violet-800/40 text-2xl">
            💬
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Sentiment Analysis
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Analyse prospect reply sentiment in 360airo cold email campaigns. Tag responses
          as Positive, Objection, Referral, Do Not Contact, or Other to understand your
          outreach effectiveness and sharpen your messaging strategy.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What it does */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Does Sentiment Analysis Do?
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            The AI Sentiment Analysis Agent in 360airo is designed to help you analyse the
            sentiment of replies received from your prospects. With this feature, you can
            tag and identify the nature of every reply — classified as Positive, Objection,
            Referral, Do Not Contact, or Other. Understanding reply sentiment is invaluable
            for evaluating the effectiveness of your outreach efforts and improving your
            messaging to achieve better results over time.
          </p>

          {/* 5 sentiment tag overview */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60 mb-5">
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                💬 5 sentiment categories in 360airo
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/60">
              {sentimentTags.map((tag) => (
                <div key={tag.label}
                  className="flex items-center gap-3 px-5 py-3 bg-white dark:bg-slate-800/40">
                  <span className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center
                    justify-center text-lg ${tag.badge}`}>
                    {tag.icon}
                  </span>
                  <div className="flex-1">
                    <span className={`text-xs font-bold ${tag.accentText}`}>{tag.label}</span>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed line-clamp-1">
                      {tag.desc}
                    </p>
                  </div>
                  <span className={`flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-medium
                    border ${tag.border} ${tag.badge}`}>
                    {tag.icon}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <NoteBlock
            note="Sentiment tags are visible to your entire team inside the 360airo Shared Inbox — giving every team member instant context on each prospect reply without reading the full thread."
            noteType="info"
          />
        </section>

        {/* Sentiment tag details */}
        <section className="mb-10" id="sentiment-tags">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Sentiment Categories
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo classifies every prospect reply into one of five sentiment categories.
            Here is a full breakdown of each category and when to use it.
          </p>

          <div className="space-y-3">
            {sentimentTags.map((tag) => (
              <div
                key={tag.label}
                className={`rounded-xl overflow-hidden border ${tag.border}`}
              >
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${tag.border} ${tag.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${tag.badge}`}>
                    {tag.icon}
                  </span>
                  <p className={`text-sm font-bold ${tag.accentText}`}>{tag.label}</p>
                </div>
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {tag.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How to manually assign */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Manually Assign a Reply Sentiment
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these 5 steps to manually tag a reply with a sentiment directly from the
            360airo Shared Inbox.
          </p>

          {/* Navigation path */}
          <div className="flex items-start gap-3 p-4 rounded-xl mb-6
            border border-purple-200 dark:border-purple-500/30
            bg-purple-50 dark:bg-purple-500/10">
            <span className="text-lg flex-shrink-0">🗂️</span>
            <div>
              <p className="text-xs font-bold text-purple-700 dark:text-purple-300 mb-1.5">
                Navigation path
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  "Shared Inbox",
                  "Open Conversation",
                  "Choose Reply Sentiment",
                  "Select & Save ✓",
                ].map((seg, i, arr) => (
                  <span key={seg} className="flex items-center gap-1.5">
                    <code
                      className={`text-xs font-mono px-2 py-0.5 rounded ${
                        i === arr.length - 1
                          ? "bg-purple-200 dark:bg-purple-500/30 text-purple-800 dark:text-purple-200 font-bold"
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

          {/* Step cards */}
          <div className="space-y-4">
            {sentimentSteps.map((step, i) => (
              <div
                key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div
                  className={`flex items-start gap-4 px-5 py-4
                    border-b border-slate-200 dark:border-slate-700/60
                    ${i % 2 === 0
                      ? "bg-slate-100 dark:bg-slate-800/60"
                      : "bg-white dark:bg-slate-800/40"}`}
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold mt-0.5
                    bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                    {step.num}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{step.icon}</span>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                        {step.title}
                      </p>
                    </div>
                    {step.path && <PathBadges path={step.path} />}
                  </div>
                </div>
                <div
                  className={`px-5 py-4
                    ${i % 2 === 0
                      ? "bg-white dark:bg-slate-800/30"
                      : "bg-slate-50 dark:bg-slate-800/20"}`}
                >
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <NoteBlock
              note="Once a sentiment is assigned, it appears as a coloured label directly beside the prospect's reply in the inbox — visible at a glance to every team member without opening the conversation."
              noteType="success"
            />
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-10" id="benefits">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Benefits of Using Sentiment Analysis
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Sentiment tagging transforms raw reply data into actionable intelligence.
            Here is how 360airo's Reply Sentiment feature directly improves your
            cold email campaign performance.
          </p>

          <div className="space-y-5">
            {sentimentBenefits.map((benefit) => (
              <div
                key={benefit.title}
                className={`rounded-xl overflow-hidden border ${benefit.border}`}
              >
                {/* Benefit header */}
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${benefit.border} ${benefit.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${benefit.badge}`}>
                    {benefit.icon}
                  </span>
                  <p className={`text-sm font-bold ${benefit.accentText}`}>
                    {benefit.title}
                  </p>
                </div>
                {/* Benefit body */}
                <div className="px-5 py-4 space-y-3 bg-white dark:bg-slate-800/40">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {benefit.desc}
                  </p>
                  {/* Example block */}
                  <div className={`flex items-start gap-2 p-3 rounded-lg border
                    ${benefit.border} ${benefit.bg}`}>
                    <span className="text-sm flex-shrink-0">📌</span>
                    <div>
                      <p className={`text-xs font-bold mb-1 ${benefit.accentText}`}>
                        Example
                      </p>
                      <p className={`text-xs leading-relaxed ${benefit.accentText} opacity-90`}>
                        {benefit.example}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How sentiment improves over time */}
        <section className="mb-10" id="over-time">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Track Sentiment Over Time
          </h2>
          <div className="rounded-xl overflow-hidden border border-purple-200 dark:border-purple-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-purple-200 dark:border-purple-500/30
              bg-purple-50 dark:bg-purple-500/10">
              <span className="text-xl">📊</span>
              <p className="text-sm font-bold text-purple-700 dark:text-purple-300">
                Use sentiment data to improve future campaigns
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Sentiment tags in 360airo are not just for individual reply management —
                they are a long-term data asset. By consistently tagging replies across all
                your campaigns, you build a rich picture of how your messaging performs with
                different audiences, industries, and offer types over time.
              </p>
              <div className="space-y-2">
                {[
                  { icon: "📈", text: "Track the ratio of positive to objection replies across campaigns to measure messaging quality" },
                  { icon: "🔍", text: "Identify recurring objection themes and update your email copy or offer to address them" },
                  { icon: "🔁", text: "Spot referral patterns to understand which prospects are most likely to refer new contacts" },
                  { icon: "🚫", text: "Monitor Do Not Contact rates to ensure your targeting remains relevant and compliant" },
                  { icon: "⚡", text: "Filter the inbox by sentiment to run daily triage in seconds — even at high reply volumes" },
                ].map((item) => (
                  <div key={item.text} className="flex items-start gap-3 text-xs
                    leading-relaxed text-slate-600 dark:text-slate-400">
                    <span className="flex-shrink-0 text-base -mt-0.5">{item.icon}</span>
                    {item.text}
                  </div>
                ))}
              </div>
              <NoteBlock
                note="The more consistently your team tags replies, the more accurate your sentiment data becomes — making 360airo's campaign insights progressively more useful over time."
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
                icon: "📥",
                title: "Campaign Inbox",
                desc: "Manage all prospect replies from every campaign in one unified inbox — the home of sentiment tagging, AI replies, and multi-mailbox communication",
                href: "/docs/campaigns/inbox",
                badge: "bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300",
                border: "border-sky-200 dark:border-sky-500/30",
                bg: "bg-sky-50 dark:bg-sky-500/10",
                chevron: "text-sky-400 dark:text-sky-500",
              },
              {
                icon: "✅",
                title: "Task Creation from Inbox",
                desc: "Create follow-up tasks directly from a prospect's reply in the inbox — keep your team's actions organised alongside the conversation",
                href: "/docs/campaigns/task-creation-inbox",
                badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
                border: "border-purple-200 dark:border-purple-500/30",
                bg: "bg-purple-50 dark:bg-purple-500/10",
                chevron: "text-purple-400 dark:text-purple-500",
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
            href="/docs/campaigns/inbox"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Campaign Inbox
          </Link>
          <Link
            href="/docs/campaigns/task-creation-inbox"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Task Creation from Inbox <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",        label: "💬 What Does It Do?" },
            { href: "#sentiment-tags",  label: "🏷️ Sentiment Categories (5)" },
            { href: "#steps",           label: "📋 Manual Assignment (5 steps)" },
            { href: "#benefits",        label: "📈 Benefits (4)" },
            { href: "#over-time",       label: "📊 Track Over Time" },
            { href: "#learn",           label: "📖 Learn About" },
            { href: "#related",         label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-purple-600 dark:hover:text-purple-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Sentiment categories quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Sentiment Tags
          </p>
          <div className="space-y-1.5">
            {sentimentTags.map((tag) => (
              <a
                key={tag.label}
                href="#sentiment-tags"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg
                  transition-colors border ${tag.border} ${tag.bg} hover:shadow-sm`}
              >
                <span className="text-base flex-shrink-0">{tag.icon}</span>
                <span className={`text-xs font-medium ${tag.accentText}`}>{tag.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Steps quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Steps
          </p>
          <div className="space-y-1.5">
            {sentimentSteps.map((step) => (
              <a
                key={step.num}
                href="#steps"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-purple-600 dark:hover:text-purple-400"
              >
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-bold
                  bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                  {step.num}
                </span>
                <span className="flex-shrink-0">{step.icon}</span>
                <span className="line-clamp-1 leading-snug">
                  {step.title.length > 24 ? step.title.slice(0, 24) + "…" : step.title}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Key note */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-purple-200 dark:border-purple-500/30
            bg-purple-50 dark:bg-purple-500/10">
            <span className="text-sm flex-shrink-0">💡</span>
            <p className="text-xs leading-relaxed text-purple-700 dark:text-purple-300">
              Consistent tagging builds better insights — the more replies you tag, the more useful your campaign data becomes.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}