import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type TagMethod = {
  icon: string;
  label: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type TaggingSection = {
  icon: string;
  title: string;
  badge: string;
  badgeLabel: string;
  border: string;
  headerBg: string;
  accentBg: string;
  accentText: string;
  desc: string;
  steps: { icon: string; text: string; path?: string[] }[];
  note?: string;
  noteType?: "info" | "warning" | "success";
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const tagMethods: TagMethod[] = [
  {
    icon: "✋",
    label: "Manual tagging",
    desc: "Assign tags directly to one or more prospects from the Prospects page or Inbox — giving you full manual control over how your prospects are labelled.",
    badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    border: "border-indigo-200 dark:border-indigo-500/30",
    bg: "bg-indigo-50 dark:bg-indigo-500/10",
    accentText: "text-indigo-700 dark:text-indigo-300",
  },
  {
    icon: "⚙️",
    label: "Automatic tagging via Workflow",
    desc: "Set up a workflow in 360airo to automatically tag prospects when they match a condition — such as replying, opening an email, or clicking a link.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    accentText: "text-violet-700 dark:text-violet-300",
  },
  {
    icon: "📥",
    label: "Tag from the Inbox",
    desc: "Tag a prospect directly from their reply inside the 360airo Inbox — ideal when triaging responses and categorising prospects without leaving the conversation view.",
    badge: "bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300",
    border: "border-sky-200 dark:border-sky-500/30",
    bg: "bg-sky-50 dark:bg-sky-500/10",
    accentText: "text-sky-700 dark:text-sky-300",
  },
  {
    icon: "🗑️",
    label: "Remove or deactivate tags",
    desc: "Remove tags manually from individual or multiple prospects, or stop automatic tagging by editing or deleting the relevant workflow in Team Settings.",
    badge: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300",
    border: "border-rose-200 dark:border-rose-500/30",
    bg: "bg-rose-50 dark:bg-rose-500/10",
    accentText: "text-rose-700 dark:text-rose-300",
  },
];

const benefits = [
  {
    icon: "🗂️",
    label: "Organise your prospect list",
    desc: "Tags let you group prospects by any dimension — campaign stage, industry, interest level, or reply type — so you can find and filter them instantly.",
  },
  {
    icon: "⭐",
    label: "Highlight important prospects",
    desc: "Mark high-priority or hot prospects with a tag so your team can quickly identify and prioritise follow-ups across all campaigns.",
  },
  {
    icon: "📊",
    label: "Track email responses and activities",
    desc: "Automatically tag prospects based on their engagement — opens, clicks, replies — to build dynamic segments without any manual effort.",
  },
  {
    icon: "🔍",
    label: "Streamline filtering and segmentation",
    desc: "Filter your entire prospect list by tag in seconds. Tags work seamlessly with 360airo's advanced filters for highly targeted campaign management.",
  },
];

const taggingSections: TaggingSection[] = [
  {
    icon: "👤",
    title: "Manually tag a single prospect",
    badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    badgeLabel: "Manual — Single Prospect",
    border: "border-indigo-200 dark:border-indigo-500/30",
    headerBg: "bg-indigo-50 dark:bg-indigo-500/10",
    accentBg: "bg-indigo-100 dark:bg-indigo-500/20",
    accentText: "text-indigo-700 dark:text-indigo-300",
    desc: "Tag an individual prospect directly from the Prospects page in 360airo.",
    steps: [
      { icon: "👥", text: "Navigate to the Prospects page", path: ["Prospects"] },
      { icon: "🔍", text: "Select the individual prospect you want to tag" },
      { icon: "🏷️", text: "Click the Tags field in the prospect detail panel" },
      { icon: "✏️", text: "Choose an existing tag from the list or create a new one" },
      { icon: "✅", text: "Click Update to save the tag to the prospect" },
    ],
    note: "You can create new tags on the fly by typing a name in the Tags field and pressing Enter — you do not need to pre-create tags before assigning them.",
    noteType: "info",
  },
  {
    icon: "👥",
    title: "Manually tag multiple prospects",
    badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    badgeLabel: "Manual — Bulk Tagging",
    border: "border-indigo-200 dark:border-indigo-500/30",
    headerBg: "bg-indigo-50 dark:bg-indigo-500/10",
    accentBg: "bg-indigo-100 dark:bg-indigo-500/20",
    accentText: "text-indigo-700 dark:text-indigo-300",
    desc: "Assign the same tag to multiple prospects at once using bulk selection on the Prospects page.",
    steps: [
      { icon: "👥", text: "Navigate to the Prospects page", path: ["Prospects"] },
      { icon: "☑️", text: "Select multiple prospects using the checkboxes next to their names" },
      { icon: "🏷️", text: "Click the Tags option that appears in the bulk actions toolbar" },
      { icon: "✏️", text: "Choose existing tags or create new ones" },
      { icon: "✅", text: "Click Update — the tags are applied to all selected prospects instantly" },
    ],
    note: "Bulk tagging is ideal for labelling a large segment of imported prospects all at once — for example, tagging all prospects from a specific CSV upload with a campaign name or source label.",
    noteType: "success",
  },
  {
    icon: "⚙️",
    title: "Automatically tag prospects via Workflow Automation",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    badgeLabel: "Automatic — Workflow",
    border: "border-violet-200 dark:border-violet-500/30",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    accentBg: "bg-violet-100 dark:bg-violet-500/20",
    accentText: "text-violet-700 dark:text-violet-300",
    desc: "Use 360airo's Workflow Automation to automatically assign tags to prospects when they meet a specific condition — no manual action required.",
    steps: [
      { icon: "⚙️", text: "Navigate to Settings in the left sidebar", path: ["Settings"] },
      { icon: "👥", text: "Select Team Settings, then click Workflow Automation", path: ["Settings", "Team Settings", "Workflow Automation"] },
      { icon: "➕", text: "Click New Workflow to create a new automation" },
      { icon: "🎯", text: "Set your trigger condition — for example: new reply, email open, or link click" },
      { icon: "🏷️", text: "Set the action to Assign Tag and choose or create the tag to apply" },
      { icon: "💾", text: "Save the workflow — automatic tagging is now active" },
    ],
    note: "Workflow-based tagging runs in real time. As soon as a prospect meets the trigger condition, the tag is applied automatically — keeping your prospect list organised without any manual effort.",
    noteType: "info",
  },
  {
    icon: "📥",
    title: "Tag a prospect from the Inbox",
    badge: "bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300",
    badgeLabel: "Inbox Tagging",
    border: "border-sky-200 dark:border-sky-500/30",
    headerBg: "bg-sky-50 dark:bg-sky-500/10",
    accentBg: "bg-sky-100 dark:bg-sky-500/20",
    accentText: "text-sky-700 dark:text-sky-300",
    desc: "Tag a prospect directly from their email reply inside the 360airo Shared Inbox — without leaving the conversation view.",
    steps: [
      { icon: "📥", text: "Go to the Shared Inbox from the left sidebar", path: ["Shared Inbox"] },
      { icon: "✉️", text: "Open the individual prospect's reply or conversation" },
      { icon: "🏷️", text: "Click the Tags field in the prospect detail panel on the right" },
      { icon: "✏️", text: "Choose an existing tag or create a new one" },
      { icon: "💾", text: "Click Save — the tag is applied to the prospect immediately" },
    ],
    note: "Tagging from the Inbox is the fastest way to categorise prospects as you triage replies — you can label interested, not interested, or follow-up prospects without switching screens.",
    noteType: "success",
  },
  {
    icon: "🗑️",
    title: "Remove or deactivate tags",
    badge: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300",
    badgeLabel: "Remove / Deactivate",
    border: "border-rose-200 dark:border-rose-500/30",
    headerBg: "bg-rose-50 dark:bg-rose-500/10",
    accentBg: "bg-rose-100 dark:bg-rose-500/20",
    accentText: "text-rose-700 dark:text-rose-300",
    desc: "Remove manually assigned tags from prospects, or stop an automatic tagging workflow from running.",
    steps: [
      { icon: "👥", text: "To remove a tag manually: navigate to the Prospects page", path: ["Prospects"] },
      { icon: "☑️", text: "Select the prospect or prospects that have the tag you want to remove" },
      { icon: "🏷️", text: "Click the Tags field and remove the unwanted tag, then click Update" },
      { icon: "⚙️", text: "To stop automatic tagging: go to Settings → Team Settings → Workflow Automation", path: ["Settings", "Team Settings", "Workflow Automation"] },
      { icon: "✏️", text: "Find the workflow that assigns the tag — edit it to remove the tag action, or delete the workflow entirely" },
    ],
    note: "Removing a tag from a prospect does not delete the tag itself — the tag remains available to assign to other prospects. To permanently delete a tag, manage it from Team Settings.",
    noteType: "warning",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Change Prospect Ownership",        href: "/docs/prospects/change-owner" },
  { label: "Campaign Inbox",                   href: "/docs/campaigns/inbox" },
  { label: "Using Workflow Automation",        href: "/docs/automation/workflows" },
  { label: "Prospect Filters",                 href: "/docs/prospects/filters" },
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

function PathBadges({ path, accent }: { path: string[]; accent: string }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 mt-1">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              i === arr.length - 1
                ? `${accent} font-bold`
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

export default function AssignTagsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/prospects" className="hover:text-blue-500 dark:hover:text-blue-400">Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Assign Tags to Prospects</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-100 to-violet-200
            dark:from-indigo-900/40 dark:to-violet-800/40 text-2xl">
            🏷️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Assign Tags to Prospects
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Organise prospects with tags in 360airo. Learn manual and automatic tagging methods
          for better cold email campaign management, inbox triage, and prospect tracking.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What are tags */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Are Tags and How Do They Help?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            Tags in 360airo let you group prospects manually or automatically, making it easy
            to organise lists, highlight important prospects, and track email responses and
            activities. This streamlines your cold email and multichannel outreach efforts by
            keeping prospect data organised and instantly accessible.
          </p>

          {/* Benefits grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {benefits.map((b) => (
              <div
                key={b.label}
                className="flex items-start gap-3 p-4 rounded-xl
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40"
              >
                <span className="text-xl flex-shrink-0 w-9 h-9 rounded-lg flex items-center
                  justify-center bg-indigo-100 dark:bg-indigo-500/20">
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

          {/* 4 tagging methods overview */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                🏷️ Four ways to assign tags in 360airo
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/60">
              {tagMethods.map((m) => (
                <div key={m.label} className="flex items-start gap-3 px-5 py-3
                  bg-white dark:bg-slate-800/40">
                  <span className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center
                    justify-center text-lg ${m.badge}`}>
                    {m.icon}
                  </span>
                  <div>
                    <p className={`text-xs font-bold mb-0.5 ${m.accentText}`}>{m.label}</p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {m.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tagging sections */}
        <section className="mb-10" id="how-to-tag">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Assign Tags
          </h2>
          <p className="text-sm mb-6 text-slate-500 dark:text-slate-400">
            360airo supports four tagging flows. Each section below walks you through the
            exact steps for each method.
          </p>

          <div className="space-y-6">
            {taggingSections.map((section) => (
              <div
                key={section.title}
                className={`rounded-xl overflow-hidden border ${section.border}`}
              >
                {/* Section header */}
                <div className={`flex items-center gap-4 px-5 py-4
                  border-b ${section.border} ${section.headerBg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${section.badge}`}>
                    {section.icon}
                  </span>
                  <div className="flex-1">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold
                      border mb-1 ${section.border} ${section.badge}`}>
                      {section.badgeLabel}
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                      {section.title}
                    </p>
                  </div>
                </div>

                {/* Section body */}
                <div className="px-5 py-4 space-y-4 bg-white dark:bg-slate-800/40">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {section.desc}
                  </p>

                  {/* Steps */}
                  <ul className="space-y-2.5 ml-1">
                    {section.steps.map((step, i) => (
                      <li key={step.text} className="space-y-1">
                        <div className="flex items-start gap-3 text-xs leading-relaxed
                          text-slate-500 dark:text-slate-400">
                          <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center
                            justify-center text-xs font-bold mt-0.5
                            ${section.accentBg} ${section.accentText}`}>
                            {i + 1}
                          </span>
                          <div>
                            <span className="flex items-center gap-1.5">
                              <span>{step.icon}</span>
                              <span>{step.text}</span>
                            </span>
                            {step.path && (
                              <PathBadges
                                path={step.path}
                                accent={`${section.accentBg} ${section.accentText}`}
                              />
                            )}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {section.note && section.noteType && (
                    <NoteBlock note={section.note} noteType={section.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* n8n / Zapier integration note */}
        <section className="mb-10" id="integrations">
          <div className="rounded-xl overflow-hidden border border-indigo-200 dark:border-indigo-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-indigo-200 dark:border-indigo-500/30
              bg-indigo-50 dark:bg-indigo-500/10">
              <span className="text-xl">🔗</span>
              <p className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
                Add or remove tags via integrations
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-2">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                You can also add or remove tags on prospects using 360airo's integration
                support — including <strong className="text-slate-700 dark:text-slate-300">
                Zapier</strong> and <strong className="text-slate-700 dark:text-slate-300">
                n8n</strong> workflows. This allows you to trigger tag assignment from
                external tools, CRMs, or any third-party event source connected to your
                360airo account.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  { icon: "⚡", label: "Zapier Integration",    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30" },
                  { icon: "🔧", label: "n8n Workflow",          badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
                  { icon: "🏷️", label: "Assign Tags via API",   badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30" },
                ].map((item) => (
                  <span
                    key={item.label}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full
                      text-xs font-medium border ${item.badge}`}
                  >
                    {item.icon} {item.label}
                  </span>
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
                icon: "👤",
                title: "Change Prospect Ownership",
                desc: "Transfer prospect ownership to a different team member for better campaign management and workload distribution",
                href: "/docs/prospects/change-owner",
                badge: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300",
                border: "border-emerald-200 dark:border-emerald-500/30",
                bg: "bg-emerald-50 dark:bg-emerald-500/10",
                chevron: "text-emerald-400 dark:text-emerald-500",
              },
              {
                icon: "📥",
                title: "Campaign Inbox",
                desc: "Manage all prospect replies from every campaign in one unified inbox — triage, tag, and respond without switching screens",
                href: "/docs/campaigns/inbox",
                badge: "bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300",
                border: "border-sky-200 dark:border-sky-500/30",
                bg: "bg-sky-50 dark:bg-sky-500/10",
                chevron: "text-sky-400 dark:text-sky-500",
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
                  hover:border-indigo-400/30 dark:hover:border-indigo-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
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
            href="/docs/prospects/change-owner"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Change Prospect Ownership
          </Link>
          <Link
            href="/docs/campaigns/inbox"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Campaign Inbox <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",      label: "🏷️ What Are Tags?" },
            { href: "#how-to-tag",    label: "📋 How to Assign Tags" },
            { href: "#integrations",  label: "🔗 Integrations" },
            { href: "#learn",         label: "📖 Learn About" },
            { href: "#related",       label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Tagging methods quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Tagging Methods
          </p>
          <div className="space-y-2">
            {tagMethods.map((m) => (
              <a
                key={m.label}
                href="#how-to-tag"
                className={`flex items-center gap-2 px-2 py-2 rounded-lg transition-colors
                  border ${m.border} ${m.bg} hover:shadow-sm`}
              >
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center
                  text-base flex-shrink-0 ${m.badge}`}>
                  {m.icon}
                </span>
                <span className={`text-xs font-medium leading-snug ${m.accentText}`}>
                  {m.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Integration badges */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Also Available Via
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "⚡", label: "Zapier",     colour: "text-orange-600 dark:text-orange-400" },
              { icon: "🔧", label: "n8n",        colour: "text-violet-600 dark:text-violet-400" },
              { icon: "🏷️", label: "API / Webhooks", colour: "text-indigo-600 dark:text-indigo-400" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2 py-0.5">
                <span className="text-base flex-shrink-0">{item.icon}</span>
                <span className={`text-xs font-medium ${item.colour}`}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Key note */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-indigo-200 dark:border-indigo-500/30
            bg-indigo-50 dark:bg-indigo-500/10">
            <span className="text-sm flex-shrink-0">💡</span>
            <p className="text-xs leading-relaxed text-indigo-700 dark:text-indigo-300">
              Create tags on the fly — just type a name in the Tags field and press Enter.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}