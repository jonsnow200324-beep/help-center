import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ReviewStage = {
  icon: string;
  label: string;
  threshold: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  headerBg: string;
  style: string;
};

type BestPractice = {
  icon: string;
  label: string;
  desc: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const reviewStages: ReviewStage[] = [
  {
    icon: "✅",
    label: "Healthy",
    threshold: "Open rate above 20%",
    desc: "Your account is in good standing. 360airo's automated audit system has reviewed your campaigns and found your open rates within acceptable limits. Keep applying best practices to maintain this status.",
    badge: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    headerBg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
  },
  {
    icon: "⚠️",
    label: "Under Review",
    threshold: "Open rate drops below 20%",
    desc: "Your account has been flagged for review by 360airo's automated audit system. The 360airo team will review your campaigns, suggest best practices, and expect you to act on them. Your campaigns continue sending during review — but you must improve your open rates.",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "🚫",
    label: "Campaigns Suspended",
    threshold: "Open rate drops below 10%",
    desc: "Sending has been suspended from the affected email account. A low open rate at this level damages your own sender reputation and also affects other 360airo users sharing the same IP infrastructure. The 360airo team will review your account before reactivation.",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    headerBg: "bg-red-50 dark:bg-red-500/10",
    style: "text-red-700 dark:text-red-300",
  },
  {
    icon: "⛔",
    label: "Permanently Suspended",
    threshold: "Repeated drops or guidelines ignored",
    desc: "If your open rates continue to decrease after reactivation, or if you are found not incorporating the best practices recommended by the 360airo team, sending will be permanently suspended from all your accounts.",
    badge: "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300",
    border: "border-slate-300 dark:border-slate-600",
    bg: "bg-slate-100 dark:bg-slate-800/60",
    headerBg: "bg-slate-100 dark:bg-slate-800/60",
    style: "text-slate-700 dark:text-slate-300",
  },
];

const bestPractices: BestPractice[] = [
  {
    icon: "🎯",
    label: "Target a relevant prospect list",
    desc: "Only send to prospects who are genuinely relevant to your offer. A targeted list consistently delivers higher open rates than a broad, untargeted one.",
  },
  {
    icon: "✍️",
    label: "Write personalised subject lines",
    desc: "Personalised, specific subject lines significantly outperform generic ones. Use merge tags for first name, company name, or industry to boost open rates.",
  },
  {
    icon: "🧹",
    label: "Clean your prospect list regularly",
    desc: "Remove invalid emails, catch-all domains, and previously bounced addresses before adding them to any campaign. A clean list keeps bounce rates low and open rates healthy.",
  },
  {
    icon: "📬",
    label: "Warm up new email accounts",
    desc: "Never start a cold email campaign from a brand-new email account. Warm up the account gradually over 2–4 weeks to build sender reputation before sending at full volume.",
  },
  {
    icon: "📉",
    label: "Monitor open and bounce rates daily",
    desc: "Check your campaign analytics daily during active sending. Pause campaigns immediately if open rates drop sharply or bounce rates spike — do not wait for the automated audit to catch it.",
  },
  {
    icon: "🚫",
    label: "Remove unresponsive prospects",
    desc: "Prospects who have not opened any of your emails after 3–4 follow-ups should be removed or moved to a re-engagement campaign. Continuing to email unresponsive contacts drives down your open rate over time.",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Campaign Emails Not Being Sent",    href: "/docs/campaigns/campaign-emails-not-sent" },
  { label: "Best Practices for Cold Emailing",  href: "/docs/campaigns/cold-email-best-practices" },
  { label: "Billing FAQs",                      href: "/docs/billing/billing-faqs" },
  { label: "Managing Agency",                   href: "/docs/agency/managing-agency" },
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

export default function SuspendedCampaignsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Suspended Campaigns</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-red-100 to-slate-200
            dark:from-red-900/40 dark:to-slate-700/40 text-2xl">
            ⛔
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Suspended Campaigns
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn about 360airo's automated account review process for low open
          rates and how to avoid campaign suspension by following sending best
          practices.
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
            ⛔ 4 review stages — keep open rate above 20%
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Overview
          </h2>
          <p className="text-sm leading-relaxed mb-2 text-slate-500 dark:text-slate-400">
            360airo audits all user accounts periodically using an automated
            system that monitors open rates and bounce rates. This process
            protects the sender reputation of every user on the platform —
            including other 360airo users who share the same IP infrastructure
            as your account.
          </p>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            There are four account states — Healthy, Under Review, Suspended,
            and Permanently Suspended. Your account moves through these states
            based on your campaign open rate. The two critical thresholds are
            20% (triggers review) and 10% (triggers suspension).
          </p>

          {/* Threshold visual */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40 mb-5">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-4 text-center
              uppercase tracking-widest">
              Open Rate Thresholds
            </p>
            <div className="relative h-6 rounded-full overflow-hidden flex mb-4">
              <div className="w-[40%] bg-emerald-400 dark:bg-emerald-500 flex items-center
                justify-center text-xs font-bold text-white">
                Above 20%
              </div>
              <div className="w-[30%] bg-amber-400 dark:bg-amber-500 flex items-center
                justify-center text-xs font-bold text-white">
                10–20%
              </div>
              <div className="w-[20%] bg-red-400 dark:bg-red-500 flex items-center
                justify-center text-xs font-bold text-white">
                Below 10%
              </div>
              <div className="w-[10%] bg-slate-500 dark:bg-slate-600 flex items-center
                justify-center text-xs font-bold text-white">
                ⛔
              </div>
            </div>
            <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">✅ Healthy</span>
              <span className="text-amber-600 dark:text-amber-400 font-bold">⚠️ Under Review</span>
              <span className="text-red-600 dark:text-red-400 font-bold">🚫 Suspended</span>
              <span className="text-slate-600 dark:text-slate-400 font-bold">⛔ Permanent</span>
            </div>
          </div>

          <NoteBlock
            noteType="warning"
            note="360airo's audit is an automated machine process — it runs periodically across all accounts and flags low open rates without manual review. Act quickly when you receive an 'Under Review' notification to avoid suspension."
          />
        </section>

        {/* 4 review stages */}
        <section className="mb-10" id="stages">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            4 Account Review Stages
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Understanding which stage your account is in — and what triggers
            each stage — is key to keeping your 360airo campaigns running.
          </p>

          <div className="space-y-4">
            {reviewStages.map((stage, i) => (
              <div key={stage.label}
                className={`rounded-xl overflow-hidden border ${stage.border}`}>
                {/* Stage header */}
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${stage.border} ${stage.headerBg}`}>
                  <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                    text-2xl flex-shrink-0 ${stage.badge}`}>
                    {stage.icon}
                  </span>
                  <div className="flex-1">
                    <p className={`text-sm font-bold ${stage.style}`}>{stage.label}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      📊 {stage.threshold}
                    </p>
                  </div>
                  {/* Stage number badge */}
                  <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center
                    justify-center text-xs font-mono font-bold
                    bg-white dark:bg-slate-800/60 text-slate-500 dark:text-slate-400
                    border border-slate-200 dark:border-slate-700">
                    {i + 1}
                  </span>
                </div>
                {/* Stage body */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/30">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {stage.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-3">
            <NoteBlock
              noteType="info"
              note="When your campaigns are suspended (below 10%), the 360airo team will audit your campaigns, suggest best practices, and reactivate your account. You are expected to incorporate these practices immediately after reactivation."
            />
            <NoteBlock
              noteType="warning"
              note="Permanent suspension applies to all sending accounts on your 360airo profile — not just the one that triggered the review. Protect all your accounts by maintaining healthy open rates across every campaign."
            />
          </div>
        </section>

        {/* Reactivation process */}
        <section className="mb-10" id="reactivation">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Reactivation Process
          </h2>
          <div className="rounded-xl overflow-hidden border
            border-blue-200 dark:border-blue-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-500/10">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                🔄
              </span>
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300">
                What happens after suspension — reactivation steps
              </p>
            </div>
            <div className="divide-y divide-blue-100 dark:divide-blue-500/20">
              {[
                { icon: "🤖", label: "Automated audit flags your account",    desc: "360airo's machine audit detects your open rate has dropped below 10% and automatically suspends sending from the affected email account.", bg: "bg-white dark:bg-slate-800/30" },
                { icon: "📋", label: "360airo team reviews your campaigns",   desc: "The 360airo team manually reviews your campaign content, prospect list quality, sending schedule, and overall setup to identify the root cause.", bg: "bg-blue-50/50 dark:bg-blue-500/5" },
                { icon: "📩", label: "Best practice recommendations sent",    desc: "The 360airo team sends you specific best practice recommendations tailored to the issues found in your campaigns.", bg: "bg-white dark:bg-slate-800/30" },
                { icon: "✅", label: "Account reactivated under review",      desc: "Your campaigns are reactivated and your account is placed in 'Under Review' status. You are expected to act on all recommendations immediately.", bg: "bg-blue-50/50 dark:bg-blue-500/5" },
                { icon: "📈", label: "Maintain open rates above 20%",         desc: "Continue improving your open rates above the 20% threshold. Failure to improve or incorporate the recommended practices will result in permanent suspension.", bg: "bg-white dark:bg-slate-800/30" },
              ].map((item) => (
                <div key={item.label}
                  className={`flex items-start gap-4 px-5 py-3 ${item.bg}`}>
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center
                    text-base flex-shrink-0 mt-0.5
                    bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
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
        </section>

        {/* Best practices */}
        <section className="mb-10" id="best-practices">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Best Practices to Avoid Suspension
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these best practices consistently to keep your 360airo
            open rates above 20% and your campaigns running without
            interruption.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {bestPractices.map((bp) => (
              <div key={bp.label}
                className="flex items-start gap-3 p-4 rounded-xl
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                <span className="w-9 h-9 rounded-xl flex items-center justify-center
                  text-xl flex-shrink-0
                  bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                  {bp.icon}
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                    {bp.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {bp.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/docs/campaigns/cold-email-best-practices"
            className="group flex items-center justify-between p-4 rounded-xl
              transition-all border border-emerald-200 dark:border-emerald-500/30
              bg-emerald-50 dark:bg-emerald-500/10 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg flex items-center justify-center text-xl
                bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                📘
              </span>
              <div>
                <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300 mb-0.5">
                  Best Practices for Cold Emailing
                </p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400">
                  Read the full 360airo cold email best practices guide to
                  maximise your open rates and protect your sender reputation
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 flex-shrink-0 transition-transform
              group-hover:translate-x-0.5 text-emerald-400 dark:text-emerald-500" />
          </Link>
        </section>

        {/* Support CTA */}
        <section className="mb-10" id="support">
          <div className="flex items-center gap-4 p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-3xl flex-shrink-0">💬</span>
            <div className="flex-1">
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300 mb-1">
                Account suspended or under review?
              </p>
              <p className="text-xs leading-relaxed text-blue-600 dark:text-blue-400 mb-3">
                If your 360airo account has been suspended or flagged for
                review and you need help understanding the next steps, reach
                out to the support team — we are glad to assist.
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
            href="/docs/campaigns/campaign-emails-not-sent"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Campaign Emails Not Being Sent
          </Link>
          <Link
            href="/docs/campaigns/cold-email-best-practices"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Best Practices for Cold Emailing <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",       label: "⛔ Overview" },
            { href: "#stages",         label: "📊 4 Review Stages" },
            { href: "#reactivation",   label: "🔄 Reactivation Process" },
            { href: "#best-practices", label: "✅ Best Practices" },
            { href: "#support",        label: "💬 Support" },
            { href: "#related",        label: "Related Articles" },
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

        {/* Threshold quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Open Rate Thresholds
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "✅", label: "Healthy",      threshold: "> 20%",    style: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30" },
              { icon: "⚠️", label: "Under Review", threshold: "10–20%",  style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "🚫", label: "Suspended",    threshold: "< 10%",   style: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-500/30" },
              { icon: "⛔", label: "Permanent",    threshold: "Repeated", style: "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600" },
            ].map((t) => (
              <a key={t.label} href="#stages"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${t.style}`}>
                <span className="text-base flex-shrink-0">{t.icon}</span>
                <span className="text-xs font-bold flex-1">{t.label}</span>
                <span className="text-xs font-mono opacity-70">{t.threshold}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Reactivation steps quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Reactivation Flow
          </p>
          <div className="space-y-1">
            {[
              { icon: "🤖", label: "Auto audit flags account" },
              { icon: "📋", label: "Team reviews campaigns" },
              { icon: "📩", label: "Best practices sent" },
              { icon: "✅", label: "Account reactivated" },
              { icon: "📈", label: "Maintain above 20%" },
            ].map((s, i, arr) => (
              <div key={s.label} className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 py-1 text-xs
                  text-slate-500 dark:text-slate-400">
                  <span>{s.icon}</span>
                  <span>{s.label}</span>
                </div>
                {i < arr.length - 1 && (
                  <div className="w-px h-3 bg-slate-300 dark:bg-slate-600 ml-2" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Open rate below 20% triggers review — act on the
              recommendations immediately to avoid suspension.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <span className="text-sm flex-shrink-0">⛔</span>
            <p className="text-xs leading-relaxed text-red-700 dark:text-red-300">
              Permanent suspension affects all sending accounts —
              not just the one that triggered the review.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">🧹</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              Clean your prospect list and warm up new accounts —
              the two fastest ways to improve open rates.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}