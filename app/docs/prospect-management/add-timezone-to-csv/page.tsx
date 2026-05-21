import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Benefit = { icon: string; label: string; desc: string };

type UploadStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  example?: { label: string; correct: string; incorrect?: string[] };
  note?: string;
  noteType?: "info" | "warning" | "success";
  path?: string[];
};

type FormatRule = {
  icon: string;
  field: string;
  format: string;
  example: string;
  badExample: string[];
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const benefits: Benefit[] = [
  {
    icon: "⏰",
    label: "Send at the right local time",
    desc: "360airo uses the timezone data from your CSV to schedule each email at the optimal time for that specific prospect — regardless of where they are in the world.",
  },
  {
    icon: "📬",
    label: "Improve deliverability",
    desc: "Emails sent during a prospect's working hours are less likely to be ignored or marked as spam — accurate timezone data directly improves your deliverability rates.",
  },
  {
    icon: "📈",
    label: "Boost engagement rates",
    desc: "Prospects are far more likely to open and reply to an email that lands at 9 AM their time rather than 2 AM. Correct timezone formatting maximises open and reply rates.",
  },
  {
    icon: "🌍",
    label: "Support global outreach",
    desc: "Running campaigns across multiple countries or time zones? Proper CSV formatting ensures every prospect in every region receives your message at exactly the right moment.",
  },
];

const formatRules: FormatRule[] = [
  {
    icon: "🗺️",
    field: "country",
    format: "ISO 3166 full country name",
    example: "United States",
    badExample: ["USA", "US", "united states", "U.S.A"],
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    accentText: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🕐",
    field: "timezone",
    format: "Olson TZ database name format",
    example: "America/New_York",
    badExample: ["EST", "Eastern Time", "UTC-5", "New York"],
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    border: "border-purple-200 dark:border-purple-500/30",
    bg: "bg-purple-50 dark:bg-purple-500/10",
    accentText: "text-purple-700 dark:text-purple-300",
  },
];

const uploadSteps: UploadStep[] = [
  {
    num: 1,
    icon: "📄",
    title: "Prepare your CSV file",
    desc: 'Create a CSV file with columns for your prospect details. Make sure to include a "country" column and a "timezone" column alongside your standard fields such as first name, last name, email, and company.',
    example: {
      label: "Required columns",
      correct: "first_name, last_name, email, company, country, timezone",
    },
    note: 'The "country" and "timezone" columns are not required by default, but including them ensures your campaigns are scheduled accurately for each prospect\'s local time.',
    noteType: "info",
  },
  {
    num: 2,
    icon: "🗺️",
    title: 'Format the "country" field',
    desc: 'Use the full country name as listed in the ISO 3166 country code standard. Do not use abbreviations, short codes, or alternate spellings — 360airo will not recognise them.',
    example: {
      label: "Country format",
      correct: "United States",
      incorrect: ["USA", "US", "U.S.A", "united states"],
    },
    note: "The country name must match the ISO 3166 standard exactly, including capitalisation. Refer to the full ISO 3166 list if you are unsure of the correct format for a specific country.",
    noteType: "warning",
  },
  {
    num: 3,
    icon: "🕐",
    title: 'Format the "timezone" field',
    desc: 'Use the Olson TZ database name format (also called the IANA timezone format). This is in the form of "Region/City" — for example, "America/New_York" for Eastern Time in the United States.',
    example: {
      label: "Timezone format",
      correct: "America/New_York",
      incorrect: ["EST", "Eastern Time", "UTC-5", "New York", "ET"],
    },
    note: 'You can find the full list of valid Olson TZ database names at the IANA Time Zone Database. Common examples: "Europe/London", "Asia/Kolkata", "Australia/Sydney", "America/Chicago".',
    noteType: "info",
  },
  {
    num: 4,
    icon: "👥",
    title: "Navigate to Prospects",
    desc: "In your 360airo dashboard, click Prospects in the left sidebar to open the Prospects section.",
    path: ["Prospects"],
  },
  {
    num: 5,
    icon: "⬆️",
    title: "Start the upload",
    desc: "Click Upload Prospects and then select Bulk Upload via CSV from the options presented.",
    path: ["Prospects", "Upload Prospects", "Bulk Upload via CSV"],
  },
  {
    num: 6,
    icon: "🔗",
    title: "Map the CSV fields",
    desc: 'On the field mapping screen, match each column in your CSV to the corresponding field in 360airo. Make sure the "country" column is mapped to the Country field and the "timezone" column is mapped to the Timezone field.',
    note: 'If the "country" or "timezone" columns are not mapped, 360airo will not be able to schedule emails based on prospect location — always verify the mapping before proceeding.',
    noteType: "warning",
  },
  {
    num: 7,
    icon: "🔍",
    title: "Review and confirm",
    desc: "Check the data preview to verify that the country and timezone values look correct for your prospects. Once you are satisfied, click Confirm to complete the upload.",
    note: "This is your last chance to catch formatting errors before prospects are imported. If you spot an issue, go back and correct the CSV before confirming.",
    noteType: "warning",
  },
  {
    num: 8,
    icon: "✅",
    title: "Verify the upload",
    desc: "Go to the Prospects tab after the upload completes. Confirm that your prospects are listed with the correct country and timezone values. 360airo will now use this data to schedule your campaign emails.",
    path: ["Prospects"],
    note: "If any prospects show missing or incorrect timezone data after upload, you can edit them individually from the Prospects page or re-upload a corrected CSV.",
    noteType: "success",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Prospect Category",             href: "/docs/prospects/categories" },
  { label: "Duplicate Prospect Detection",  href: "/docs/prospects/duplicate-detection" },
  { label: "Using Workflow Automation",     href: "/docs/automation/workflows" },
  { label: "Campaigns FAQ",                 href: "/docs/campaigns/faq" },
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
                ? "bg-orange-200 dark:bg-orange-500/30 text-orange-800 dark:text-orange-200 font-bold"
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

export default function AddTimezoneCSVPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/prospects" className="hover:text-blue-500 dark:hover:text-blue-400">Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Add Timezone to CSV File</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-orange-100 to-amber-200
            dark:from-orange-900/40 dark:to-amber-800/40 text-2xl">
            🌍
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Add Timezone to CSV File
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Format timezone and country columns in CSV files for 360airo prospect uploads.
          Ensure accurate email scheduling across all time zones for your cold email campaigns.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is this feature */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Is This Feature and How Does It Help?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            Properly formatting the <code className="text-xs font-mono px-1.5 py-0.5 rounded
              bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">country</code> and{" "}
            <code className="text-xs font-mono px-1.5 py-0.5 rounded
              bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">timezone</code> columns
            in your CSV file ensures 360airo accurately schedules your cold email campaigns based on
            each prospect's location. Instead of blasting all emails at once, 360airo uses this data
            to deliver each message at the optimal local time — improving both deliverability and
            engagement.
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
                  justify-center bg-orange-100 dark:bg-orange-500/20">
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

        {/* Format rules */}
        <section className="mb-10" id="format-rules">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Field Format Requirements
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Two CSV columns require specific formatting for 360airo to process them correctly.
            Using incorrect formats will result in the timezone data being ignored during upload.
          </p>

          <div className="space-y-4">
            {formatRules.map((rule) => (
              <div
                key={rule.field}
                className={`rounded-xl overflow-hidden border ${rule.border}`}
              >
                {/* Header */}
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${rule.border} ${rule.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${rule.badge}`}>
                    {rule.icon}
                  </span>
                  <div>
                    <code className={`text-sm font-mono font-bold ${rule.accentText}`}>
                      {rule.field}
                    </code>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Required format: <span className="font-medium">{rule.format}</span>
                    </p>
                  </div>
                </div>
                {/* Body */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
                  {/* Correct */}
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 text-green-500 dark:text-green-400 text-base">✅</span>
                    <div>
                      <p className="text-xs font-bold text-green-700 dark:text-green-300 mb-0.5">Correct</p>
                      <code className="text-xs font-mono px-2.5 py-1 rounded-lg
                        bg-green-100 dark:bg-green-500/20 text-green-800 dark:text-green-200">
                        {rule.example}
                      </code>
                    </div>
                  </div>
                  {/* Incorrect */}
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 text-red-500 dark:text-red-400 text-base">❌</span>
                    <div>
                      <p className="text-xs font-bold text-red-700 dark:text-red-300 mb-1">Incorrect — do not use</p>
                      <div className="flex flex-wrap gap-1.5">
                        {rule.badExample.map((ex) => (
                          <code
                            key={ex}
                            className="text-xs font-mono px-2 py-0.5 rounded
                              bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300
                              line-through"
                          >
                            {ex}
                          </code>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Common timezones quick ref */}
          <div className="mt-4 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                🕐 Common Olson TZ database examples
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                {[
                  { tz: "America/New_York",    label: "US Eastern Time" },
                  { tz: "America/Chicago",     label: "US Central Time" },
                  { tz: "America/Los_Angeles", label: "US Pacific Time" },
                  { tz: "Europe/London",       label: "UK / GMT" },
                  { tz: "Europe/Berlin",       label: "Central European Time" },
                  { tz: "Asia/Kolkata",        label: "India Standard Time" },
                  { tz: "Asia/Tokyo",          label: "Japan Standard Time" },
                  { tz: "Australia/Sydney",    label: "Australian Eastern Time" },
                  { tz: "Asia/Dubai",          label: "Gulf Standard Time" },
                  { tz: "America/Sao_Paulo",   label: "Brazil / BRT" },
                ].map((item) => (
                  <div key={item.tz} className="flex items-center gap-2 py-1">
                    <code className="text-xs font-mono px-2 py-0.5 rounded
                      bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                      {item.tz}
                    </code>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      — {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8-step upload process */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Step-by-Step: Format and Upload Your CSV
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these 8 steps to prepare your CSV with the correct country and timezone
            formatting and upload your prospects into 360airo.
          </p>

          <div className="space-y-4">
            {uploadSteps.map((step, i) => (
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
                    bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300">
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

                  {/* Example block */}
                  {step.example && (
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-600 dark:text-slate-400">
                        {step.example.label}:
                      </p>
                      <div className="flex items-start gap-2">
                        <span className="text-green-500 text-sm flex-shrink-0">✅</span>
                        <code className="text-xs font-mono px-2.5 py-1 rounded-lg
                          bg-green-100 dark:bg-green-500/20 text-green-800 dark:text-green-200">
                          {step.example.correct}
                        </code>
                      </div>
                      {step.example.incorrect && (
                        <div className="flex items-start gap-2">
                          <span className="text-red-500 text-sm flex-shrink-0">❌</span>
                          <div className="flex flex-wrap gap-1.5">
                            {step.example.incorrect.map((ex) => (
                              <code
                                key={ex}
                                className="text-xs font-mono px-2 py-0.5 rounded
                                  bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300
                                  line-through"
                              >
                                {ex}
                              </code>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {step.note && step.noteType && (
                    <NoteBlock note={step.note} noteType={step.noteType} />
                  )}
                </div>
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
                title: "Prospect Category",
                desc: "Manage and manually change automatic prospect classifications to keep your campaign inbox organised",
                href: "/docs/prospects/categories",
                badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                border: "border-teal-200 dark:border-teal-500/30",
                bg: "bg-teal-50 dark:bg-teal-500/10",
                chevron: "text-teal-400 dark:text-teal-500",
              },
              {
                icon: "🔍",
                title: "Duplicate Prospect Detection",
                desc: "Prevent the same prospect from being added to 360airo multiple times across different uploads or campaigns",
                href: "/docs/prospects/duplicate-detection",
                badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
                border: "border-orange-200 dark:border-orange-500/30",
                bg: "bg-orange-50 dark:bg-orange-500/10",
                chevron: "text-orange-400 dark:text-orange-500",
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
                  hover:border-orange-400/30 dark:hover:border-orange-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-orange-600 dark:group-hover:text-orange-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-orange-600 dark:group-hover:text-orange-400" />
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
            href="/docs/prospects/categories"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Prospect Category
          </Link>
          <Link
            href="/docs/prospects/duplicate-detection"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Duplicate Prospect Detection <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",      label: "🌍 What Is It?" },
            { href: "#format-rules",  label: "📋 Format Requirements" },
            { href: "#steps",         label: "⬆️ Upload Steps (8)" },
            { href: "#learn",         label: "📖 Learn About" },
            { href: "#related",       label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-orange-600 dark:hover:text-orange-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Format rules quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Field Formats
          </p>
          <div className="space-y-2">
            {formatRules.map((rule) => (
              <div
                key={rule.field}
                className={`p-2 rounded-lg border ${rule.border} ${rule.bg}`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base">{rule.icon}</span>
                  <code className={`text-xs font-mono font-bold ${rule.accentText}`}>
                    {rule.field}
                  </code>
                </div>
                <code className="text-xs font-mono block px-2 py-0.5 rounded
                  bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
                  ✅ {rule.example}
                </code>
              </div>
            ))}
          </div>
        </div>

        {/* 8-step jump list */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Jump to Step
          </p>
          <div className="space-y-1.5">
            {uploadSteps.map((step) => (
              <a
                key={step.num}
                href="#steps"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-orange-600 dark:hover:text-orange-400"
              >
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-bold
                  bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300">
                  {step.num}
                </span>
                <span className="flex-shrink-0">{step.icon}</span>
                <span className="line-clamp-1 leading-snug">
                  {step.title.length > 28
                    ? step.title.slice(0, 28) + "..."
                    : step.title}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Common timezones */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Common Timezones
          </p>
          <div className="space-y-1.5">
            {[
              "America/New_York",
              "America/Chicago",
              "America/Los_Angeles",
              "Europe/London",
              "Europe/Berlin",
              "Asia/Kolkata",
              "Asia/Tokyo",
              "Australia/Sydney",
            ].map((tz) => (
              <code
                key={tz}
                className="text-xs font-mono block px-2 py-0.5 rounded
                  bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300"
              >
                {tz}
              </code>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}