import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type BounceShieldBenefit = {
  icon: string;
  label: string;
  desc: string;
  border: string;
  bg: string;
  style: string;
};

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

const benefits: BounceShieldBenefit[] = [
  {
    icon: "📉",
    label: "Lower Bounce Rates",
    desc: "Proactive validation and regular list cleaning remove addresses that would bounce before they ever impact your campaign metrics.",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
  },
  {
    icon: "🧹",
    label: "Cleaner Email Lists",
    desc: "Consistent list hygiene ensures every contact in your prospect database is active, valid, and genuinely reachable.",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "📬",
    label: "Better Deliverability",
    desc: "Fewer bounces signal to ISPs that you send to real, engaged people — directly improving inbox placement across all campaigns.",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
  {
    icon: "🏆",
    label: "Protected Sender Reputation",
    desc: "A low bounce rate is one of the strongest positive signals to email providers — preserving the domain and IP reputation you have built.",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
  },
];

const practiceGroups: PracticeGroup[] = [
  {
    id: "verified-emails",
    icon: "✅",
    label: "Use Verified Emails",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    headerBg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
    items: [
      {
        icon: "🔍",
        label: "Enable email validation",
        bullets: [
          "Use 360airo's built-in email validation feature to automatically check every address before it enters a campaign",
          "Verify all email addresses before adding any new prospects to your active or upcoming campaigns",
          "Remove all invalid, risky, or unverifiable addresses from your prospect lists before every campaign launch",
        ],
      },
      {
        icon: "🧹",
        label: "Clean email lists regularly",
        bullets: [
          "Remove hard-bounced addresses from your lists immediately — never send to a hard-bounced address twice",
          "Delete inactive subscribers and contacts who have not engaged with any email in your recent campaigns",
          "Update outdated email addresses where possible — especially for long-term prospects you have held for months",
        ],
      },
      {
        icon: "📊",
        label: "Monitor list health continuously",
        bullets: [
          "Track bounce rates across different prospect segments and list sources to identify problem clusters",
          "Identify problematic domains or email sources that consistently produce bounces — remove them proactively",
          "Maintain your lists with active, engaged contacts only — list size means nothing if quality is low",
        ],
      },
    ],
  },
  {
    id: "monitor-analyze",
    icon: "📈",
    label: "Monitor & Analyse Bounce Metrics",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
    items: [
      {
        icon: "📉",
        label: "Track bounce rate metrics",
        bullets: [
          "Monitor bounce rates regularly across all active campaigns to identify trends before they become critical",
          "Look for recurring issues with specific domains — repeated bounces from the same domain signal an organisational block",
          "Set up 360airo alerts for unusual bounce rate spikes so you can act immediately before further damage occurs",
        ],
      },
      {
        icon: "🔬",
        label: "Analyse bounce patterns",
        bullets: [
          "Review which types of emails — subject lines, content, or CTA styles — correlate with higher bounce frequency",
          "Identify timing or content factors that appear to affect bounce rates across different segments or send times",
          "Use bounce pattern data to improve future campaign configuration and list sourcing decisions",
        ],
      },
    ],
  },
  {
    id: "sender-reputation",
    icon: "🏆",
    label: "Protect Sender Reputation",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
    items: [
      {
        icon: "🌟",
        label: "Maintain good sender reputation",
        bullets: [
          "Send relevant, engaging, personalised content to active subscribers — low engagement damages reputation as much as bounces do",
          "Use 360airo's email warmup feature to gradually build and improve the reputation of new or recovered accounts",
          "Focus on quality engagement over quantity — 50 replies from 200 emails beats 10 replies from 2,000 every time",
        ],
      },
      {
        icon: "🛡️",
        label: "Check blacklist status regularly",
        bullets: [
          "Monitor your sending domains and IP addresses for blacklist appearances — check at minimum once per week",
          "Use MXToolbox (mxtoolbox.com) to check your domain against all major blacklists before any new campaign launch",
          "Contact your domain provider and the relevant blacklist authority immediately if your domain is listed",
        ],
      },
      {
        icon: "🌐",
        label: "Protect domain reputation",
        bullets: [
          "Never send to purchased, scraped, or low-quality prospect lists — these are the primary source of high bounce rates",
          "Maintain consistent sending patterns and volumes — sudden spikes after periods of low activity are a red flag to ISPs",
          "Address any reputation issues immediately when identified — do not wait for 360airo's automated pause to trigger",
        ],
      },
    ],
  },
  {
    id: "esp-authentication",
    icon: "🔐",
    label: "Choose a Reliable ESP & Implement Authentication",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
    items: [
      {
        icon: "🏢",
        label: "Use reputable ESPs",
        bullets: [
          "Select established, reputable email service providers like Google Workspace or Microsoft Office 365 for sending accounts",
          "Reputable ESPs provide built-in spam prevention infrastructure and stronger baseline IP reputation for your campaigns",
          "Verify that your chosen ESP supports and enforces all three authentication protocols before connecting to 360airo",
        ],
      },
      {
        icon: "🔑",
        label: "Implement authentication protocols",
        bullets: [
          "Set up SPF, DKIM, and DMARC DNS records correctly for every domain used in 360airo campaigns",
          "Verify all three authentication records are passing using 360airo's built-in spam test before any campaign launch",
          "Update your authentication records immediately whenever you change email providers, sending domains, or DNS configurations",
        ],
      },
    ],
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Human-Like Sending Cheat Sheet",    href: "/docs/campaigns/human-like-sending-best-practices" },
  { label: "Best Time to Send Emails",          href: "/docs/campaigns/best-time-to-send-emails" },
  { label: "Restart Campaign Paused Guide",     href: "/docs/campaigns/campaign-paused-high-bounces" },
  { label: "Avoid Spam Cheat Sheet",            href: "/docs/campaigns/avoid-spam-cheat-sheet" },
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

export default function BounceShieldCheatSheetPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Bounce Shield Cheat Sheet</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-100 to-blue-200
            dark:from-emerald-900/40 dark:to-blue-800/40 text-2xl">
            🛡️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Bounce Shield Cheat Sheet
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Bounce shield involves strategies and practices aimed at managing
          bounce rates effectively to improve email deliverability and protect
          your sender reputation. A well-implemented bounce shield strategy
          in 360airo ensures better inbox placement, cleaner prospect lists,
          and a domain reputation that stays healthy long-term.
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
            🛡️ 4 benefits · 4 practice groups · 360airo auto-protection at 15%
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is bounce shield */}
        <section className="mb-10" id="what-is-bounce-shield">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Is Bounce Shield and How Does It Help?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            Every bounced email sends a negative signal to ISPs about your
            sending behaviour. Accumulate enough bounces and your sender
            reputation degrades — causing even valid emails to land in spam
            or be blocked entirely. Bounce shield is the set of proactive
            strategies that prevent this from happening in the first place.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {benefits.map((benefit) => (
              <div key={benefit.label}
                className={`flex items-start gap-3 p-4 rounded-xl border
                  ${benefit.border} ${benefit.bg}`}>
                <span className="text-xl flex-shrink-0">{benefit.icon}</span>
                <div>
                  <p className={`text-xs font-bold mb-0.5 ${benefit.style}`}>
                    {benefit.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {benefit.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <NoteBlock
            noteType="info"
            note="360airo's bounce shield combines both automatic platform-level protection (auto-pause at 15% daily bounce rate) and the manual best practices in this guide. Both layers must be active for full protection — the platform handles detection, you handle prevention."
          />
        </section>

        {/* 360airo automatic bounce protection */}
        <section className="mb-10" id="auto-protection">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            360airo's Automatic Bounce Protection
          </h2>

          <div className="rounded-xl overflow-hidden border
            border-red-200 dark:border-red-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-red-200 dark:border-red-500/30
              bg-red-50 dark:bg-red-500/10">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300">
                🤖
              </span>
              <p className="text-sm font-bold text-red-700 dark:text-red-300">
                Built-in bounce detection — always active in 360airo
              </p>
            </div>
            <div className="divide-y divide-red-100 dark:divide-red-500/20">
              {[
                {
                  icon: "📊",
                  label: "Automatic bounce rate monitoring",
                  desc: "360airo continuously monitors bounce rates across all active campaigns in real time — no manual checking required.",
                  bg: "bg-white dark:bg-slate-800/30",
                },
                {
                  icon: "⏸️",
                  label: "Auto-pause at 15% daily bounce rate",
                  desc: "When a campaign's daily bounce rate exceeds 15%, 360airo automatically pauses it immediately to prevent further reputation damage.",
                  bg: "bg-red-50/50 dark:bg-red-500/5",
                },
                {
                  icon: "🛡️",
                  label: "Sender reputation protected automatically",
                  desc: "The automatic pause stops further damage to your domain and IP reputation before it becomes severe — giving you time to fix the root cause.",
                  bg: "bg-white dark:bg-slate-800/30",
                },
                {
                  icon: "🔔",
                  label: "Real-time monitoring alerts",
                  desc: "360airo alerts you to bounce issues quickly so you can investigate, clean your list, and address the cause before requesting campaign reactivation.",
                  bg: "bg-red-50/50 dark:bg-red-500/5",
                },
                {
                  icon: "✅",
                  label: "Resume only after addressing root causes",
                  desc: "Campaigns resume sending only after the root bounce causes are resolved and the 360airo support team has reviewed and approved your campaign.",
                  bg: "bg-white dark:bg-slate-800/30",
                },
              ].map((item) => (
                <div key={item.label}
                  className={`flex items-start gap-4 px-5 py-3 ${item.bg}`}>
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center
                    text-base flex-shrink-0 mt-0.5
                    bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <NoteBlock
              noteType="warning"
              note="If your campaign is paused by 360airo's automatic bounce detection, follow the Restart Campaign Paused Guide to implement the required fixes before contacting support to request reactivation. Do not attempt to restart without addressing the root bounce causes."
            />
          </div>
        </section>

        {/* Bounce rate reference */}
        <section className="mb-10" id="bounce-rate-reference">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Bounce Rate Health Reference
          </h2>
          <div className="rounded-xl overflow-hidden border
            border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                📊
              </span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Benchmark ranges for cold email bounce rates
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/60">
              {[
                { range: "Under 2%",   status: "Excellent ✅", desc: "Healthy list, strong validation in place, excellent deliverability expected",       bg: "bg-emerald-50 dark:bg-emerald-500/10", statusStyle: "text-emerald-700 dark:text-emerald-300", rangeStyle: "text-emerald-700 dark:text-emerald-300" },
                { range: "2% – 5%",   status: "Good ✅",      desc: "Acceptable range — monitor trends and clean list quarterly to stay below 2%",       bg: "bg-blue-50 dark:bg-blue-500/10",    statusStyle: "text-blue-700 dark:text-blue-300",    rangeStyle: "text-blue-700 dark:text-blue-300" },
                { range: "5% – 10%",  status: "Warning ⚠️",   desc: "Elevated — review list quality and validation setup immediately before worsening",   bg: "bg-amber-50 dark:bg-amber-500/10",  statusStyle: "text-amber-700 dark:text-amber-300",  rangeStyle: "text-amber-700 dark:text-amber-300" },
                { range: "10% – 15%", status: "Critical ⚠️",  desc: "High — aggressive list cleaning required now before 360airo's auto-pause triggers", bg: "bg-orange-50 dark:bg-orange-500/10",statusStyle: "text-orange-700 dark:text-orange-300",rangeStyle: "text-orange-700 dark:text-orange-300" },
                { range: "Above 15%", status: "Auto-Paused 🚨",desc: "360airo automatically pauses your campaign — follow the Restart Paused Guide",    bg: "bg-red-50 dark:bg-red-500/10",      statusStyle: "text-red-700 dark:text-red-300",      rangeStyle: "text-red-700 dark:text-red-300" },
              ].map((row) => (
                <div key={row.range}
                  className={`grid grid-cols-3 gap-4 px-5 py-3 ${row.bg}`}>
                  <span className={`text-xs font-mono font-bold ${row.rangeStyle}`}>
                    {row.range}
                  </span>
                  <span className={`text-xs font-bold ${row.statusStyle}`}>
                    {row.status}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {row.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Best practices */}
        <section className="mb-10" id="best-practices">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Best Practices for Bounce Shield
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Apply these four practice groups consistently across all 360airo
            campaigns to keep your bounce rate well below the 15% threshold
            and maintain a strong sender reputation.
          </p>

          <div className="space-y-5">
            {practiceGroups.map((group) => (
              <div key={group.id} id={group.id}
                className={`rounded-xl overflow-hidden border ${group.border}`}>
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${group.border} ${group.headerBg}`}>
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center
                    text-xl flex-shrink-0 ${group.bg}`}>
                    {group.icon}
                  </span>
                  <p className={`text-sm font-bold ${group.style}`}>{group.label}</p>
                </div>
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

        {/* Bounce shield checklist */}
        <section className="mb-10" id="checklist">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Bounce Shield Checklist
          </h2>
          <div className="rounded-xl overflow-hidden border
            border-emerald-200 dark:border-emerald-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-emerald-200 dark:border-emerald-500/30
              bg-emerald-50 dark:bg-emerald-500/10">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                🛡️
              </span>
              <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                Apply every item below to maintain a healthy bounce rate
              </p>
            </div>
            <div className="divide-y divide-emerald-100 dark:divide-emerald-500/20">
              {[
                { icon: "✅", label: "360airo email validation enabled — all addresses verified before campaign launch",       bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🧹", label: "Hard bounces removed from lists immediately after every campaign",                     bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "📊", label: "Bounce rates monitored regularly — alerts configured for unusual spikes",              bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🌐", label: "Domain blacklist check completed via MXToolbox — no listings found",                   bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "🔐", label: "SPF, DKIM, and DMARC all configured and passing for sending domain",                  bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🏢", label: "Sending from reputable ESP — Google Workspace or Office 365",                         bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "🚫", label: "No purchased or scraped lists — only clean, sourced, verified prospects",             bg: "bg-white dark:bg-slate-800/30" },
                { icon: "📈", label: "Sending volume consistent — no sudden spikes after low-activity periods",             bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "🔥", label: "Email warmup active for all new accounts and domains",                                bg: "bg-white dark:bg-slate-800/30" },
                { icon: "📋", label: "List segmented correctly — prospects matched to relevant campaign content",           bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
              ].map((row) => (
                <div key={row.label}
                  className={`flex items-center gap-4 px-5 py-3 ${row.bg}`}>
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center
                    text-base flex-shrink-0
                    bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                    {row.icon}
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 flex-1">{row.label}</p>
                  <span className="flex-shrink-0 w-5 h-5 rounded border-2
                    border-emerald-300 dark:border-emerald-500/50" />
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
            href="/docs/campaigns/human-like-sending-best-practices"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Human-Like Sending Cheat Sheet
          </Link>
          <Link
            href="/docs/campaigns/best-time-to-send-emails"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Best Time to Send Emails <ChevronRight className="w-4 h-4" />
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
            { href: "#what-is-bounce-shield", label: "🛡️ What Is Bounce Shield" },
            { href: "#auto-protection",       label: "🤖 Auto Protection" },
            { href: "#bounce-rate-reference", label: "📊 Bounce Rate Ranges" },
            { href: "#best-practices",        label: "✅ 4 Practice Groups" },
            { href: "#checklist",             label: "📋 10-Item Checklist" },
            { href: "#related",               label: "Related Articles" },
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

        {/* Bounce rate quick reference */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Bounce Rate Ranges
          </p>
          <div className="space-y-1.5">
            {[
              { range: "< 2%",    label: "Excellent",    style: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30" },
              { range: "2–5%",    label: "Good",         style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { range: "5–10%",   label: "Warning",      style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { range: "10–15%",  label: "Critical",     style: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30" },
              { range: "> 15%",   label: "Auto-Paused",  style: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-500/30" },
            ].map((r) => (
              <div key={r.range}
                className={`flex items-center justify-between px-2 py-1.5 rounded-lg border ${r.style}`}>
                <span className="text-xs font-mono font-bold">{r.range}</span>
                <span className="text-xs font-bold">{r.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 practice groups quick-nav */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            4 Practice Groups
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
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <span className="text-sm flex-shrink-0">🤖</span>
            <p className="text-xs leading-relaxed text-red-700 dark:text-red-300">
              360airo auto-pauses campaigns at 15% daily
              bounce rate to protect your sender reputation.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">✅</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              Target under 2% bounce rate — run email
              validation on every new list before launch.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">🔍</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Check MXToolbox weekly — blacklisted domains
              cannot run campaigns on 360airo.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}