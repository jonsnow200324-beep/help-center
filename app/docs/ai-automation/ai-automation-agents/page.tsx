import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Benefit = { icon: string; label: string; desc: string };
type Step = { num: number; icon: string; title: string; desc: string };
type Agent = {
  icon: string;
  title: string;
  desc: string;
  href: string;
  badge: string;
  border: string;
  bg: string;
  chevron: string;
  status: "available" | "coming-soon";
};
type PlanBadge = {
  label: string;
  badge: string;
  border: string;
};
type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const benefits: Benefit[] = [
  {
    icon: "⚡",
    label: "Automate routine tasks",
    desc: "Handles email analysis tasks automatically so you don't have to review every reply manually.",
  },
  {
    icon: "⏱️",
    label: "Save time",
    desc: "Reduce manual work across your campaigns and spend more time closing deals.",
  },
  {
    icon: "🎯",
    label: "Focus on best prospects",
    desc: "Automatically surfaces the most promising prospects so your team prioritises the right conversations.",
  },
  {
    icon: "📈",
    label: "Improve campaign effectiveness",
    desc: "AI-driven insights and actions continuously improve the performance of your cold outreach.",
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
    desc: "Inside Settings, navigate to Integration Settings to find all platform integrations and AI features.",
  },
  {
    num: 3,
    icon: "🤖",
    title: "Find the AI Automations section",
    desc: "Scroll to the AI Automations section to see all available automation agents for your account.",
  },
  {
    num: 4,
    icon: "🔘",
    title: "Toggle to activate",
    desc: "Choose from the available automations and toggle the switch to activate each one individually.",
  },
];

const agents: Agent[] = [
  {
    icon: "💬",
    title: "Response Sentiment Classifier",
    desc: "Automatically classifies prospect replies by sentiment — positive, negative, or neutral — so you can instantly prioritise the most interested leads without reading every reply.",
    href: "/docs/automation/ai-agents/sentiment-classifier",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    border: "border-purple-200 dark:border-purple-500/30",
    bg: "bg-purple-50 dark:bg-purple-500/10",
    chevron: "text-purple-400 dark:text-purple-500",
    status: "available",
  },
  {
    icon: "🗓️",
    title: "Out-of-Office Rescheduling",
    desc: "Detects out-of-office auto-replies from prospects and automatically reschedules follow-up emails to send after they return — so you never follow up at the wrong time.",
    href: "/docs/automation/ai-agents/out-of-office",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-500/30",
    bg: "bg-teal-50 dark:bg-teal-500/10",
    chevron: "text-teal-400 dark:text-teal-500",
    status: "available",
  },
];

