import Link from "next/link";
import { ChevronRight } from "lucide-react";

const features = [
  {
    icon: "👤",
    title: "Automated Profile Views",
    desc: "Automatically visit prospect profiles to increase your visibility and warm up leads before sending a connection request or message.",
  },
  {
    icon: "🤝",
    title: "Connection Requests",
    desc: "Send personalized connection requests at scale with custom notes — automatically triggered as part of your campaign sequence.",
  },
  {
    icon: "💬",
    title: "Automated Messages",
    desc: "Send follow-up messages to 1st-degree connections on LinkedIn automatically as part of a multichannel outreach flow.",
  },
  {
    icon: "📧",
    title: "Email + LinkedIn Sync",
    desc: "Combine LinkedIn touchpoints with cold email steps in a single campaign sequence for a true multichannel outreach experience.",
  },
];

const automationSteps = [
  {
    step: "01",
    icon: "🔗",
    title: "Connect Your LinkedIn Account",
    desc: "Go to Settings → Team Settings → LinkedIn Accounts → Add LinkedIn Account. Enter your LinkedIn credentials and complete any verification steps.",
    link: {
      label: "View LinkedIn Account Setup guide →",
      href: "/docs/channel-setup/linkedin-account-setup",
    },
  },
  {
    step: "02",
    icon: "🚀",
    title: "Create or Open a Campaign",
    desc: "Go to Campaigns → Create New Campaign or open an existing one. Choose Multichannel as the campaign type to enable LinkedIn steps.",
  },
  {
    step: "03",
    icon: "➕",
    title: "Add LinkedIn Steps to Your Sequence",
    desc: "Inside the campaign sequence builder, click Add Step and choose from LinkedIn actions — Profile View, Connection Request, or Message — and position them between email steps.",
  },
  {
    step: "04",
    icon: "✏️",
    title: "Personalize Each LinkedIn Step",
    desc: "Write custom connection request notes or messages using personalization variables like {{first_name}} and {{company}} for higher acceptance and reply rates.",
  },
  {
    step: "05",
    icon: "⏱️",
    title: "Set Delays Between Steps",
    desc: "Configure wait times between each step (e.g. visit profile on Day 1, send connection request on Day 3, message on Day 7) to create a natural outreach cadence.",
  },
  {
    step: "06",
    icon: "▶️",
    title: "Launch & Monitor",
    desc: "Activate your campaign. 360airo will automatically execute LinkedIn actions on schedule. Monitor performance from the Campaign Analytics dashboard.",
  },
];

const limits = [
  { icon: "👤", action: "Profile Views",       safe: "Up to 80–100/day" },
  { icon: "🤝", action: "Connection Requests", safe: "20–25/day" },
  { icon: "💬", action: "Messages",            safe: "Up to 50/day" },
  { icon: "📩", action: "InMail (Premium)",    safe: "Depends on InMail credits" },
];

const relatedLinks = [
  {
    label: "LinkedIn Account Setup",
    href: "/docs/channel-setup/linkedin-account-setup",
  },
  {
    label: "LinkedIn Semi-Automation (Co-Pilot)",
    href: "/docs/channel-setup/linkedin-account-setup/linkedin-semi-automation",
  },
  {
    label: "Email Account Setup",
    href: "/docs/channel-setup/email-account-setup",
  },
];

