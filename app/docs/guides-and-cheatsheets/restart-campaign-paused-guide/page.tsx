import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type BounceReason = {
  icon: string;
  label: string;
  desc: string;
};

type RestartStep = {
  step: number;
  icon: string;
  label: string;
  desc: string;
  note?: string;
  noteType?: "info" | "warning" | "success";
  border: string;
  bg: string;
  headerBg: string;
  style: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const bounceReasons: BounceReason[] = [
  {
    icon: "📋",
    label: "Outdated prospect list",
    desc: "Email lists that have not been cleaned recently accumulate inactive accounts, role-based addresses, and hard-bounced IDs that generate bounces on every send.",
  },
  {
    icon: "👤",
    label: "Reaching out to non-business emails",
    desc: "Personal email addresses (Gmail, Yahoo, Hotmail) used in B2B prospecting lists have significantly higher bounce rates and lower deliverability than verified business addresses.",
  },
  {
    icon: "🏢",
    label: "Organisational email blocks",
    desc: "Healthcare organisations, government agencies, and large enterprises often block all external inbound email at the domain or firewall level — causing bounces that cannot be resolved.",
  },
  {
    icon: "🚨",
    label: "Content flagged as spam",
    desc: "If your email content has been marked as spam by enough recipients, ISPs begin routing — and eventually bouncing — your emails before they reach other prospects in the same domain.",
  },
];

const restartSteps: RestartStep[] = [
  {
    step: 1,
    icon: "🧹",
    label: "Clean your email list",
    desc: "Remove all inactive and hard-bounced email addresses from your prospect list. Over time, lists accumulate invalid IDs that damage sender reputation on every send. Pay specific attention to entire domains — if you are seeing repeated bounces from a specific domain, remove all addresses from that domain during your cleanup.",
    note: "If you notice a high volume of bounces from a specific company domain (e.g. all emails to @company.com bouncing), that domain is likely blocking external emails entirely. Eliminate all contacts from that domain from your list.",
    noteType: "warning",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    headerBg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
  },
  {
    step: 2,
    icon: "📎",
    label: "Remove all attachments",
    desc: "Do not include any attachments in cold email campaigns. Attachments are a major spam and bounce trigger — especially for organisations with strict inbound email policies. Share resources via links to hosted content instead.",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
  },
  {
    step: 3,
    icon: "🌐",
    label: "Use a verified business domain",
    desc: "Send all campaigns from email addresses on a verified, company-owned business domain — for example john@yourcompany.com. Never send cold campaigns from free email service providers like Gmail.com, Yahoo.com, Outlook.com, or similar. Free provider addresses have weaker reputation signals and are flagged more aggressively by spam filters.",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    step: 4,
    icon: "🔍",
    label: "Run a blacklist check",
    desc: "Check that your sending email domain is not listed on any global email blacklists. 360airo takes domain blacklistings extremely seriously and will not allow campaigns to run from a blacklisted domain. Use MXToolbox Blacklist Check to verify your domain's status before attempting to restart your campaign.",
    note: "Use MXToolbox (mxtoolbox.com/blacklists.aspx) to check your domain against all major blacklists. If your domain is blacklisted, you must resolve the blacklisting before 360airo can reactivate your campaigns.",
    noteType: "warning",
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    headerBg: "bg-red-50 dark:bg-red-500/10",
    style: "text-red-700 dark:text-red-300",
  },
  {
    step: 5,
    icon: "🧪",
    label: "Run the 360airo spam test",
    desc: "Use 360airo's built-in spam test report to check your SPF and DKIM authentication status for the sending email account. Misconfigured or missing SPF and DKIM records are a direct cause of bounces and spam classification. Fix any authentication failures identified before restarting your campaign.",
    note: "The spam test also checks for harmful HTML, broken links, phishing risk signals, and IP blacklistings — run it after making all other changes to get a full pre-restart health check.",
    noteType: "info",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
  {
    step: 6,
    icon: "✍️",
    label: "Review and fix campaign content",
    desc: "Audit your email subject lines and body copy for spam-trigger keywords and phrases. Words like 'free', 'guaranteed', 'act now', 'click here', and similar phrases trigger spam filters and cause emails to bounce or be silently discarded. Replace all flagged words with natural, professional, conversational language.",
    note: "Read the 360airo Common Spam-Trigger Words guide for a full list of flagged words and safe replacement alternatives to use in your campaigns.",
    noteType: "info",
    border: "border-pink-200 dark:border-pink-500/30",
    bg: "bg-pink-50 dark:bg-pink-500/10",
    headerBg: "bg-pink-50 dark:bg-pink-500/10",
    style: "text-pink-700 dark:text-pink-300",
  },
  {
    step: 7,
    icon: "📊",
    label: "Reduce sending volume",
    desc: "Keep your sending volume below 150 emails per day per email account after restarting a previously paused campaign. High-volume sending immediately after a bounce-related pause re-triggers spam filters and risks immediate re-suspension. Gradually increase volume only after your open and bounce rates stabilise at healthy levels.",
    note: "For accounts that were paused due to high bounces, start at 20–30 emails per day on restart — not the 150 maximum — and increase gradually over 1–2 weeks as metrics improve.",
    noteType: "warning",
    border: "border-cyan-200 dark:border-cyan-500/30",
    bg: "bg-cyan-50 dark:bg-cyan-500/10",
    headerBg: "bg-cyan-50 dark:bg-cyan-500/10",
    style: "text-cyan-700 dark:text-cyan-300",
  },
  {
    step: 8,
    icon: "✅",
    label: "Use 360airo's email validation",
    desc: "360airo's built-in email validation automatically blocks sending to unverified email addresses before your campaign launches. Do not force-push or override blocked email IDs unless you are absolutely certain the address is valid — every forced send to an invalid address increases your bounce count and damages sender reputation further.",
    note: "The email validation feature is your strongest first-line defence against high bounce rates. Always run validation on any new prospect list before adding it to an active campaign.",
    noteType: "success",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    headerBg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Avoid Spam Cheat Sheet",           href: "/docs/campaigns/avoid-spam-cheat-sheet" },
  { label: "New Campaign Review Guide",        href: "/docs/campaigns/new-campaign-launch-review" },
  { label: "Best Practices for Cold Emailing", href: "/docs/campaigns/cold-email-best-practices" },
  { label: "Common Spam-Trigger Words",        href: "/docs/campaigns/common-spam-trigger-words" },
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

export default function RestartCampaignPausedPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Restart Campaign Paused Guide</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-amber-100 to-red-200
            dark:from-amber-900/40 dark:to-red-800/40 text-2xl">
            ⏸️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Restart Campaign Paused Guide
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          When a campaign receives too many bounces, 360airo automatically
          pauses it to protect your sender email reputation. Too many bounces
          damage both your email account health and domain health — and can
          cause all future emails to land in spam. Follow this guide to
          identify the root cause, implement the required fixes, and get your
          campaigns running again.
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
            ⏸️ 4 bounce causes · 8 restart steps · contact support to reactivate
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Why campaigns are paused */}
        <section className="mb-10" id="why-paused">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Why 360airo Pauses Campaigns Automatically
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            When a campaign accumulates too many bounce events, 360airo's
            automated system pauses it immediately. This is a protective
            measure — not a penalty. Continuing to send from a damaged account
            would worsen your domain reputation, affect other 360airo users
            sharing the same IP infrastructure, and cause all future emails
            from your account to route directly to spam.
          </p>

          <NoteBlock
            noteType="warning"
            note="Campaigns paused due to high bounces cannot be restarted by the user alone. After implementing all the fixes in this guide, you must contact the 360airo support team to request a campaign review and reactivation."
          />
        </section>

        {/* Common bounce reasons */}
        <section className="mb-10" id="bounce-reasons">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Common Reasons for High Bounce Rates
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Identify which of these factors is contributing to your campaign's
            high bounce rate before attempting to restart.
          </p>

          <div className="space-y-2">
            {bounceReasons.map((reason, i) => (
              <div key={reason.label}
                className={`flex items-start gap-4 px-4 py-3 rounded-xl border
                  border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-base
                  flex-shrink-0 bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300">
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

        {/* 8 restart steps */}
        <section className="mb-10" id="restart-steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            8 Steps to Get Your Campaigns Running Again
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Complete every step below before contacting 360airo support to
            request campaign reactivation. Partial fixes will not be
            sufficient — the support team reviews all changes before enabling
            your campaign.
          </p>

          <div className="space-y-4">
            {restartSteps.map((step) => (
              <div key={step.step}
                className={`rounded-xl overflow-hidden border ${step.border}`}>
                {/* Step header */}
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${step.border} ${step.headerBg}`}>
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center
                    text-xl flex-shrink-0 ${step.bg}`}>
                    {step.icon}
                  </span>
                  <p className={`flex-1 text-sm font-bold ${step.style}`}>
                    {step.label}
                  </p>
                  <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center
                    justify-center text-xs font-mono font-bold
                    bg-white dark:bg-slate-800/60 text-slate-500 dark:text-slate-400
                    border border-slate-200 dark:border-slate-700">
                    {step.step}
                  </span>
                </div>
                {/* Step body */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/30 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                  {step.note && step.noteType && (
                    <NoteBlock note={step.note} noteType={step.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* After implementing changes — contact support */}
        <section className="mb-10" id="contact-support">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Contact 360airo Support to Reactivate Your Campaign
          </h2>

          <div className="rounded-xl overflow-hidden border
            border-blue-200 dark:border-blue-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-500/10">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                💬
              </span>
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300">
                What to do after completing all 8 steps
              </p>
            </div>
            <div className="divide-y divide-blue-100 dark:divide-blue-500/20">
              {[
                { icon: "✅", label: "Confirm all 8 steps are completed",      desc: "Do not contact support until every step in this guide has been fully implemented — partial fixes will not be approved for reactivation.", bg: "bg-white dark:bg-slate-800/30" },
                { icon: "📧", label: "Contact 360airo support via email or chat", desc: "Reach out to the 360airo support team via email at support@360airo.com or via the in-app chat. Include your campaign name and the changes you have made.", bg: "bg-blue-50/50 dark:bg-blue-500/5" },
                { icon: "🔍", label: "360airo team reviews your campaign",      desc: "The 360airo support team will review your campaign configuration, sending domain health, email list quality, and content before approving reactivation.", bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🚀", label: "Campaign reactivated",                   desc: "Once the review is complete and all issues are resolved, the 360airo team will reactivate your campaign. Start at low volume and monitor metrics closely.", bg: "bg-blue-50/50 dark:bg-blue-500/5" },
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

          <div className="mt-4 flex items-center gap-4 p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-3xl flex-shrink-0">📧</span>
            <div className="flex-1">
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300 mb-1">
                Ready to restart? Contact 360airo support
              </p>
              <p className="text-xs leading-relaxed text-blue-600 dark:text-blue-400 mb-3">
                After implementing all 8 fixes in this guide, reach out to
                the 360airo team via email or in-app chat. Our team will
                review your campaign and reactivate it once all issues are
                resolved.
              </p>
              <div className="flex gap-3 flex-wrap">
                <Link
                  href="mailto:support@360airo.com"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs
                    font-bold transition-all
                    bg-blue-600 dark:bg-blue-500 text-white
                    hover:bg-blue-700 dark:hover:bg-blue-600">
                  📧 Email support@360airo.com
                </Link>
                <Link
                  href="/support"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs
                    font-bold transition-all border
                    border-blue-300 dark:border-blue-500/50
                    text-blue-700 dark:text-blue-300
                    hover:bg-blue-100 dark:hover:bg-blue-500/20">
                  💬 Open in-app chat
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Quick reference checklist */}
        <section className="mb-10" id="checklist">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Restart Checklist — All 8 Steps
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
                Complete every step before contacting 360airo support
              </p>
            </div>
            <div className="divide-y divide-emerald-100 dark:divide-emerald-500/20">
              {[
                { icon: "🧹", label: "Email list cleaned — hard bounces and inactive IDs removed",          bg: "bg-white dark:bg-slate-800/30" },
                { icon: "📎", label: "All attachments removed from campaign emails",                        bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "🌐", label: "Sending from verified business domain — not free email provider",     bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🔍", label: "Domain blacklist check completed via MXToolbox — no blacklistings",  bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "🧪", label: "360airo spam test run — SPF and DKIM passing, no flags",             bg: "bg-white dark:bg-slate-800/30" },
                { icon: "✍️", label: "Campaign content reviewed — all spam-trigger words removed",         bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "📊", label: "Daily sending volume reduced to below 150 emails per account",       bg: "bg-white dark:bg-slate-800/30" },
                { icon: "✅", label: "Email validation enabled — no blocked IDs force-pushed",             bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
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
            href="/docs/campaigns/avoid-spam-cheat-sheet"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Avoid Spam Cheat Sheet
          </Link>
          <Link
            href="/docs/campaigns/new-campaign-launch-review"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            New Campaign Review Guide <ChevronRight className="w-4 h-4" />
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
            { href: "#why-paused",      label: "⏸️ Why Campaigns Pause" },
            { href: "#bounce-reasons",  label: "↩️ 4 Bounce Causes" },
            { href: "#restart-steps",   label: "🔧 8 Restart Steps" },
            { href: "#contact-support", label: "💬 Contact Support" },
            { href: "#checklist",       label: "✅ Restart Checklist" },
            { href: "#related",         label: "Related Articles" },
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

        {/* 8 steps quick-nav */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            8 Restart Steps
          </p>
          <div className="space-y-1.5">
            {restartSteps.map((s) => (
              <a key={s.step} href="#restart-steps"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${s.border} ${s.bg}`}>
                <span className="text-base flex-shrink-0">{s.icon}</span>
                <span className={`text-xs font-bold line-clamp-1 flex-1 ${s.style}`}>
                  {s.label}
                </span>
                <span className="text-xs font-mono opacity-50 flex-shrink-0">{s.step}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Bounce causes quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            4 Bounce Causes
          </p>
          <div className="space-y-1">
            {bounceReasons.map((r) => (
              <a key={r.label} href="#bounce-reasons"
                className="flex items-center gap-2 py-0.5 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-amber-600 dark:hover:text-amber-400">
                <span>{r.icon}</span>
                <span className="line-clamp-1">{r.label}</span>
              </a>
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
              Campaigns cannot be self-restarted — contact
              360airo support after completing all 8 steps.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <span className="text-sm flex-shrink-0">🔍</span>
            <p className="text-xs leading-relaxed text-red-700 dark:text-red-300">
              Check your domain on MXToolbox blacklists before
              requesting reactivation — blacklisted domains are blocked.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-cyan-200 dark:border-cyan-500/30
            bg-cyan-50 dark:bg-cyan-500/10">
            <span className="text-sm flex-shrink-0">📊</span>
            <p className="text-xs leading-relaxed text-cyan-700 dark:text-cyan-300">
              On restart, begin at 20–30 emails/day — not the
              150 maximum — and ramp slowly as metrics improve.
            </p>
          </div>
        </div>

        {/* Support CTA */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <Link
            href="mailto:support@360airo.com"
            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl
              text-xs font-bold transition-all w-full
              bg-blue-600 dark:bg-blue-500 text-white
              hover:bg-blue-700 dark:hover:bg-blue-600">
            📧 Email 360airo Support
          </Link>
        </div>
      </aside>
    </div>
  );
}