const plans: PlanBadge[] = [
  { label: "Plus",       badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",         border: "border-blue-200 dark:border-blue-500/30" },
  { label: "Pro",        badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300", border: "border-purple-200 dark:border-purple-500/30" },
  { label: "Scale",      badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",         border: "border-teal-200 dark:border-teal-500/30" },
  { label: "Free Trial", badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",     border: "border-amber-200 dark:border-amber-500/30" },
];

const relatedLinks: RelatedLink[] = [
  { label: "Campaigns FAQ",                    href: "/docs/campaigns/faq" },
  { label: "AI Sentiment Classifier Agent",    href: "/docs/automation/ai-agents/sentiment-classifier" },
  { label: "Out-of-Office Rescheduling Agent", href: "/docs/automation/ai-agents/out-of-office" },
  { label: "Integration Settings",             href: "/docs/settings/integrations" },
];

// ─── Page component ────────────────────────────────────────────────────────────

export default function AIAutomationAgentsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/automation" className="hover:text-blue-500 dark:hover:text-blue-400">Automation</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">AI Automation Agents</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-purple-100 to-teal-200
            dark:from-purple-900/40 dark:to-teal-800/40 text-2xl">
            🤖
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            AI Automation Agents
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-4 text-slate-600 dark:text-slate-400">
          Boost your outreach with 360airo's AI Automation Agents. Work smarter with automatic
          email analysis tools designed to improve your cold outreach strategy and save your team
          hours of manual work.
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
        <p className="text-xs mb-8 text-slate-400 dark:text-slate-500">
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

        {/* What are AI Automation Agents */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Are AI Automation Agents and How Do They Help?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            AI Automation Agents in 360airo are smart background tools that streamline your cold
            outreach by handling repetitive analysis tasks automatically. Instead of manually
            reviewing every reply and rescheduling follow-ups, the agents do the heavy lifting —
            so your team can focus on closing the right deals faster.
          </p>

          {/* Benefit cards grid */}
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
            How to Activate AI Automation Agents
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Activating an AI Automation Agent in 360airo takes under a minute. Follow these four
            steps to get started.
          </p>

          {/* Steps */}
          <div className="space-y-3">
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
                      : "bg-white dark:bg-slate-800/40"
                    }`}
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
                      : "bg-slate-50 dark:bg-slate-800/20"
                    }`}
                >
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Path quick-ref */}
          <div className="flex items-start gap-3 p-4 rounded-xl mt-4
            border border-purple-200 dark:border-purple-500/30
            bg-purple-50 dark:bg-purple-500/10">
            <span className="text-lg flex-shrink-0">🗂️</span>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-purple-700 dark:text-purple-300 mb-1">
                Navigation path
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {["Settings", "Integration Settings", "AI Automations", "Toggle ON"].map((seg, i, arr) => (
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
        </section>

        {/* Available agents */}
        <section className="mb-10" id="agents">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Available AI Automation Agents
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo currently offers two AI Automation Agents. Click on each agent to read its
            full documentation and configuration guide.
          </p>

          <div className="space-y-4">
            {agents.map((agent) => (
              <Link
                key={agent.title}
                href={agent.href}
                className={`group flex items-start justify-between gap-4 p-5 rounded-xl
                  transition-all border ${agent.border} ${agent.bg} hover:shadow-md`}
              >
                <div className="flex items-start gap-4">
                  <span className={`w-11 h-11 rounded-xl flex items-center justify-center
                    text-2xl flex-shrink-0 ${agent.badge}`}>
                    {agent.icon}
                  </span>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {agent.title}
                      </p>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold
                        border ${agent.border} ${agent.badge}`}>
                        {agent.status === "available" ? "✓ Available" : "Coming Soon"}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 max-w-lg">
                      {agent.desc}
                    </p>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 flex-shrink-0 mt-1 transition-transform
                  group-hover:translate-x-0.5 ${agent.chevron}`} />
              </Link>
            ))}
          </div>

          {/* More coming */}
          <div className="flex items-start gap-3 p-4 rounded-xl mt-4
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <span className="text-lg flex-shrink-0">🔭</span>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Check back regularly — 360airo continues to add new AI Automation Agents to improve
              your cold email and multichannel outreach campaigns.
            </p>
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
                icon: "❓",
                title: "Campaigns FAQ",
                desc: "Answers to the most common questions about creating, managing, and troubleshooting 360airo campaigns",
                href: "/docs/campaigns/faq",
                badge: "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300",
                border: "border-slate-200 dark:border-slate-700/60",
                bg: "bg-slate-50 dark:bg-slate-800/40",
                chevron: "text-slate-400 dark:text-slate-500",
              },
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
            href="/docs/campaigns/faq"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Campaigns FAQ
          </Link>
          <Link
            href="/docs/automation/ai-agents/sentiment-classifier"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            AI Sentiment Classifier Agent <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",      label: "🤖 What Are AI Agents?" },
            { href: "#how-it-works",  label: "⚙️ How to Activate (4 steps)" },
            { href: "#agents",        label: "🔌 Available Agents (2)" },
            { href: "#learn",         label: "📖 Learn About" },
            { href: "#related",       label: "Related Articles" },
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
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold
                  border ${plan.border} ${plan.badge}`}
              >
                {plan.label === "Free Trial" ? "🧪" : "✓"} {plan.label}
              </span>
            ))}
          </div>
        </div>

        {/* Available agents quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Available Agents
          </p>
          <div className="space-y-2">
            {agents.map((agent) => (
              <Link
                key={agent.title}
                href={agent.href}
                className={`flex items-center gap-2 py-2 px-2 rounded-lg transition-colors
                  border ${agent.border} ${agent.bg} hover:shadow-sm`}
              >
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center
                  text-base flex-shrink-0 ${agent.badge}`}>
                  {agent.icon}
                </span>
                <span className={`text-xs font-medium leading-snug
                  ${agent.badge.split(" ").filter(c =>
                    c.startsWith("text-") || c.startsWith("dark:text-")
                  ).join(" ")}`}>
                  {agent.title}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Benefits quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            How They Help
          </p>
          <div className="space-y-1.5">
            {benefits.map((b) => (
              <div key={b.label} className="flex items-center gap-2 text-xs
                text-slate-500 dark:text-slate-400">
                <span className="text-base flex-shrink-0">{b.icon}</span>
                <span>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}