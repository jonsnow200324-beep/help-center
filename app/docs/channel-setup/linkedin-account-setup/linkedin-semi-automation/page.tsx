import Link from "next/link";
import { ChevronRight } from "lucide-react";

const benefits = [
  {
    icon: "🛡️",
    title: "Reduced Account Risk",
    desc: "Since actions are manually triggered, LinkedIn's automation detection systems are far less likely to flag or restrict your account.",
  },
  {
    icon: "🎯",
    title: "Full Visibility & Control",
    desc: "Review every pending LinkedIn action before it goes out. Approve, edit, or skip individual tasks at any time from your 360airo dashboard.",
  },
  {
    icon: "✍️",
    title: "Personalized at Scale",
    desc: "360airo prepares personalized messages and requests for each prospect. You review and send — combining the efficiency of automation with the quality of manual outreach.",
  },
  {
    icon: "🔄",
    title: "Seamless Campaign Sync",
    desc: "Co-Pilot actions are part of your multichannel campaign sequence and stay in sync with email steps, delays, and prospect status.",
  },
];

const steps = [
  {
    step: "01",
    icon: "🔗",
    title: "Connect Your LinkedIn Account",
    desc: "Go to Settings → Team Settings → LinkedIn Accounts → Add LinkedIn Account. Enter your credentials and complete any LinkedIn verification steps.",
    link: {
      label: "View LinkedIn Account Setup guide →",
      href: "/docs/channel-setup/linkedin-account-setup",
    },
  },
  {
    step: "02",
    icon: "🚀",
    title: "Create a Multichannel Campaign",
    desc: "Go to Campaigns → Create New Campaign and select Multichannel as the campaign type to unlock LinkedIn sequence steps.",
  },
  {
    step: "03",
    icon: "➕",
    title: "Add LinkedIn Steps & Enable Co-Pilot Mode",
    desc: "Add LinkedIn actions (Profile View, Connection Request, Message) to your sequence. Toggle the mode to Co-Pilot (Semi-Automation) for each LinkedIn step.",
  },
  {
    step: "04",
    icon: "✏️",
    title: "Personalize Your Messages",
    desc: "Write connection request notes and messages using personalization variables like {{first_name}} and {{company}}. 360airo will populate these for each prospect.",
  },
  {
    step: "05",
    icon: "▶️",
    title: "Launch Your Campaign",
    desc: "Activate the campaign. 360airo will queue LinkedIn actions as each prospect reaches the relevant step, but will not send them until you approve.",
  },
  {
    step: "06",
    icon: "✅",
    title: "Review & Execute Tasks from the Co-Pilot Dashboard",
    desc: "Go to the Co-Pilot Tasks dashboard in 360airo. Review each pending LinkedIn action, make any edits, and click Execute to send — one by one or in bulk.",
  },
];

const coVsAuto = [
  { feature: "Execution",       copilot: "Manual — you approve each action",      auto: "Automatic — no manual input needed" },
  { feature: "Account Safety",  copilot: "✅ Very low risk",                       auto: "⚠️ Higher risk if limits exceeded" },
  { feature: "Personalization", copilot: "Review & edit before sending",          auto: "Pre-written variables auto-filled" },
  { feature: "Scale",           copilot: "Lower volume, higher quality",          auto: "Higher volume, faster execution" },
  { feature: "Best For",        copilot: "High-value accounts, enterprise deals", auto: "High-volume prospecting campaigns" },
];

const relatedLinks = [
  {
    label: "LinkedIn Automation (Full)",
    href: "/docs/channel-setup/linkedin-account-setup/linkedin-automation",
  },
  {
    label: "LinkedIn Account Setup",
    href: "/docs/channel-setup/linkedin-account-setup",
  },
];

export default function LinkedInSemiAutomationPage() {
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
          <Link href="/docs/channel-setup/linkedin-account-setup/linkedin-automation" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">LinkedIn Automation</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">LinkedIn Co-Pilot (Semi-Automation)</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          LinkedIn Semi-Automation (Co-Pilot)
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Run safe, organized LinkedIn campaigns. Co-Pilot enables personalized outreach with manual
          control to avoid account restrictions — perfect for high-value, compliant LinkedIn outreach.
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
            360airo's LinkedIn Co-Pilot (Semi-Automation) offers a safe and structured way to run
            personalized outreach. With manual task control, you maintain full visibility and reduce
            the risk of account restrictions — perfect for managing effective, compliant LinkedIn
            campaigns at scale.
          </p>
        </section>

        {/* Benefits */}
        <section className="mb-10" id="benefits">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Why Use Co-Pilot?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {benefits.map((item) => (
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
            How to Set Up Co-Pilot Mode
          </h2>
          <div className="space-y-4">
            {steps.map((s) => (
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

          {/* Success */}
          <div className="mt-5 p-4 rounded-xl
            border border-green-300 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <p className="text-sm font-medium text-green-700 dark:text-green-200">
              🎉 Your Co-Pilot campaign is live. LinkedIn actions will queue for your review and execute only when you approve them.
            </p>
          </div>
        </section>

        {/* Co-Pilot vs Full Automation */}
        <section className="mb-10" id="comparison">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Co-Pilot vs Full Automation
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700
                  bg-slate-100 dark:bg-slate-800">
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Feature</th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">🧑‍✈️ Co-Pilot</th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">🤖 Full Automation</th>
                </tr>
              </thead>
              <tbody>
                {coVsAuto.map((row, i) => (
                  <tr key={row.feature} className={`border-b border-slate-200 dark:border-slate-700/50
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : ""}`}>
                    <td className="px-4 py-3 text-xs font-semibold text-slate-700 dark:text-slate-300">{row.feature}</td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400">{row.copilot}</td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400">{row.auto}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Tips */}
        <section className="mb-10" id="tips">
          <div className="p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              💡 Co-Pilot Pro Tips
            </h3>
            <ul className="space-y-1.5">
              {[
                "Review your Co-Pilot task queue daily — pending tasks don't execute until you approve them.",
                "Use the bulk approve feature to execute multiple queued tasks in one click when volume increases.",
                "Customize individual messages before approving — even small tweaks significantly improve reply rates.",
                "Co-Pilot is the safest mode for LinkedIn accounts under 3 months old or those with previous restrictions.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-blue-600 dark:text-blue-300">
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
            href="/docs/channel-setup/linkedin-account-setup/linkedin-automation"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← LinkedIn Automation
          </Link>
          <Link
            href="/docs/channel-setup/linkedin-account-setup"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            LinkedIn Account Setup <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",   label: "Overview" },
            { href: "#benefits",   label: "Why Use Co-Pilot?" },
            { href: "#steps",      label: "Setup Guide" },
            { href: "#comparison", label: "Co-Pilot vs Full Auto" },
            { href: "#tips",       label: "Pro Tips" },
            { href: "#related",    label: "Related Articles" },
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