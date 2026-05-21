import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Benefit = { icon: string; label: string; desc: string };

type DuplicateOption = {
  icon: string;
  label: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type UpdateCase = {
  num: number;
  icon: string;
  label: string;
  existing: string;
  incoming: string;
  result: string;
  resultBadge: string;
  border: string;
  bg: string;
};

type MergeStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  path?: string[];
  note?: string;
  noteType?: "info" | "warning" | "success";
};

type UploadStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  note?: string;
  noteType?: "info" | "warning" | "success";
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const benefits: Benefit[] = [
  {
    icon: "🧹",
    label: "Keep your prospect list clean",
    desc: "Prevent duplicate entries from cluttering your campaign lists — each prospect appears exactly once across your 360airo account.",
  },
  {
    icon: "📬",
    label: "Avoid sending duplicate emails",
    desc: "Stop the same prospect from receiving your campaign sequence twice from different uploads or campaign assignments.",
  },
  {
    icon: "🔄",
    label: "Merge conflicting data",
    desc: "When duplicates are found, 360airo lets you choose the primary record and merge the data — no manual cleanup required.",
  },
  {
    icon: "⏱️",
    label: "Save time on list management",
    desc: "Duplicate detection runs automatically during CSV uploads so you don't have to manually check for duplicates before every import.",
  },
];

const duplicateOptions: DuplicateOption[] = [
  {
    icon: "📁",
    label: "Already assigned to any other campaign",
    desc: "Ignore and skip prospects who are already assigned to any other campaign in 360airo — regardless of whether they are currently active or have completed that campaign.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    accentText: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "▶️",
    label: "Active in any other campaign",
    desc: "Ignore prospects who are currently active — i.e. still due to receive emails — in another campaign. Prospects who have completed a campaign are not considered active and will be included.",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    accentText: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "➕",
    label: "Do not ignore — assign prospects",
    desc: "Add all prospects from the CSV to the current campaign, even if they are already assigned to or active in another campaign. Use this option carefully to avoid duplicate outreach.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    accentText: "text-green-700 dark:text-green-300",
  },
];

const updateCases: UpdateCase[] = [
  {
    num: 1,
    icon: "🔒",
    label: "Existing value + empty incoming → retain old data",
    existing: "Non-empty (e.g. 'John')",
    incoming: "Empty",
    result: "Old value retained",
    resultBadge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
  },
  {
    num: 2,
    icon: "🔄",
    label: "Existing or empty + non-empty incoming → use new data",
    existing: "Non-empty or empty",
    incoming: "Non-empty (e.g. 'Jonathan')",
    result: "New value used",
    resultBadge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    border: "border-purple-200 dark:border-purple-500/30",
    bg: "bg-purple-50 dark:bg-purple-500/10",
  },
];

const uploadSteps: UploadStep[] = [
  {
    num: 1,
    icon: "⬆️",
    title: "Start the CSV upload",
    desc: "Begin uploading your prospects into a campaign in 360airo. Go to the campaign and initiate a new CSV upload from the Prospects section.",
    note: "Make sure your CSV is correctly formatted — including country and timezone columns if needed — before starting the upload.",
    noteType: "info",
  },
  {
    num: 2,
    icon: "3️⃣",
    title: "Reach Step 3 of the upload process",
    desc: "Progress through the CSV upload steps. On the third step, you will find the duplicate handling settings. This is where you configure how 360airo should treat prospects that already exist in your account.",
  },
  {
    num: 3,
    icon: "⚙️",
    title: "Choose a duplicate handling option",
    desc: "Select one of the three available options to control how duplicate prospects are handled during this upload. See the options described in the section above.",
    note: 'The "Active in any other campaign" option is recommended for most use cases — it avoids re-contacting prospects who are mid-sequence while still allowing completed prospects to be re-enrolled.',
    noteType: "info",
  },
  {
    num: 4,
    icon: "🔄",
    title: "Update fields for duplicates (optional)",
    desc: 'Check the "Update fields for duplicate prospects" box if you want 360airo to overwrite existing prospect data with new values from your CSV upload. The two update rules (Cases 1 and 2 above) apply.',
    note: "Leave this unchecked if you do not want any existing prospect data to be modified during this upload.",
    noteType: "warning",
  },
  {
    num: 5,
    icon: "✅",
    title: "Complete the upload",
    desc: "Finish the CSV upload process. 360airo will apply your selected duplicate handling settings and update field rules to all matching prospects in the import.",
    note: "After the upload completes, go to the Prospects tab to verify that prospects have been assigned correctly and no unwanted duplicates have been created.",
    noteType: "success",
  },
];