export default function LinkedInAutomationPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Channel Setup</Link>
          <span>/</span>
          <Link href="/docs/channel-setup/linkedin-account-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">LinkedIn Account Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">LinkedIn Automation</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          LinkedIn Automation
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn to set up LinkedIn automation in 360airo. Connect accounts, automate connection requests
          and messages for efficient multichannel outreach.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            360airo's LinkedIn automation lets you streamline outreach by automating connection requests,
            profile views, and messages. It saves hours of manual work while syncing smoothly with your
            email campaigns — perfect for multichannel outreach. More visibility, better replies.
          </p>
        </section>

        {/* Features */}
        <section className="mb-10" id="features">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            What You Can Automate
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {features.map((item) => (
              <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            How to Set Up LinkedIn Automation
          </h2>
          <div className="space-y-4">
            {automationSteps.map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-blue-400/30 dark:hover:border-blue-500/30
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl
                    bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                    {s.step}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {s.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {s.desc}
                  </p>
                  {s.link && (
                    <Link
                      href={s.link.href}
                      className="inline-flex items-center gap-1 mt-2 text-xs font-medium
                        text-blue-600 dark:text-blue-400 hover:underline">
                      {s.link.label}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Daily Limits */}
        <section className="mb-10" id="limits">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Recommended Daily Action Limits
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            Stay within these safe daily limits to protect your LinkedIn account from restrictions or bans:
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700
                  bg-slate-100 dark:bg-slate-800">
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Action</th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Safe Daily Limit</th>
                </tr>
              </thead>
              <tbody>
                {limits.map((row, i) => (
                  <tr key={row.action} className={`border-b border-slate-200 dark:border-slate-700/50
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : ""}`}>
                    <td className="px-4 py-3 text-xs text-slate-700 dark:text-slate-300">
                      {row.icon} {row.action}
                    </td>
                    <td className="px-4 py-3 text-xs font-medium text-green-700 dark:text-green-400">
                      {row.safe}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Full automation vs co-pilot */}
        <section className="mb-10" id="modes">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Full Automation vs Co-Pilot (Semi-Automation)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl
              border border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-600/10">
              <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-300">
                🤖 Full Automation
              </h3>
              <p className="text-xs leading-relaxed text-blue-600 dark:text-blue-400">
                360airo executes all LinkedIn actions automatically on schedule without any manual
                intervention. Best for high-volume outreach where speed and scale are priorities.
              </p>
            </div>
            <div className="p-5 rounded-xl
              border border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
                🧑‍✈️ Co-Pilot (Semi-Automation)
              </h3>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                360airo prepares the LinkedIn actions and queues them for your approval. You review
                and trigger each action manually — ideal for high-value accounts needing a personal touch.
              </p>
              <Link
                href="/docs/channel-setup/linkedin-account-setup/linkedin-semi-automation"
                className="inline-flex items-center gap-1 mt-2 text-xs font-medium
                  text-blue-600 dark:text-blue-400 hover:underline">
                Learn about Co-Pilot mode →
              </Link>
            </div>
          </div>
        </section>

        {/* Safety warning */}
        <section className="mb-10" id="safety">
          <div className="p-5 rounded-xl
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⚠️ Protect Your LinkedIn Account
            </h3>
            <ul className="space-y-1.5">
              {[
                "Never exceed recommended daily limits — LinkedIn can restrict or ban accounts for excessive automation.",
                "Avoid manually logging into LinkedIn on other browsers or devices while 360airo is running actions.",
                "Warm up new LinkedIn accounts gradually over 2–4 weeks before scaling up automation.",
                "Use personalized, relevant messages — generic spam-like messages increase report rates.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-amber-600 dark:text-amber-300">
                  <span className="flex-shrink-0 mt-0.5">•</span>
                  {item}
                </li>
              ))}
            </ul>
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
                key={link.label}
                href={link.href}
                className="group flex items-center justify-between p-4 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800">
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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/docs/channel-setup/linkedin-account-setup"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← LinkedIn Account Setup
          </Link>
          <Link
            href="/docs/channel-setup/linkedin-account-setup/linkedin-semi-automation"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            LinkedIn Co-Pilot <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      {/* TOC */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#overview",  label: "Overview" },
            { href: "#features",  label: "What You Can Automate" },
            { href: "#steps",     label: "Setup Guide" },
            { href: "#limits",    label: "Daily Action Limits" },
            { href: "#modes",     label: "Full vs Co-Pilot Mode" },
            { href: "#safety",    label: "Account Safety" },
            { href: "#related",   label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-xs block py-0.5 transition-colors
                text-slate-500 dark:text-slate-400
                hover:text-blue-600 dark:hover:text-blue-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}