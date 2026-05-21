import Link from "next/link";
import { ChevronRight } from "lucide-react";

const onboardingSteps = [
  {
    icon: "📊",
    title: "Check Your Setup Progress",
    description:
      "Look at the blue banner at the top showing your account setup completion percentage. Complete each step to unlock full platform capabilities.",
  },
  {
    icon: "✅",
    title: "Complete Onboarding Tasks",
    description:
      "Navigate to the 'All Tasks' tab to see your essential setup steps. Each task has a direct action button to complete it quickly.",
  },
  {
    icon: "▶️",
    title: "Watch the Demo Video",
    description:
      "Click on the 'Start Campaign in 5 Min' tutorial in the right panel to learn how to create and launch your first outreach campaign.",
  },
  {
    icon: "🙋",
    title: "Access Help Options",
    description:
      "Use the 'Contact Support' button whenever you need assistance. Our human-first support team is always available.",
  },
];

const essentialTasks = [
  {
    icon: "📧",
    title: "Go to Your Campaigns",
    description: "Start creating your outreach sequences for email, LinkedIn, calls, and WhatsApp.",
    href: "/docs/email-campaign",
    status: "Start here",
    color: "text-blue-400 bg-blue-400/10 border-blue-400/30",
  },
  {
    icon: "💼",
    title: "Set Up LinkedIn",
    description: "Add your LinkedIn account in co-pilot or automated mode for LinkedIn outreach.",
    href: "/docs/channel-setup",
    status: "Recommended",
    color: "text-amber-400 bg-amber-400/10 border-amber-400/30",
  },
  {
    icon: "📞",
    title: "Set Up Phone Number",
    description: "Buy a phone number inside 360airo for calling outreach with local area codes.",
    href: "/docs/channel-setup",
    status: "Optional",
    color: "text-slate-400 bg-slate-400/10 border-slate-400/30",
  },
  {
    icon: "💬",
    title: "Set Up WhatsApp",
    description: "Configure WhatsApp for manual outreach as part of your multichannel sequences.",
    href: "/docs/channel-setup",
    status: "Optional",
    color: "text-slate-400 bg-slate-400/10 border-slate-400/30",
  },
];

const tocItems = [
  { href: "#welcome",         label: "Welcome" },
  { href: "#getting-started", label: "Getting Started" },
  { href: "#demo-video",      label: "5-Min Demo Video" },
  { href: "#essential-tasks", label: "Essential Tasks" },
  { href: "#support",         label: "Need Help?" },
];

export default function AppQuickStartPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/app-section" className="hover:text-blue-400">App Section</Link>
          <span>/</span>
          <span className="text-slate-300">Quick Start</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold text-white mb-3">Quick Start</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Get started with 360airo in minutes. This quick start guide walks you through setting
          up your account, connecting inboxes, and launching campaigns.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>
        <hr className="border-slate-700 mb-10" />

        {/* Welcome */}
        <section className="mb-10" id="welcome">
          <div className="p-6 rounded-xl border border-blue-500/30 bg-blue-600/10 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-2xl flex-shrink-0">
              🎉
            </div>
            <div>
              <h3 className="text-white font-semibold text-base mb-1">Welcome to 360airo!</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                You&apos;re just a few steps away from sending your first cold outreach campaign.
                Follow the steps below to complete your account setup and go live in under 10
                minutes.
              </p>
            </div>
          </div>
        </section>

        {/* Getting Started */}
        <section className="mb-10" id="getting-started">
          <h2 className="text-xl font-semibold text-white mb-6">
            Getting Started with Your Quick Start Page
          </h2>
          <div className="space-y-4">
            {onboardingSteps.map((step, i) => (
              <div
                key={step.title}
                className="flex items-start gap-5 p-6 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all"
              >
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-xl">
                    {step.icon}
                  </div>
                  <span className="text-xs text-slate-600 font-mono font-bold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-base mb-2">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Demo Video */}
        <section className="mb-10" id="demo-video">
          <h2 className="text-xl font-semibold text-white mb-5">Start Campaign in 5 Minutes</h2>
          <div className="aspect-video rounded-xl border border-slate-700 bg-slate-800 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center mx-auto mb-3 cursor-pointer hover:bg-red-700 transition-colors">
                <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="text-slate-300 text-sm font-medium">360airo — Start Campaign in 5 Min</p>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 text-xs hover:underline mt-2 inline-block"
              >
                Watch on YouTube →
              </a>
            </div>
          </div>
        </section>

        {/* Essential Tasks */}
        <section className="mb-10" id="essential-tasks">
          <h2 className="text-xl font-semibold text-white mb-2">Essential Onboarding Tasks</h2>
          <p className="text-slate-400 text-sm mb-6">
            Complete these tasks inside your 360airo dashboard to get fully set up:
          </p>
          <div className="space-y-3">
            {essentialTasks.map((task, i) => (
              <Link
                key={task.title}
                href={task.href}
                className="group flex items-center gap-4 p-5 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all"
              >
                <span className="text-xs text-slate-600 font-mono font-bold w-5 flex-shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="w-9 h-9 rounded-lg bg-slate-700 flex items-center justify-center text-lg flex-shrink-0">
                  {task.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="text-white font-semibold text-sm group-hover:text-blue-400 transition-colors">
                      {task.title}
                    </h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${task.color}`}>
                      {task.status}
                    </span>
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed">{task.description}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-blue-400 flex-shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        {/* Support */}
        <section className="p-8 rounded-2xl border border-green-500/30 bg-green-600/10 mb-10" id="support">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-white mb-1">Need Help Getting Started?</h3>
              <p className="text-slate-400 text-sm">
                Our support team is ready — no chatbots, no long waits.
              </p>
            </div>
            <a
              href="mailto:support@360airo.com"
              className="flex-shrink-0 px-5 py-2.5 border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white rounded-lg text-sm font-medium transition-all"
            >
              💬 Contact Support
            </a>
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 border-t border-slate-700 flex items-center justify-between mb-8">
          <p className="text-slate-500 text-sm">Did this page help you?</p>
          <div className="flex gap-3">
            <button
              type="button"
              className="px-4 py-1.5 rounded-lg border border-slate-600 text-slate-400 hover:border-green-500 hover:text-green-400 text-sm transition-all"
            >
              👍 Yes
            </button>
            <button
              type="button"
              className="px-4 py-1.5 rounded-lg border border-slate-600 text-slate-400 hover:border-red-500 hover:text-red-400 text-sm transition-all"
            >
              👎 No
            </button>
          </div>
        </div>

        {/* Prev / Next */}
        <div className="flex items-center justify-between">
          <Link
            href="/docs/app-section"
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all"
          >
            ← App Section
          </Link>
          <Link
            href="/docs/app-section/campaign-dashboard"
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all"
          >
            Campaign Dashboard <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">
          On this page
        </p>
        <ul className="space-y-2">
          {tocItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs text-slate-400 hover:text-blue-400 transition-colors block py-0.5"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}