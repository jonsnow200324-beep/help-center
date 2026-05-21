import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Method = {
  num: number;
  icon: string;
  title: string;
  badge: string;
  badgeLabel: string;
  border: string;
  headerBg: string;
  accentBg: string;
  accentText: string;
  desc: string;
  bullets: string[];
  note: string;
  noteType: "info" | "warning" | "success";
  codeExample?: string;
  codeResult?: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const methods: Method[] = [
  {
    num: 1,
    icon: "📤",
    title: "Re-upload CSV with Updated Fields",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    badgeLabel: "Method 1 — CSV Update",
    border: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    accentBg: "bg-blue-100 dark:bg-blue-500/20",
    accentText: "text-blue-700 dark:text-blue-300",
    desc: "If some prospects have empty fields in your uploaded CSV, update those fields for the affected contacts and re-upload the file. This fills in the missing data so merge tags can resolve correctly.",
    bullets: [
      "Open your original CSV file in a spreadsheet editor",
      "Locate the rows with empty fields that correspond to the missing merge tags",
      "Fill in the missing values for those prospects",
      "Save the updated CSV file",
      "Go to Prospects → Actions → Upload and browse for the updated file",
      'On the column mapping screen, make sure to select "Update Contacts" — this updates existing prospects instead of creating duplicates',
      "Complete the upload and re-run the campaign",
    ],
    note: 'You must select "Update Contacts" during the upload process. Without this option selected, 360airo will treat the re-uploaded rows as new prospects rather than updating the existing ones.',
    noteType: "warning",
  },
  {
    num: 2,
    icon: "🛡️",
    title: "Add a Default Value to the Merge Tag",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    badgeLabel: "Method 2 — Default Value",
    border: "border-teal-200 dark:border-teal-500/30",
    headerBg: "bg-teal-50 dark:bg-teal-500/10",
    accentBg: "bg-teal-100 dark:bg-teal-500/20",
    accentText: "text-teal-700 dark:text-teal-300",
    desc: "Add a fallback default value directly inside the merge tag in your email content. If the field is empty for a prospect, 360airo will use the default value instead — so the email still sends correctly and reads naturally.",
    bullets: [
      "Open the email step editor in your 360airo campaign",
      "Locate the merge tag with missing data — for example {{company}}",
      "Update the tag to include a default fallback value using the | default: syntax",
      "The default value will be used only when the field is empty or null for a prospect",
      "Click Save Changes to apply",
    ],
    note: "This is the recommended method when you cannot update the CSV — for example, when you have a large prospect list and only a small number of contacts have missing fields.",
    noteType: "success",
    codeExample: `{{ company | default: 'your organisation' }}`,
    codeResult: `Hey Paul, noticed you have a requirement of a cold email software in your organisation`,
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Conditional Merge Tags",      href: "/docs/campaigns/merge-tags/conditional" },
  { label: "Create & Map Merge Tags",     href: "/docs/campaigns/merge-tags/create-and-map" },
  { label: "Merge Tags — Overview",       href: "/docs/campaigns/merge-tags" },
  { label: "Campaigns FAQ",               href: "/docs/campaigns/faq" },
];

const pathSteps = ["Campaigns", "Your Campaign", "Errors", "Missing Merge Tags"];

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

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="rounded-lg p-3 overflow-x-auto text-xs font-mono leading-relaxed
      bg-slate-900 dark:bg-slate-950 text-slate-200
      border border-slate-700 dark:border-slate-800">
      {code}
    </pre>
  );
}

