import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Operator = { op: string; label: string; desc: string };
type ControlFlow = {
  icon: string;
  title: string;
  desc: string;
  code: string;
  result: string;
  badge: string;
  border: string;
  headerBg: string;
};
type StringOp = {
  icon: string;
  title: string;
  desc: string;
  code: string;
  result: string;
  badge: string;
};
type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const operators: Operator[] = [
  { op: "==",  label: "Equals",      desc: "True when the field value exactly matches the given value." },
  { op: "!=",  label: "Not Equal",   desc: "True when the field value does not match the given value." },
  { op: "or",  label: "Logical OR",  desc: "True when at least one of the conditions is true." },
  { op: "and", label: "Logical AND", desc: "True only when all combined conditions are true." },
];

const controlFlows: ControlFlow[] = [
  {
    icon: "🔀",
    title: "If Statement",
    desc: "Shows content when a condition is true.",
    code: `{% if profession == 'marketer' %}
  You are invited to DreamForce.
{% endif %}`,
    result: `If profession is "marketer", shows: "You are invited to DreamForce."`,
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
  },
  {
    icon: "🚫",
    title: "Unless Statement",
    desc: "Shows content when a condition is false — the opposite of if.",
    code: `{% unless profession == 'Marketer' %}
  You are not invited to DreamForce.
{% endunless %}`,
    result: `If profession is NOT "Marketer", shows: "You are not invited to DreamForce."`,
    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
    border: "border-orange-200 dark:border-orange-500/30",
    headerBg: "bg-orange-50 dark:bg-orange-500/10",
  },
  {
    icon: "🔁",
    title: "If-Elsif-Else Statement",
    desc: "Handles multiple conditions with fallback content.",
    code: `{% if profession == 'Marketer' %}
  You are invited to DreamForce.
{% elsif profession == 'Sales Development Rep' %}
  You should go to SaaSSales.
{% else %}
  Tell me your profession.
{% endif %}`,
    result: "Checks conditions in order — uses the first match, or falls back to else.",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    border: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
  },
  {
    icon: "🗂️",
    title: "Case-When Statement",
    desc: "Like a switch statement — matches one value against multiple options.",
    code: `{% case profession %}
  {% when 'Marketer' %}
    You are invited to DreamForce.
  {% when 'Sales Development Rep' %}
    You should go to SaaSSales.
  {% else %}
    Tell me your profession.
{% endcase %}`,
    result: "Cleaner syntax for multiple value matches on the same field.",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-500/30",
    headerBg: "bg-teal-50 dark:bg-teal-500/10",
  },
];

const helpfulFeatures: ControlFlow[] = [
  {
    icon: "💬",
    title: "Comments",
    desc: "Add notes inside your dynamic content that won't appear in the sent email.",
    code: `{% comment %}
This text won't show in the email
{% endcomment %}`,
    result: "The comment block is stripped completely before the email is sent.",
    badge: "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300",
    border: "border-slate-200 dark:border-slate-700/60",
    headerBg: "bg-slate-50 dark:bg-slate-800/40",
  },
  {
    icon: "🔒",
    title: "Raw Tag",
    desc: "Disables merge tag processing — use when you need to display actual curly braces in the email.",
    code: `{% raw %}
  How are you {{first_name}}
{% endraw %}`,
    result: `Shows literally: "How are you {{first_name}}" — the tag is not processed.`,
    badge: "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300",
    border: "border-slate-200 dark:border-slate-700/60",
    headerBg: "bg-slate-50 dark:bg-slate-800/40",
  },
];

const stringOps: StringOp[] = [
  {
    icon: "🔍",
    title: "Contains",
    desc: "Checks if a string contains a specific substring.",
    code: `{% if first_name contains 'Peter' %}
  Your first name includes Peter.
{% endif %}`,
    result: `True when first_name includes "Peter" anywhere in the value.`,
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🔡",
    title: "Capitalize",
    desc: "Makes the first letter of a string uppercase.",
    code: `{{ "awesome" | capitalize }}
{{ first_name | capitalize }}`,
    result: `"awesome" → "Awesome". If first_name = "mickey mouse" → "Mickey mouse".`,
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
  },
  {
    icon: "🛡️",
    title: "Default",
    desc: "Provides a fallback value when the field is empty, null, or false.",
    code: `Hi {{ first_name | default: 'there' }}!`,
    result: `If first_name is empty/null → "Hi there!". Otherwise uses the actual value.`,
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
  },
  {
    icon: "➕",
    title: "Append",
    desc: "Combines two strings by appending one to the end of another.",
    code: `{{ company | append: " Inc." }}`,
    result: `If company = "Apple" → "Apple Inc."`,
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
  },
  {
    icon: "❓",
    title: "Nil Check",
    desc: "Checks if a field value is null or empty and shows different content accordingly.",
    code: `{% if company == nil %}
  Hey there!
{% else %}
  Hey {{ company }}!
{% endif %}`,
    result: `If company is null/empty → "Hey there!". Otherwise → "Hey Acme Corp!" etc.`,
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Create & Map Merge Tags",  href: "/docs/campaigns/merge-tags/create-and-map" },
  { label: "Missing Merge Tags",       href: "/docs/campaigns/merge-tags/missing" },
  { label: "Merge Tags — Overview",    href: "/docs/campaigns/merge-tags" },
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
      bg-slate-900 dark:bg-slate-950 text-slate-200 border border-slate-700 dark:border-slate-800">
      {code}
    </pre>
  );
}

