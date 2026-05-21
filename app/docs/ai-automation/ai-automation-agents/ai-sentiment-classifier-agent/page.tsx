import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Benefit = { icon: string; label: string; desc: string };
type Step = { num: number; icon: string; title: string; desc: string };
type SentimentCategory = {
  icon: string;
  label: string;
  badge: string;
  border: string;
  headerBg: string;
  accentBg: string;
  accentText: string;
  subLabels: string[];
};
type FAQ = {
  icon: string;
  question: string;
  answer: string;
  badge: string;
  border: string;
  headerBg: string;
};
type PlanBadge = { label: string; badge: string; border: string };
type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const benefits: Benefit[] = [
  {
    icon: "🎯",
    label: "Prioritise promising leads",
    desc: "Instantly identify hot prospects with positive sentiment so your team focuses on deals most likely to close.",
  },
  {
    icon: "🗂️",
    label: "Sort by specific intent",
    desc: "Sub-classifications like 'Wants a demo' or 'Needs more info' let you target follow-ups with precision.",
  },
  {
    icon: "⏱️",
    label: "Save time on triage",
    desc: "Stop reading every reply manually. The agent categorises responses automatically as they arrive.",
  },
  {
    icon: "🔁",
    label: "Build smarter follow-up strategies",
    desc: "Create customised follow-up workflows for each sentiment and intent category.",
  },
];

const steps: Step[] = [
  {
    num: 1,
    icon: "🗂️",
    title: "Open Settings",
    desc: "Go to the Settings section in your 360airo dashboard from the main navigation.",
  },
  {
    num: 2,
    icon: "🔗",
    title: "Click Integration Settings",
    desc: "Inside Settings, navigate to Integration Settings to find all AI Automation features.",
  },
  {
    num: 3,
    icon: "🤖",
    title: "Find the AI Automations section",
    desc: "Scroll to the AI Automations section to see all available agents for your account.",
  },
  {
    num: 4,
    icon: "🔘",
    title: "Toggle Response Sentiment Classifier ON",
    desc: "Toggle the switch next to Response Sentiment Classifier to activate it. To deactivate, simply toggle it off.",
  },
];

const onceActivated: string[] = [
  "Scans all incoming prospect emails automatically",
  "Analyses the content to determine sentiment and intent",
  "Applies a two-level classification tag: main sentiment category + specific sub-classification",
  "Displays the classification tags in your Campaign Inbox",
  "Allows you to filter and sort by both main sentiment and sub-classification",
];

const sentimentCategories: SentimentCategory[] = [
  {
    icon: "✅",
    label: "Positive",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    headerBg: "bg-green-50 dark:bg-green-500/10",
    accentBg: "bg-green-100 dark:bg-green-500/20",
    accentText: "text-green-700 dark:text-green-300",
    subLabels: [
      "Wants to meet",
      "Wants a demo",
      "Needs more info",
      "Speak to sales",
      "Others",
    ],
  },
  {
    icon: "❌",
    label: "Negative",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    border: "border-red-200 dark:border-red-500/30",
    headerBg: "bg-red-50 dark:bg-red-500/10",
    accentBg: "bg-red-100 dark:bg-red-500/20",
    accentText: "text-red-700 dark:text-red-300",
    subLabels: [
      "No need",
      "Using a solution",
      "Not right fit",
      "No budget",
      "Not right person",
      "Other reasons",
      "Do not contact",
      "Speak to support",
      "Wrong number",
      "Not right time",
    ],
  },
  {
    icon: "🔁",
    label: "Follow-up Needed",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    accentBg: "bg-amber-100 dark:bg-amber-500/20",
    accentText: "text-amber-700 dark:text-amber-300",
    subLabels: [
      "Referred someone",
      "Out of office",
      "Answering machine",
      "Foreign language",
      "Miscellaneous",
      "Busy, call later",
      "Hung up",
      "Error in connection",
      "Only ringing",
      "Voicemail Drop",
      "Abandoned Call",
    ],
  },
];

