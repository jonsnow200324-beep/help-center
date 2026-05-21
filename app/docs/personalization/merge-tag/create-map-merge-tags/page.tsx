import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type CsvStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  bullets?: string[];
  note?: string;
  noteType?: "info" | "warning" | "success";
  path?: string[];
};

type MergeStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  bullets?: string[];
  note?: string;
  noteType?: "info" | "warning" | "success";
  subSteps?: { label: string; desc: string }[];
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const csvSteps: CsvStep[] = [
  {
    num: 1,
    icon: "📂",
    title: "Go to the Prospects Upload Tab",
    desc: "Navigate to the Prospects section in your 360airo campaign. Click on the Upload tab at the bottom of the prospects panel — this is Step 2 in the campaign creation flow.",
    path: ["Campaign", "Prospects", "Upload Tab"],
  },
  {
    num: 2,
    icon: "⬆️",
    title: "Upload Your CSV File",
    desc: "Click Actions → Upload and browse for your CSV file. Once selected, click Next to proceed to the column mapping step.",
    path: ["Actions", "Upload", "Select CSV", "Next"],
    note: "Ensure your CSV file has a header row with clear column names. Each column header will be available as a potential merge tag.",
    noteType: "info",
  },
  {
    num: 3,
    icon: "🗺️",
    title: "Map CSV Columns to 360airo Fields",
    desc: "On the column mapping screen, associate each CSV column with an existing 360airo field. If the required field does not exist in 360airo, you can create a new custom column on this screen. Once all columns are mapped, click Next.",
    bullets: [
      "Match each CSV column header to the corresponding 360airo field",
      "If a required field is missing, click Create New Column to add it",
      "Unmapped columns will not be available as merge tags",
      "Click Next once all required columns are mapped",
    ],
    note: "Every mapped column becomes available as a merge tag inside your email editor. Custom columns you create here will also appear in the merge tag picker.",
    noteType: "success",
  },
  {
    num: 4,
    icon: "✅",
    title: "Complete the Upload",
    desc: "On the final upload screen, review your settings and click Upload to import your prospects into the campaign. Your mapped columns — and their merge tags — are now ready to use in your email content.",
  },
];

const mergeSteps: MergeStep[] = [
  {
    num: 1,
    icon: "✍️",
    title: "Go to the Content Creation Tab",
    desc: "Navigate to the Content tab in your 360airo campaign — this is Step 3 in the campaign creation flow. This is where you write and configure your email steps.",
    note: "The Content tab is only accessible after at least one prospect has been added to the campaign and the CSV has been uploaded and mapped.",
    noteType: "info",
  },
  {
    num: 2,
    icon: "📧",
    title: "Open Your Email Draft",
    desc: "Open the email step in which you want to use merge tags. This will open the email editor where you can modify the subject line and body content.",
  },
  {
    num: 3,
    icon: "🏷️",
    title: "Insert Merge Tags",
    desc: "Inside the email editor, click Insert Merge Tag to open the merge tag picker. Select the relevant merge tag from the list — it will be inserted at your cursor position. Add as many merge tags as needed, then click Save Changes.",
    bullets: [
      "Click inside the subject line or body where you want the merge tag to appear",
      "Click Insert Merge Tag to open the tag picker",
      "Select the relevant tag — it will be inserted at your cursor position",
      "Repeat for any additional merge tags in the subject or body",
      "Click Save Changes when done",
    ],
    note: "Merge tags follow the format {{column_name}}. You can also type merge tags manually if you know the exact column name.",
    noteType: "info",
  },
  {
    num: 4,
    icon: "🔍",
    title: "Verify Your Merge Tags",
    desc: "Before sending, verify that your merge tags are correctly placed and will resolve as expected for each prospect. 360airo provides two ways to check:",
    subSteps: [
      {
        label: "a) Send a Test Email",
        desc: "Send yourself a test email to see exactly how the merge tags resolve with real prospect data. This is the recommended verification method.",
      },
      {
        label: "b) Preview & Start Tab",
        desc: "Click on the Preview & Start tab to preview how the email will look for individual prospects before launching the campaign.",
      },
    ],
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Merge Tags — Overview",       href: "/docs/campaigns/merge-tags" },
  { label: "Conditional Merge Tags",      href: "/docs/campaigns/merge-tags/conditional" },
  { label: "Missing Merge Tags",          href: "/docs/campaigns/merge-tags/missing" },
  { label: "A/B Testing — Setup & Guide", href: "/docs/campaigns/ab-testing" },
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
    info: {
      border: "border-blue-200 dark:border-blue-500/30",
      bg: "bg-blue-50 dark:bg-blue-500/10",
      text: "text-blue-700 dark:text-blue-300",
      icon: "💡",
    },
    warning: {
      border: "border-amber-200 dark:border-amber-500/30",
      bg: "bg-amber-50 dark:bg-amber-500/10",
      text: "text-amber-700 dark:text-amber-300",
      icon: "⚠️",
    },
    success: {
      border: "border-green-200 dark:border-green-500/30",
      bg: "bg-green-50 dark:bg-green-500/10",
      text: "text-green-700 dark:text-green-300",
      icon: "✅",
    },
  };
  const s = styles[noteType];
  return (
    <div className={`flex items-start gap-2 p-3 rounded-lg border ${s.border} ${s.bg}`}>
      <span className="text-sm flex-shrink-0">{s.icon}</span>
      <p className={`text-xs leading-relaxed ${s.text}`}>{note}</p>
    </div>
  );
}

