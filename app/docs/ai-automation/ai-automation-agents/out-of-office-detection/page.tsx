import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Benefit = { icon: string; label: string; desc: string };
type Step = { num: number; icon: string; title: string; desc: string };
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
    icon: "⏸️",
    label: "Auto-pause while prospects are away",
    desc: "The agent detects out-of-office replies and immediately pauses your campaign for that prospect — no manual action needed.",
  },
  {
    icon: "▶️",
    label: "Auto-resume at the right time",
    desc: "360airo reads the return date from the out-of-office message and automatically resumes your campaign when the prospect is back.",
  },
  {
    icon: "📭",
    label: "Prevent inbox burial",
    desc: "Stop sending emails that land in a full inbox while a prospect is travelling or on leave — your message will be waiting when they return.",
  },
  {
    icon: "📈",
    label: "Increase response rates",
    desc: "Emails sent when prospects are at their desk are far more likely to be opened and replied to than messages buried under a pile of inbox catch-up.",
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
    title: "Toggle Out-of-Office Rescheduling ON",
    desc: "Toggle the switch next to Out-of-Office Rescheduling to activate it. To deactivate, simply toggle it off.",
  },
];

const onceActivated: { icon: string; text: string }[] = [
  { icon: "👀", text: "Monitors all incoming emails for out-of-office auto-replies" },
  { icon: "📅", text: "Identifies the prospect's return date from the OOO message" },
  { icon: "⏸️", text: "Pauses the ongoing campaign sequence for that prospect" },
  { icon: "➕", text: "Adds a 1-day buffer after the return date to give the prospect time to catch up" },
  { icon: "▶️", text: "Automatically resumes the campaign when the prospect is back" },
  { icon: "🔔", text: "Sends you a notification whenever a campaign is rescheduled" },
];