const faqs: FAQ[] = [
  {
    icon: "✏️",
    question: "Can I manually change the sentiment if I disagree with the AI analysis?",
    answer: "Yes. While the AI is highly accurate, you can manually override any sentiment classification by opening the conversation in your Campaign Inbox and selecting a different sentiment type from the dropdown.",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    border: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
  },
  {
    icon: "📈",
    question: "How does the AI Sentiment Classifier Agent help my outreach strategy?",
    answer: "It lets you instantly identify hot leads with positive sentiment and avoid wasting time on prospects flagged as 'Do not contact'. You can build personalised, intent-driven follow-up sequences for each response type — making your outreach more targeted and efficient.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
  },
  {
    icon: "🧠",
    question: "Will the system continue to improve its sentiment detection?",
    answer: "Yes. The AI learns from user feedback and receives regular model updates to improve accuracy and coverage over time. Your manual overrides contribute to making the model smarter.",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-500/30",
    headerBg: "bg-teal-50 dark:bg-teal-500/10",
  },
  {
    icon: "🔍",
    question: "Can I filter my inbox by sentiment type?",
    answer: "Yes. Your 360airo Campaign Inbox supports filtering by main sentiment category (Positive, Negative, Follow-up Needed) as well as by specific sub-classification, making it easy to batch process follow-ups based on response quality.",
    badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    border: "border-indigo-200 dark:border-indigo-500/30",
    headerBg: "bg-indigo-50 dark:bg-indigo-500/10",
  },
  {
    icon: "🌍",
    question: "Does this work with all languages?",
    answer: "Currently, the Response Sentiment Classifier works best with English responses. Support for additional languages is planned for future updates — check the 360airo changelog for announcements.",
    badge: "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300",
    border: "border-slate-200 dark:border-slate-700/60",
    headerBg: "bg-slate-50 dark:bg-slate-800/40",
  },
];

