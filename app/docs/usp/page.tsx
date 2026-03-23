import Link from "next/link";
import { ChevronRight } from "lucide-react";

const usps = [
  {
    icon: "🌍",
    title: "Prospect Timezone-Based Sending",
    description:
      "360airo auto-detects and sends emails based on each prospect's local timezone, improving open rates by ensuring messages land when they are most likely to be seen.",
  },
  {
    icon: "⏰",
    title: "Advanced Scheduler",
    description:
      "Set precise sending windows, delays between emails, and day-wise schedules. This helps mimic human-like sending patterns and significantly boosts inbox placement.",
  },
  {
    icon: "🏆",
    title: "Rated Best in Customer Support",
    description:
      "Our support is human-first. You get priority support, a dedicated Customer Success Manager, and optional video call assistance — no chatbots, no long waits.",
  },
  {
    icon: "🛠️",
    title: "Built-In Free Tools",
    description:
      "Enjoy free access to email verification, domain health checks, AI-powered content writing, built-in lead finder, and much more — saving your time and cost.",
  },
  {
    icon: "🤖",
    title: "Smart Email AI Agent",
    description:
      "Generate highly personalized email sequences or step variations using AI trained on performance data, making every email feel custom-made for each prospect.",
  },
  {
    icon: "💰",
    title: "Affordable Pricing",
    description:
      "Whether you're a solo founder or a scaling team, our plans give you access to premium features without stretching your budget — including unlimited sending emails.",
  },
  {
    icon: "📅",
    title: "Sending Holiday Calendar",
    description:
      "360airo automatically skips country-specific public holidays, preventing your emails from going unopened during downtime and protecting engagement rates.",
  },
  {
    icon: "🛡️",
    title: "Domain Safety Limits",
    description:
      "Set daily send caps at the domain level to stay compliant and protect your sender reputation — especially critical when using multiple inboxes at scale.",
  },
  {
    icon: "🌐",
    title: "Buy Secondary Domains & Emails",
    description:
      "Purchase additional domains and inboxes directly from 360airo, pre-configured with SPF, DKIM, and DMARC for safe, scalable outreach from day one.",
  },
  {
    icon: "📬",
    title: "Premium Deliverability Suite",
    description:
      "Includes inbox rotation, automated warmup, custom tracking domains, and domain health monitoring to maximize email deliverability on every campaign.",
  },
  {
    icon: "🔁",
    title: "Multichannel Drips",
    description:
      "Create outreach sequences combining Email, LinkedIn, WhatsApp, and Calls to boost engagement across all channels in one unified workflow.",
  },
];

export default function USPPage() {
  return (
    <div className="flex">
      {/* ── Article ── */}
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-400 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/docs/about" className="hover:text-blue-400 transition-colors">
            Quick Start
          </Link>
          <span>/</span>
          <span className="text-slate-300">Our USP</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold text-white mb-3">Our USP</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Discover 360airo&apos;s unique selling points — including timezone-based sending,
          advanced scheduling, premium support, and built-in tools for cold email outreach.
        </p>

        {/* Updated timestamp */}
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="border-slate-700 mb-10" />

        {/* Intro */}
        <section className="mb-10">
          <p className="text-slate-300 leading-relaxed text-base">
            <a href="https://360airo.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
              360airo
            </a>{" "}
            is built for teams that rely on cold outreach to drive revenue. Whether
            you&apos;re sending 100 or 10,000 emails a week, our platform is designed to
            improve deliverability, personalization, and scale — all without sacrificing
            control. Here&apos;s what sets us apart.
          </p>
        </section>

        {/* USP Cards */}
        <section className="mb-12">
          <div className="space-y-6">
            {usps.map((usp, index) => (
              <div
                key={usp.title}
                id={`usp-${index + 1}`}
                className="flex items-start gap-5 p-6 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all duration-200"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-slate-700 flex items-center justify-center text-2xl flex-shrink-0">
                  {usp.icon}
                </div>

                {/* Content */}
                <div>
                  <h2 className="text-white font-semibold text-lg mb-2">
                    {usp.title}
                  </h2>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {usp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="p-8 rounded-2xl border border-blue-500/30 bg-blue-600/10 text-center mb-10">
          <h3 className="text-xl font-semibold text-white mb-2">
            Ready to experience 360airo?
          </h3>
          <p className="text-slate-400 mb-6">
            Join thousands of B2B sales teams already using 360airo for smarter outreach.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://360airo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
            >
              Start Free Trial
            </a>
            <Link
              href="/docs/free-trial"
              className="px-6 py-2.5 border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white rounded-lg text-sm font-medium transition-all"
            >
              View Free Trial Features →
            </Link>
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 border-t border-slate-700 flex items-center justify-between mb-8">
          <p className="text-slate-500 text-sm">Did this page help you?</p>
          <div className="flex items-center gap-3">
            <button className="px-4 py-1.5 rounded-lg border border-slate-600 text-slate-400 hover:border-green-500 hover:text-green-400 text-sm transition-all">
              👍 Yes
            </button>
            <button className="px-4 py-1.5 rounded-lg border border-slate-600 text-slate-400 hover:border-red-500 hover:text-red-400 text-sm transition-all">
              👎 No
            </button>
          </div>
        </div>

        {/* Prev / Next Navigation */}
        <div className="flex items-center justify-between">
          <Link
            href="/docs/about"
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all"
          >
            ← About 360airo
          </Link>
          <Link
            href="/docs/free-trial"
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all"
          >
            Free Trial Features <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      {/* ── Table of Contents (Right) ── */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">
          On this page
        </p>
        <ul className="space-y-2">
          {usps.map((usp, index) => (
            <li key={usp.title}>
              <a
                href={`#usp-${index + 1}`}
                className="text-xs text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-1.5 py-0.5"
              >
                <span>{usp.icon}</span>
                <span className="truncate">{usp.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </aside>

    </div>
  );
}
