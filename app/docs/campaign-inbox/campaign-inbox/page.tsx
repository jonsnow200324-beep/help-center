import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type InboxFeature = {
  icon: string;
  title: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type SentimentType = {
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

const inboxFeatures: InboxFeature[] = [
  {
    icon: "⚡",
    title: "Instant Set-up",
    desc: "Connect your email accounts to 360airo and your Campaign Inbox is ready to go — no additional setup required. All replies flow in automatically from the moment your accounts are connected.",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    accentText: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "🔔",
    title: "Never Miss a Reply",
    desc: "Stay on top of every prospect interaction. With the Campaign Inbox, every reply from every connected mailbox surfaces in one place — no lead slips through the cracks, even across 1,000+ inboxes.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    accentText: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "💬",
    title: "Reply Sentiments",
    desc: "Enhance your strategy with sentiment mapping. Tag each email with a sentiment — positive, neutral, or negative — and gain deep insights into your campaign's overall performance at a glance.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    accentText: "text-violet-700 dark:text-violet-300",
  },
  {
    icon: "🗂️",
    title: "Clear Segregation of Replies",
    desc: "Filter responses by sentiment for quick access to the feedback that matters most. Find that positive reply from three days ago in seconds — no scrolling through hundreds of threads.",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-500/30",
    bg: "bg-teal-50 dark:bg-teal-500/10",
    accentText: "text-teal-700 dark:text-teal-300",
  },
  {
    icon: "🤖",
    title: "AI Reply",
    desc: "Respond to prospects with ease using AI-generated replies. Save time and maintain a consistent, professional tone across every conversation — without writing every reply from scratch.",
    badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    border: "border-indigo-200 dark:border-indigo-500/30",
    bg: "bg-indigo-50 dark:bg-indigo-500/10",
    accentText: "text-indigo-700 dark:text-indigo-300",
  },
  {
    icon: "📤",
    title: "Reply from Any Mailbox",
    desc: "Reply from any connected mailbox directly within 360airo. Keep your conversations organised and professional, no matter which sending account you are using for a given campaign.",
    badge: "bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300",
    border: "border-sky-200 dark:border-sky-500/30",
    bg: "bg-sky-50 dark:bg-sky-500/10",
    accentText: "text-sky-700 dark:text-sky-300",
  },
];

const sentimentTypes: SentimentType[] = [
  {
    icon: "😊",
    label: "Positive",
    desc: "The prospect has expressed interest, asked a question, or responded favourably. These replies deserve immediate follow-up priority.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    accentText: "text-green-700 dark:text-green-300",
  },
  {
    icon: "😐",
    label: "Neutral",
    desc: "The prospect replied but without a strong positive or negative signal — such as requesting more information or asking to be contacted later.",
    badge: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300",
    border: "border-slate-200 dark:border-slate-700/60",
    bg: "bg-slate-50 dark:bg-slate-800/40",
    accentText: "text-slate-600 dark:text-slate-400",
  },
  {
    icon: "😞",
    label: "Negative",
    desc: "The prospect has declined, asked to be removed, or responded negatively. These replies should be actioned promptly to update the prospect's category.",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    accentText: "text-red-700 dark:text-red-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Assign Tags to Prospects",         href: "/docs/prospects/tags" },
  { label: "Sentiment Analysis",               href: "/docs/campaigns/reply-sentiment" },
  { label: "Prospect Actions: Reply Handling", href: "/docs/prospects/reply-handling" },
  { label: "Prospect History / Timeline",      href: "/docs/prospects/history-timeline" },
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

// ─── Page component ────────────────────────────────────────────────────────────

export default function CampaignInboxPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Campaign Inbox</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-sky-100 to-blue-200
            dark:from-sky-900/40 dark:to-blue-800/40 text-2xl">
            📥
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Campaign Inbox
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Manage all prospect replies in one central inbox with 360airo's combined Campaign
          Inbox. Never miss a lead with streamlined communication tools, sentiment tagging,
          and AI-powered replies — all in one place.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Hero intro */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Your Central Hub for Every Prospect Reply
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            360airo's combined Campaign Inbox is your ultimate tool for seamless and efficient
            lead management. Say goodbye to missed opportunities and hello to streamlined
            communication. Whether you have 10 or 1,000 connected mailboxes, managing all
            your prospect replies in one central inbox has never been easier.
          </p>

          {/* Hero stat banner */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {[
              { icon: "📬", stat: "All inboxes", label: "Unified in one view",       badge: "bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300",       border: "border-sky-200 dark:border-sky-500/30",    bg: "bg-sky-50 dark:bg-sky-500/10" },
              { icon: "0️⃣",  stat: "Zero setup",  label: "Connect and go instantly", badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",     border: "border-blue-200 dark:border-blue-500/30",  bg: "bg-blue-50 dark:bg-blue-500/10" },
              { icon: "🤖", stat: "AI replies",   label: "Draft responses instantly", badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300", border: "border-indigo-200 dark:border-indigo-500/30", bg: "bg-indigo-50 dark:bg-indigo-500/10" },
            ].map((item) => (
              <div
                key={item.stat}
                className={`flex items-center gap-3 p-4 rounded-xl border ${item.border} ${item.bg}`}
              >
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 ${item.badge}`}>
                  {item.icon}
                </span>
                <div>
                  <p className={`text-sm font-bold ${
                    item.badge.split(" ").filter(c =>
                      c.startsWith("text-") || c.startsWith("dark:text-")
                    ).join(" ")
                  }`}>
                    {item.stat}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
                </div>
              </div>
            ))}
          </div>

          <NoteBlock
            note="The Campaign Inbox is available as soon as you connect at least one email account to 360airo. No additional configuration is needed — replies start appearing automatically."
            noteType="success"
          />
        </section>

        {/* Key features */}
        <section className="mb-10" id="features">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Key Features
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The 360airo Campaign Inbox is packed with features designed to help you handle
            high-volume prospect replies without dropping the ball on a single conversation.
          </p>

          <div className="space-y-3">
            {inboxFeatures.map((feature) => (
              <div
                key={feature.title}
                className={`rounded-xl overflow-hidden border ${feature.border}`}
              >
                {/* Feature header */}
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${feature.border} ${feature.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${feature.badge}`}>
                    {feature.icon}
                  </span>
                  <p className={`text-sm font-bold ${feature.accentText}`}>
                    {feature.title}
                  </p>
                </div>
                {/* Feature body */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sentiment tagging */}
        <section className="mb-10" id="sentiments">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Reply Sentiments
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            360airo's sentiment system lets you tag every prospect reply with a sentiment
            label — Positive, Neutral, or Negative. This gives you an instant qualitative
            overview of how your campaigns are landing and helps your team prioritise the
            most valuable conversations first.
          </p>

          <div className="space-y-3 mb-4">
            {sentimentTypes.map((s) => (
              <div
                key={s.label}
                className={`rounded-xl overflow-hidden border ${s.border}`}
              >
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${s.border} ${s.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${s.badge}`}>
                    {s.icon}
                  </span>
                  <p className={`text-sm font-bold ${s.accentText}`}>{s.label}</p>
                </div>
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <NoteBlock
            note="Use sentiment filters to instantly surface all positive replies across your campaigns — even if they arrived days ago. Click the sentiment badge in the inbox filter bar to narrow your view in one click."
            noteType="info"
          />
        </section>

        {/* AI Reply */}
        <section className="mb-10" id="ai-reply">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            AI-Powered Replies
          </h2>
          <div className="rounded-xl overflow-hidden border border-indigo-200 dark:border-indigo-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-indigo-200 dark:border-indigo-500/30
              bg-indigo-50 dark:bg-indigo-500/10">
              <span className="text-xl">🤖</span>
              <p className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
                Respond faster with AI-generated replies
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                360airo's AI Reply feature drafts contextually relevant responses to prospect
                replies based on the conversation history and your campaign messaging. Instead
                of writing every reply from scratch, you can review and send AI-generated
                drafts with a single click — saving significant time when managing
                high-volume inboxes.
              </p>
              <div className="space-y-2">
                {[
                  { icon: "📖", text: "AI reads the full conversation context before generating a reply" },
                  { icon: "✍️", text: "Drafts are generated in your campaign's tone and voice" },
                  { icon: "✅", text: "Review and edit the AI draft before sending — you are always in control" },
                  { icon: "⚡", text: "Send directly from any connected mailbox without leaving the inbox" },
                ].map((item) => (
                  <div key={item.text} className="flex items-start gap-3 text-xs
                    leading-relaxed text-slate-600 dark:text-slate-400">
                    <span className="flex-shrink-0 text-base -mt-0.5">{item.icon}</span>
                    {item.text}
                  </div>
                ))}
              </div>
              <NoteBlock
                note="AI replies are suggestions — you can edit, rewrite, or discard them before sending. 360airo never sends an AI-generated reply without your explicit confirmation."
                noteType="warning"
              />
            </div>
          </div>
        </section>

        {/* Multi-mailbox reply */}
        <section className="mb-10" id="multi-mailbox">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Reply from Any Connected Mailbox
          </h2>
          <div className="rounded-xl overflow-hidden border border-sky-200 dark:border-sky-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-sky-200 dark:border-sky-500/30
              bg-sky-50 dark:bg-sky-500/10">
              <span className="text-xl">📤</span>
              <p className="text-sm font-bold text-sky-700 dark:text-sky-300">
                Send from any mailbox — without leaving the inbox
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                When replying to a prospect inside the 360airo Campaign Inbox, you can choose
                any of your connected email accounts as the sending mailbox. This means you
                can maintain the correct professional identity for each campaign thread —
                regardless of which account was used to send the original email — all without
                switching tabs or logging into a separate email client.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                {[
                  { icon: "🔗", label: "All mailboxes in one selector", desc: "Choose your sending account from a dropdown inside the reply window" },
                  { icon: "📋", label: "Full thread context visible",   desc: "See the complete email thread history before composing your reply" },
                  { icon: "🏷️", label: "Tag while you reply",           desc: "Add sentiment tags or prospect tags without leaving the reply panel" },
                  { icon: "⏩", label: "No tab switching required",     desc: "Everything — reading, replying, and tagging — happens in one screen" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 p-3 rounded-lg
                      border border-sky-200 dark:border-sky-500/30
                      bg-sky-50/50 dark:bg-sky-500/5"
                  >
                    <span className="text-lg flex-shrink-0">{item.icon}</span>
                    <div>
                      <p className="text-xs font-bold text-sky-700 dark:text-sky-300 mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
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
                icon: "🏷️",
                title: "Assign Tags to Prospects",
                desc: "Organise and segment your prospect list manually or automatically using tags — filter and manage tagged prospects across all campaigns",
                href: "/docs/prospects/tags",
                badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
                border: "border-indigo-200 dark:border-indigo-500/30",
                bg: "bg-indigo-50 dark:bg-indigo-500/10",
                chevron: "text-indigo-400 dark:text-indigo-500",
              },
              {
                icon: "💬",
                title: "Sentiment Analysis",
                desc: "Dive deeper into how 360airo's sentiment analysis works and how to use sentiment data to improve your campaign strategy",
                href: "/docs/campaigns/reply-sentiment",
                badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
                border: "border-violet-200 dark:border-violet-500/30",
                bg: "bg-violet-50 dark:bg-violet-500/10",
                chevron: "text-violet-400 dark:text-violet-500",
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
                  hover:border-sky-400/30 dark:hover:border-sky-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-sky-600 dark:group-hover:text-sky-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-sky-600 dark:group-hover:text-sky-400" />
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
            href="/docs/prospects/tags"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Assign Tags to Prospects
          </Link>
          <Link
            href="/docs/campaigns/reply-sentiment"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Sentiment Analysis <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",       label: "📥 Overview" },
            { href: "#features",       label: "⚡ Key Features (6)" },
            { href: "#sentiments",     label: "💬 Reply Sentiments (3)" },
            { href: "#ai-reply",       label: "🤖 AI Reply" },
            { href: "#multi-mailbox",  label: "📤 Multi-Mailbox Reply" },
            { href: "#learn",          label: "📖 Learn About" },
            { href: "#related",        label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-sky-600 dark:hover:text-sky-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Features quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Key Features
          </p>
          <div className="space-y-1.5">
            {inboxFeatures.map((f) => (
              <a
                key={f.title}
                href="#features"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg
                  transition-colors border ${f.border} ${f.bg} hover:shadow-sm`}
              >
                <span className={`w-6 h-6 rounded-md flex items-center justify-center
                  text-sm flex-shrink-0 ${f.badge}`}>
                  {f.icon}
                </span>
                <span className={`text-xs font-medium ${f.accentText}`}>{f.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Sentiment quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Sentiment Types
          </p>
          <div className="space-y-1.5">
            {sentimentTypes.map((s) => (
              <a
                key={s.label}
                href="#sentiments"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg
                  transition-colors border ${s.border} ${s.bg} hover:shadow-sm`}
              >
                <span className="text-base flex-shrink-0">{s.icon}</span>
                <span className={`text-xs font-medium ${s.accentText}`}>{s.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Key note */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-sky-200 dark:border-sky-500/30
            bg-sky-50 dark:bg-sky-500/10">
            <span className="text-sm flex-shrink-0">✅</span>
            <p className="text-xs leading-relaxed text-sky-700 dark:text-sky-300">
              Connect an email account and your inbox is ready instantly — no extra setup needed.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}