const plans: PlanBadge[] = [
  { label: "Plus",       badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",             border: "border-blue-200 dark:border-blue-500/30" },
  { label: "Pro",        badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",     border: "border-purple-200 dark:border-purple-500/30" },
  { label: "Scale",      badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",             border: "border-teal-200 dark:border-teal-500/30" },
  { label: "Free Trial", badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",         border: "border-amber-200 dark:border-amber-500/30" },
];

const relatedLinks: RelatedLink[] = [
  { label: "AI Automation Agents",                href: "/docs/automation/ai-agents" },
  { label: "Out-of-Office Rescheduling Agent",    href: "/docs/automation/ai-agents/out-of-office" },
  { label: "Campaigns FAQ",                        href: "/docs/campaigns/faq" },
  { label: "Integration Settings",                href: "/docs/settings/integrations" },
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

// ─── Page component ────────────────────────────────────────────────────────────

export default function AISentimentClassifierPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/automation" className="hover:text-blue-500 dark:hover:text-blue-400">Automation</Link>
          <span>/</span>
          <Link href="/docs/automation/ai-agents" className="hover:text-blue-500 dark:hover:text-blue-400">AI Automation Agents</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Sentiment Classifier</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-green-100 to-purple-200
            dark:from-green-900/40 dark:to-purple-800/40 text-2xl">
            💬
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            AI Sentiment Classifier Agent
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-4 text-slate-600 dark:text-slate-400">
          Learn how 360airo's Response Sentiment Classifier automatically categorises prospect
          replies to help you prioritise follow-ups, skip dead-end conversations, and improve
          your cold email campaign performance.
        </p>

        {/* Plan availability pills */}
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="text-xs text-slate-500 dark:text-slate-400 mr-1">Available on:</span>
          {plans.map((plan) => (
            <span
              key={plan.label}
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold
                border ${plan.border} ${plan.badge}`}
            >
              {plan.label === "Free Trial" ? "🧪" : "✓"} {plan.label}
            </span>
          ))}
        </div>
        <p className="text-xs mb-2 text-slate-400 dark:text-slate-500">
          Free trial users can test all AI Automation Agents during their trial period.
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
            What Is the AI Sentiment Classifier Agent and How Does It Help?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            The Response Sentiment Classifier is an AI Automation Agent in 360airo that
            automatically reads and categorises every incoming prospect reply based on its
            sentiment and intent. Instead of your team manually triaging a busy inbox, the agent
            tags each response in real time — so you always know who to follow up with first,
            who to skip, and who needs a different approach.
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
                  justify-center bg-purple-100 dark:bg-purple-500/20">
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

        {/* How it works */}
        <section className="mb-10" id="how-it-works">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Activate the Response Sentiment Classifier
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Activating the agent takes under a minute. Follow these four steps inside your
            360airo dashboard.
          </p>

          {/* Steps */}
          <div className="space-y-3 mb-5">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div
                  className={`flex items-center gap-4 px-5 py-3
                    border-b border-slate-200 dark:border-slate-700/60
                    ${i % 2 === 0
                      ? "bg-slate-100 dark:bg-slate-800/60"
                      : "bg-white dark:bg-slate-800/40"}`}
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold
                    bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                    {step.num}
                  </div>
                  <span className="text-lg">{step.icon}</span>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {step.title}
                  </p>
                </div>
                <div
                  className={`px-5 py-3
                    ${i % 2 === 0
                      ? "bg-white dark:bg-slate-800/30"
                      : "bg-slate-50 dark:bg-slate-800/20"}`}
                >
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation path */}
          <div className="flex items-start gap-3 p-4 rounded-xl mb-5
            border border-purple-200 dark:border-purple-500/30
            bg-purple-50 dark:bg-purple-500/10">
            <span className="text-lg flex-shrink-0">🗂️</span>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-purple-700 dark:text-purple-300 mb-1">
                Navigation path
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {["Settings", "Integration Settings", "AI Automations", "Response Sentiment Classifier → Toggle ON"].map((seg, i, arr) => (
                  <span key={seg} className="flex items-center gap-1.5">
                    <code
                      className={`text-xs font-mono px-2 py-0.5 rounded ${
                        i === arr.length - 1
                          ? "bg-purple-200 dark:bg-purple-500/30 text-purple-800 dark:text-purple-200 font-bold"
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

          {/* Once activated */}
          <div className="rounded-xl overflow-hidden border border-green-200 dark:border-green-500/30">
            <div className="px-5 py-3 bg-green-50 dark:bg-green-500/10
              border-b border-green-200 dark:border-green-500/30">
              <p className="text-xs font-bold text-green-700 dark:text-green-300">
                ✅ Once activated, the agent will automatically:
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-2">
              {onceActivated.map((item, i) => (
                <div key={item} className="flex items-start gap-2 text-xs leading-relaxed
                  text-slate-500 dark:text-slate-400">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                    justify-center text-xs font-bold mt-0.5
                    bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
                    {i + 1}
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sentiment categories */}
        <section className="mb-10" id="categories">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Sentiment Categories and Sub-classifications
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The agent applies a two-level tag to every classified reply — a main sentiment
            category and a specific sub-classification based on intent. Here are all available
            categories and their sub-classifications.
          </p>

          <div className="space-y-4">
            {sentimentCategories.map((cat) => (
              <div
                key={cat.label}
                className={`rounded-xl overflow-hidden border ${cat.border}`}
              >
                {/* Category header */}
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${cat.border} ${cat.headerBg}`}>
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center
                    text-xl flex-shrink-0 ${cat.badge}`}>
                    {cat.icon}
                  </span>
                  <p className={`text-sm font-bold ${cat.accentText}`}>{cat.label}</p>
                  <span className={`ml-auto px-2 py-0.5 rounded-full text-xs font-bold
                    border ${cat.border} ${cat.badge}`}>
                    {cat.subLabels.length} sub-types
                  </span>
                </div>
                {/* Sub-classifications grid */}
                <div className={`px-5 py-4 bg-white dark:bg-slate-800/40`}>
                  <div className="flex flex-wrap gap-2">
                    {cat.subLabels.map((sub) => (
                      <span
                        key={sub}
                        className={`inline-flex items-center px-2.5 py-1 rounded-full
                          text-xs font-medium border ${cat.border} ${cat.accentBg} ${cat.accentText}`}
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <NoteBlock
            note="The two-level classification system means you can filter your Campaign Inbox at the broad level (e.g. all Positive replies) or drill into a specific intent (e.g. only 'Wants a demo') to run targeted batch follow-ups."
            noteType="info"
          />
        </section>

        {/* Availability */}
        <section className="mb-10" id="availability">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Availability
          </h2>
          <div className="flex flex-wrap items-center gap-2 p-4 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <span className="text-sm text-slate-600 dark:text-slate-400 mr-1">
              Available on:
            </span>
            {plans.map((plan) => (
              <span
                key={plan.label}
                className={`inline-flex items-center px-2.5 py-1 rounded-full
                  text-xs font-bold border ${plan.border} ${plan.badge}`}
              >
                {plan.label === "Free Trial" ? "🧪" : "✓"} {plan.label}
              </span>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-10" id="faq">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={faq.question}
                className={`rounded-xl overflow-hidden border ${faq.border}`}
              >
                {/* Question */}
                <div className={`flex items-start gap-3 px-5 py-3
                  border-b ${faq.border} ${faq.headerBg}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 ${faq.badge}`}>
                    {faq.icon}
                  </span>
                  <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {faq.question}
                  </p>
                </div>
                {/* Answer */}
                <div className={`px-5 py-4 bg-white dark:bg-slate-800/40`}>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {faq.answer}
                  </p>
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
                icon: "🤖",
                title: "AI Automation Agents",
                desc: "Overview of all AI Automation Agents available in 360airo and how to activate them",
                href: "/docs/automation/ai-agents",
                badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
                border: "border-purple-200 dark:border-purple-500/30",
                bg: "bg-purple-50 dark:bg-purple-500/10",
                chevron: "text-purple-400 dark:text-purple-500",
              },
              {
                icon: "🗓️",
                title: "Out-of-Office Rescheduling Agent",
                desc: "Automatically detect out-of-office replies and reschedule follow-ups for when prospects return",
                href: "/docs/automation/ai-agents/out-of-office",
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
            href="/docs/automation/ai-agents"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← AI Automation Agents
          </Link>
          <Link
            href="/docs/automation/ai-agents/out-of-office"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Out-of-Office Rescheduling <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",     label: "💬 What Is It?" },
            { href: "#how-it-works", label: "⚙️ Activate (4 steps)" },
            { href: "#categories",   label: "🏷️ Sentiment Categories" },
            { href: "#availability", label: "✓ Availability" },
            { href: "#faq",          label: "❓ FAQ (5 questions)" },
            { href: "#learn",        label: "📖 Learn About" },
            { href: "#related",      label: "Related Articles" },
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

        {/* Sentiment category quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Sentiment Categories
          </p>
          <div className="space-y-2">
            {sentimentCategories.map((cat) => (
              <a
                key={cat.label}
                href="#categories"
                className={`flex items-center justify-between gap-2 py-2 px-2 rounded-lg
                  transition-colors border ${cat.border} ${cat.headerBg} hover:shadow-sm`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">{cat.icon}</span>
                  <span className={`text-xs font-bold ${cat.accentText}`}>{cat.label}</span>
                </div>
                <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full
                  ${cat.accentBg} ${cat.accentText}`}>
                  {cat.subLabels.length}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Plan availability */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Plan Availability
          </p>
          <div className="space-y-1.5">
            {plans.map((plan) => (
              <span
                key={plan.label}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full
                  text-xs font-bold border ${plan.border} ${plan.badge}`}
              >
                {plan.label === "Free Trial" ? "🧪" : "✓"} {plan.label}
              </span>
            ))}
          </div>
        </div>

        {/* FAQ quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            FAQs
          </p>
          <div className="space-y-1.5">
            {faqs.map((faq) => (
              <a
                key={faq.question}
                href="#faq"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-purple-600 dark:hover:text-purple-400"
              >
                <span className="flex-shrink-0">{faq.icon}</span>
                <span className="line-clamp-1">
                  {faq.question.length > 40
                    ? faq.question.slice(0, 40) + "..."
                    : faq.question}
                </span>
              </a>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}