import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const learnAboutLinks = [
  {
    icon: "🔕",
    label: "Unsubscribe Link / Text",
    desc: "Add compliant unsubscribe options to your outgoing campaign emails.",
    href: "/docs/campaign-setup/unsubscribe-link",
  },
  {
    icon: "👁️",
    label: "Track Opens / Clicks",
    desc: "Enable open and click tracking to monitor prospect engagement.",
    href: "/docs/campaign-setup/track-opens-clicks",
  },
  {
    icon: "📝",
    label: "Content Settings",
    desc: "Configure email content options including signatures, plain text, and HTML.",
    href: "/docs/campaign-setup/content-settings",
  },
];

const settingCategories = [
  {
    icon: "🎯",
    title: "Personalization",
    desc: "Use dynamic variables like first name, company, and custom fields to tailor every email to the individual recipient — improving engagement and reply rates.",
  },
  {
    icon: "📊",
    title: "Performance Optimization",
    desc: "Configure sending schedules, volume limits, inbox rotation, and follow-up sequences to maximize deliverability and campaign performance.",
  },
  {
    icon: "🛡️",
    title: "Deliverability & Compliance",
    desc: "Set up unsubscribe links, do-not-contact lists, and sending windows to stay compliant with email regulations and protect your sender reputation.",
  },
  {
    icon: "📈",
    title: "Tracking & Analytics",
    desc: "Enable open and click tracking to measure campaign effectiveness, identify interested prospects, and refine your outreach strategy.",
  },
];

const relatedLinks = [
  {
    label: "Track Opens / Clicks",
    href: "/docs/campaign-setup/track-opens-clicks",
  },
];

const tocItems = [
  { href: "#overview",        label: "Overview" },
  { href: "#categories",      label: "What Settings Cover" },
  { href: "#learn-about",     label: "Learn About" },
  { href: "#getting-started", label: "New to This?" },
  { href: "#support",         label: "Contact Support" },
  { href: "#related",         label: "Related Articles" },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function CampaignSettingsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaign-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Campaign Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Campaign Settings</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Campaign Settings
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn about campaign settings in 360airo for cold email campaigns. Configure options to
          personalize emails and maximize performance.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Campaign settings in 360airo refer to the various options and configurations available
            when creating and managing your cold email campaigns. These settings are designed to
            help you <strong>personalize your emails</strong> and{" "}
            <strong>maximize campaign performance</strong> for better reach, engagement, and reply
            rates.
          </p>
        </section>

        {/* What campaign settings cover */}
        <section className="mb-10" id="categories">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            What Campaign Settings Cover
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {settingCategories.map((cat) => (
              <div
                key={cat.title}
                className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              >
                <span className="text-2xl flex-shrink-0">{cat.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {cat.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {cat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Learn About */}
        <section className="mb-10" id="learn-about">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Learn About
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Explore each campaign setting in detail through the guides below:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {learnAboutLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group flex items-start gap-4 p-4 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-2xl flex-shrink-0">{link.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm mb-1 transition-colors text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {link.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {link.desc}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 flex-shrink-0 mt-0.5 transition-colors text-slate-400 dark:text-slate-600 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
              </Link>
            ))}
          </div>
        </section>

        {/* Getting Started tip */}
        <section className="mb-10" id="getting-started">
          <div className="p-5 rounded-xl border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-600/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              💡 New to Campaign Settings?
            </h3>
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              Start with <strong>Track Opens / Clicks</strong> and{" "}
              <strong>Unsubscribe Link</strong> — these two settings have the biggest immediate
              impact on campaign performance and compliance. Once your first campaign is live,
              revisit <strong>Content Settings</strong> to fine-tune how your emails are
              structured and delivered.
            </p>
          </div>
        </section>

        {/* Support */}
        <section className="mb-10" id="support">
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
              🙋 Need Help Configuring a Campaign?
            </h3>
            <p className="text-sm leading-relaxed mb-3 text-slate-500 dark:text-slate-400">
              If you need help setting up or optimizing your campaign settings in 360airo, our
              support team is available to assist.
            </p>
            <a
              href="mailto:support@360airo.com"
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              Contact 360airo Support →
            </a>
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
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors text-slate-400 dark:text-slate-600 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
              </Link>
            ))}
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <p className="text-sm text-slate-500">Did this page help you?</p>
          <div className="flex gap-3">
            <button
              type="button"
              className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-green-500 hover:text-green-600 dark:hover:text-green-400"
            >
              👍 Yes
            </button>
            <button
              type="button"
              className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400"
            >
              👎 No
            </button>
          </div>
        </div>

      </article>

      {/* TOC */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {tocItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-3 border-t border-slate-200 dark:border-slate-700">
            <p className="text-xs font-semibold uppercase tracking-widest mb-2 text-slate-400 dark:text-slate-500">
              Sub-Pages
            </p>
          </li>
          {learnAboutLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="flex items-center gap-1.5 text-xs py-0.5 transition-colors text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <span>{link.icon}</span>
                <span>{link.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}