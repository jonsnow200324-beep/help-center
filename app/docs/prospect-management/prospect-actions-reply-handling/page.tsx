import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ReplyOption = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  detail: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
  tag: string;
};

type SettingPath = {
  icon: string;
  label: string;
  path: string[];
  desc: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type UseCase = {
  icon: string;
  option: string;
  scenario: string;
  outcome: string;
  badge: string;
  border: string;
  bg: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const settingPaths: SettingPath[] = [
  {
    icon: "📊",
    label: "Prospect Sending Limits",
    path: ["Settings", "Prospect Settings", "Prospect Sending Limits"],
    desc: "Control how many emails can be sent to a single prospect within a given time window across all your campaigns.",
    badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    border: "border-indigo-200 dark:border-indigo-500/30",
    bg: "bg-indigo-50 dark:bg-indigo-500/10",
    accentText: "text-indigo-700 dark:text-indigo-300",
  },
  {
    icon: "↩️",
    label: "Reply Handling Settings",
    path: ["Settings", "Prospect Settings", "Reply Handling Settings"],
    desc: "Choose what happens to a prospect — and prospects sharing the same domain — when a reply is received from any of your campaigns.",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-500/30",
    bg: "bg-teal-50 dark:bg-teal-500/10",
    accentText: "text-teal-700 dark:text-teal-300",
  },
];

const replyOptions: ReplyOption[] = [
  {
    num: 1,
    icon: "⏸️",
    title: "Pause prospect in all campaigns when they reply to any campaign",
    desc: "When a prospect replies to any one of your campaigns, 360airo will automatically pause sending to that prospect across every campaign they are enrolled in — not just the one they replied to.",
    detail: "Use this when you want a reply in any campaign to immediately halt all outreach to that prospect so you can handle the conversation manually before any further emails go out.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    accentText: "text-blue-700 dark:text-blue-300",
    tag: "Global pause",
  },
  {
    num: 2,
    icon: "🎯",
    title: "Pause prospect only in the campaign they replied to",
    desc: "When a prospect replies to a specific campaign, 360airo pauses sending only in that campaign. All other campaigns the prospect is enrolled in will continue sending emails as scheduled.",
    detail: "Use this when you are running multiple independent campaigns and want a reply in one campaign to only affect that campaign — letting other sequences continue without interruption.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    accentText: "text-violet-700 dark:text-violet-300",
    tag: "Campaign-level pause",
  },
  {
    num: 3,
    icon: "🌐",
    title: "Pause all prospects from the same domain when anyone replies",
    desc: "When this setting is enabled and a reply is received from any prospect, 360airo automatically pauses campaigns for all other prospects sharing the same email domain — whether the reply came from that prospect, their account, or anyone at their company.",
    detail: "Use this for account-based outreach where you are targeting multiple contacts at the same company. A reply from one contact pauses outreach to everyone at that domain — preventing over-communication with the same organisation.",
    badge: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300",
    border: "border-rose-200 dark:border-rose-500/30",
    bg: "bg-rose-50 dark:bg-rose-500/10",
    accentText: "text-rose-700 dark:text-rose-300",
    tag: "Domain-level pause",
  },
];

const useCases: UseCase[] = [
  {
    icon: "👤",
    option: "Option 1 — Global Pause",
    scenario: "You are running 3 campaigns targeting the same prospect. They reply to Campaign 2.",
    outcome: "360airo immediately pauses sending to this prospect in Campaign 1, Campaign 2, and Campaign 3.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50/50 dark:bg-blue-500/5",
  },
  {
    icon: "🎯",
    option: "Option 2 — Campaign-Level Pause",
    scenario: "You are running 3 campaigns targeting the same prospect. They reply to Campaign 2.",
    outcome: "360airo pauses sending only in Campaign 2. Campaign 1 and Campaign 3 continue sending as scheduled.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50/50 dark:bg-violet-500/5",
  },
  {
    icon: "🏢",
    option: "Option 3 — Domain-Level Pause",
    scenario: 'You are targeting 5 contacts at "acme.com". One of them replies to your email.',
    outcome: 'All campaigns for all 5 contacts at "acme.com" are automatically paused.',
    badge: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300",
    border: "border-rose-200 dark:border-rose-500/30",
    bg: "bg-rose-50/50 dark:bg-rose-500/5",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Prospect History / Timeline",  href: "/docs/prospects/history-timeline" },
  { label: "Change Prospect Ownership",    href: "/docs/prospects/change-owner" },
  { label: "Prospect Category",            href: "/docs/prospects/categories" },
  { label: "Prospect Filters",             href: "/docs/prospects/filters" },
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

function PathBadges({ path, accentFinal }: { path: string[]; accentFinal: string }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              i === arr.length - 1
                ? `${accentFinal} font-bold`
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

export default function ReplyHandlingPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/prospects" className="hover:text-blue-500 dark:hover:text-blue-400">Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Reply Handling</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-teal-100 to-indigo-200
            dark:from-teal-900/40 dark:to-indigo-800/40 text-2xl">
            ↩️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Prospect Actions: Reply Handling
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Set up automatic prospect pausing when replies are received in 360airo. Control
          campaign behaviour for replied prospects at the individual, campaign, or
          domain level.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Is Reply Handling?
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            360airo's Reply Handling feature gives you full control over what happens to your
            campaign sending when a prospect replies. Instead of manually pausing prospects
            after every reply, you can configure 360airo to automatically take the right
            action — whether that's pausing a single campaign, all campaigns, or every prospect
            at the same company domain.
          </p>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            These settings live under <strong className="text-slate-700 dark:text-slate-300">
            Prospect Settings</strong> and give you two key controls: how many emails can be
            sent to a prospect (Sending Limits) and what to do when a reply comes in
            (Reply Handling).
          </p>

          <NoteBlock
            note="Reply Handling settings apply account-wide — they affect all campaigns across your 360airo workspace. Choose the option that best matches your overall outreach strategy."
            noteType="info"
          />
        </section>

        {/* Where to find the settings */}
        <section className="mb-10" id="settings-location">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Where to Find These Settings
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Both reply-related settings are located under Prospect Settings in the 360airo
            dashboard.
          </p>

          <div className="space-y-4">
            {settingPaths.map((setting) => (
              <div
                key={setting.label}
                className={`rounded-xl overflow-hidden border ${setting.border}`}
              >
                {/* Header */}
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${setting.border} ${setting.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${setting.badge}`}>
                    {setting.icon}
                  </span>
                  <div>
                    <p className={`text-xs font-bold ${setting.accentText}`}>
                      {setting.label}
                    </p>
                  </div>
                </div>
                {/* Body */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {setting.desc}
                  </p>
                  {/* Path */}
                  <div className={`flex items-start gap-3 p-3 rounded-lg border
                    ${setting.border} ${setting.bg}`}>
                    <span className="text-sm flex-shrink-0">🗂️</span>
                    <div>
                      <p className={`text-xs font-bold mb-1.5 ${setting.accentText}`}>
                        Navigation path
                      </p>
                      <PathBadges
                        path={setting.path}
                        accentFinal={`${setting.bg.replace("bg-", "bg-").replace("50", "200").replace("500/10", "500/30")} ${setting.accentText}`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3 Reply options */}
        <section className="mb-10" id="reply-options">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            The 3 Reply Handling Options
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Inside <strong className="text-slate-700 dark:text-slate-300">Reply Handling
            Settings</strong>, you have three options to choose from. Select the one that
            matches how you want 360airo to respond when a prospect sends a reply.
          </p>

          {/* Option chooser bar */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60 mb-6">
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Which option should I use?
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/60">
              {[
                {
                  icon: "⏸️",
                  tag: "Global pause",
                  when: "You want all outreach to a prospect to stop the moment they reply to anything",
                  badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                  bg: "bg-blue-50/40 dark:bg-blue-500/5",
                },
                {
                  icon: "🎯",
                  tag: "Campaign-level pause",
                  when: "You are running independent campaigns and want replies to affect only the relevant one",
                  badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
                  bg: "bg-violet-50/40 dark:bg-violet-500/5",
                },
                {
                  icon: "🌐",
                  tag: "Domain-level pause",
                  when: "You are targeting multiple contacts at the same company and want one reply to pause them all",
                  badge: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300",
                  bg: "bg-rose-50/40 dark:bg-rose-500/5",
                },
              ].map((row) => (
                <div key={row.tag} className={`flex items-start gap-3 px-5 py-3 ${row.bg}`}>
                  <span className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center
                    justify-center text-base ${row.badge}`}>
                    {row.icon}
                  </span>
                  <div>
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold
                      mb-1 border ${
                        row.badge.includes("blue")
                          ? "border-blue-200 dark:border-blue-500/30"
                          : row.badge.includes("violet")
                          ? "border-violet-200 dark:border-violet-500/30"
                          : "border-rose-200 dark:border-rose-500/30"
                      } ${row.badge}`}>
                      {row.tag}
                    </span>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {row.when}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed option cards */}
          <div className="space-y-5">
            {replyOptions.map((opt) => (
              <div
                key={opt.num}
                className={`rounded-xl overflow-hidden border ${opt.border}`}
              >
                {/* Option header */}
                <div className={`flex items-center gap-4 px-5 py-4
                  border-b ${opt.border} ${opt.bg}`}>
                  <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold ${opt.badge}`}>
                    {opt.num}
                  </div>
                  <span className="text-xl flex-shrink-0">{opt.icon}</span>
                  <div className="flex-1">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold
                      border mb-1 ${opt.border} ${opt.badge}`}>
                      {opt.tag}
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                      {opt.title}
                    </p>
                  </div>
                </div>
                {/* Option body */}
                <div className="px-5 py-4 space-y-3 bg-white dark:bg-slate-800/40">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {opt.desc}
                  </p>
                  {/* When to use */}
                  <div className={`flex items-start gap-2 p-3 rounded-lg border
                    ${opt.border} ${opt.bg}`}>
                    <span className="text-sm flex-shrink-0">💡</span>
                    <p className={`text-xs leading-relaxed ${opt.accentText}`}>
                      <strong>When to use: </strong>{opt.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <NoteBlock
              note="Only one reply handling option can be active at a time. Changing your selection here will apply to all future campaign activity across your 360airo account."
              noteType="warning"
            />
          </div>
        </section>

        {/* Use case examples */}
        <section className="mb-10" id="examples">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Real-World Scenario Examples
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Here is how each option behaves in practice to help you decide which setting
            is right for your outreach strategy.
          </p>

          <div className="space-y-4">
            {useCases.map((uc, i) => (
              <div
                key={uc.option}
                className={`rounded-xl overflow-hidden border ${uc.border}`}
              >
                {/* Scenario header */}
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${uc.border} ${uc.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${uc.badge}`}>
                    {uc.icon}
                  </span>
                  <p className={`text-xs font-bold ${
                    uc.badge.split(" ").filter(c =>
                      c.startsWith("text-") || c.startsWith("dark:text-")
                    ).join(" ")
                  }`}>
                    {uc.option}
                  </p>
                </div>
                {/* Scenario + outcome */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
                  <div className="flex items-start gap-2">
                    <span className="text-base flex-shrink-0">📌</span>
                    <div>
                      <p className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-0.5">
                        Scenario
                      </p>
                      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {uc.scenario}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-base flex-shrink-0">✅</span>
                    <div>
                      <p className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-0.5">
                        What 360airo does
                      </p>
                      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {uc.outcome}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick comparison table */}
        <section className="mb-10" id="comparison">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Option Comparison
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {/* Table header */}
            <div className="grid grid-cols-4 gap-0
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              {["Setting", "Replied Campaign", "Other Campaigns", "Same Domain"].map((h) => (
                <div key={h} className="px-4 py-3 text-xs font-bold text-slate-700 dark:text-slate-300">
                  {h}
                </div>
              ))}
            </div>
            {/* Rows */}
            {[
              {
                label: "⏸️ Global pause",
                replied: { icon: "⏸️", text: "Paused",    colour: "text-blue-600 dark:text-blue-400" },
                others:  { icon: "⏸️", text: "Paused",    colour: "text-blue-600 dark:text-blue-400" },
                domain:  { icon: "➖", text: "Unaffected", colour: "text-slate-400" },
                bg: "bg-blue-50/30 dark:bg-blue-500/5",
              },
              {
                label: "🎯 Campaign pause",
                replied: { icon: "⏸️", text: "Paused",      colour: "text-violet-600 dark:text-violet-400" },
                others:  { icon: "▶️", text: "Continues",   colour: "text-green-600 dark:text-green-400" },
                domain:  { icon: "➖", text: "Unaffected",  colour: "text-slate-400" },
                bg: "bg-violet-50/30 dark:bg-violet-500/5",
              },
              {
                label: "🌐 Domain pause",
                replied: { icon: "⏸️", text: "Paused",    colour: "text-rose-600 dark:text-rose-400" },
                others:  { icon: "⏸️", text: "Paused",    colour: "text-rose-600 dark:text-rose-400" },
                domain:  { icon: "⏸️", text: "All paused", colour: "text-rose-600 dark:text-rose-400" },
                bg: "bg-rose-50/30 dark:bg-rose-500/5",
              },
            ].map((row, i, arr) => (
              <div
                key={row.label}
                className={`grid grid-cols-4 gap-0 ${row.bg}
                  ${i < arr.length - 1
                    ? "border-b border-slate-200 dark:border-slate-700/60"
                    : ""}`}
              >
                <div className="px-4 py-3 flex items-center">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {row.label}
                  </span>
                </div>
                {[row.replied, row.others, row.domain].map((cell, ci) => (
                  <div key={ci} className="px-4 py-3 flex items-center gap-1.5">
                    <span className="text-sm flex-shrink-0">{cell.icon}</span>
                    <span className={`text-xs font-medium ${cell.colour}`}>{cell.text}</span>
                  </div>
                ))}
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
                icon: "📜",
                title: "Prospect History / Timeline",
                desc: "View the complete activity timeline for any prospect — every email sent, opened, clicked, and replied across all campaigns",
                href: "/docs/prospects/history-timeline",
                badge: "bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300",
                border: "border-cyan-200 dark:border-cyan-500/30",
                bg: "bg-cyan-50 dark:bg-cyan-500/10",
                chevron: "text-cyan-400 dark:text-cyan-500",
              },
              {
                icon: "👤",
                title: "Change Prospect Ownership",
                desc: "Reassign prospects to different team members to better manage workload and campaign responsibilities",
                href: "/docs/prospects/change-owner",
                badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                border: "border-teal-200 dark:border-teal-500/30",
                bg: "bg-teal-50 dark:bg-teal-500/10",
                chevron: "text-teal-400 dark:text-teal-500",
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
                  hover:border-teal-400/30 dark:hover:border-teal-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-teal-600 dark:group-hover:text-teal-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-teal-600 dark:group-hover:text-teal-400" />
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
            href="/docs/prospects/history-timeline"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Prospect History / Timeline
          </Link>
          <Link
            href="/docs/prospects/change-owner"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Change Prospect Ownership <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",          label: "↩️ What Is It?" },
            { href: "#settings-location", label: "⚙️ Settings Location" },
            { href: "#reply-options",     label: "📋 3 Reply Options" },
            { href: "#examples",          label: "🎯 Scenario Examples" },
            { href: "#comparison",        label: "📊 Option Comparison" },
            { href: "#learn",             label: "📖 Learn About" },
            { href: "#related",           label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-teal-600 dark:hover:text-teal-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Settings paths quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Settings Paths
          </p>
          <div className="space-y-2">
            {settingPaths.map((s) => (
              <div
                key={s.label}
                className={`p-2 rounded-lg border ${s.border} ${s.bg}`}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-base">{s.icon}</span>
                  <span className={`text-xs font-bold ${s.accentText}`}>{s.label}</span>
                </div>
                <div className="flex flex-wrap items-center gap-1">
                  {s.path.map((seg, i, arr) => (
                    <span key={seg} className="flex items-center gap-1">
                      <code className="text-xs font-mono px-1.5 py-0.5 rounded
                        bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                        {seg}
                      </code>
                      {i < arr.length - 1 && (
                        <ChevronRight className="w-2.5 h-2.5 text-slate-400" />
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 options quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Reply Options
          </p>
          <div className="space-y-2">
            {replyOptions.map((opt) => (
              <a
                key={opt.num}
                href="#reply-options"
                className={`flex items-center gap-2 py-2 px-2 rounded-lg transition-colors
                  border ${opt.border} ${opt.bg} hover:shadow-sm`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center
                  text-xs font-bold flex-shrink-0 ${opt.badge}`}>
                  {opt.num}
                </span>
                <span className="text-lg flex-shrink-0">{opt.icon}</span>
                <span className={`text-xs font-medium leading-snug ${opt.accentText}`}>
                  {opt.tag}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Comparison mini */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            At a Glance
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "⏸️", label: "Global pause",   scope: "All campaigns paused",    colour: "text-blue-600 dark:text-blue-400" },
              { icon: "🎯", label: "Campaign pause",  scope: "Only replied campaign",   colour: "text-violet-600 dark:text-violet-400" },
              { icon: "🌐", label: "Domain pause",    scope: "All domain prospects",    colour: "text-rose-600 dark:text-rose-400" },
            ].map((row) => (
              <div key={row.label} className="flex items-start gap-2 py-0.5">
                <span className="text-base flex-shrink-0">{row.icon}</span>
                <div>
                  <p className={`text-xs font-bold ${row.colour}`}>{row.label}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{row.scope}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}