function PathBreadcrumb({ path }: { path: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 mt-2">
      {path.map((seg, i) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              i === path.length - 1
                ? "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 font-bold"
                : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
            }`}
          >
            {seg}
          </code>
          {i < path.length - 1 && (
            <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
          )}
        </span>
      ))}
    </div>
  );
}

function StepCard({
  step,
  accentBg,
  accentText,
  index,
}: {
  step: CsvStep | MergeStep;
  accentBg: string;
  accentText: string;
  index: number;
}) {
  const path = "path" in step ? step.path : undefined;
  const subSteps = "subSteps" in step ? step.subSteps : undefined;

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
      {/* Header */}
      <div
        className={`flex items-center gap-4 px-5 py-3
          border-b border-slate-200 dark:border-slate-700/60
          ${index % 2 === 0
            ? "bg-slate-100 dark:bg-slate-800/60"
            : "bg-white dark:bg-slate-800/40"
          }`}
      >
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
            text-sm font-mono font-bold ${accentBg} ${accentText}`}
        >
          {step.num}
        </div>
        <span className="text-lg">{step.icon}</span>
        <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{step.title}</p>
      </div>
      {/* Body */}
      <div
        className={`px-5 py-4 space-y-3
          ${index % 2 === 0
            ? "bg-white dark:bg-slate-800/30"
            : "bg-slate-50 dark:bg-slate-800/20"
          }`}
      >
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{step.desc}</p>
        {path && <PathBreadcrumb path={path} />}
        {step.bullets && (
          <ul className="space-y-1.5 ml-2">
            {step.bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-2 text-xs leading-relaxed
                  text-slate-500 dark:text-slate-400"
              >
                <span
                  className={`flex-shrink-0 mt-0.5 w-4 h-4 rounded-full flex items-center
                    justify-center text-xs ${accentBg} ${accentText}`}
                >
                  →
                </span>
                {b}
              </li>
            ))}
          </ul>
        )}
        {subSteps && (
          <div className="space-y-2 ml-2">
            {subSteps.map((sub) => (
              <div
                key={sub.label}
                className="flex items-start gap-3 p-3 rounded-lg
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/30"
              >
                <span
                  className={`flex-shrink-0 text-xs font-bold px-2 py-0.5 rounded-full
                    ${accentBg} ${accentText} whitespace-nowrap`}
                >
                  {sub.label.split(")")[0]})
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                    {sub.label.split(") ")[1]}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {sub.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
        {step.note && step.noteType && (
          <NoteBlock note={step.note} noteType={step.noteType} />
        )}
      </div>
    </div>
  );
}

// ─── Page component ────────────────────────────────────────────────────────────

export default function CreateMapMergeTagsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <Link href="/docs/campaigns/merge-tags" className="hover:text-blue-500 dark:hover:text-blue-400">Merge Tags</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Create & Map</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-teal-100 to-green-200
            dark:from-teal-900/40 dark:to-green-800/40 text-2xl">
            🗺️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Create & Map Merge Tags
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to upload a CSV with prospect data, map columns to 360airo fields, and use
          merge tags inside your email steps to personalise cold email campaigns at scale.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview callout */}
        <section className="mb-10" id="overview">
          <div className="flex items-start gap-3 p-4 rounded-xl
            border border-teal-200 dark:border-teal-500/30
            bg-teal-50 dark:bg-teal-500/10">
            <span className="text-lg flex-shrink-0">💡</span>
            <div>
              <p className="text-xs font-bold text-teal-700 dark:text-teal-300 mb-1">
                How merge tags work in 360airo
              </p>
              <p className="text-xs leading-relaxed text-teal-700 dark:text-teal-300">
                Creating a merge tag in 360airo starts with uploading a CSV file. Every column
                in your prospect CSV can be mapped to a 360airo field and used as a merge tag
                inside your email content. Follow the two sections below — first upload and map
                your CSV, then insert merge tags into your email steps.
              </p>
            </div>
          </div>

          {/* Two-phase flow indicator */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="#csv-upload"
              className="flex items-center gap-3 p-4 rounded-xl
                border border-blue-200 dark:border-blue-500/30
                bg-blue-50 dark:bg-blue-500/10
                hover:shadow-sm transition-all"
            >
              <span className="w-9 h-9 rounded-lg flex items-center justify-center text-xl
                bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 flex-shrink-0">
                ⬆️
              </span>
              <div>
                <p className="text-xs font-bold text-blue-700 dark:text-blue-300">
                  Phase 1 — Upload CSV
                </p>
                <p className="text-xs text-blue-600 dark:text-blue-400">
                  4 steps to upload and map prospect data
                </p>
              </div>
              <ChevronRight className="w-4 h-4 ml-auto text-blue-400 dark:text-blue-500 flex-shrink-0" />
            </a>
            <a
              href="#use-merge-tags"
              className="flex items-center gap-3 p-4 rounded-xl
                border border-teal-200 dark:border-teal-500/30
                bg-teal-50 dark:bg-teal-500/10
                hover:shadow-sm transition-all"
            >
              <span className="w-9 h-9 rounded-lg flex items-center justify-center text-xl
                bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 flex-shrink-0">
                🏷️
              </span>
              <div>
                <p className="text-xs font-bold text-teal-700 dark:text-teal-300">
                  Phase 2 — Use Merge Tags
                </p>
                <p className="text-xs text-teal-600 dark:text-teal-400">
                  4 steps to insert and verify merge tags
                </p>
              </div>
              <ChevronRight className="w-4 h-4 ml-auto text-teal-400 dark:text-teal-500 flex-shrink-0" />
            </a>
          </div>
        </section>

        {/* Phase 1 — Upload CSV */}
        <section className="mb-10" id="csv-upload">
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold
              bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300
              border border-blue-200 dark:border-blue-500/30">
              Phase 1
            </span>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Uploading a CSV
            </h2>
          </div>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Every prospect data column in your CSV becomes a potential merge tag. Follow these
            four steps to upload your prospect CSV and map its columns to 360airo fields.
          </p>
          <div className="space-y-4">
            {csvSteps.map((step, i) => (
              <StepCard
                key={step.num}
                step={step}
                accentBg="bg-blue-100 dark:bg-blue-500/20"
                accentText="text-blue-700 dark:text-blue-300"
                index={i}
              />
            ))}
          </div>
        </section>

        {/* Phase 2 — Use Merge Tags */}
        <section className="mb-10" id="use-merge-tags">
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold
              bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300
              border border-teal-200 dark:border-teal-500/30">
              Phase 2
            </span>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Use a Merge Tag in 360airo
            </h2>
          </div>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Once your CSV is uploaded and columns are mapped, follow these four steps to insert
            merge tags into your email subject lines and body content.
          </p>
          <div className="space-y-4">
            {mergeSteps.map((step, i) => (
              <StepCard
                key={step.num}
                step={step}
                accentBg="bg-teal-100 dark:bg-teal-500/20"
                accentText="text-teal-700 dark:text-teal-300"
                index={i}
              />
            ))}
          </div>
        </section>

        {/* CSV column → merge tag flow */}
        <section className="mb-10" id="flow">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            CSV Column → Merge Tag Flow
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {/* Header */}
            <div className="grid grid-cols-3 px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                CSV Column Header
              </p>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300 text-center">
                360airo Field
              </p>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300 text-right">
                Merge Tag
              </p>
            </div>
            {[
              { csv: "First Name",   field: "first_name",   tag: "{{first_name}}" },
              { csv: "Company",      field: "company",      tag: "{{company}}" },
              { csv: "Job Title",    field: "job_title",    tag: "{{job_title}}" },
              { csv: "Industry",     field: "industry",     tag: "{{industry}}" },
              { csv: "Custom Field", field: "custom_field", tag: "{{custom_field}}" },
            ].map((row, i, arr) => (
              <div
                key={row.csv}
                className={`grid grid-cols-3 items-center px-5 py-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < arr.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
              >
                <p className="text-xs text-slate-600 dark:text-slate-400">{row.csv}</p>
                <p className="text-xs text-center text-slate-500 dark:text-slate-400 font-mono">
                  {row.field}
                </p>
                <code className="text-xs font-mono px-2 py-0.5 rounded ml-auto
                  bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300">
                  {row.tag}
                </code>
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
                icon: "🏷️",
                title: "Merge Tags — Overview",
                desc: "What merge tags are, why they matter, and the types of personalisation they enable",
                href: "/docs/campaigns/merge-tags",
                badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                border: "border-teal-200 dark:border-teal-500/30",
                bg: "bg-teal-50 dark:bg-teal-500/10",
                chevron: "text-teal-400 dark:text-teal-500",
              },
              {
                icon: "🔀",
                title: "Conditional Merge Tags",
                desc: "Display different content to different prospects based on their data fields",
                href: "/docs/campaigns/merge-tags/conditional",
                badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
                border: "border-purple-200 dark:border-purple-500/30",
                bg: "bg-purple-50 dark:bg-purple-500/10",
                chevron: "text-purple-400 dark:text-purple-500",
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
            href="/docs/campaigns/merge-tags"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Merge Tags Overview
          </Link>
          <Link
            href="/docs/campaigns/merge-tags/conditional"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Conditional Merge Tags <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",      label: "💡 Overview" },
            { href: "#csv-upload",    label: "⬆️ Phase 1 — Upload CSV (4)" },
            { href: "#use-merge-tags",label: "🏷️ Phase 2 — Use Tags (4)" },
            { href: "#flow",          label: "🗺️ Column → Tag Flow" },
            { href: "#learn",         label: "📖 Learn About" },
            { href: "#related",       label: "Related Articles" },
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

        {/* Phase 1 steps */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Phase 1 — CSV Upload
          </p>
          <div className="space-y-1.5">
            {csvSteps.map((s) => (
              <a
                key={s.num}
                href="#csv-upload"
                className="flex items-center gap-2 py-1.5 px-2 rounded-lg transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400
                  hover:bg-blue-50 dark:hover:bg-blue-500/10"
              >
                <span className="w-5 h-5 rounded-full flex items-center justify-center
                  text-xs font-mono font-bold flex-shrink-0
                  bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                  {s.num}
                </span>
                <span className="text-xs leading-snug">{s.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Phase 2 steps */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Phase 2 — Merge Tags
          </p>
          <div className="space-y-1.5">
            {mergeSteps.map((s) => (
              <a
                key={s.num}
                href="#use-merge-tags"
                className="flex items-center gap-2 py-1.5 px-2 rounded-lg transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-teal-600 dark:hover:text-teal-400
                  hover:bg-teal-50 dark:hover:bg-teal-500/10"
              >
                <span className="w-5 h-5 rounded-full flex items-center justify-center
                  text-xs font-mono font-bold flex-shrink-0
                  bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300">
                  {s.num}
                </span>
                <span className="text-xs leading-snug">{s.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Quick tag reference */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Common Tags
          </p>
          <div className="space-y-1.5">
            {[
              "{{first_name}}",
              "{{company}}",
              "{{job_title}}",
              "{{industry}}",
              "{{custom_field}}",
            ].map((tag) => (
              <code
                key={tag}
                className="block text-xs font-mono px-2 py-1 rounded
                  bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300"
              >
                {tag}
              </code>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}