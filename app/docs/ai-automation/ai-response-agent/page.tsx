import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Benefit = { icon: string; label: string; desc: string };
type Step = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  path?: string;
};
type UseCase = { icon: string; label: string; desc: string };
type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const benefits: Benefit[] = [
  {
    icon: "⚡",
    label: "Generate replies instantly",
    desc: "The AI reads the incoming message and generates a context-aware reply in seconds — no copy-pasting or template hunting needed.",
  },
  {
    icon: "🧠",
    label: "Context-aware responses",
    desc: "360airo's AI understands the full conversation thread so every suggested reply fits the specific message — not a generic template.",
  },
  {
    icon: "🎯",
    label: "Personalised to each prospect",
    desc: "Replies are tailored to the content and tone of the incoming email so your outreach feels human and relevant, not robotic.",
  },
  {
    icon: "🔁",
    label: "Eliminate repetitive writing",
    desc: "Stop typing the same types of replies over and over. Let the AI handle the first draft while you review, edit, and send.",
  },
];

const useCases: UseCase[] = [
  {
    icon: "💼",
    label: "Sales teams",
    desc: "Quickly respond to inbound interest, demo requests, and follow-up questions without losing momentum on hot leads.",
  },
  {
    icon: "🎧",
    label: "Customer support",
    desc: "Handle high volumes of support replies consistently without sacrificing personalisation or quality.",
  },
  {
    icon: "📣",
    label: "Cold email outreach",
    desc: "Reply to prospect responses from your campaigns in the Shared Inbox without switching between tools.",
  },
];

