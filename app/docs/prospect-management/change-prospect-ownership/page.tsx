import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type OwnershipStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  path?: string[];
  note?: string;
  noteType?: "info" | "warning" | "success";
};

type Benefit = { icon: string; label: string; desc: string };
type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const benefits: Benefit[] = [
  {
    icon: "🤝",
    label: "Better team collaboration",
    desc: "Reassign prospects to the most appropriate team member based on territory, expertise, or workload — keeping your outreach organised and accountable.",
  },
  {
    icon: "📋",
    label: "Clear ownership accountability",
    desc: "Every prospect in 360airo has a single owner. Changing ownership ensures the right person is responsible for managing that prospect's campaign journey.",
  },
  {
    icon: "⚖️",
    label: "Balance workload across your team",
    desc: "If a team member is overloaded or leaves the team, you can quickly reassign their prospects to keep campaigns running without interruption.",
  },
  {
    icon: "🚀",
    label: "Keep campaigns moving",
    desc: "Prospect ownership transfers happen instantly — the new owner can start managing and following up with prospects right away without any downtime.",
  },
];

const ownershipSteps: OwnershipStep[] = [
  {
    num: 1,
    icon: "👥",
    title: "Go to the Prospects page",
    desc: "From your 360airo dashboard, click Prospects in the left sidebar to open your full prospect list.",
    path: ["Prospects"],
  },
  {
    num: 2,
    icon: "🔍",
    title: "Select the prospect",
    desc: "Find the prospect whose ownership you want to change. Click on their name or email to select them. You can also select multiple prospects at once if you want to bulk-reassign ownership.",
    note: "You can select multiple prospects by checking the checkboxes next to their names before proceeding to the Actions menu — this lets you change the owner of many prospects in a single step.",
    noteType: "info",
  },
  {
    num: 3,
    icon: "⚡",
    title: "Click Actions in the top right",
    desc: "With the prospect selected, click the Actions button located in the top right corner of the Prospects page. This opens a dropdown menu with all available bulk and individual actions.",
    path: ["Prospects", "Select Prospect", "Actions"],
  },
  {
    num: 4,
    icon: "👤",
    title: "Click Change Owner",
    desc: "In the Actions dropdown menu, click on the Change Owner option. This will open the ownership assignment panel.",
    path: ["Prospects", "Select Prospect", "Actions", "Change Owner"],
  },
  {
    num: 5,
    icon: "📋",
    title: "Select the new owner from the dropdown",
    desc: "A dropdown list will appear showing all team members in your 360airo workspace. Select the team member you want to assign this prospect to.",
    note: "Only team members who have been added to your 360airo workspace will appear in the dropdown list. If you cannot find a team member, make sure they have been invited and have accepted their invitation.",
    noteType: "warning",
  },
  {
    num: 6,
    icon: "✅",
    title: "Click 'Change Owner' to confirm",
    desc: "Click the Change Owner button to confirm and apply the ownership transfer. The prospect is immediately reassigned to the selected team member — the change takes effect right away.",
    note: "After the transfer, the new owner will be able to see this prospect in their own Prospects view and manage all associated campaigns from their account.",
    noteType: "success",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Prospect Actions: Reply Handling", href: "/docs/prospects/reply-handling" },
  { label: "Assign Tags to Prospects",         href: "/docs/prospects/tags" },
  { label: "Prospect Filters",                 href: "/docs/prospects/filters" },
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

function PathBadges({ path }: { path: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              i === arr.length - 1
                ? "bg-emerald-200 dark:bg-emerald-500/30 text-emerald-800 dark:text-emerald-200 font-bold"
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

export default function ChangeProspectOwnershipPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/prospects" className="hover:text-blue-500 dark:hover:text-blue-400">Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Change Prospect Ownership</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-100 to-teal-200
            dark:from-emerald-900/40 dark:to-teal-800/40 text-2xl">
            👤
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Change Prospect Ownership
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to transfer prospect ownership between team members in 360airo for
          better cold email campaign management and team collaboration.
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
            Why Change Prospect Ownership?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            In 360airo, every prospect is owned by a specific team member. Transferring
            ownership allows you to redistribute prospects across your team — whether due
            to a change in territory, a team restructure, or simply balancing campaign
            workload. The change is instant and the new owner gains full access to manage
            the prospect and their associated campaigns immediately.
          </p>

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
                  justify-center bg-emerald-100 dark:bg-emerald-500/20">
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

        {/* 6-step process */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Change a Prospect's Owner
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these 6 steps to transfer ownership of a prospect to another team
            member in 360airo.
          </p>

          {/* Navigation summary */}
          <div className="flex items-start gap-3 p-4 rounded-xl mb-6
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-lg flex-shrink-0">🗂️</span>
            <div>
              <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300 mb-1.5">
                Full navigation path
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  "Prospects",
                  "Select Prospect",
                  "Actions",
                  "Change Owner",
                  "Select Team Member",
                  "Change Owner ✓",
                ].map((seg, i, arr) => (
                  <span key={seg} className="flex items-center gap-1.5">
                    <code
                      className={`text-xs font-mono px-2 py-0.5 rounded ${
                        i === arr.length - 1
                          ? "bg-emerald-200 dark:bg-emerald-500/30 text-emerald-800 dark:text-emerald-200 font-bold"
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
            {ownershipSteps.map((step, i) => (
              <div
                key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                {/* Step header */}
                <div
                  className={`flex items-start gap-4 px-5 py-4
                    border-b border-slate-200 dark:border-slate-700/60
                    ${i % 2 === 0
                      ? "bg-slate-100 dark:bg-slate-800/60"
                      : "bg-white dark:bg-slate-800/40"}`}
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold mt-0.5
                    bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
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
                {/* Step body */}
                <div
                  className={`px-5 py-4 space-y-3
                    ${i % 2 === 0
                      ? "bg-white dark:bg-slate-800/30"
                      : "bg-slate-50 dark:bg-slate-800/20"}`}
                >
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

        {/* Bulk ownership note */}
        <section className="mb-10" id="bulk">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Bulk Ownership Transfer
          </h2>
          <div className="rounded-xl overflow-hidden border border-emerald-200 dark:border-emerald-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-emerald-200 dark:border-emerald-500/30
              bg-emerald-50 dark:bg-emerald-500/10">
              <span className="text-xl">⚡</span>
              <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                Reassign multiple prospects at once
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                You do not have to change ownership one prospect at a time. In 360airo you
                can select multiple prospects simultaneously using the checkboxes on the
                Prospects page, then follow the same Actions → Change Owner flow to reassign
                all selected prospects to a new owner in a single step.
              </p>
              <div className="space-y-2">
                {[
                  { icon: "☑️", text: "Check the checkbox next to each prospect you want to reassign" },
                  { icon: "⚡", text: "Click Actions in the top right corner" },
                  { icon: "👤", text: "Select Change Owner from the dropdown" },
                  { icon: "📋", text: "Choose the new team member from the list" },
                  { icon: "✅", text: "Click Change Owner — all selected prospects are transferred instantly" },
                ].map((item) => (
                  <div
                    key={item.text}
                    className="flex items-start gap-3 text-xs leading-relaxed
                      text-slate-600 dark:text-slate-400"
                  >
                    <span className="flex-shrink-0 text-base -mt-0.5">{item.icon}</span>
                    {item.text}
                  </div>
                ))}
              </div>
              <NoteBlock
                note="Bulk ownership transfer is ideal when a team member leaves or you are restructuring campaign ownership across territories — you can reassign hundreds of prospects in seconds."
                noteType="success"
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
                icon: "↩️",
                title: "Prospect Actions: Reply Handling",
                desc: "Configure automatic campaign pausing when prospects reply — at the prospect, campaign, or domain level",
                href: "/docs/prospects/reply-handling",
                badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                border: "border-teal-200 dark:border-teal-500/30",
                bg: "bg-teal-50 dark:bg-teal-500/10",
                chevron: "text-teal-400 dark:text-teal-500",
              },
              {
                icon: "🏷️",
                title: "Assign Tags to Prospects",
                desc: "Organise and segment your prospect list by adding custom tags — filter and manage tagged prospects across all your campaigns",
                href: "/docs/prospects/tags",
                badge: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300",
                border: "border-emerald-200 dark:border-emerald-500/30",
                bg: "bg-emerald-50 dark:bg-emerald-500/10",
                chevron: "text-emerald-400 dark:text-emerald-500",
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
            href="/docs/prospects/reply-handling"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Reply Handling
          </Link>
          <Link
            href="/docs/prospects/tags"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Assign Tags to Prospects <ChevronRight className="w-4 h-4" />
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
            { href: "#overview", label: "👤 Why Change Ownership?" },
            { href: "#steps",    label: "📋 Steps (6)" },
            { href: "#bulk",     label: "⚡ Bulk Transfer" },
            { href: "#learn",    label: "📖 Learn About" },
            { href: "#related",  label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Full nav path */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Navigation Path
          </p>
          <div className="space-y-1.5">
            {[
              "Prospects",
              "Select Prospect",
              "Actions",
              "Change Owner",
              "Select Member",
              "Confirm ✓",
            ].map((seg, i, arr) => (
              <div key={seg} className="flex items-center gap-1.5">
                {i > 0 && (
                  <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                )}
                <code
                  className={`text-xs font-mono px-2 py-0.5 rounded ${
                    i === arr.length - 1
                      ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {seg}
                </code>
              </div>
            ))}
          </div>
        </div>

        {/* Steps jump list */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Jump to Step
          </p>
          <div className="space-y-1.5">
            {ownershipSteps.map((step) => (
              <a
                key={step.num}
                href="#steps"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-bold
                  bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                  {step.num}
                </span>
                <span className="flex-shrink-0">{step.icon}</span>
                <span className="line-clamp-1 leading-snug">
                  {step.title.length > 26 ? step.title.slice(0, 26) + "..." : step.title}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Key note */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">⚡</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              Select multiple prospects first to bulk-reassign ownership in a single step.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}