const faqs: FAQ[] = [
  {
    icon: "🎯",
    question: "How accurate is the out-of-office detection agent?",
    answer: "The agent recognises standard out-of-office formats from all major email providers. Highly customised or non-standard OOO messages may not always be detected. You can always manually pause a campaign for a specific prospect if needed.",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-500/30",
    headerBg: "bg-teal-50 dark:bg-teal-500/10",
  },
  {
    icon: "❓",
    question: "What happens if no return date is found in an out-of-office message?",
    answer: "If no specific return date is detected in the OOO reply, the campaign remains paused for that prospect. You will receive a notification so you can review the message manually and decide when to resume the sequence.",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
  },
  {
    icon: "👁️",
    question: "Can I see which campaigns have been automatically paused?",
    answer: 'Yes. 360airo notifies you whenever a campaign is auto-paused due to an OOO detection. You can also view all affected campaigns in the Campaigns section — they will display an "Auto-paused" status indicator.',
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
  },
  {
    icon: "⏱️",
    question: "Can I customise the buffer period after a prospect returns?",
    answer: "Currently, 360airo sets a default 1-day buffer after the detected return date before resuming the campaign. This gives prospects time to work through their inbox backlog before your next message arrives. Custom buffer periods are planned for a future update.",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    border: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
  },
  {
    icon: "📈",
    question: "How does this improve my cold email performance?",
    answer: "Emails sent to a prospect who is present and actively checking their inbox are significantly more likely to get a reply. By timing your outreach to land after they return — not during their absence — you avoid being buried under vacation backlog and dramatically improve open and response rates.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    headerBg: "bg-green-50 dark:bg-green-500/10",
  },
  {
    icon: "🌐",
    question: "Does this work with all email providers?",
    answer: "Yes. The Out-of-Office Rescheduling agent works with all major email providers and can detect standard OOO auto-reply formats regardless of the email service your prospects use.",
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
  { label: "AI Sentiment Classifier Agent",    href: "/docs/automation/ai-agents/sentiment-classifier" },
  { label: "AI Response Agent",                href: "/docs/automation/ai-agents/ai-response" },
  { label: "AI Automation Agents",             href: "/docs/automation/ai-agents" },
  { label: "Integration Settings",             href: "/docs/settings/integrations" },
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

export default function OutOfOfficeReschedulingPage() {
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
          <span className="text-slate-500 dark:text-slate-400">Out-of-Office Rescheduling</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-teal-100 to-blue-200
            dark:from-teal-900/40 dark:to-blue-800/40 text-2xl">
            🗓️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Out-of-Office Rescheduling Agent
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-4 text-slate-600 dark:text-slate-400">
          Discover how 360airo's Out-of-Office Rescheduling Agent automatically detects when
          prospects are away, pauses your campaigns, and resumes outreach at exactly the right
          time — so your messages never get buried in a full inbox.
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
            What Is the Out-of-Office Rescheduling Agent and How Does It Help?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            The Out-of-Office Rescheduling Agent is an AI Automation Agent in 360airo that
            monitors your incoming prospect emails for out-of-office auto-replies. When one is
            detected, the agent automatically pauses your campaign for that prospect and
            schedules it to resume after they return — with a built-in 1-day buffer so they have
            time to clear their inbox before your next message arrives.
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
                  justify-center bg-teal-100 dark:bg-teal-500/20">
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
            How to Activate the Out-of-Office Rescheduling Agent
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
                    bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300">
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
            border border-teal-200 dark:border-teal-500/30
            bg-teal-50 dark:bg-teal-500/10">
            <span className="text-lg flex-shrink-0">🗂️</span>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-teal-700 dark:text-teal-300 mb-1">
                Navigation path
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  "Settings",
                  "Integration Settings",
                  "AI Automations",
                  "Out-of-Office Rescheduling → Toggle ON",
                ].map((seg, i, arr) => (
                  <span key={seg} className="flex items-center gap-1.5">
                    <code
                      className={`text-xs font-mono px-2 py-0.5 rounded ${
                        i === arr.length - 1
                          ? "bg-teal-200 dark:bg-teal-500/30 text-teal-800 dark:text-teal-200 font-bold"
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
          <div className="rounded-xl overflow-hidden border border-teal-200 dark:border-teal-500/30">
            <div className="px-5 py-3 bg-teal-50 dark:bg-teal-500/10
              border-b border-teal-200 dark:border-teal-500/30">
              <p className="text-xs font-bold text-teal-700 dark:text-teal-300">
                ✅ Once activated, the agent will automatically:
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-2">
              {onceActivated.map((item, i) => (
                <div
                  key={item.text}
                  className="flex items-start gap-3 text-xs leading-relaxed
                    text-slate-500 dark:text-slate-400"
                >
                  <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center
                    justify-center text-xs font-bold mt-0.5
                    bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300">
                    {i + 1}
                  </span>
                  <span className="text-base flex-shrink-0 -mt-0.5">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          {/* 1-day buffer callout */}
          <div className="flex items-start gap-3 p-4 rounded-xl mt-4
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-lg flex-shrink-0">➕</span>
            <div>
              <p className="text-xs font-bold text-blue-700 dark:text-blue-300 mb-1">
                1-Day Buffer
              </p>
              <p className="text-xs leading-relaxed text-blue-600 dark:text-blue-400">
                360airo automatically adds a 1-day buffer after the detected return date before
                resuming your campaign. This gives prospects time to clear their inbox backlog
                so your email doesn't get lost in the post-holiday pile.
              </p>
            </div>
          </div>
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
            {faqs.map((faq) => (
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
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40">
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
                icon: "💬",
                title: "AI Sentiment Classifier Agent",
                desc: "Automatically classify prospect replies by sentiment to instantly prioritise your most interested leads",
                href: "/docs/automation/ai-agents/sentiment-classifier",
                badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
                border: "border-purple-200 dark:border-purple-500/30",
                bg: "bg-purple-50 dark:bg-purple-500/10",
                chevron: "text-purple-400 dark:text-purple-500",
              },
              {
                icon: "🤖",
                title: "AI Response Agent",
                desc: "Let 360airo's AI automatically craft and send personalised replies to prospect responses on your behalf",
                href: "/docs/automation/ai-agents/ai-response",
                badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
                chevron: "text-blue-400 dark:text-blue-500",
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
            href="/docs/automation/ai-agents/sentiment-classifier"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← AI Sentiment Classifier
          </Link>
          <Link
            href="/docs/automation/ai-agents/ai-response"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            AI Response Agent <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",     label: "🗓️ What Is It?" },
            { href: "#how-it-works", label: "⚙️ Activate (4 steps)" },
            { href: "#availability", label: "✓ Availability" },
            { href: "#faq",          label: "❓ FAQ (6 questions)" },
            { href: "#learn",        label: "📖 Learn About" },
            { href: "#related",      label: "Related Articles" },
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

        {/* How it works quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            What It Does
          </p>
          <div className="space-y-2">
            {onceActivated.map((item, i) => (
              <div key={item.text} className="flex items-start gap-2 text-xs
                text-slate-500 dark:text-slate-400">
                <span className="flex-shrink-0 w-4 h-4 rounded-full flex items-center
                  justify-center text-xs font-bold mt-0.5
                  bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300">
                  {i + 1}
                </span>
                <span className="flex-shrink-0">{item.icon}</span>
                <span className="leading-relaxed line-clamp-2">{item.text}</span>
              </div>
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
                  hover:text-teal-600 dark:hover:text-teal-400"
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

        {/* 1-day buffer highlight */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Key Behaviour
          </p>
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">➕</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Adds a <strong>1-day buffer</strong> after the detected return date before
              resuming your campaign.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}