function ResultBlock({ result }: { result: string }) {
  return (
    <div className="flex items-start gap-2 p-2.5 rounded-lg
      border border-green-200 dark:border-green-500/30
      bg-green-50 dark:bg-green-500/10">
      <span className="text-xs flex-shrink-0">✅</span>
      <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">{result}</p>
    </div>
  );
}

// ─── Page component ────────────────────────────────────────────────────────────

export default function ConditionalMergeTagsPage() {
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
          <span className="text-slate-500 dark:text-slate-400">Conditional Merge Tags</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-purple-100 to-blue-200
            dark:from-purple-900/40 dark:to-blue-800/40 text-2xl">
            🔀
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Conditional Merge Tags
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to use conditional merge tags in 360airo to dynamically personalise cold
          emails based on prospect data. Display different content to different recipients based
          on job title, company, industry, or any custom field — all within a single email
          template.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What are conditional merge tags */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Are Conditional Merge Tags and How Do They Help?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            Conditional merge tags in 360airo allow you to personalise cold emails by dynamically
            inserting different content based on each prospect's data. Instead of writing
            separate email templates for each audience segment, you write one template with
            conditional logic — and 360airo renders the correct content for each prospect at
            send time. This boosts engagement by tailoring messages to each recipient's specific
            attributes, such as job title, company name, industry, or location.
          </p>

          {/* Example scenario */}
          <div className="rounded-xl overflow-hidden border border-purple-200 dark:border-purple-500/30 mb-5">
            {/* Header */}
            <div className="px-5 py-3 bg-purple-50 dark:bg-purple-500/10
              border-b border-purple-200 dark:border-purple-500/30">
              <p className="text-xs font-bold text-purple-700 dark:text-purple-300">
                🎯 Example Scenario — Combining == , != , and and
              </p>
            </div>
            {/* Body */}
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                You want to personalise a call-to-action for prospects who are in the
                <strong className="text-slate-700 dark:text-slate-300"> Finance</strong> industry
                and are <strong className="text-slate-700 dark:text-slate-300">not</strong> located
                in <strong className="text-slate-700 dark:text-slate-300">New York</strong>.
              </p>

              {/* Condition table */}
              <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700/60">
                {[
                  { label: "Attribute 1", value: "Industry", mono: false },
                  { label: "Condition",   value: '== (equals) "Finance"', mono: true },
                  { label: "Attribute 2", value: "Location", mono: false },
                  { label: "Condition",   value: '!= (does not equal) "New York"', mono: true },
                  { label: "Combine with", value: "and (both must be true)", mono: false },
                  { label: "Content",     value: '"Join our Finance webinar!"', mono: true },
                  { label: "Fallback",    value: '"Check out our latest resources"', mono: true },
                ].map((row, i, arr) => (
                  <div
                    key={row.label}
                    className={`grid grid-cols-2 items-center px-4 py-2
                      ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/30" : "bg-white dark:bg-slate-800/20"}
                      ${i < arr.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
                  >
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      {row.label}
                    </p>
                    {row.mono ? (
                      <code className="text-xs font-mono text-purple-700 dark:text-purple-300">
                        {row.value}
                      </code>
                    ) : (
                      <p className="text-xs text-slate-500 dark:text-slate-400">{row.value}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Step-by-step instructions */}
        <section className="mb-10" id="setup">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Step-by-Step: Add Conditional Merge Tags
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these steps to add conditional merge tags to any email step in 360airo.
          </p>
          <div className="space-y-4">
            {[
              {
                num: 1,
                icon: "🏷️",
                title: "Understand Merge Tag Format",
                desc: 'Merge tags like {{first_name}} personalise your emails by inserting prospect-specific data. Each tag represents a column in your prospect list.',
                examples: ["{{first_name}}", "{{profession}}", "{{experience}}", "{{company}}", "{{job_title}}"],
              },
              {
                num: 2,
                icon: "📧",
                title: "Open the Email Editor",
                desc: "Create a new campaign or open an existing one in 360airo. Navigate to the email step you want to personalise.",
                note: "You can add conditional merge tags to both the subject line and body of any email step, including follow-up steps in a sequence.",
                noteType: "info" as const,
              },
              {
                num: 3,
                icon: "🖱️",
                title: "Insert a Conditional Merge Tag",
                desc: 'In the email body, place your cursor where you want the personalised content to appear. Click the Merge Tags icon in the editor toolbar (curly brace or tag symbol).',
                bullets: [
                  "Click where you want the conditional content to appear",
                  'Click the Merge Tags icon in the editor toolbar',
                  "The conditional merge tag editor pop-up will open",
                ],
              },
              {
                num: 4,
                icon: "⚙️",
                title: "Define the Condition",
                desc: "In the pop-up, choose a prospect attribute from the available fields, set the condition operator, and enter the value to match. Add a content block for when the condition is true, and optionally a fallback for when it is false.",
                bullets: [
                  'Choose a prospect attribute (e.g. "Job Title" or "Industry")',
                  'Set the condition operator (e.g. "is equal to" or "contains")',
                  'Enter the value to match (e.g. "CEO" for Job Title)',
                  "Write the content to show when the condition is true",
                  "Add a fallback (optional) for when the condition is false",
                  'Click Save',
                ],
              },
            ].map((step, i) => (
              <div
                key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                {/* Header */}
                <div
                  className={`flex items-center gap-4 px-5 py-3
                    border-b border-slate-200 dark:border-slate-700/60
                    ${i % 2 === 0
                      ? "bg-slate-100 dark:bg-slate-800/60"
                      : "bg-white dark:bg-slate-800/40"
                    }`}
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
                    text-sm font-mono font-bold
                    bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                    {step.num}
                  </div>
                  <span className="text-lg">{step.icon}</span>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{step.title}</p>
                </div>
                {/* Body */}
                <div
                  className={`px-5 py-4 space-y-3
                    ${i % 2 === 0
                      ? "bg-white dark:bg-slate-800/30"
                      : "bg-slate-50 dark:bg-slate-800/20"
                    }`}
                >
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {step.desc}
                  </p>
                  {"examples" in step && step.examples && (
                    <div className="flex flex-wrap gap-2">
                      {step.examples.map((tag) => (
                        <code
                          key={tag}
                          className="text-xs font-mono px-2 py-1 rounded
                            bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300"
                        >
                          {tag}
                        </code>
                      ))}
                    </div>
                  )}
                  {"bullets" in step && step.bullets && (
                    <ul className="space-y-1.5 ml-2">
                      {step.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-xs leading-relaxed
                            text-slate-500 dark:text-slate-400"
                        >
                          <span className="flex-shrink-0 mt-0.5 w-4 h-4 rounded-full flex items-center
                            justify-center text-xs
                            bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                            →
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  {"note" in step && step.note && step.noteType && (
                    <NoteBlock note={step.note} noteType={step.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Basic operators */}
        <section className="mb-10" id="operators">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Basic Operators
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="grid grid-cols-3 px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Operator</p>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Name</p>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Description</p>
            </div>
            {operators.map((op, i, arr) => (
              <div
                key={op.op}
                className={`grid grid-cols-3 items-center px-5 py-3 gap-4
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < arr.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
              >
                <code className="text-xs font-mono px-2 py-1 rounded w-fit
                  bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold">
                  {op.op}
                </code>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{op.label}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{op.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Control flow */}
        <section className="mb-10" id="control-flow">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Control Flow Options
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo uses Liquid-style templating syntax for conditional merge tags. The following
            control flow options are available inside the email editor.
          </p>
          <div className="space-y-4">
            {controlFlows.map((cf) => (
              <div
                key={cf.title}
                className={`rounded-xl overflow-hidden border ${cf.border}`}
              >
                {/* Header */}
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${cf.border} ${cf.headerBg}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 ${cf.badge}`}>
                    {cf.icon}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{cf.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{cf.desc}</p>
                  </div>
                  <span className={`ml-auto px-2 py-0.5 rounded-full text-xs font-bold
                    border ${cf.border} ${cf.badge}`}>
                    Liquid
                  </span>
                </div>
                {/* Body */}
                <div className="px-5 py-4 space-y-3 bg-white dark:bg-slate-800/40">
                  <CodeBlock code={cf.code} />
                  <ResultBlock result={cf.result} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Helpful features */}
        <section className="mb-10" id="helpful-features">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Helpful Features
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            These utility tags help you manage your conditional content templates.
          </p>
          <div className="space-y-4">
            {helpfulFeatures.map((f) => (
              <div
                key={f.title}
                className={`rounded-xl overflow-hidden border ${f.border}`}
              >
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${f.border} ${f.headerBg}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 ${f.badge}`}>
                    {f.icon}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{f.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{f.desc}</p>
                  </div>
                </div>
                <div className="px-5 py-4 space-y-3 bg-white dark:bg-slate-800/40">
                  <CodeBlock code={f.code} />
                  <ResultBlock result={f.result} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* String operations */}
        <section className="mb-10" id="string-ops">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            String Operations
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Use these string filters to format and manipulate merge tag values before they
            appear in your sent emails.
          </p>
          <div className="space-y-4">
            {stringOps.map((op) => (
              <div
                key={op.title}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                {/* Header */}
                <div className="flex items-center gap-3 px-5 py-3
                  border-b border-slate-200 dark:border-slate-700/60
                  bg-slate-100 dark:bg-slate-800/60">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 ${op.badge}`}>
                    {op.icon}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{op.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{op.desc}</p>
                  </div>
                </div>
                {/* Body */}
                <div className="px-5 py-4 space-y-3 bg-white dark:bg-slate-800/40">
                  <CodeBlock code={op.code} />
                  <ResultBlock result={op.result} />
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
                icon: "🗺️",
                title: "Create & Map Merge Tags",
                desc: "Upload a prospect CSV, map columns to 360airo fields, and insert basic merge tags",
                href: "/docs/campaigns/merge-tags/create-and-map",
                badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                border: "border-teal-200 dark:border-teal-500/30",
                bg: "bg-teal-50 dark:bg-teal-500/10",
                chevron: "text-teal-400 dark:text-teal-500",
              },
              {
                icon: "⚠️",
                title: "Missing Merge Tags",
                desc: "Understand what happens when a merge tag value is missing and how to set fallback values",
                href: "/docs/campaigns/merge-tags/missing",
                badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
                border: "border-amber-200 dark:border-amber-500/30",
                bg: "bg-amber-50 dark:bg-amber-500/10",
                chevron: "text-amber-400 dark:text-amber-500",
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
                  hover:border-purple-400/30 dark:hover:border-purple-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-purple-600 dark:group-hover:text-purple-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-purple-600 dark:group-hover:text-purple-400" />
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
            href="/docs/campaigns/merge-tags/create-and-map"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Create & Map Merge Tags
          </Link>
          <Link
            href="/docs/campaigns/merge-tags/missing"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Missing Merge Tags <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",         label: "🔀 What Are Conditional Tags?" },
            { href: "#setup",            label: "⚙️ Step-by-Step Setup (4)" },
            { href: "#operators",        label: "🔣 Basic Operators" },
            { href: "#control-flow",     label: "🔁 Control Flow (4 types)" },
            { href: "#helpful-features", label: "🛠️ Helpful Features" },
            { href: "#string-ops",       label: "🔡 String Operations (5)" },
            { href: "#learn",            label: "📖 Learn About" },
            { href: "#related",          label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-purple-600 dark:hover:text-purple-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Operators quick-reference */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Operators
          </p>
          <div className="space-y-1.5">
            {operators.map((op) => (
              <div key={op.op} className="flex items-center gap-2">
                <code className="text-xs font-mono px-2 py-0.5 rounded
                  bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold">
                  {op.op}
                </code>
                <span className="text-xs text-slate-400 dark:text-slate-500">{op.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Control flow quick-reference */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Control Flow
          </p>
          <div className="space-y-1.5">
            {controlFlows.map((cf) => (
              <a
                key={cf.title}
                href="#control-flow"
                className={`flex items-center gap-2 py-1.5 px-2 rounded-lg transition-colors
                  border ${cf.border} ${cf.headerBg}
                  hover:shadow-sm`}
              >
                <span className="text-sm">{cf.icon}</span>
                <span className={`text-xs font-medium ${cf.badge
                  .replace("bg-", "").replace("dark:bg-", "")
                  .split(" ").filter(c => c.startsWith("text-") || c.startsWith("dark:text-"))
                  .join(" ")
                }`}>
                  {cf.title}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* String ops quick-reference */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            String Ops
          </p>
          <div className="space-y-1.5">
            {stringOps.map((op) => (
              <a
                key={op.title}
                href="#string-ops"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-purple-600 dark:hover:text-purple-400"
              >
                <span>{op.icon}</span>
                <span>{op.title}</span>
              </a>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}