const mergeSteps: MergeStep[] = [
  {
    num: 1,
    icon: "⚙️",
    title: "Navigate to Team Settings",
    desc: "From your 360airo dashboard, go to the left-side navigation menu and click Team Settings to open the team management area.",
    path: ["Team Settings"],
  },
  {
    num: 2,
    icon: "📋",
    title: "Open Duplicate Prospects Logs",
    desc: "Inside Team Settings, locate and click on the Duplicate Prospects Logs section. This is where 360airo surfaces all prospects that have been identified as potential duplicates across your account.",
    path: ["Team Settings", "Duplicate Prospects Logs"],
  },
  {
    num: 3,
    icon: "👀",
    title: "Review the list of potential duplicates",
    desc: "Browse through the list of prospects 360airo has flagged as potential duplicates. Review each entry to confirm whether it is a true duplicate or a legitimate separate contact.",
    note: "Take your time reviewing each flagged pair before merging — merged records cannot always be easily separated after the fact.",
    noteType: "warning",
  },
  {
    num: 4,
    icon: "🎯",
    title: "Select the primary record",
    desc: "Choose which prospect record you want to keep as the primary record. This is the record that will be retained after the merge — the other record's data will be merged into it.",
    note: "Choose the primary record with the most complete and accurate data. Field update rules (Cases 1 and 2) apply during the merge.",
    noteType: "info",
  },
  {
    num: 5,
    icon: "🔀",
    title: "Preview and merge",
    desc: "Preview the changes that will be made before confirming. Once you are satisfied, click to merge the duplicates into the selected primary record. The secondary record will be removed.",
    note: "The preview screen shows exactly which field values will be kept and which will be replaced. Always review this carefully before confirming the merge.",
    noteType: "success",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Add Timezone to CSV File",  href: "/docs/prospects/csv-timezone" },
  { label: "Prospect Filters",          href: "/docs/prospects/filters" },
  { label: "Prospect Category",         href: "/docs/prospects/categories" },
  { label: "Using Workflow Automation", href: "/docs/automation/workflows" },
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
                ? "bg-rose-200 dark:bg-rose-500/30 text-rose-800 dark:text-rose-200 font-bold"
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

export default function DuplicateProspectDetectionPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/prospects" className="hover:text-blue-500 dark:hover:text-blue-400">Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Duplicate Prospect Detection</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-rose-100 to-pink-200
            dark:from-rose-900/40 dark:to-pink-800/40 text-2xl">
            🔍
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Duplicate Prospect Detection
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Manage and merge duplicate contacts in 360airo cold email campaigns. Control duplicate
          handling during CSV uploads and maintain a clean, accurate prospect list across all
          your campaigns.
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
            What Is Duplicate Prospect Detection and How Does It Help?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            Duplicate Prospect Detection in 360airo allows you to manage and merge duplicate
            contacts across your campaigns, ensuring your prospect list stays clean and
            organised. It prevents the same prospect from receiving redundant or conflicting
            email sequences — and when duplicates do exist, 360airo gives you the tools to
            review, choose a primary record, and merge them with full control.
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
                  justify-center bg-rose-100 dark:bg-rose-500/20">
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

        {/* Duplicate options */}
        <section className="mb-10" id="options">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Duplicate Handling Options
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            During a CSV upload, 360airo gives you three options for how to handle prospects
            that already exist elsewhere in your account. Choose the option that matches your
            campaign strategy.
          </p>

          <div className="space-y-3">
            {duplicateOptions.map((opt, i) => (
              <div
                key={opt.label}
                className={`rounded-xl overflow-hidden border ${opt.border}`}
              >
                <div className={`flex items-start gap-3 px-5 py-3
                  border-b ${opt.border} ${opt.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${opt.badge}`}>
                    {opt.icon}
                  </span>
                  <div>
                    <p className={`text-xs font-bold ${opt.accentText}`}>
                      Option {i + 1}
                    </p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {opt.label}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {opt.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Update fields section */}
        <section className="mb-10" id="update-fields">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Update Fields for Duplicate Prospects
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            When the <strong className="text-slate-700 dark:text-slate-300">"Update fields for
            duplicate prospects"</strong> checkbox is enabled during upload, 360airo follows two
            rules to decide whether to keep existing data or overwrite it with the new CSV values.
          </p>

          <div className="space-y-3 mb-4">
            {updateCases.map((c) => (
              <div
                key={c.num}
                className={`rounded-xl overflow-hidden border ${c.border}`}
              >
                {/* Case header */}
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${c.border} ${c.bg}`}>
                  <span className="text-xl flex-shrink-0">{c.icon}</span>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    Case {c.num}: {c.label}
                  </p>
                </div>
                {/* Case body — data table */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Existing value", value: c.existing, icon: "📂" },
                      { label: "Incoming value", value: c.incoming, icon: "⬆️" },
                      { label: "Result",          value: c.result,   icon: "✅" },
                    ].map((col) => (
                      <div key={col.label} className="text-center">
                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                          {col.icon} {col.label}
                        </p>
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium
                            border ${
                              col.label === "Result"
                                ? `${c.border} ${c.resultBadge}`
                                : "border-slate-200 dark:border-slate-700/60 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                            }`}
                        >
                          {col.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <NoteBlock
            note='Leave the "Update fields for duplicate prospects" checkbox unchecked if you do not want any existing prospect data to be modified during the upload. This is the safest option when you are unsure about the quality of data in your new CSV.'
            noteType="warning"
          />
        </section>

        {/* Upload process */}
        <section className="mb-10" id="upload-steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Step-by-Step: Handle Duplicates During CSV Upload
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these steps to configure duplicate handling settings during a prospect CSV
            upload in 360airo.
          </p>

          <div className="space-y-4">
            {uploadSteps.map((step, i) => (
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
                    bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300">
                    {step.num}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{step.icon}</span>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {step.title}
                    </p>
                  </div>
                </div>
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

        {/* Merge process */}
        <section className="mb-10" id="merge-steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Step-by-Step: Merge Duplicate Prospects
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Use the Duplicate Prospects Logs in Team Settings to review and merge prospects
            that 360airo has automatically identified as potential duplicates across your
            account.
          </p>

          <div className="space-y-4">
            {mergeSteps.map((step, i) => (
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
                    bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300">
                    {step.num}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-lg">{step.icon}</span>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                        {step.title}
                      </p>
                    </div>
                    {step.path && <PathBadges path={step.path} />}
                  </div>
                </div>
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

          {/* Merge path summary */}
          <div className="mt-5 flex items-start gap-3 p-4 rounded-xl
            border border-rose-200 dark:border-rose-500/30
            bg-rose-50 dark:bg-rose-500/10">
            <span className="text-lg flex-shrink-0">🗂️</span>
            <div>
              <p className="text-xs font-bold text-rose-700 dark:text-rose-300 mb-1.5">
                Navigation path to merge duplicates
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  "Team Settings",
                  "Duplicate Prospects Logs",
                  "Select Primary Record",
                  "Preview & Merge",
                ].map((seg, i, arr) => (
                  <span key={seg} className="flex items-center gap-1.5">
                    <code
                      className={`text-xs font-mono px-2 py-0.5 rounded ${
                        i === arr.length - 1
                          ? "bg-rose-200 dark:bg-rose-500/30 text-rose-800 dark:text-rose-200 font-bold"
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
        </section>

        {/* Learn About */}
        <section className="mb-10" id="learn">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Learn About
          </h2>
          <div className="space-y-3">
            {[
              {
                icon: "🌍",
                title: "Add Timezone to CSV File",
                desc: "Format country and timezone columns in your prospect CSV for accurate time-zone-based email scheduling",
                href: "/docs/prospects/csv-timezone",
                badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
                border: "border-orange-200 dark:border-orange-500/30",
                bg: "bg-orange-50 dark:bg-orange-500/10",
                chevron: "text-orange-400 dark:text-orange-500",
              },
              {
                icon: "🔎",
                title: "Prospect Filters",
                desc: "Use advanced filters to search, segment, and organise your prospect list by any field or campaign status",
                href: "/docs/prospects/filters",
                badge: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300",
                border: "border-rose-200 dark:border-rose-500/30",
                bg: "bg-rose-50 dark:bg-rose-500/10",
                chevron: "text-rose-400 dark:text-rose-500",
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
                  hover:border-rose-400/30 dark:hover:border-rose-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-rose-600 dark:group-hover:text-rose-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-rose-600 dark:group-hover:text-rose-400" />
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
            href="/docs/prospects/csv-timezone"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Add Timezone to CSV
          </Link>
          <Link
            href="/docs/prospects/filters"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Prospect Filters <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",      label: "🔍 What Is It?" },
            { href: "#options",       label: "⚙️ Handling Options (3)" },
            { href: "#update-fields", label: "🔄 Update Fields (2 cases)" },
            { href: "#upload-steps",  label: "⬆️ CSV Upload Steps (5)" },
            { href: "#merge-steps",   label: "🔀 Merge Steps (5)" },
            { href: "#learn",         label: "📖 Learn About" },
            { href: "#related",       label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-rose-600 dark:hover:text-rose-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Duplicate options quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Handling Options
          </p>
          <div className="space-y-2">
            {duplicateOptions.map((opt, i) => (
              <div
                key={opt.label}
                className={`flex items-center gap-2 px-2 py-2 rounded-lg border ${opt.border} ${opt.bg}`}
              >
                <span className="text-base flex-shrink-0">{opt.icon}</span>
                <p className={`text-xs font-medium leading-snug line-clamp-2 ${opt.accentText}`}>
                  Option {i + 1}: {opt.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Update cases quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Update Field Rules
          </p>
          <div className="space-y-2">
            {updateCases.map((c) => (
              <div
                key={c.num}
                className={`p-2 rounded-lg border ${c.border} ${c.bg}`}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-sm">{c.icon}</span>
                  <span className={`text-xs font-bold ${
                    c.resultBadge.split(" ").filter(cl =>
                      cl.startsWith("text-") || cl.startsWith("dark:text-")
                    ).join(" ")
                  }`}>
                    Case {c.num}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                  {c.result}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Merge path */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Merge Path
          </p>
          <div className="space-y-1.5">
            {["Team Settings", "Duplicate Logs", "Select Primary", "Preview & Merge"].map((seg, i, arr) => (
              <div key={seg} className="flex items-center gap-1.5">
                {i > 0 && (
                  <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                )}
                <code
                  className={`text-xs font-mono px-2 py-0.5 rounded ${
                    i === arr.length - 1
                      ? "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 font-bold"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {seg}
                </code>
              </div>
            ))}
          </div>
        </div>

        {/* Key note */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Always preview before merging — merged records cannot easily be separated.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}