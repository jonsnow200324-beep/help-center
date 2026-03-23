import Link from "next/link";
import { ChevronRight } from "lucide-react";

const trialFeatures = [
  {
    icon: "👥",
    title: "Prospect Outreach Limit",
    description:
      "Reach out to up to 200 unique prospects during your free trial to experience 360airo's full outreach capabilities across email and multichannel sequences.",
  },
  {
    icon: "📧",
    title: "Email Account Integration",
    description:
      "Connect up to 3 sending email accounts and test inbox rotation to improve deliverability and see how 360airo distributes sending load intelligently.",
  },
  {
    icon: "💼",
    title: "LinkedIn Co-Pilot Access",
    description:
      "Use one LinkedIn account with our co-pilot mode for manual, guided LinkedIn outreach alongside your email campaigns — no automation risk.",
  },
  {
    icon: "🔥",
    title: "Inbox Warmup Access",
    description:
      "Get 3 free warmup seats to warm up your email accounts and build a strong sender reputation safely before launching full campaigns.",
  },
  {
    icon: "✨",
    title: "360airo Trial Credits",
    description:
      "Use 200 free 360airo credits to try premium features like LeadFinder, AI magic content generation, and email verification tools.",
  },
];

const trialLimits = [
  { feature: "Prospects per campaign", trial: "200", paid: "Unlimited" },
  { feature: "Email inboxes", trial: "3", paid: "Unlimited" },
  { feature: "Campaigns", trial: "3 active", paid: "Unlimited" },
  { feature: "LinkedIn accounts", trial: "1 (co-pilot)", paid: "Multiple" },
  { feature: "Warmup seats", trial: "3 free", paid: "Unlimited" },
  { feature: "Trial credits", trial: "200 credits", paid: "Plan-based" },
  { feature: "AI content generation", trial: "✅ Included", paid: "✅ Advanced" },
  { feature: "LeadFinder access", trial: "✅ Limited", paid: "✅ Full access" },
  { feature: "CRM integrations", trial: "1 CRM", paid: "All (6+)" },
  { feature: "Support", trial: "Email only", paid: "Priority + Chat" },
];

export default function FreeTrialPage() {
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
          <span className="text-slate-300">Free Trial Features</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold text-white mb-3">Free Trial Features</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Explore 360airo&apos;s 14-day free trial — with a 200-prospect limit, email +
          LinkedIn outreach, inbox warmup, and more to kickstart your outreach.
        </p>

        {/* Updated */}
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="border-slate-700 mb-10" />

        {/* Intro */}
        <section className="mb-10" id="intro">
          <p className="text-slate-300 leading-relaxed text-base mb-4">
            Your 14-day free trial comes with generous limits to help you experience{" "}
            <a
              href="https://360airo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline font-medium"
            >
              360airo&apos;s
            </a>{" "}
            full potential — from cold email and LinkedIn outreach to inbox warmup
            and AI content generation. Here&apos;s everything you can test during the trial.
          </p>

          {/* Note box */}
          <div className="flex items-start gap-3 p-4 rounded-xl border border-amber-500/30 bg-amber-500/10">
            <span className="text-amber-400 text-lg flex-shrink-0">💡</span>
            <p className="text-amber-200 text-sm leading-relaxed">
              <strong>Note:</strong> Already used your trial and want more time to explore?
              Reach out to our support team — we&apos;re happy to help you extend access or
              set up a fresh test run.
            </p>
          </div>
        </section>

        {/* Trial Features */}
        <section className="mb-10" id="trial-features">
          <h2 className="text-xl font-semibold text-white mb-6">
            What&apos;s Included in Your Free Trial
          </h2>
          <div className="space-y-4">
            {trialFeatures.map((feature) => (
              <div
                key={feature.title}
                className="flex items-start gap-5 p-6 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-700 flex items-center justify-center text-2xl flex-shrink-0">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-white font-semibold text-base mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Trial vs Paid Comparison */}
        <section className="mb-10" id="trial-limits">
          <h2 className="text-xl font-semibold text-white mb-6">
            Trial vs Paid Plan
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-700">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800">
                  <th className="text-left px-5 py-3 text-slate-300 font-semibold">
                    Feature
                  </th>
                  <th className="text-center px-5 py-3 text-blue-400 font-semibold">
                    Free Trial
                  </th>
                  <th className="text-center px-5 py-3 text-green-400 font-semibold">
                    Paid Plan
                  </th>
                </tr>
              </thead>
              <tbody>
                {trialLimits.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={`border-b border-slate-700/50 ${
                      i % 2 === 0 ? "bg-slate-800/20" : ""
                    }`}
                  >
                    <td className="px-5 py-3 text-slate-300">{row.feature}</td>
                    <td className="px-5 py-3 text-center text-slate-300">
                      {row.trial}
                    </td>
                    <td className="px-5 py-3 text-center text-green-400">
                      {row.paid}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* CTA */}
        <section
          className="p-8 rounded-2xl border border-blue-500/30 bg-blue-600/10 text-center mb-10"
          id="upgrade"
        >
          <h3 className="text-xl font-semibold text-white mb-2">
            Ready to upgrade to a paid plan?
          </h3>
          <p className="text-slate-400 mb-6">
            Unlock unlimited campaigns, inboxes, prospects, and all premium features.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://360airo.com/pricing"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
            >
              View Pricing →
            </a>
            <Link
              href="/docs/features"
              className="px-6 py-2.5 border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white rounded-lg text-sm font-medium transition-all"
            >
              See Features Snapshot →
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

        {/* Prev / Next */}
        <div className="flex items-center justify-between">
          <Link
            href="/docs/usp"
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all"
          >
            ← Our USP
          </Link>
          <Link
            href="/docs/features"
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all"
          >
            Features Snapshot <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      {/* ── Table of Contents (Right) ── */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#intro", label: "Overview" },
            { href: "#trial-features", label: "What's Included" },
            { href: "#trial-limits", label: "Trial vs Paid Plan" },
            { href: "#upgrade", label: "Ready to Upgrade?" },
          ].map((item) => (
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