function PathBreadcrumb({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {steps.map((seg, i) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              i === steps.length - 1
                ? "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold"
                : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
            }`}
          >
            {seg}
          </code>
          {i < steps.length - 1 && (
            <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
          )}
        </span>
      ))}
    </div>
  );
}

// ─── Page component ────────────────────────────────────────────────────────────

export default function MissingMergeTagsPage() {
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
          <span className="text-slate-500 dark:text-slate-400">Missing Merge Tags</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-amber-100 to-orange-200
            dark:from-amber-900/40 dark:to-orange-800/40 text-2xl">
            ⚠️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Missing Merge Tags
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to fix missing merge tag errors in 360airo cold email campaigns. Two methods
          to resolve empty prospect data fields so your campaigns send correctly.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What causes the error */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Causes a Missing Merge Tag Error?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            A missing merge tag error in 360airo occurs when a merge tag references a field that
            is empty or null for one or more prospects in your uploaded CSV. For example, if your
            email uses <code className="text-xs font-mono px-1.5 py-0.5 rounded
              bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300">
              {"{{company}}"}
            </code> but some prospects have no company value in their data, 360airo flags this
            as a missing merge tag error and will not send the email to those prospects until
            it is resolved.
          </p>

          {/* Error anatomy */}
          <div className="rounded-xl overflow-hidden border border-amber-200 dark:border-amber-500/30 mb-5">
            <div className="px-5 py-3 bg-amber-50 dark:bg-amber-500/10
              border-b border-amber-200 dark:border-amber-500/30">
              <p className="text-xs font-bold text-amber-700 dark:text-amber-300">
                ⚠️ Why this happens
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    icon: "📊",
                    label: "CSV has empty fields",
                    desc: "One or more prospect rows have a blank value in a column used as a merge tag.",
                    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
                  },
                  {
                    icon: "🏷️",
                    label: "Merge tag in email",
                    desc: "Your email template references that column as a merge tag — e.g. {{company}}.",
                    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
                  },
                  {
                    icon: "🚫",
                    label: "Email blocked for prospect",
                    desc: "360airo flags the error and stops the email sending to the affected prospect.",
                    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
                  },
                ].map((item, i, arr) => (
                  <div key={item.label} className="flex flex-col items-center text-center gap-2">
                    <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                      text-xl flex-shrink-0 ${item.badge}`}>
                      {item.icon}
                    </span>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                    {i < arr.length - 1 && (
                      <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600
                        rotate-90 sm:hidden" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Method chooser */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Which method should I use?
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0
              sm:divide-x divide-slate-200 dark:divide-slate-700/60">
              {[
                {
                  icon: "📤",
                  label: "Method 1 — Re-upload CSV",
                  when: "You have access to the full prospect data and can update the source CSV",
                  badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                  bg: "bg-blue-50/50 dark:bg-blue-500/5",
                },
                {
                  icon: "🛡️",
                  label: "Method 2 — Default Value",
                  when: "You want a quick fix or have many prospects and cannot update the CSV",
                  badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                  bg: "bg-teal-50/50 dark:bg-teal-500/5",
                },
              ].map((m) => (
                <div key={m.label} className={`flex items-start gap-3 p-4 ${m.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${m.badge}`}>
                    {m.icon}
                  </span>
                  <div>
                    <p className={`text-xs font-bold mb-1 ${
                      m.badge.split(" ").filter(c => c.startsWith("text-")).join(" ")
                    }`}>
                      {m.label}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {m.when}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Two methods */}
        <section className="mb-10" id="methods">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Two Ways to Fix Missing Merge Tags
          </h2>
          <div className="space-y-6">
            {methods.map((method) => (
              <div
                key={method.num}
                className={`rounded-xl overflow-hidden border ${method.border}`}
              >
                {/* Method header */}
                <div className={`flex items-center gap-4 px-5 py-4
                  border-b ${method.border} ${method.headerBg}`}>
                  <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold
                    ${method.accentBg} ${method.accentText}`}>
                    {method.num}
                  </div>
                  <span className="text-xl">{method.icon}</span>
                  <div className="flex-1">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold
                      border ${method.border} ${method.badge} mb-1`}>
                      {method.badgeLabel}
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {method.title}
                    </p>
                  </div>
                </div>

                {/* Method body */}
                <div className="px-5 py-4 space-y-4 bg-white dark:bg-slate-800/40">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {method.desc}
                  </p>

                  {/* Steps */}
                  <ul className="space-y-2 ml-1">
                    {method.bullets.map((b, i) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 text-xs leading-relaxed
                          text-slate-500 dark:text-slate-400"
                      >
                        <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center
                          justify-center text-xs font-bold mt-0.5
                          ${method.accentBg} ${method.accentText}`}>
                          {i + 1}
                        </span>
                        {/* Highlight "Update Contacts" in method 1 step 6 */}
                        {b.includes('"Update Contacts"') ? (
                          <span>
                            {b.split('"Update Contacts"')[0]}
                            <code className="text-xs font-mono px-1.5 py-0.5 rounded
                              bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold">
                              "Update Contacts"
                            </code>
                            {b.split('"Update Contacts"')[1]}
                          </span>
                        ) : (
                          b
                        )}
                      </li>
                    ))}
                  </ul>

                  {/* Code example for method 2 */}
                  {method.codeExample && (
                    <div className="space-y-3">
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-slate-600 dark:text-slate-400">
                          Syntax
                        </p>
                        <CodeBlock code={method.codeExample} />
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-slate-600 dark:text-slate-400">
                          Result in sent email
                        </p>
                        <div className="flex items-start gap-2 p-3 rounded-lg
                          border border-green-200 dark:border-green-500/30
                          bg-green-50 dark:bg-green-500/10">
                          <span className="text-sm flex-shrink-0">✅</span>
                          <p className="text-xs font-mono leading-relaxed
                            text-green-700 dark:text-green-300 italic">
                            "{method.codeResult}"
                          </p>
                        </div>
                      </div>

                      {/* More default examples */}
                      <div className="rounded-lg overflow-hidden
                        border border-slate-200 dark:border-slate-700/60">
                        <div className="px-4 py-2 bg-slate-100 dark:bg-slate-800/60
                          border-b border-slate-200 dark:border-slate-700/60">
                          <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                            More default value examples
                          </p>
                        </div>
                        {[
                          { tag: "{{first_name | default: 'there'}}",         result: "Hi there! (when name is missing)" },
                          { tag: "{{company | default: 'your organisation'}}", result: "...in your organisation (when company is missing)" },
                          { tag: "{{job_title | default: 'your team'}}",       result: "...for your team (when title is missing)" },
                          { tag: "{{industry | default: 'your industry'}}",    result: "...in your industry (when industry is missing)" },
                        ].map((ex, i, arr) => (
                          <div
                            key={ex.tag}
                            className={`grid grid-cols-2 items-center px-4 py-2 gap-4
                              ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                              ${i < arr.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
                          >
                            <code className="text-xs font-mono text-teal-700 dark:text-teal-300">
                              {ex.tag}
                            </code>
                            <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                              {ex.result}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <NoteBlock note={method.note} noteType={method.noteType} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Find missing merge tags */}
        <section className="mb-10" id="find">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Find Missing Merge Tags in 360airo
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            360airo surfaces all missing merge tag errors in one place inside your campaign.
            Navigate to the Errors section to see exactly which prospects are affected and which
            fields are missing.
          </p>

          {/* Path */}
          <div className="flex items-start gap-3 p-4 rounded-xl mb-4
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <span className="text-lg flex-shrink-0">🗂️</span>
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                Navigation path
              </p>
              <PathBreadcrumb steps={pathSteps} />
            </div>
          </div>

          {/* What you'll see */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                What you'll see in the Errors tab
              </p>
            </div>
            <div className="px-5 py-4 space-y-2 bg-white dark:bg-slate-800/40">
              {[
                { icon: "👤", label: "Affected prospects",  desc: "A list of all prospects with at least one missing merge tag field" },
                { icon: "🏷️", label: "Missing field names",  desc: "The specific fields that are empty for each affected prospect" },
                { icon: "📧", label: "Email step",           desc: "Which email step in the sequence is blocked for each prospect" },
                { icon: "🔢", label: "Error count",          desc: "Total number of missing merge tag errors across all prospects" },
              ].map((item, i, arr) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg
                    ${i % 2 === 0
                      ? "bg-slate-50 dark:bg-slate-800/30"
                      : "bg-white dark:bg-slate-800/20"
                    }`}
                >
                  <span className="text-base w-6 flex-shrink-0">{item.icon}</span>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 w-36 flex-shrink-0">
                    {item.label}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              ))}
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
                icon: "🔀",
                title: "Conditional Merge Tags",
                desc: "Use if/unless/case logic to show different content to different prospects in the same template",
                href: "/docs/campaigns/merge-tags/conditional",
                badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
                border: "border-purple-200 dark:border-purple-500/30",
                bg: "bg-purple-50 dark:bg-purple-500/10",
                chevron: "text-purple-400 dark:text-purple-500",
              },
              {
                icon: "❓",
                title: "Campaigns FAQ",
                desc: "Answers to the most common questions about creating, managing, and troubleshooting 360airo campaigns",
                href: "/docs/campaigns/faq",
                badge: "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300",
                border: "border-slate-200 dark:border-slate-700/60",
                bg: "bg-slate-50 dark:bg-slate-800/40",
                chevron: "text-slate-400 dark:text-slate-500",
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
            href="/docs/campaigns/merge-tags/conditional"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Conditional Merge Tags
          </Link>
          <Link
            href="/docs/campaigns/faq"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Campaigns FAQ <ChevronRight className="w-4 h-4" />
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
            { href: "#overview", label: "⚠️ What Causes the Error?" },
            { href: "#methods",  label: "🔧 Two Fix Methods" },
            { href: "#find",     label: "🗂️ Find Missing Tags" },
            { href: "#learn",    label: "📖 Learn About" },
            { href: "#related",  label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-amber-600 dark:hover:text-amber-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Method quick-reference */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Fix Methods
          </p>
          <div className="space-y-2">
            {methods.map((m) => (
              <a
                key={m.num}
                href="#methods"
                className={`flex items-center gap-2 py-2 px-2 rounded-lg transition-colors
                  border ${m.border} ${m.headerBg} hover:shadow-sm`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center
                  text-xs font-bold flex-shrink-0 ${m.accentBg} ${m.accentText}`}>
                  {m.num}
                </span>
                <span className="text-lg">{m.icon}</span>
                <span className={`text-xs font-medium flex-1 leading-snug ${m.accentText}`}>
                  {m.title}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Navigation path */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Error Location
          </p>
          <div className="space-y-1.5">
            {pathSteps.map((seg, i) => (
              <div key={seg} className="flex items-center gap-1.5">
                {i > 0 && (
                  <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                )}
                <code
                  className={`text-xs font-mono px-2 py-0.5 rounded ${
                    i === pathSteps.length - 1
                      ? "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {seg}
                </code>
              </div>
            ))}
          </div>
        </div>

        {/* Default value syntax */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Default Syntax
          </p>
          <code className="block text-xs font-mono px-2 py-1.5 rounded
            bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 leading-relaxed">
            {"{{field | default: 'fallback'}}"}
          </code>
        </div>
      </aside>
    </div>
  );
}