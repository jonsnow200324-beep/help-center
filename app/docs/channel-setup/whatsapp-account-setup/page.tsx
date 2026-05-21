import Link from "next/link";
import { ChevronRight } from "lucide-react";

const methods = [
  {
    id: "campaign",
    icon: "🚀",
    title: "During Campaign Creation",
    badge: "Inline",
    badgeColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    desc: "Add your WhatsApp account on the fly while building a multichannel campaign sequence — without leaving the campaign creation flow.",
    steps: [
      {
        step: "01",
        icon: "📱",
        title: "Open Channel Setup → Select WhatsApp",
        desc: "Inside the campaign creation flow, click on Channel Setup and select WhatsApp as the channel to add.",
      },
      {
        step: "02",
        icon: "➕",
        title: "Add WhatsApp Account",
        desc: "Click on the WhatsApp account number dropdown and select Add WhatsApp Account to open the account setup form.",
      },
      {
        step: "03",
        icon: "📝",
        title: "Enter Your Details",
        desc: "Enter your first name, last name, WhatsApp number, and account owner information. Click Next to continue.",
      },
      {
        step: "04",
        icon: "⚙️",
        title: "Set Daily Sending Limit & Save",
        desc: "Configure the maximum number of WhatsApp messages to send per day from this account. Click Save to complete the setup.",
      },
    ],
  },
  {
    id: "settings",
    icon: "⚙️",
    title: "Via Team Settings",
    badge: "Recommended",
    badgeColor: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
    desc: "Centrally manage all your WhatsApp accounts from Team Settings. Numbers added here are available across all campaigns.",
    steps: [
      {
        step: "01",
        icon: "⚙️",
        title: "Go to Settings → Team Settings",
        desc: "Navigate to Settings → Team Settings from the left sidebar in your 360airo dashboard.",
      },
      {
        step: "02",
        icon: "💬",
        title: "Click on WhatsApp Accounts",
        desc: "Inside Team Settings, find and click on the WhatsApp Accounts section from the settings menu.",
      },
      {
        step: "03",
        icon: "➕",
        title: "Click Add WhatsApp Account",
        desc: "Click the Add WhatsApp Account button in the top right corner of the WhatsApp Accounts page.",
      },
      {
        step: "04",
        icon: "📝",
        title: "Enter Your Details",
        desc: "Enter your first name, last name, WhatsApp number, and account owner information. Click Next to continue.",
      },
      {
        step: "05",
        icon: "📊",
        title: "Set Daily Sending Limit & Save",
        desc: "Configure the maximum number of WhatsApp messages to send per day from this account. Click Save to complete the setup.",
      },
    ],
  },
];

const relatedLinks = [
  { label: "Calling Setup",             href: "/docs/channel-setup/calling-number-setup" },
  { label: "WhatsApp Content Setup",    href: "/docs/channel-setup/whatsapp-content-setup" },
  { label: "LinkedIn Account Setup",    href: "/docs/channel-setup/linkedin-account-setup" },
];

export default function WhatsAppAccountSetupPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Channel Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">WhatsApp Account Setup</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          WhatsApp Account Setup
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Connect WhatsApp to 360airo for multichannel campaigns. Step-by-step setup guide during campaign creation or directly in settings for cold outreach.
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
            To initiate the multichannel setup for WhatsApp in 360airo, you first need to configure a WhatsApp account. There are two methods to accomplish this — during the campaign creation process, or directly within 360airo settings. Both methods are covered below.
          </p>
        </section>

        {/* Quick choose */}
        <section className="mb-10" id="choose">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a href="#campaign" className="group flex items-center gap-4 p-4 rounded-xl transition-all
              border border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40
              hover:border-blue-400/30 dark:hover:border-blue-500/30
              hover:bg-slate-100 dark:hover:bg-slate-800">
              <span className="text-2xl">🚀</span>
              <div>
                <p className="font-semibold text-sm text-slate-900 dark:text-white
                  group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  During Campaign Creation
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Add inline while building your sequence</p>
              </div>
            </a>
            <a href="#settings" className="group flex items-center gap-4 p-4 rounded-xl transition-all
              border border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40
              hover:border-blue-400/30 dark:hover:border-blue-500/30
              hover:bg-slate-100 dark:hover:bg-slate-800">
              <span className="text-2xl">⚙️</span>
              <div>
                <p className="font-semibold text-sm text-slate-900 dark:text-white
                  group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  Via Team Settings
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Manage all WhatsApp accounts centrally</p>
              </div>
            </a>
          </div>
        </section>

        {/* Both Methods */}
        {methods.map((m) => (
          <section key={m.id} className="mb-12" id={m.id}>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">{m.icon}</span>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{m.title}</h2>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${m.badgeColor}`}>
                {m.badge}
              </span>
            </div>
            <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">{m.desc}</p>
            <div className="space-y-4">
              {m.steps.map((s) => (
                <div key={s.step} className="flex items-start gap-5 p-5 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-green-400/30 dark:hover:border-green-500/30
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
            <div className="mt-4 p-4 rounded-xl
              border border-green-300 dark:border-green-500/30
              bg-green-50 dark:bg-green-500/10">
              <p className="text-sm font-medium text-green-700 dark:text-green-200">
                🎉 Your WhatsApp account is now connected to 360airo and ready to use in multichannel campaigns.
              </p>
            </div>
          </section>
        ))}

        {/* Daily Limit note */}
        <section className="mb-10" id="daily-limits">
          <div className="p-5 rounded-xl
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⚠️ Set Sensible Daily Sending Limits
            </h3>
            <p className="text-sm leading-relaxed mb-2 text-amber-700 dark:text-amber-200">
              WhatsApp actively monitors accounts sending high volumes of messages to unknown contacts. Keep your daily limits conservative to avoid your number being flagged or banned:
            </p>
            <ul className="space-y-1.5">
              {[
                "Start with 20–30 messages/day for new or unwarmed WhatsApp numbers.",
                "Gradually increase limits over 2–3 weeks as your account builds a healthy sending history.",
                "Avoid sending identical messages to a large number of contacts in a short time window.",
                "Always provide clear opt-out options to reduce block/report rates.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-amber-600 dark:text-amber-300">
                  <span className="flex-shrink-0 mt-0.5">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Next step */}
        <section className="mb-10" id="next">
          <div className="p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              📋 Next Step: Set Up WhatsApp Message Content
            </h3>
            <p className="text-sm leading-relaxed mb-3 text-blue-700 dark:text-blue-200">
              After connecting your WhatsApp account, configure your message templates and content in the WhatsApp Content Setup section to start sending messages through your campaigns.
            </p>
            <Link href="/docs/channel-setup/whatsapp-content-setup"
              className="inline-flex items-center gap-1 text-xs font-medium
                text-blue-700 dark:text-blue-300 hover:underline">
              Go to WhatsApp Content Setup →
            </Link>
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
          <Link href="/docs/channel-setup/calling-number-setup"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Calling Setup
          </Link>
          <Link href="/docs/channel-setup/whatsapp-content-setup"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            WhatsApp Content Setup <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",       label: "Overview" },
            { href: "#campaign",       label: "Method 1: During Campaign" },
            { href: "#settings",       label: "Method 2: Team Settings" },
            { href: "#daily-limits",   label: "Daily Sending Limits" },
            { href: "#next",           label: "Next: Content Setup" },
            { href: "#related",        label: "Related Articles" },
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