import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type TroubleshootStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  path?: string[];
  subItems?: { icon: string; label: string; desc: string }[];
  noteType?: "info" | "warning" | "success";
  note?: string;
  badge: string;
  border: string;
  bg: string;
  headerBg: string;
  style: string;
  numColor: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const troubleshootSteps: TroubleshootStep[] = [
  {
    num: 1,
    icon: "📧",
    title: "Check Your Email Account",
    desc: "Navigate to your email accounts settings and look for any red status indicators on your sending account. A red indicator means there is an authentication or connectivity error with your email provider.",
    path: ["Settings", "Email", "Email Accounts", "Select Account"],
    subItems: [
      {
        icon: "🔴",
        label: "Red status indicator",
        desc: "If you see a red indicator, click on it to read the error message. Contact your email service provider with the exact error message to resolve the authentication or connection issue.",
      },
    ],
    noteType: "warning",
    note: "Common causes include expired OAuth tokens, changed passwords, revoked app permissions, or blocked SMTP ports. Re-authenticating your email account resolves most red-status errors.",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    headerBg: "bg-red-50 dark:bg-red-500/10",
    style: "text-red-700 dark:text-red-300",
    numColor: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
  },
  {
    num: 2,
    icon: "🗓️",
    title: "Check the Campaign Schedule",
    desc: "Most sending issues are caused by campaigns not being scheduled for the correct day, time, or time zone. Open your campaign's Schedule settings and verify all three are configured correctly.",
    path: ["Select Campaign", "Campaign Settings", "Schedule"],
    subItems: undefined,
    noteType: "info",
    note: "If your campaign's schedule is set to a timezone that is ahead of your local time, emails may appear to not be sending when they are actually queued for a later time window. Always double-check the timezone setting.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
    numColor: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
  },
  {
    num: 3,
    icon: "📊",
    title: "Check Global Sending Limits",
    desc: "Your campaign or email account may have reached its daily sending limit. 360airo sets conservative defaults to protect your sender reputation — verify the limits and increase them if needed.",
    path: ["Select Campaign", "Campaign Settings", "Global Sending Limits"],
    subItems: [
      {
        icon: "📬",
        label: "Email account limit",
        desc: "Default is 100 emails per day per email account. Click Edit to increase or decrease this limit based on your account's warming stage.",
      },
      {
        icon: "📋",
        label: "Campaign limit",
        desc: "Default is 50 emails per day per campaign. Click Edit to adjust this limit independently of the account-level cap.",
      },
    ],
    noteType: "warning",
    note: "Increasing sending limits too quickly on a new email account can damage your sender reputation. Only increase limits gradually and in line with your IP/domain warming schedule.",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
    numColor: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
  },
  {
    num: 4,
    icon: "❌",
    title: "Check for Campaign Errors",
    desc: "Open the Errors section under Campaign Settings to identify invalid emails or missing merge tags that may be blocking sending for some or all of your prospects.",
    path: ["Select Campaign", "Campaign Settings", "Errors"],
    subItems: [
      {
        icon: "🚫",
        label: "Invalid emails / errored domains",
        desc: "If many prospects from the same domain are in error, the receiving domain is likely rejecting your messages. Clean your prospect list and remove all prospects with errored domains.",
      },
      {
        icon: "🏷️",
        label: "Missing merge tags",
        desc: "If your email template references a merge tag (e.g. {{first_name}}) that is missing from a prospect's data, sending will be blocked for that prospect. Fix the merge tag data in the prospect record.",
      },
    ],
    noteType: "info",
    note: "A high error rate from the same domain usually indicates a domain-level block or strict spam filter at the receiving end — removing these prospects prevents them from harming your overall campaign health score.",
    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
    border: "border-orange-200 dark:border-orange-500/30",
    bg: "bg-orange-50 dark:bg-orange-500/10",
    headerBg: "bg-orange-50 dark:bg-orange-500/10",
    style: "text-orange-700 dark:text-orange-300",
    numColor: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
  },
  {
    num: 5,
    icon: "🔘",
    title: "Check the Campaign Step Type",
    desc: "If your campaign steps are configured as Manual, they function as individual tasks — not automated sends. Manual steps will never send automatically and require you to action each one via the 360airo extension.",
    path: ["Select Campaign", "Campaign Steps", "Step Type"],
    subItems: [
      {
        icon: "🖐️",
        label: "Manual steps — run tasks via extension",
        desc: "If you want to keep manual steps, you must execute each task individually using the 360airo Chrome extension. This gives you full control over when each step is sent.",
      },
      {
        icon: "⚡",
        label: "Switch to Auto steps for automated sending",
        desc: "If you want emails to send automatically without manual intervention, recreate the campaign and configure all steps as Auto. Auto steps are processed by 360airo's sending engine on schedule.",
      },
    ],
    noteType: "warning",
    note: "Manual steps are intentionally designed to require human action before sending — they will never auto-send regardless of your schedule settings. If emails are not going out, confirm your steps are set to Auto.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
    numColor: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
  },
  {
    num: 6,
    icon: "🔄",
    title: "Prospect Deletion Causing Campaign Pause",
    desc: "If you delete prospects from a campaign and re-add them, the 360airo scheduling system recognises they were previously contacted and can become confused — causing the campaign to stall or error.",
    path: undefined,
    subItems: [
      {
        icon: "❌",
        label: "Do not delete and re-add prospects",
        desc: "Removing and re-adding the same prospects to a running campaign confuses the scheduling engine because it detects a contact history conflict — leading to campaign errors or stalled sends.",
      },
      {
        icon: "✅",
        label: "Duplicate the campaign instead",
        desc: "Instead of re-adding prospects to the existing campaign, duplicate the campaign and add the prospects to the new duplicate. The fresh campaign has no contact history, so the scheduling system runs cleanly.",
      },
    ],
    noteType: "success",
    note: "Duplicating a campaign is always safer than re-adding prospects to an existing one. The duplicate starts with a clean scheduling state — no history conflicts, no stalled sends.",
    badge: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    headerBg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
    numColor: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Referral Program",     href: "/docs/billing/referral-program" },
  { label: "Suspended Campaigns",  href: "/docs/campaigns/suspended-campaigns" },
  { label: "Managing Agency",      href: "/docs/agency/managing-agency" },
  { label: "Billing FAQs",         href: "/docs/billing/billing-faqs" },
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
    <div className="flex flex-wrap items-center gap-1.5 mt-2">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code className={`text-xs font-mono px-2 py-0.5 rounded ${
            i === arr.length - 1
              ? "bg-green-200 dark:bg-green-500/30 text-green-800 dark:text-green-200 font-bold"
              : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
          }`}>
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

// ─── Page Component ────────────────────────────────────────────────────────────

export default function CampaignEmailsNotSentPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Campaign Emails Not Being Sent</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-red-100 to-amber-200
            dark:from-red-900/40 dark:to-amber-800/40 text-2xl">
            🚨
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Campaign Emails Not Being Sent
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Troubleshoot why your 360airo cold email campaigns are not sending
          with these 6 step-by-step checks — covering email account errors,
          schedule settings, sending limits, prospect errors, step types, and
          scheduling conflicts.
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
            🚨 6 troubleshooting checks
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Overview
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            If your 360airo campaign is not sending emails as expected, work
            through the 6 checks below in order. Most sending issues are
            caused by one of these six root causes — resolving the first one
            that applies to your situation will restore your campaign sending.
          </p>

          {/* 6-check overview grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-5">
            {troubleshootSteps.map((step) => (
              <a key={step.num} href={`#check-${step.num}`}
                className={`flex items-center gap-2 p-3 rounded-xl border
                  transition-all hover:shadow-sm ${step.border} ${step.bg}`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center
                  text-xs font-mono font-bold flex-shrink-0 ${step.numColor}`}>
                  {step.num}
                </span>
                <span className="text-base flex-shrink-0">{step.icon}</span>
                <span className={`text-xs font-bold leading-tight line-clamp-2 ${step.style}`}>
                  {step.title}
                </span>
              </a>
            ))}
          </div>

          <NoteBlock
            noteType="info"
            note="Work through all 6 checks in order before contacting support. In most cases, one of the first four checks resolves the issue. If all six checks pass and sending is still failing, reach out to the 360airo support team."
          />
        </section>

        {/* 6 troubleshoot steps */}
        <section className="mb-10" id="checks">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            6 Troubleshooting Checks
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow each check in sequence. Each one targets a distinct root
            cause — resolve the first one that applies to your campaign.
          </p>

          <div className="space-y-5">
            {troubleshootSteps.map((step) => (
              <div key={step.num} id={`check-${step.num}`}
                className={`rounded-xl overflow-hidden border ${step.border}`}>

                {/* Step header */}
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${step.border} ${step.headerBg}`}>
                  <span className={`w-9 h-9 rounded-full flex items-center justify-center
                    text-sm font-mono font-bold flex-shrink-0 ${step.numColor}`}>
                    {step.num}
                  </span>
                  <span className="text-xl flex-shrink-0">{step.icon}</span>
                  <p className={`text-sm font-bold ${step.style}`}>{step.title}</p>
                </div>

                {/* Step body */}
                <div className="px-5 py-4 space-y-3 bg-white dark:bg-slate-800/30">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                  {step.path && <PathBadges path={step.path} />}

                  {/* Sub-items */}
                  {step.subItems && (
                    <div className="space-y-2 mt-2">
                      {step.subItems.map((sub) => (
                        <div key={sub.label}
                          className={`flex items-start gap-3 p-3 rounded-lg border
                            ${step.border} ${step.bg}`}>
                          <span className="text-base flex-shrink-0 mt-0.5">{sub.icon}</span>
                          <div>
                            <p className={`text-xs font-bold mb-0.5 ${step.style}`}>
                              {sub.label}
                            </p>
                            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                              {sub.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Note */}
                  {step.noteType && step.note && (
                    <NoteBlock note={step.note} noteType={step.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* All checks passed — contact support */}
          <div className="mt-6 flex items-center gap-4 p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-3xl flex-shrink-0">💬</span>
            <div className="flex-1">
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300 mb-1">
                Still not sending after all 6 checks?
              </p>
              <p className="text-xs leading-relaxed text-blue-600 dark:text-blue-400 mb-3">
                If you have worked through all six checks above and your
                360airo campaign is still not sending, please reach out to
                the support team — we are happy to assist and investigate
                further.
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
            href="/docs/billing/referral-program"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Referral Program
          </Link>
          <Link
            href="/docs/campaigns/suspended-campaigns"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Suspended Campaigns <ChevronRight className="w-4 h-4" />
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
            { href: "#overview", label: "🚨 Overview" },
            { href: "#checks",   label: "🔍 6 Checks" },
            { href: "#related",  label: "Related Articles" },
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

        {/* 6 checks quick-nav */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            6 Checks
          </p>
          <div className="space-y-1.5">
            {troubleshootSteps.map((step) => (
              <a key={step.num} href={`#check-${step.num}`}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${step.border} ${step.bg}`}>
                <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold ${step.numColor}`}>
                  {step.num}
                </span>
                <span className="text-base flex-shrink-0">{step.icon}</span>
                <span className={`text-xs font-bold leading-tight line-clamp-1 ${step.style}`}>
                  {step.title.split(" ").slice(0, 3).join(" ")}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Sending limits quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Default Limits
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "📬", label: "Email account", value: "100 / day", style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "📋", label: "Per campaign",  value: "50 / day",  style: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30" },
            ].map((lim) => (
              <div key={lim.label}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border ${lim.style}`}>
                <span className="text-base">{lim.icon}</span>
                <span className="text-xs font-medium flex-1">{lim.label}</span>
                <span className="text-xs font-bold opacity-80">{lim.value}</span>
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
              A red status on your email account means authentication
              has failed — re-connect the account to fix it.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">🔘</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Manual steps never auto-send — switch steps to Auto if
              you want the campaign to run without manual tasks.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">🔄</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              Never delete and re-add prospects — duplicate the campaign
              instead to avoid scheduling conflicts.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}