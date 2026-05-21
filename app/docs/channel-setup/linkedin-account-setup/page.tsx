import Link from "next/link";
import { ChevronRight } from "lucide-react";

const actions = [
  {
    icon: "👤",
    title: "Profile Visits",
    desc: "Automatically visit a prospect's LinkedIn profile to trigger visibility and warm up the connection before outreach.",
  },
  {
    icon: "🤝",
    title: "Connection Requests",
    desc: "Send personalized connection requests with a custom note directly from your LinkedIn account via 360airo.",
  },
  {
    icon: "💬",
    title: "LinkedIn Messages",
    desc: "Send direct LinkedIn messages to 1st-degree connections as part of a multichannel campaign sequence.",
  },
  {
    icon: "📧",
    title: "InMail Messages",
    desc: "Send LinkedIn InMail to prospects outside your network using LinkedIn Premium InMail credits.",
  },
];

const steps = [
  {
    step: "01",
    icon: "⚙️",
    title: "Go to Team Settings",
    desc: "Navigate to Settings → Team Settings from the left sidebar in your 360airo dashboard.",
  },
  {
    step: "02",
    icon: "🔗",
    title: "Go to LinkedIn Accounts → Add LinkedIn Account",
    desc: "Inside Team Settings, go to the LinkedIn Accounts section and click on the Add LinkedIn Account button.",
  },
  {
    step: "03",
    icon: "🔑",
    title: "Enter Your LinkedIn Credentials",
    desc: "Enter the email address and password associated with your LinkedIn account. 360airo uses these to connect securely on your behalf.",
  },
  {
    step: "04",
    icon: "📱",
    title: "Complete Any LinkedIn Verification",
    desc: "LinkedIn may send a verification code to your registered email or phone. Enter the code when prompted to complete authentication.",
  },
  {
    step: "05",
    icon: "✅",
    title: "Account Connected",
    desc: "Once verified, your LinkedIn account will be connected and ready to use in multichannel campaign sequences in 360airo.",
  },
];

const safetyTips = [
  {
    icon: "📊",
    title: "Respect Daily Action Limits",
    desc: "LinkedIn monitors account activity closely. Keep connection requests under 20–25/day and messages under 50/day to avoid restrictions.",
  },
  {
    icon: "🌡️",
    title: "Warm Up New Accounts",
    desc: "Start with low daily limits on newly connected LinkedIn accounts and gradually increase over 2–4 weeks to build a natural activity pattern.",
  },
  {
    icon: "🔄",
    title: "Use Randomized Delays",
    desc: "360airo adds randomized delays between LinkedIn actions to mimic natural human behavior and reduce the risk of automation detection.",
  },
  {
    icon: "💻",
    title: "Keep One Session Active",
    desc: "Avoid logging into LinkedIn manually on other devices or browsers while 360airo is running actions to prevent session conflicts.",
  },
];

const relatedLinks = [
  { label: "Google Workspace Setup",     href: "/docs/channel-setup/google-workspace" },
  { label: "LinkedIn Automation",        href: "/docs/channel-setup/linkedin-automation" },
  { label: "Email Account Setup",        href: "/docs/channel-setup/email-account-setup" },
];

export default function LinkedInAccountSetupPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Channel Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">LinkedIn Account Setup</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          LinkedIn Account Setup
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to set up and connect LinkedIn accounts in 360airo for multichannel campaigns with profile visits, connection requests, and messaging.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            LinkedIn account setup in 360airo allows you to connect your LinkedIn profile for multichannel outreach campaigns. This enables you to combine cold email with LinkedIn engagement through profile visits, connection requests, and messages — for better prospect interaction and higher response rates.
          </p>
        </section>

        {/* LinkedIn Actions */}
        <section className="mb-10" id="actions">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Supported LinkedIn Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {actions.map((item) => (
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
            Step-by-Step Setup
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
                </div>
              </div>
            ))}
          </div>

          {/* Success */}
          <div className="mt-5 p-4 rounded-xl
            border border-green-300 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <p className="text-sm font-medium text-green-700 dark:text-green-200">
              🎉 Your LinkedIn account is now connected to 360airo and ready to use in multichannel campaign sequences.
            </p>
          </div>
        </section>

        {/* Safety Tips */}
        <section className="mb-10" id="safety">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            LinkedIn Safety Best Practices
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            LinkedIn actively monitors accounts for automated behavior. Follow these best practices to keep your account safe:
          </p>
          <div className="space-y-3">
            {safetyTips.map((item) => (
              <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* LinkedIn Premium note */}
        <section className="mb-10" id="premium">
          <div className="p-5 rounded-xl
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⚠️ LinkedIn Premium Required for InMail
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              Sending LinkedIn InMail messages requires an active <strong>LinkedIn Premium or Sales Navigator</strong> subscription. Profile visits, connection requests, and messages to 1st-degree connections work with a free LinkedIn account.
            </p>
          </div>
        </section>

        {/* Related Articles */}
        <section className="mb-10" id="related">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Related Articles
          </h2>
          <div className="space-y-3">
            {relatedLinks.map((link) => (
              <Link key={link.label} href={link.href}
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
        <div className="flex items-center justify-between">
          <Link href="/docs/channel-setup/google-workspace"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Google Workspace
          </Link>
          <Link href="/docs/channel-setup/linkedin-automation"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            LinkedIn Automation <ChevronRight className="w-4 h-4" />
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
            { href: "#actions",   label: "Supported Actions" },
            { href: "#steps",     label: "Step-by-Step Setup" },
            { href: "#safety",    label: "Safety Best Practices" },
            { href: "#premium",   label: "LinkedIn Premium" },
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