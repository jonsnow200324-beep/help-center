import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Step = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  bullets?: string[];
  note?: string;
  noteType?: "info" | "warning" | "success";
};

type BestPractice = {
  icon: string;
  title: string;
  desc: string;
  badge: string;
};

type FAQ = {
  q: string;
  a: string;
  bullets?: string[];
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const steps: Step[] = [
  {
    num: 1,
    icon: "✍️",
    title: "Add Email Variants During Campaign Creation",
    desc: "Navigate to campaign creation and add an email step. Click Add Variant to create additional versions — up to 5 total (A, B, C, D, E). Customise each variant with a different subject line and/or email body content, then save your variants.",
    bullets: [
      "Click Add Variant inside any email step to create a new version",
      "Customise the subject line for each variant to test open rates",
      "Customise the email body to test reply rates",
      "You can create up to 5 variants per step (A through E)",
      "Save all variants before proceeding to campaign launch",
    ],
  },
  {
    num: 2,
    icon: "🚀",
    title: "Launch Your Campaign",
    desc: "Start your campaign using Campaign Soft-Start or a regular launch. 360airo automatically splits prospects evenly across all active variants. Each variant is sent randomly to approximately equal groups.",
    bullets: [
      "Use Campaign Soft-Start for a controlled, gradual rollout",
      "Prospects are distributed randomly and evenly across all active variants",
      "Distribution is automatic — no manual configuration needed",
    ],
    note: "Example: 200 prospects with 2 variants = approximately 100 prospects per variant.",
    noteType: "info",
  },
  {
    num: 3,
    icon: "📊",
    title: "Check Results and Optimise",
    desc: "Once your campaign is running, monitor variant performance from the Reports section. Detailed per-variant statistics are available including open rates, reply rates, and engagement metrics.",
    bullets: [
      "Select your campaign from the 360airo dashboard",
      "Click Reports in the campaign menu",
      "Scroll down to view detailed results for each variant (A, B, C...)",
      "Check the Template section for additional per-variant analytics",
    ],
  },
  {
    num: 4,
    icon: "🗑️",
    title: "Remove or Pause Underperforming Variants",
    desc: "Once you have identified an underperforming variant, you can either delete it permanently or pause it temporarily to stop sending it to new prospects.",
    bullets: [
      "Open the email step editor for the relevant campaign step",
      "Click on the underperforming variant",
      "Click the delete icon to remove it permanently, or",
      "Use the toggle switch to pause it temporarily",
    ],
    note: "Pausing is recommended over deleting — paused variants retain their stats and can be resumed later. Deleted variants and their data are permanently removed.",
    noteType: "warning",
  },
];

const bestPractices: BestPractice[] = [
  {
    icon: "🎯",
    title: "Test One Element at a Time",
    desc: "Focus on testing either the subject line (to improve open rates) or email body elements — headings, body text, call-to-action, images, layout — to improve reply rates. Testing one element at a time makes it clear which change drove the result.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🔀",
    title: "Understand Random Distribution",
    desc: "Each email step's variants are randomised independently. A prospect who receives Variant A in Step 1 may receive Variant B in Step 2. This means you can track each variant's performance with precision across the full sequence.",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
  },
];

const faqs: FAQ[] = [
  {
    q: "What should I A/B test first?",
    a: "Test one element at a time for the clearest results. The two most impactful elements to test are:",
    bullets: [
      "Subject lines — to improve open rates",
      "Email body elements — to boost reply rates (headings, content, call-to-action, images, layout)",
    ],
  },
  {
    q: "Can I add variants after starting my campaign?",
    a: "Yes. You can add new variants to an existing campaign that is already running. New prospects will be distributed across all active variants, including any newly added ones.",
  },
  {
    q: "How long should I run an A/B test?",
    a: "Run your test long enough to gather statistically meaningful data. Wait until each variant has been sent to at least 50–100 prospects before making decisions about performance. Drawing conclusions too early can lead to misleading results.",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Pause A/B Test Variants",     href: "/docs/campaigns/ab-testing/pause-variants" },
  { label: "A/B Testing Overview",        href: "/docs/campaigns/ab-testing-overview" },
  { label: "Campaign Reports",            href: "/docs/reports/campaign-reports" },
  { label: "Multichannel Campaign Setup", href: "/docs/campaigns/multichannel-setup" },
];

// ─── Helper ────────────────────────────────────────────────────────────────────

function NoteBlock({ note, noteType }: { note: string; noteType: "info" | "warning" | "success" }) {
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

// ─── Page component ────────────────────────────────────────────────────────────

export default function ABTestingDetailPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <Link href="/docs/campaigns/ab-testing-overview" className="hover:text-blue-500 dark:hover:text-blue-400">A/B Testing</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Setup & Guide</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-200
            dark:from-blue-900/40 dark:to-indigo-800/40 text-2xl">
            🧪
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            A/B Testing
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to set up A/B testing for cold email campaigns in 360airo. Test up to 5 email
          variants to identify the subject lines and content that drive the best open rates
          and replies.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is A/B testing */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What is A/B Testing and How It Helps
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            A/B testing in 360airo lets you test up to five different email variants — A, B, C, D,
            and E — with different subject lines or email body content. This helps you identify
            which version performs better for opens and replies in your cold email campaigns.
          </p>

          {/* Variant pills */}
          <div className="flex flex-wrap gap-2 mb-5">
            {[
              { label: "Variant A", badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { label: "Variant B", badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30" },
              { label: "Variant C", badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-500/30" },
              { label: "Variant D", badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { label: "Variant E", badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-500/30" },
            ].map((v) => (
              <span
                key={v.label}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border ${v.badge}`}
              >
                {v.label}
              </span>
            ))}
            <span className="px-3 py-1.5 rounded-full text-xs font-medium
              bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400
              border border-slate-200 dark:border-slate-600">
              Up to 5 variants per step
            </span>
          </div>

          {/* What you can test */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: "📬", label: "Subject Lines",    desc: "Test different subject lines to find what drives higher open rates.",  badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" },
              { icon: "✉️", label: "Email Body Content", desc: "Test different openers, CTAs, layouts, and copy to maximise reply rates.", badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3 p-4 rounded-xl
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40"
              >
                <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                  text-xl flex-shrink-0 ${item.badge}`}>
                  {item.icon}
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                    {item.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How it works — 4 steps */}
        <section className="mb-10" id="how-it-works">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How It Works
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these four steps to set up, launch, monitor, and optimise an A/B test in
            360airo.
          </p>

          <div className="space-y-4">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className={`rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60`}
              >
                {/* Step header */}
                <div className={`flex items-center gap-4 px-5 py-3
                  border-b border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0
                    ? "bg-slate-100 dark:bg-slate-800/60"
                    : "bg-white dark:bg-slate-800/40"
                  }`}>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
                    bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300
                    text-sm font-mono font-bold">
                    {step.num}
                  </div>
                  <span className="text-lg">{step.icon}</span>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {step.title}
                  </p>
                </div>
                {/* Step body */}
                <div className={`px-5 py-4 space-y-3
                  ${i % 2 === 0
                    ? "bg-white dark:bg-slate-800/30"
                    : "bg-slate-50 dark:bg-slate-800/20"
                  }`}>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {step.desc}
                  </p>
                  {step.bullets && (
                    <ul className="space-y-1.5 ml-2">
                      {step.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-xs
                          leading-relaxed text-slate-500 dark:text-slate-400">
                          <span className="flex-shrink-0 mt-0.5 w-4 h-4 rounded-full
                            flex items-center justify-center
                            bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300
                            text-xs">
                            →
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  {step.note && step.noteType && (
                    <NoteBlock note={step.note} noteType={step.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* What happens when you delete a variant */}
        <section className="mb-10" id="delete-variant">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Happens When You Delete a Variant
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            Deleting a variant is a permanent action. Understanding the consequences before
            deleting helps you avoid losing valuable test data.
          </p>

          {/* Consequences list */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60 mb-4">
            {[
              { icon: "🗑️", text: "The variant and all its stats are permanently deleted and cannot be recovered." },
              { icon: "🔤", text: "Remaining variants are automatically renamed. If you delete Variant B, Variant C becomes the new Variant B." },
              { icon: "📨", text: "All future prospects in the campaign will only receive emails from the remaining active variants." },
            ].map((item, i, arr) => (
              <div
                key={item.text}
                className={`flex items-start gap-3 px-5 py-4
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < arr.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
              >
                <span className="text-lg flex-shrink-0">{item.icon}</span>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* Example callout */}
          <div className="p-4 rounded-xl border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <p className="text-xs font-bold text-blue-700 dark:text-blue-300 mb-2">
              💡 Example
            </p>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              You have a campaign with Step 1 containing Variants A and B. You add 100 prospects
              and start the campaign using Soft-Start. On the first day, 20 prospects receive
              Variant A and 20 receive Variant B (40 total). You then delete Variant B. The
              remaining 60 prospects in the campaign will all receive Variant A of Step 1.
            </p>
          </div>
        </section>

        {/* Best practices */}
        <section className="mb-10" id="best-practices">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Best Practices for A/B Testing
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these principles to get the most reliable and actionable results from your
            A/B tests in 360airo.
          </p>
          <div className="space-y-3">
            {bestPractices.map((bp) => (
              <div
                key={bp.title}
                className="flex items-start gap-4 p-4 rounded-xl
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40"
              >
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-xl flex-shrink-0 ${bp.badge}`}>
                  {bp.icon}
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                    {bp.title}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {bp.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-10" id="faq">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            FAQs
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                {/* Question */}
                <div className="flex items-start gap-3 px-5 py-4
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full
                    flex items-center justify-center text-xs font-bold
                    bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                    Q
                  </span>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{faq.q}</p>
                </div>
                {/* Answer */}
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-2">
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full
                      flex items-center justify-center text-xs font-bold
                      bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400">
                      A
                    </span>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {faq.a}
                    </p>
                  </div>
                  {faq.bullets && (
                    <ul className="ml-8 space-y-1.5">
                      {faq.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-xs
                          leading-relaxed text-slate-500 dark:text-slate-400">
                          <span className="flex-shrink-0 mt-0.5 w-4 h-4 rounded-full
                            flex items-center justify-center
                            bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300
                            text-xs">
                            →
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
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
          <Link
            href="/docs/campaigns/ab-testing/pause-variants"
            className="group flex items-center justify-between p-4 rounded-xl transition-all
              border border-purple-200 dark:border-purple-500/30
              bg-purple-50 dark:bg-purple-500/10
              hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg flex items-center justify-center text-xl
                bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                ⏸️
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white mb-0.5">
                  Pause A/B Test Variants
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Pause individual variants mid-campaign without stopping the full test
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 flex-shrink-0 transition-transform
              group-hover:translate-x-0.5
              text-purple-400 dark:text-purple-500" />
          </Link>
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
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-blue-600 dark:group-hover:text-blue-400" />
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
            href="/docs/campaigns/ab-testing-overview"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← A/B Testing Overview
          </Link>
          <Link
            href="/docs/campaigns/ab-testing/pause-variants"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Pause A/B Test Variants <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",       label: "🧪 What is A/B Testing?" },
            { href: "#how-it-works",   label: "⚙️ How It Works (4 Steps)" },
            { href: "#delete-variant", label: "🗑️ Deleting a Variant" },
            { href: "#best-practices", label: "💡 Best Practices (2)" },
            { href: "#faq",            label: "❓ FAQs (3)" },
            { href: "#learn",          label: "📖 Learn About" },
            { href: "#related",        label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Variant pills in sidebar */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Variants
          </p>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: "A", badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" },
              { label: "B", badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300" },
              { label: "C", badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300" },
              { label: "D", badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300" },
              { label: "E", badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300" },
            ].map((v) => (
              <span
                key={v.label}
                className={`w-8 h-8 rounded-lg flex items-center justify-center
                  text-xs font-bold ${v.badge}`}
              >
                {v.label}
              </span>
            ))}
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
            Up to 5 variants per email step
          </p>
        </div>

        {/* Steps quick-list */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            4 Steps
          </p>
          <div className="space-y-1.5">
            {steps.map((s) => (
              <a
                key={s.num}
                href="#how-it-works"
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

        {/* Pause variants CTA */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <Link
            href="/docs/campaigns/ab-testing/pause-variants"
            className="flex items-center gap-2 p-3 rounded-lg transition-colors
              border border-purple-200 dark:border-purple-500/30
              bg-purple-50 dark:bg-purple-500/10
              hover:shadow-sm"
          >
            <span className="text-sm">⏸️</span>
            <div>
              <p className="text-xs font-bold text-purple-700 dark:text-purple-300">
                Pause Variants
              </p>
              <p className="text-xs text-purple-600 dark:text-purple-400">
                Pause without stopping the full test
              </p>
            </div>
            <ChevronRight className="w-3 h-3 ml-auto flex-shrink-0
              text-purple-400 dark:text-purple-500" />
          </Link>
        </div>
      </aside>
    </div>
  );
}