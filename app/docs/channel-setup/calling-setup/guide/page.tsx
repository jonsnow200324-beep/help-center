import Link from "next/link";
import { ChevronRight } from "lucide-react";

const methods = [
  {
    icon: "⚙️",
    title: "Via Team Settings",
    badge: "Recommended",
    badgeColor: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
    desc: "Add and manage all your calling numbers centrally from Settings → Team Settings → Call Accounts. Numbers added here are available across all campaigns.",
    steps: [
      "Navigate to Settings → Team Settings from the left sidebar.",
      "Click on Call Accounts from the settings menu.",
      "Click Add Call Account.",
      "Enter your calling number details and save.",
    ],
  },
  {
    icon: "🚀",
    title: "During Campaign Creation",
    badge: "Inline",
    badgeColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    desc: "Add a calling number on the fly while building your campaign sequence without leaving the campaign creation flow.",
    steps: [
      "Open or create a multichannel campaign.",
      "Add a Call step to your sequence.",
      "In the Channel Setup section of the call step, click Add a Number.",
      "Enter your calling number details and save.",
    ],
  },
];

const callingSteps = [
  {
    step: "01",
    icon: "📞",
    title: "Create a Calling Step in Your Campaign",
    desc: "Inside the campaign sequence builder, click Add Step and select Call as the step type. Position it between email or LinkedIn steps in your outreach sequence.",
  },
  {
    step: "02",
    icon: "🔢",
    title: "Add a Number in the Channel Setup Section",
    desc: "In the Call step configuration, go to the Channel Setup section. Click Add a Number and enter your calling number — or select an existing one already added in Team Settings.",
  },
  {
    step: "03",
    icon: "📝",
    title: "Add Call Script & Notes",
    desc: "Write a call script or talking points for the prospect. These are shown to your team member placing the call via the 360airo PowerCaller interface.",
  },
  {
    step: "04",
    icon: "▶️",
    title: "Launch & Make Calls via PowerCaller",
    desc: "Activate your campaign. When a prospect reaches the call step, 360airo queues them for calling. Your team can place calls directly from the PowerCaller dialer in 360airo.",
  },
];

const relatedLinks = [
  {
    label: "LinkedIn Semi-Automation",
    href: "/docs/channel-setup/linkedin-account-setup/linkedin-semi-automation",
  },
  {
    label: "Email Account Setup",
    href: "/docs/channel-setup/email-account-setup",
  },
];

export default function CallingSetupPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Channel Setup</Link>
          <span>/</span>
          <Link href="/docs/channel-setup/calling-number-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Calling Number Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Calling Setup</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Calling Setup
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Configure calling numbers for the 360airo PowerCaller. Add call accounts through settings
          or during campaign creation for multichannel outreach.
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
          <div className="p-4 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              📞 Users need to set up their calling number to place calls via 360airo PowerCaller. You
              can add calling numbers in two ways — centrally through Team Settings, or inline while
              building a campaign sequence.
            </p>
          </div>
        </section>

        {/* Two Methods */}
        <section className="mb-10" id="methods">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Two Ways to Add a Calling Number
          </h2>
          <div className="space-y-5">
            {methods.map((m) => (
              <div key={m.title} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                {/* Header */}
                <div className="flex items-center gap-3 px-5 py-4
                  border-b border-slate-200 dark:border-slate-700
                  bg-slate-100 dark:bg-slate-800">
                  <span className="text-xl">{m.icon}</span>
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{m.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${m.badgeColor}`}>
                    {m.badge}
                  </span>
                </div>
                {/* Body */}
                <div className="p-5 bg-slate-50 dark:bg-slate-800/40">
                  <p className="text-xs leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
                    {m.desc}
                  </p>
                  <div className="space-y-2">
                    {m.steps.map((step, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5
                          bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                          {i + 1}
                        </span>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Campaign calling steps */}
        <section className="mb-10" id="campaign-steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Adding a Number from a Campaign Sequence
          </h2>
          <div className="space-y-4">
            {callingSteps.map((s) => (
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
        </section>

        {/* PowerCaller note */}
        <section className="mb-10" id="powercaller">
          <div className="p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              ⚡ About 360airo PowerCaller
            </h3>
            <p className="text-sm leading-relaxed mb-3 text-blue-700 dark:text-blue-200">
              PowerCaller is the built-in calling interface in 360airo. When a prospect reaches a
              call step in your campaign, your team can place the call directly from the 360airo
              dashboard — with the prospect's details, call script, and campaign context all visible
              on one screen.
            </p>
            <Link
              href="/docs/channel-setup/calling-number-setup/making-calls"
              className="inline-flex items-center gap-1 text-xs font-medium
                text-blue-700 dark:text-blue-300 hover:underline">
              Learn how to make calls through 360airo →
            </Link>
          </div>
        </section>

        {/* Tips */}
        <section className="mb-10" id="tips">
          <div className="p-5 rounded-xl
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⚠️ Before You Start Calling
            </h3>
            <ul className="space-y-1.5">
              {[
                "Make sure your calling number is verified and active before adding it to a campaign.",
                "Check local calling compliance regulations — ensure you have consent or legal basis to call prospects in their region.",
                "Add a call script to each call step so team members are prepared before dialing.",
                "Use call disposition tags after each call to track outcomes and update prospect status automatically.",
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
            href="/docs/channel-setup/linkedin-account-setup/linkedin-semi-automation"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← LinkedIn Co-Pilot
          </Link>
          <Link
            href="/docs/channel-setup/calling-number-setup/making-calls"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Making Calls Through 360airo <ChevronRight className="w-4 h-4" />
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
            { href: "#methods",        label: "Two Ways to Add" },
            { href: "#campaign-steps", label: "Add from Campaign" },
            { href: "#powercaller",    label: "PowerCaller" },
            { href: "#tips",           label: "Before You Start" },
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