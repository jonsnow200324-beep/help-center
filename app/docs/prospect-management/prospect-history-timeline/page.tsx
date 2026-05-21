import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type TimelineEvent = {
  icon: string;
  label: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
  time: string;
};

type Benefit = { icon: string; label: string; desc: string };
type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const benefits: Benefit[] = [
  {
    icon: "🎯",
    label: "Qualify prospects at a glance",
    desc: "See exactly how engaged each prospect is — opens, clicks, replies, and campaign history — without digging through individual emails.",
  },
  {
    icon: "🔁",
    label: "Understand the full engagement journey",
    desc: "The timeline shows every touchpoint across all campaigns so you can understand the complete history of your relationship with each prospect.",
  },
  {
    icon: "📬",
    label: "Know exactly what was sent and when",
    desc: "See every email sent to a prospect, which campaign it came from, and the exact date and time it was delivered — all in one chronological view.",
  },
  {
    icon: "⚡",
    label: "Prioritise follow-ups with confidence",
    desc: "Prospects who have opened multiple times without replying are hot leads. The timeline makes it immediately obvious who deserves your next follow-up.",
  },
];

const timelineEvents: TimelineEvent[] = [
  {
    icon: "📧",
    label: "Email Sent",
    desc: "A campaign email was delivered to this prospect. Shows the campaign name, email subject, and exact send time.",
    badge: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300",
    border: "border-slate-200 dark:border-slate-700/60",
    bg: "bg-slate-50 dark:bg-slate-800/40",
    accentText: "text-slate-600 dark:text-slate-400",
    time: "9:02 AM",
  },
  {
    icon: "👁️",
    label: "Email Opened",
    desc: "The prospect opened one of your emails. Multiple opens are tracked — you can see how many times an email was opened and when.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    accentText: "text-blue-700 dark:text-blue-300",
    time: "10:45 AM",
  },
  {
    icon: "🔗",
    label: "Link Clicked",
    desc: "The prospect clicked a link inside your email — indicating active interest in your content or offer.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    accentText: "text-violet-700 dark:text-violet-300",
    time: "10:47 AM",
  },
  {
    icon: "↩️",
    label: "Replied",
    desc: "The prospect sent a reply to one of your campaign emails. The timeline records the exact time of reply and which email they responded to.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    accentText: "text-green-700 dark:text-green-300",
    time: "11:20 AM",
  },
  {
    icon: "📋",
    label: "Added to Campaign",
    desc: "The prospect was added to a campaign — either manually or via a CSV upload or workflow automation trigger.",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    accentText: "text-amber-700 dark:text-amber-300",
    time: "8:00 AM",
  },
  {
    icon: "🚫",
    label: "Unsubscribed / Do Not Contact",
    desc: "The prospect opted out or was manually marked as Do Not Contact. The timeline records exactly when this status change occurred.",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    accentText: "text-red-700 dark:text-red-300",
    time: "2:14 PM",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Prospect Filters",                        href: "/docs/prospects/filters" },
  { label: "Prospect Actions: Reply Handling",         href: "/docs/prospects/reply-handling" },
  { label: "Prospect Category",                        href: "/docs/prospects/categories" },
  { label: "Duplicate Prospect Detection",             href: "/docs/prospects/duplicate-detection" },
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
    <div className="flex flex-wrap items-center gap-1.5">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              i === arr.length - 1
                ? "bg-cyan-200 dark:bg-cyan-500/30 text-cyan-800 dark:text-cyan-200 font-bold"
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

export default function ProspectHistoryTimelinePage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/prospects" className="hover:text-blue-500 dark:hover:text-blue-400">Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Prospect History / Timeline</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-100 to-blue-200
            dark:from-cyan-900/40 dark:to-blue-800/40 text-2xl">
            📜
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Prospect History / Timeline
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Track prospect activities and interactions with your 360airo cold email campaigns.
          Monitor opens, clicks, replies, and the complete engagement history for every prospect
          — all in one chronological timeline view.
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
            What Is the Prospect Timeline?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            When running cold email campaigns, qualifying prospects based on their engagement is
            essential. 360airo's Prospect Timeline gives you a complete chronological history
            of every activity and interaction between you and a prospect — across all campaigns.
            At a glance, you can see:
          </p>

          {/* What it contains */}
          <div className="rounded-xl overflow-hidden border border-cyan-200 dark:border-cyan-500/30 mb-5">
            <div className="px-5 py-3 bg-cyan-50 dark:bg-cyan-500/10
              border-b border-cyan-200 dark:border-cyan-500/30">
              <p className="text-xs font-bold text-cyan-700 dark:text-cyan-300">
                📜 What the Prospect Timeline contains
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-2">
              {[
                { icon: "📧", text: "Every email sent to the prospect — with date, time, and campaign name" },
                { icon: "🎯", text: "Which campaigns the prospect has been enrolled in" },
                { icon: "👁️", text: "Every time the prospect opened one of your emails" },
                { icon: "🔗", text: "Every time the prospect clicked a link inside your email" },
                { icon: "↩️", text: "Every reply the prospect sent — and which email they were responding to" },
              ].map((item, i) => (
                <div key={item.text} className="flex items-start gap-3 text-xs leading-relaxed
                  text-slate-600 dark:text-slate-400">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center
                    justify-center text-xs font-bold mt-0.5
                    bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300">
                    {i + 1}
                  </span>
                  <span className="flex-shrink-0 text-base -mt-0.5">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          {/* Benefits grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {benefits.map((b) => (
              <div
                key={b.label}
                className="flex items-start gap-3 p-4 rounded-xl
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40"
              >
                <span className="text-xl flex-shrink-0 w-9 h-9 rounded-lg flex items-center
                  justify-center bg-cyan-100 dark:bg-cyan-500/20">
                  {b.icon}
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-0.5">
                    {b.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How to view */}
        <section className="mb-10" id="how-to-view">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to View a Prospect's Timeline
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Viewing the complete activity timeline for any prospect takes just two steps.
          </p>

          <div className="space-y-4 mb-5">
            {[
              {
                num: 1,
                icon: "👥",
                title: "Go to the Prospects page",
                desc: "In your 360airo dashboard, click Prospects in the left sidebar to open your full prospect list.",
                path: ["Prospects"],
              },
              {
                num: 2,
                icon: "📜",
                title: "Select the prospect to view their timeline",
                desc: "Find the prospect you want to review and click on them to open their detail view. You will immediately see the complete timeline of all events and interactions for that prospect across every campaign.",
                path: ["Prospects", "Select Prospect", "Timeline"],
              },
            ].map((step, i) => (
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
                    bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300">
                    {step.num}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-lg">{step.icon}</span>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                        {step.title}
                      </p>
                    </div>
                    <PathBadges path={step.path} />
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

          {/* Navigation path */}
          <div className="flex items-start gap-3 p-4 rounded-xl mb-4
            border border-cyan-200 dark:border-cyan-500/30
            bg-cyan-50 dark:bg-cyan-500/10">
            <span className="text-lg flex-shrink-0">🗂️</span>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-cyan-700 dark:text-cyan-300 mb-1">
                Navigation path
              </p>
              <PathBadges path={["Prospects", "Select Prospect", "Timeline"]} />
            </div>
          </div>

          <NoteBlock
            note="The timeline updates in real time — as soon as a prospect opens, clicks, or replies to an email, the event appears in their timeline immediately."
            noteType="success"
          />
        </section>

        {/* Timeline events reference */}
        <section className="mb-10" id="events">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Timeline Event Types
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The following event types can appear in a prospect's timeline. Each event is
            displayed with its timestamp and relevant campaign or email details.
          </p>

          {/* Visual timeline */}
          <div className="relative mb-5">
            {/* Vertical line */}
            <div className="absolute left-[22px] top-4 bottom-4 w-0.5
              bg-gradient-to-b from-cyan-200 via-slate-200 to-slate-200
              dark:from-cyan-500/40 dark:via-slate-700 dark:to-slate-700" />

            <div className="space-y-3">
              {timelineEvents.map((evt, i) => (
                <div key={evt.label} className="flex items-start gap-4 relative">
                  {/* Timeline dot */}
                  <div className={`flex-shrink-0 w-11 h-11 rounded-full flex items-center
                    justify-center text-xl z-10 border-2
                    ${evt.border} ${evt.bg}`}>
                    {evt.icon}
                  </div>
                  {/* Event card */}
                  <div className={`flex-1 rounded-xl overflow-hidden border ${evt.border}`}>
                    <div className={`flex items-center justify-between px-4 py-2.5
                      border-b ${evt.border} ${evt.bg}`}>
                      <div className="flex items-center gap-2">
                        <p className={`text-xs font-bold ${evt.accentText}`}>
                          {evt.label}
                        </p>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium
                          border ${evt.border} ${evt.badge}`}>
                          {evt.time}
                        </span>
                      </div>
                    </div>
                    <div className="px-4 py-3 bg-white dark:bg-slate-800/40">
                      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {evt.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <NoteBlock
            note="The timeline displays events in reverse-chronological order by default — the most recent activity appears at the top so you always see the latest engagement first."
            noteType="info"
          />
        </section>

        {/* Qualifying prospects */}
        <section className="mb-10" id="qualifying">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Using the Timeline to Qualify Prospects
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The Prospect Timeline is one of the most powerful qualification tools in 360airo.
            Use the patterns you see in the timeline to guide your follow-up strategy.
          </p>

          <div className="space-y-3">
            {[
              {
                icon: "🔥",
                label: "Multiple opens, no reply",
                desc: "This prospect has opened your email several times without replying — they are clearly interested but may need a nudge. This is the ideal candidate for a personalised follow-up.",
                badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
                border: "border-orange-200 dark:border-orange-500/30",
                bg: "bg-orange-50 dark:bg-orange-500/10",
              },
              {
                icon: "🔗",
                label: "Opened and clicked a link",
                desc: "This prospect opened your email and actively clicked a link — they have shown strong intent. Prioritise this prospect for an immediate follow-up or personal outreach.",
                badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
                border: "border-violet-200 dark:border-violet-500/30",
                bg: "bg-violet-50 dark:bg-violet-500/10",
              },
              {
                icon: "👁️",
                label: "Opened once, no further activity",
                desc: "This prospect opened your email once but did not click or reply. They may have skimmed the subject line. A different subject line or a brief follow-up may re-engage them.",
                badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
              },
              {
                icon: "📭",
                label: "Not opened — multiple emails sent",
                desc: "This prospect has not opened any emails despite multiple sends. Consider a different approach — change the subject line, try a different send time, or pause the sequence.",
                badge: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300",
                border: "border-slate-200 dark:border-slate-700/60",
                bg: "bg-slate-50 dark:bg-slate-800/40",
              },
            ].map((pattern) => (
              <div
                key={pattern.label}
                className={`rounded-xl overflow-hidden border ${pattern.border}`}
              >
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${pattern.border} ${pattern.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${pattern.badge}`}>
                    {pattern.icon}
                  </span>
                  <p className={`text-sm font-bold ${
                    pattern.badge.split(" ").filter(c =>
                      c.startsWith("text-") || c.startsWith("dark:text-")
                    ).join(" ")
                  }`}>
                    {pattern.label}
                  </p>
                </div>
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {pattern.desc}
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
                icon: "🔎",
                title: "Prospect Filters",
                desc: "Use multi-condition filters to segment your prospect list by field values and engagement status",
                href: "/docs/prospects/filters",
                badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
                border: "border-violet-200 dark:border-violet-500/30",
                bg: "bg-violet-50 dark:bg-violet-500/10",
                chevron: "text-violet-400 dark:text-violet-500",
              },
              {
                icon: "↩️",
                title: "Prospect Actions: Reply Handling",
                desc: "Configure what happens when a prospect replies to your campaign — automate next steps based on their response",
                href: "/docs/prospects/reply-handling",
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
            href="/docs/prospects/filters"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Prospect Filters
          </Link>
          <Link
            href="/docs/prospects/reply-handling"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Prospect Reply Handling <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",    label: "📜 What Is It?" },
            { href: "#how-to-view", label: "👁️ How to View (2 steps)" },
            { href: "#events",      label: "⚡ Timeline Events (6)" },
            { href: "#qualifying",  label: "🎯 Qualifying Prospects" },
            { href: "#learn",       label: "📖 Learn About" },
            { href: "#related",     label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-cyan-600 dark:hover:text-cyan-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Navigation path */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Navigation Path
          </p>
          <div className="space-y-1.5">
            {["Prospects", "Select Prospect", "Timeline"].map((seg, i, arr) => (
              <div key={seg} className="flex items-center gap-1.5">
                {i > 0 && (
                  <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                )}
                <code
                  className={`text-xs font-mono px-2 py-0.5 rounded ${
                    i === arr.length - 1
                      ? "bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 font-bold"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {seg}
                </code>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline events quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Event Types
          </p>
          <div className="space-y-1.5">
            {timelineEvents.map((evt) => (
              <a
                key={evt.label}
                href="#events"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg
                  transition-colors border ${evt.border} ${evt.bg} hover:shadow-sm`}
              >
                <span className="text-base flex-shrink-0">{evt.icon}</span>
                <span className={`text-xs font-medium ${evt.accentText}`}>
                  {evt.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Qualifying signals */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Engagement Signals
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "🔥", label: "Opens, no reply → follow up",   colour: "text-orange-600 dark:text-orange-400" },
              { icon: "🔗", label: "Opened + clicked → high intent", colour: "text-violet-600 dark:text-violet-400" },
              { icon: "👁️", label: "One open → try again",           colour: "text-blue-600 dark:text-blue-400" },
              { icon: "📭", label: "Not opened → change approach",   colour: "text-slate-500 dark:text-slate-400" },
            ].map((sig) => (
              <div key={sig.label} className="flex items-center gap-2 py-0.5">
                <span className="text-base flex-shrink-0">{sig.icon}</span>
                <span className={`text-xs leading-snug ${sig.colour}`}>{sig.label}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}