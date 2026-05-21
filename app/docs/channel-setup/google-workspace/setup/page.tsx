import Link from "next/link";
import { ChevronRight } from "lucide-react";

const guides = [
  {
    icon: "🔑",
    title: "Connect Google Workspace via OAuth",
    desc: "The recommended and most secure method. Authenticate using Google's OAuth flow — no password stored. Requires Google Admin to approve 360airo as a trusted app.",
    href: "/docs/channel-setup/email-account-setup/connect-google-workspace-oauth",
    badge: "Recommended",
    badgeColor: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  },
  {
    icon: "🔐",
    title: "Connect Google Workspace with App-Specific Password",
    desc: "Use a Google-generated 16-digit app password to connect via SMTP/IMAP. Useful when OAuth is restricted by your Google Workspace admin.",
    href: "/docs/channel-setup/email-account-setup/connect-google-workspace-app-password",
    badge: "Alternative",
    badgeColor: "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300",
  },
  {
    icon: "🔄",
    title: "Reconnect Google Workspace with App-Specific Password",
    desc: "If your app password has expired or your Google account was recently updated, follow this guide to regenerate and reconnect your account.",
    href: "/docs/channel-setup/email-account-setup/reconnect-google-workspace-app-password",
    badge: null,
    badgeColor: "",
  },
  {
    icon: "🛡️",
    title: "Setting Up SPF, DKIM & DMARC in Google Workspace",
    desc: "Configure email authentication records for your Google Workspace domain to maximize deliverability and prevent your emails from landing in spam.",
    href: "/docs/channel-setup/email-account-setup/spf-dkim-dmarc-google-workspace",
    badge: "Deliverability",
    badgeColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
  },
];

const relatedLinks = [
  {
    label: "Exchange Setup",
    href: "/docs/channel-setup/email-account-setup/exchange",
  },
  {
    label: "LinkedIn Account Setup",
    href: "/docs/channel-setup/linkedin-account-setup",
  },
  {
    label: "Email Account Setup",
    href: "/docs/channel-setup/email-account-setup",
  },
];

export default function GoogleWorkspacePage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Channel Setup</Link>
          <span>/</span>
          <Link href="/docs/channel-setup/email-account-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Email Account Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Google Workspace</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Google Workspace
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to connect your Google Workspace account to 360airo for cold email campaigns.
          Setup guides for OAuth, App Password, and email authentication included.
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
            In this section, you will find everything you need to connect your Google Workspace account
            with 360airo — from initial authentication to deliverability configuration. Choose the guide
            that fits your setup below.
          </p>
        </section>

        {/* Guides */}
        <section className="mb-10" id="guides">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Setup Guides
          </h2>
          <div className="space-y-4">
            {guides.map((g) => (
              <Link
                key={g.title}
                href={g.href}
                className="group flex items-start gap-5 p-5 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0
                  bg-slate-200 dark:bg-slate-700">
                  {g.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-semibold text-sm transition-colors
                      text-slate-900 dark:text-white
                      group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {g.title}
                    </h3>
                    {g.badge && (
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${g.badgeColor}`}>
                        {g.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {g.desc}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-blue-600 dark:group-hover:text-blue-400" />
              </Link>
            ))}
          </div>
        </section>

        {/* Which method to choose */}
        <section className="mb-10" id="which-method">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            OAuth vs App-Specific Password
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700
                  bg-slate-100 dark:bg-slate-800">
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Feature</th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">OAuth</th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">App Password</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Security",         oauth: "✅ Token-based, no password stored",     app: "⚠️ Password-based" },
                  { feature: "Setup Complexity", oauth: "Requires Google Admin approval",          app: "Self-service, no admin needed" },
                  { feature: "2FA Required",     oauth: "❌ Not required",                         app: "✅ Must enable 2-Step Verification" },
                  { feature: "Recommended For",  oauth: "Organizations with Google Admin access",  app: "Personal or restricted Workspace accounts" },
                  { feature: "Token Expiry",     oauth: "Auto-refreshes via Google",               app: "Regenerate if account password changes" },
                ].map((row, i) => (
                  <tr
                    key={row.feature}
                    className={`border-b border-slate-200 dark:border-slate-700/50
                      ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : ""}`}>
                    <td className="px-4 py-3 text-xs font-semibold text-slate-700 dark:text-slate-300">{row.feature}</td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400">{row.oauth}</td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400">{row.app}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Deliverability tip */}
        <section className="mb-10" id="deliverability">
          <div className="p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              📬 Maximize Deliverability with SPF, DKIM &amp; DMARC
            </h3>
            <p className="text-sm leading-relaxed mb-3 text-blue-700 dark:text-blue-200">
              After connecting your Google Workspace account, make sure your sending domain is properly
              authenticated. Setting up SPF, DKIM, and DMARC in Google Workspace significantly reduces
              the chance of your emails landing in spam.
            </p>
            <Link
              href="/docs/channel-setup/email-account-setup/spf-dkim-dmarc-google-workspace"
              className="inline-flex items-center gap-1 text-xs font-medium
                text-blue-700 dark:text-blue-300 hover:underline">
              Set up SPF, DKIM &amp; DMARC for Google Workspace →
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
            href="/docs/channel-setup/email-account-setup/exchange"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Exchange Setup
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
            { href: "#overview",      label: "Overview" },
            { href: "#guides",        label: "Setup Guides" },
            { href: "#which-method",  label: "OAuth vs App Password" },
            { href: "#deliverability", label: "SPF, DKIM & DMARC" },
            { href: "#related",       label: "Related Articles" },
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