const steps: Step[] = [
  {
    num: 1,
    icon: "📥",
    title: "Open the Shared Inbox",
    desc: "Navigate to the Shared Inbox section in your 360airo dashboard. This is where all incoming replies from your campaigns are consolidated in one place.",
    path: "Shared Inbox",
  },
  {
    num: 2,
    icon: "📧",
    title: "Open the email and click Reply",
    desc: "Open the email conversation you want to respond to. Click the Reply tab at the bottom of the conversation thread to open the reply composer.",
    path: "Open Email → Reply tab",
  },
  {
    num: 3,
    icon: "🤖",
    title: 'Click "Reply with AI"',
    desc: 'Inside the reply composer, click the "Reply with AI" button. 360airo\'s AI will read the conversation context and instantly generate a personalised, relevant reply for you to review and send.',
    path: "Reply with AI button",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Out-of-Office Rescheduling Agent",  href: "/docs/automation/ai-agents/out-of-office" },
  { label: "Using Workflow Automation",          href: "/docs/automation/workflows" },
  { label: "AI Automation Agents",               href: "/docs/automation/ai-agents" },
  { label: "AI Sentiment Classifier Agent",      href: "/docs/automation/ai-agents/sentiment-classifier" },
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

export default function AIResponseAgentPage() {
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
          <span className="text-slate-500 dark:text-slate-400">AI Response Agent</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-200
            dark:from-blue-900/40 dark:to-indigo-800/40 text-2xl">
            🤖
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            AI Response Agent
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-8 text-slate-600 dark:text-slate-400">
          Generate AI-powered email replies directly from your 360airo Shared Inbox. Save time
          with personalised, context-aware responses for every cold email conversation — without
          crafting each reply from scratch.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What it is */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Is the AI Response Agent?
          </h2>

          {/* Scenario card */}
          <div className="rounded-xl overflow-hidden border border-blue-200 dark:border-blue-500/30 mb-5">
            <div className="px-5 py-3 bg-blue-50 dark:bg-blue-500/10
              border-b border-blue-200 dark:border-blue-500/30">
              <p className="text-xs font-bold text-blue-700 dark:text-blue-300">
                🖼️ Picture this
              </p>
            </div>
            <div className="px-5 py-5 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                You're in sales, and your inbox is full. You're spending hours a day typing out
                replies — and most of them feel repetitive. Now imagine having a tool that jumps
                in to help, generating a personalised reply for each message so you don't have
                to craft every one from scratch. That's exactly what the AI Response Agent does.
                It's like having a personal assistant that's always ready to help with your emails.
              </p>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                360airo's AI Response Agent reads each incoming message, understands the full
                conversation context, and suggests replies that are personalised and relevant to
                each unique exchange. It makes handling high email volumes easier, faster, and
                far more consistent — while keeping the tone natural and human.
              </p>
            </div>
          </div>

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
                  justify-center bg-blue-100 dark:bg-blue-500/20">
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

        {/* Who it's for */}
        <section className="mb-10" id="use-cases">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Who Is It For?
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            The AI Response Agent is useful for anyone who handles a high volume of email
            conversations and needs to maintain quality and speed simultaneously.
          </p>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {useCases.map((uc, i, arr) => (
              <div
                key={uc.label}
                className={`flex items-start gap-4 px-5 py-4
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < arr.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
              >
                <span className="w-10 h-10 rounded-xl flex items-center justify-center text-xl
                  flex-shrink-0 bg-blue-100 dark:bg-blue-500/20">
                  {uc.icon}
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-0.5">
                    {uc.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {uc.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How to use */}
        <section className="mb-10" id="how-to-use">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Use the AI Response Agent
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The AI Response Agent lives inside your 360airo Shared Inbox. No setup or activation
            is needed — it's available the moment you open a conversation and click reply.
          </p>

          <div className="space-y-4">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                {/* Step header */}
                <div
                  className={`flex items-center gap-4 px-5 py-4
                    border-b border-slate-200 dark:border-slate-700/60
                    ${i % 2 === 0
                      ? "bg-slate-100 dark:bg-slate-800/60"
                      : "bg-white dark:bg-slate-800/40"}`}
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold
                    bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                    {step.num}
                  </div>
                  <span className="text-xl">{step.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {step.title}
                    </p>
                    {step.path && (
                      <code className="text-xs font-mono px-2 py-0.5 rounded mt-0.5 inline-block
                        bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                        {step.path}
                      </code>
                    )}
                  </div>
                </div>
                {/* Step body */}
                <div
                  className={`px-5 py-4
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
          <div className="flex items-start gap-3 p-4 rounded-xl mt-5
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-lg flex-shrink-0">🗂️</span>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-blue-700 dark:text-blue-300 mb-1">
                Navigation path
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  "Shared Inbox",
                  "Open Email",
                  "Reply tab",
                  "Reply with AI",
                ].map((seg, i, arr) => (
                  <span key={seg} className="flex items-center gap-1.5">
                    <code
                      className={`text-xs font-mono px-2 py-0.5 rounded ${
                        i === arr.length - 1
                          ? "bg-blue-200 dark:bg-blue-500/30 text-blue-800 dark:text-blue-200 font-bold"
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

          <div className="mt-4 space-y-3">
            <NoteBlock
              note="The AI Response Agent is available directly inside the Shared Inbox — no activation toggle or settings configuration is required. Simply open any email conversation and it is ready to use."
              noteType="success"
            />
            <NoteBlock
              note="The AI-generated reply is a suggestion — always review it before sending. You can edit, adjust the tone, or rewrite any part of the suggested reply before hitting Send."
              noteType="info"
            />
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
                icon: "🗓️",
                title: "Out-of-Office Rescheduling Agent",
                desc: "Automatically detect out-of-office replies and reschedule follow-ups for when prospects return",
                href: "/docs/automation/ai-agents/out-of-office",
                badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                border: "border-teal-200 dark:border-teal-500/30",
                bg: "bg-teal-50 dark:bg-teal-500/10",
                chevron: "text-teal-400 dark:text-teal-500",
              },
              {
                icon: "⚙️",
                title: "Using Workflow Automation",
                desc: "Build automated multi-step workflows to trigger actions based on prospect behaviour and campaign events",
                href: "/docs/automation/workflows",
                badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
                border: "border-indigo-200 dark:border-indigo-500/30",
                bg: "bg-indigo-50 dark:bg-indigo-500/10",
                chevron: "text-indigo-400 dark:text-indigo-500",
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
            href="/docs/automation/ai-agents/out-of-office"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Out-of-Office Rescheduling
          </Link>
          <Link
            href="/docs/automation/workflows"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Workflow Automation <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",    label: "🤖 What Is It?" },
            { href: "#use-cases",   label: "👥 Who Is It For?" },
            { href: "#how-to-use",  label: "📋 How to Use (3 steps)" },
            { href: "#learn",       label: "📖 Learn About" },
            { href: "#related",     label: "Related Articles" },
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

        {/* 3-step quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            3 Steps to Use
          </p>
          <div className="space-y-2">
            {steps.map((step) => (
              <div key={step.num} className="flex items-start gap-2">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-bold mt-0.5
                  bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                  {step.num}
                </span>
                <div>
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300 leading-snug">
                    {step.icon} {step.title}
                  </p>
                  {step.path && (
                    <code className="text-xs font-mono text-blue-600 dark:text-blue-400">
                      {step.path}
                    </code>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation path */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Navigation Path
          </p>
          <div className="space-y-1.5">
            {["Shared Inbox", "Open Email", "Reply tab", "Reply with AI"].map((seg, i, arr) => (
              <div key={seg} className="flex items-center gap-1.5">
                {i > 0 && (
                  <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                )}
                <code
                  className={`text-xs font-mono px-2 py-0.5 rounded ${
                    i === arr.length - 1
                      ? "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 font-bold"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {seg}
                </code>
              </div>
            ))}
          </div>
        </div>

        {/* Use cases */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Who It Helps
          </p>
          <div className="space-y-1.5">
            {useCases.map((uc) => (
              <div key={uc.label} className="flex items-center gap-2 text-xs
                text-slate-500 dark:text-slate-400">
                <span className="text-base flex-shrink-0">{uc.icon}</span>
                <span>{uc.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Key note */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Key Note
          </p>
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-sm flex-shrink-0">✅</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              No activation needed — available immediately in the Shared Inbox.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}