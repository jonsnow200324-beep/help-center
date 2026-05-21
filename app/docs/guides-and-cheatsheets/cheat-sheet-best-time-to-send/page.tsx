import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type TimingPractice = {
  id: string;
  step: number;
  icon: string;
  label: string;
  border: string;
  bg: string;
  headerBg: string;
  style: string;
  bullets: string[];
  note?: string;
  noteType?: "info" | "warning" | "success";
};

type DayRating = {
  day: string;
  rating: "Excellent" | "Good" | "Fair" | "Poor";
  desc: string;
};

type HourRating = {
  window: string;
  label: string;
  rating: "Best" | "Good" | "Fair" | "Avoid";
  desc: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const dayRatings: DayRating[] = [
  { day: "Monday",    rating: "Fair",      desc: "Inboxes are flooded after the weekend — recipients are catching up and prioritising internal work" },
  { day: "Tuesday",   rating: "Excellent", desc: "The consistently top-performing day for cold outreach — inboxes are clear and recipients are focused" },
  { day: "Wednesday", rating: "Excellent", desc: "Strong mid-week performance — prospects are settled into their week and more likely to engage" },
  { day: "Thursday",  rating: "Good",      desc: "Good performance — slightly declining engagement as end-of-week thinking begins" },
  { day: "Friday",    rating: "Fair",      desc: "End-of-week fatigue reduces engagement — many professionals are wrapping up and not taking new meetings" },
  { day: "Saturday",  rating: "Poor",      desc: "Very low B2B engagement — avoid for standard cold outreach unless targeting specific consumer audiences" },
  { day: "Sunday",    rating: "Poor",      desc: "Lowest engagement day — emails sent Sunday are frequently buried by Monday morning inbox volume" },
];

const hourRatings: HourRating[] = [
  { window: "6 AM – 8 AM",   label: "Pre-work",    rating: "Fair",   desc: "Some early risers check email but most recipients are not yet in work mode" },
  { window: "8 AM – 11 AM",  label: "Morning",     rating: "Best",   desc: "Prime cold email window — recipients are at their desks, inboxes are fresh, and decision-making energy is high" },
  { window: "11 AM – 1 PM",  label: "Late morning",rating: "Good",   desc: "Still strong — catching prospects before lunch while they are still in work flow" },
  { window: "1 PM – 2 PM",   label: "Lunch",       rating: "Fair",   desc: "Reduced focus during lunch hours — emails may be read but replies are less likely" },
  { window: "2 PM – 4 PM",   label: "Afternoon",   rating: "Good",   desc: "Second strong window — post-lunch productivity returns and recipients are processing their afternoon inbox" },
  { window: "4 PM – 6 PM",   label: "Late afternoon",rating: "Fair", desc: "Declining engagement as end-of-day tasks take priority — lower reply likelihood" },
  { window: "After 6 PM",    label: "Evening",     rating: "Avoid",  desc: "After-hours emails appear automated — low engagement and can signal non-human sending behaviour" },
];

const timingPractices: TimingPractice[] = [
  {
    id: "behavioural-data",
    step: 1,
    icon: "📊",
    label: "Analyse Your Behavioural Data",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
    bullets: [
      "Analyse your past 360airo campaign performance data to identify patterns in open rates, reply rates, and engagement across different send times",
      "Look for trends based on both time of day and day of the week — patterns often differ significantly between industries and audiences",
      "Use 360airo's campaign reports to identify the best sending times specific to your audience — your own data always outperforms generic benchmarks",
    ],
    note: "360airo's campaign reports show open rate and reply rate breakdowns by send time — use this data as your primary source for optimal timing decisions rather than relying on industry averages alone.",
    noteType: "info",
  },
  {
    id: "timezone",
    step: 2,
    icon: "🌍",
    label: "Account for Timezone Differences",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
    bullets: [
      "If your prospect list spans multiple time zones, schedule emails to reach each recipient during their local business hours — not yours",
      "Sending a campaign at 9 AM your time to prospects 8 time zones away means your email arrives at 1 AM their time — likely buried by morning",
      "Enable 360airo's timezone-based sending feature to automatically deliver each email at the optimal local time for each individual prospect",
    ],
    note: "360airo's timezone-based sending detects each prospect's local timezone and schedules delivery automatically — enabling this feature is the single most impactful timing improvement for internationally distributed prospect lists.",
    noteType: "success",
  },
  {
    id: "morning-hours",
    step: 3,
    icon: "🌅",
    label: "Prioritise Morning Hours",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
    bullets: [
      "Emails sent between 8 AM and 11 AM consistently achieve the highest open and reply rates — recipients are fresh, focused, and actively processing their inbox",
      "The 8–11 AM window catches prospects before their calendar fills with meetings and before decision-making fatigue sets in during the afternoon",
      "A secondary afternoon window of 2–4 PM also performs well — targeting the post-lunch productivity period when recipients are re-engaging with email",
    ],
  },
  {
    id: "midweek",
    step: 4,
    icon: "📅",
    label: "Send Mid-Week for Best Results",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    headerBg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
    bullets: [
      "Tuesday, Wednesday, and Thursday consistently outperform Monday and Friday for B2B cold email engagement across all industries",
      "Monday sees flooded inboxes as recipients catch up from the weekend — your email competes with a large backlog of unread messages",
      "Friday suffers from end-of-week fatigue and early departures — many prospects are mentally checked out and unlikely to start a new conversation",
    ],
    note: "Weekends can occasionally work for specific B2C audiences or founders who check email on weekends — but for standard B2B cold outreach, avoid Saturday and Sunday sends entirely.",
    noteType: "warning",
  },
  {
    id: "avoid-busy",
    step: 5,
    icon: "🚫",
    label: "Avoid Busy and Low-Engagement Periods",
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    headerBg: "bg-red-50 dark:bg-red-500/10",
    style: "text-red-700 dark:text-red-300",
    bullets: [
      "Avoid sending during public holidays, major industry events, and peak vacation periods — recipients are either absent or overwhelmed with returning mail",
      "Emails sent during holiday periods are frequently buried in a backlog that never gets fully processed — wasting your campaign's reach entirely",
      "Use 360airo's holiday calendar feature to automatically pause campaigns on holidays and low-activity periods for every country in your prospect list",
    ],
  },
  {
    id: "seasonal-trends",
    step: 6,
    icon: "🌿",
    label: "Adjust for Seasonal Trends",
    border: "border-cyan-200 dark:border-cyan-500/30",
    bg: "bg-cyan-50 dark:bg-cyan-500/10",
    headerBg: "bg-cyan-50 dark:bg-cyan-500/10",
    style: "text-cyan-700 dark:text-cyan-300",
    bullets: [
      "Adjust your 360airo campaign schedules based on seasonal changes that affect recipient availability — Q1 is typically high-engagement, Q4 holiday period is low",
      "December and August are traditionally low-engagement months across most B2B industries — reduce campaign volume and focus on warming up for Q1",
      "January and September are high-engagement months — budget cycles reset, new priorities emerge, and decision-makers are actively looking for solutions",
    ],
  },
  {
    id: "promotional",
    step: 7,
    icon: "🎯",
    label: "Align with Promotional Events",
    border: "border-pink-200 dark:border-pink-500/30",
    bg: "bg-pink-50 dark:bg-pink-500/10",
    headerBg: "bg-pink-50 dark:bg-pink-500/10",
    style: "text-pink-700 dark:text-pink-300",
    bullets: [
      "Align specific 360airo campaign sequences with promotional events, product launches, or industry sales periods relevant to your audience",
      "Sending during a period when your prospect is already in a buying or evaluation mindset significantly increases the chance of a meaningful response",
      "Plan campaign timing around your prospect's budget and planning cycles — not just your own — for maximum relevance and response rates",
    ],
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Bounce Shield Cheat Sheet",          href: "/docs/campaigns/bounce-shield-best-practices" },
  { label: "Human-Like Sending Cheat Sheet",     href: "/docs/campaigns/human-like-sending-best-practices" },
  { label: "Reply Rate Cheat Sheet",             href: "/docs/campaigns/reply-rate-cheat-sheet" },
  { label: "Open Rate Cheat Sheet",              href: "/docs/campaigns/open-rate-cheat-sheet" },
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

// ─── Rating badge ──────────────────────────────────────────────────────────────

function RatingBadge({ rating }: { rating: string }) {
  const map: Record<string, string> = {
    Excellent: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30",
    Good:      "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30",
    Best:      "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30",
    Fair:      "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30",
    Poor:      "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-500/30",
    Avoid:     "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-500/30",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs
      font-bold border flex-shrink-0 ${map[rating] ?? ""}`}>
      {rating}
    </span>
  );
}

// ─── Page Component ────────────────────────────────────────────────────────────

export default function BestTimeToSendEmailsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Best Time to Send Emails</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-amber-100 to-emerald-200
            dark:from-amber-900/40 dark:to-emerald-800/40 text-2xl">
            ⏰
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Best Time to Send Emails
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Finding the optimal time to send cold emails can significantly
          improve your open rates, reply rates, and overall campaign
          engagement. This cheat sheet covers the key timing principles,
          day-by-day and hour-by-hour reference data, and how 360airo's
          timezone-based sending automates optimal delivery for every
          prospect in your list.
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
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10
            text-amber-700 dark:text-amber-300 text-xs font-bold">
            ⏰ 7 day ratings · 7 hour windows · 7 timing practices
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Why timing matters */}
        <section className="mb-10" id="why-timing">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Why Timing Matters for Cold Email
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            An excellent cold email sent at the wrong time can be just as
            ineffective as a poorly written one. Emails that land when
            prospects are overwhelmed, away, or not in decision-making mode
            get buried or deleted without a second glance. Timing your sends
            to match when your prospects are most receptive is one of the
            simplest, highest-impact optimisations available in any cold
            email campaign.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {[
              { icon: "📬", label: "Higher Open Rates",   desc: "Emails arriving at the top of a fresh, uncrowded inbox get opened significantly more than those buried mid-scroll.",     border: "border-blue-200 dark:border-blue-500/30",   bg: "bg-blue-50 dark:bg-blue-500/10",   style: "text-blue-700 dark:text-blue-300" },
              { icon: "💬", label: "More Replies",        desc: "Prospects in active work mode with available bandwidth are far more likely to reply than those in meetings or at capacity.", border: "border-emerald-200 dark:border-emerald-500/30",bg: "bg-emerald-50 dark:bg-emerald-500/10",style: "text-emerald-700 dark:text-emerald-300" },
              { icon: "🎯", label: "Better Engagement",   desc: "Emails timed to align with natural decision-making windows produce more meaningful engagement and fewer unsubscribes.",    border: "border-violet-200 dark:border-violet-500/30", bg: "bg-violet-50 dark:bg-violet-500/10", style: "text-violet-700 dark:text-violet-300" },
            ].map((card) => (
              <div key={card.label}
                className={`p-4 rounded-xl border ${card.border} ${card.bg}`}>
                <span className="text-2xl mb-2 block">{card.icon}</span>
                <p className={`text-xs font-bold mb-1 ${card.style}`}>{card.label}</p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <NoteBlock
            noteType="info"
            note="Use 360airo's campaign reports to identify the best sending times based on your own campaign performance data. Your audience's patterns always take priority over generic benchmarks — the reference data below is a starting point, not a fixed rule."
          />
        </section>

        {/* Day-by-day reference */}
        <section className="mb-10" id="day-ratings">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Day-by-Day Engagement Reference
          </h2>
          <div className="rounded-xl overflow-hidden border
            border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                📅
              </span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                B2B cold email engagement by day of week
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/60">
              {dayRatings.map((row, i) => (
                <div key={row.day}
                  className={`flex items-center gap-4 px-5 py-3
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <span className="w-24 flex-shrink-0 text-xs font-bold
                    text-slate-700 dark:text-slate-300">
                    {row.day}
                  </span>
                  <RatingBadge rating={row.rating} />
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 flex-1">
                    {row.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Hour-by-hour reference */}
        <section className="mb-10" id="hour-ratings">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Hour-by-Hour Engagement Reference
          </h2>
          <div className="rounded-xl overflow-hidden border
            border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                🕐
              </span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Cold email performance by time of day (recipient's local time)
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/60">
              {hourRatings.map((row, i) => (
                <div key={row.window}
                  className={`flex items-center gap-4 px-5 py-3
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <span className="w-32 flex-shrink-0 text-xs font-mono font-bold
                    text-slate-700 dark:text-slate-300">
                    {row.window}
                  </span>
                  <RatingBadge rating={row.rating} />
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 flex-1">
                    {row.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <NoteBlock
              noteType="success"
              note="All time windows above refer to the recipient's local time — not your local time. Enable 360airo's timezone-based sending to ensure each prospect receives their email at the right local time automatically, regardless of where they are in the world."
            />
          </div>
        </section>

        {/* 7 timing practices */}
        <section className="mb-10" id="timing-practices">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            7 Best Practices for Optimal Send Timing
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Apply these seven timing best practices across all your
            360airo campaigns for consistent, data-driven send time
            optimisation.
          </p>

          <div className="space-y-4">
            {timingPractices.map((practice) => (
              <div key={practice.id} id={practice.id}
                className={`rounded-xl overflow-hidden border ${practice.border}`}>
                {/* Header */}
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${practice.border} ${practice.headerBg}`}>
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center
                    text-xl flex-shrink-0 ${practice.bg}`}>
                    {practice.icon}
                  </span>
                  <p className={`flex-1 text-sm font-bold ${practice.style}`}>
                    {practice.label}
                  </p>
                  <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center
                    justify-center text-xs font-mono font-bold
                    bg-white dark:bg-slate-800/60 text-slate-500 dark:text-slate-400
                    border border-slate-200 dark:border-slate-700">
                    {practice.step}
                  </span>
                </div>
                {/* Body */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/30 space-y-3">
                  <div className="space-y-1">
                    {practice.bullets.map((b) => (
                      <div key={b} className="flex items-start gap-2">
                        <span className={`flex-shrink-0 text-xs mt-0.5 font-bold ${practice.style}`}>→</span>
                        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{b}</p>
                      </div>
                    ))}
                  </div>
                  {practice.note && practice.noteType && (
                    <NoteBlock note={practice.note} noteType={practice.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick summary card */}
        <section className="mb-10" id="quick-reference">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Quick Reference — Optimal Timing Summary
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: "✅", label: "Best days",        value: "Tuesday, Wednesday, Thursday",               border: "border-emerald-200 dark:border-emerald-500/30", bg: "bg-emerald-50 dark:bg-emerald-500/10", style: "text-emerald-700 dark:text-emerald-300" },
              { icon: "🚫", label: "Avoid",            value: "Monday, Friday, Saturday, Sunday",           border: "border-red-200 dark:border-red-500/30",     bg: "bg-red-50 dark:bg-red-500/10",     style: "text-red-700 dark:text-red-300" },
              { icon: "⏰", label: "Best hours",       value: "8 AM – 11 AM (recipient's local time)",      border: "border-blue-200 dark:border-blue-500/30",    bg: "bg-blue-50 dark:bg-blue-500/10",   style: "text-blue-700 dark:text-blue-300" },
              { icon: "🌍", label: "Timezone rule",    value: "Always use recipient's local time — not yours", border: "border-violet-200 dark:border-violet-500/30", bg: "bg-violet-50 dark:bg-violet-500/10", style: "text-violet-700 dark:text-violet-300" },
              { icon: "📅", label: "Avoid periods",    value: "Public holidays, Q4 peak vacation, August",  border: "border-amber-200 dark:border-amber-500/30",  bg: "bg-amber-50 dark:bg-amber-500/10", style: "text-amber-700 dark:text-amber-300" },
              { icon: "🏆", label: "Best months",      value: "January, February, September, October",      border: "border-cyan-200 dark:border-cyan-500/30",    bg: "bg-cyan-50 dark:bg-cyan-500/10",   style: "text-cyan-700 dark:text-cyan-300" },
            ].map((card) => (
              <div key={card.label}
                className={`flex items-start gap-3 p-4 rounded-xl border ${card.border} ${card.bg}`}>
                <span className="text-xl flex-shrink-0">{card.icon}</span>
                <div>
                  <p className={`text-xs font-bold mb-0.5 ${card.style}`}>{card.label}</p>
                  <p className="text-xs font-mono text-slate-600 dark:text-slate-300">{card.value}</p>
                </div>
              </div>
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
                  hover:border-amber-400/30 dark:hover:border-amber-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-amber-600 dark:group-hover:text-amber-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-amber-600 dark:group-hover:text-amber-400" />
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
            href="/docs/campaigns/bounce-shield-best-practices"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Bounce Shield Cheat Sheet
          </Link>
          <Link
            href="/docs/campaigns/internship-outreach-guide"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Internship Outreach Guide <ChevronRight className="w-4 h-4" />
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
            { href: "#why-timing",        label: "⏰ Why Timing Matters" },
            { href: "#day-ratings",       label: "📅 Day-by-Day Ratings" },
            { href: "#hour-ratings",      label: "🕐 Hour-by-Hour Ratings" },
            { href: "#timing-practices",  label: "✅ 7 Timing Practices" },
            { href: "#quick-reference",   label: "⚡ Quick Reference" },
            { href: "#related",           label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-amber-600 dark:hover:text-amber-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Day ratings quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Day Ratings
          </p>
          <div className="space-y-1">
            {dayRatings.map((d) => (
              <a key={d.day} href="#day-ratings"
                className="flex items-center justify-between py-1 px-1 rounded
                  text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-amber-600 dark:hover:text-amber-400">
                <span className="font-medium">{d.day}</span>
                <RatingBadge rating={d.rating} />
              </a>
            ))}
          </div>
        </div>

        {/* Hour window quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Hour Windows
          </p>
          <div className="space-y-1">
            {hourRatings.map((h) => (
              <a key={h.window} href="#hour-ratings"
                className="flex items-center justify-between py-1 px-1 rounded
                  text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-amber-600 dark:hover:text-amber-400">
                <span className="font-mono">{h.window}</span>
                <RatingBadge rating={h.rating} />
              </a>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">🌍</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              Enable 360airo timezone-based sending —
              it auto-delivers at optimal local time per prospect.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">📊</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Check 360airo reports for your own audience's
              best send times — always beats generic benchmarks.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">🌿</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Jan, Feb, Sep, Oct = high engagement.
              Dec, Aug = reduce volume, warm up for Q1.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}