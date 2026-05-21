import Link from "next/link";
import { ChevronRight } from "lucide-react";

const channels = [
  {
    icon: "📧",
    title: "Email",
    desc: "Connect Gmail, Outlook, SendGrid, Mailgun, or any SMTP provider to send and receive emails directly from your campaigns.",
    href: "/docs/channel-setup/email-account-setup",
  },
  {
    icon: "💼",
    title: "LinkedIn",
    desc: "Connect your LinkedIn account via the 360airo Chrome extension to automate profile visits, connection requests, messages, and InMails.",
    href: "/docs/channel-setup/linkedin-setup",
  },
  {
    icon: "📞",
    title: "Phone / Call",
    desc: "Add phone numbers for manual call tasks. Schedule call steps in your drip workflow and log call outcomes directly in the task manager.",
    href: "/docs/channel-setup/call-setup",
  },
  {
    icon: "💚",
    title: "WhatsApp",
    desc: "Connect WhatsApp to send manual messages as part of your multichannel outreach sequence via the task manager.",
    href: "/docs/channel-setup/whatsapp-setup",
  },
];

const relatedLinks = [
  { label: "Bulk Actions for Prospects in 360airo", href: "/docs/bulk-actions-for-prospects" },
  { label: "Email Account Setup",                   href: "/docs/channel-setup/email-account-setup" },
];

export default function ChannelSetupPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Channel Setup</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Channel Setup
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Step-by-step guide to setting up outreach channels in 360airo. Connect email, LinkedIn, phone &amp; WhatsApp for effective multichannel outreach.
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
            360airo allows you to connect and configure multiple outreach methods like email, LinkedIn, phone, and WhatsApp. This helps you create effective multichannel campaigns that reach prospects through their preferred communication channels for better response rates.
          </p>
        </section>

        {/* Channels */}
        <section className="mb-10" id="channels">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Available Channels
          </h2>
          <div className="space-y-4">
            {channels.map((ch) => (
              <Link key={ch.title} href={ch.href}
                className="group flex items-start gap-5 p-5 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0
                  bg-slate-200 dark:bg-slate-700">
                  {ch.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm mb-1 transition-colors
                    text-slate-900 dark:text-white
                    group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {ch.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {ch.desc}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-blue-600 dark:group-hover:text-blue-400" />
              </Link>
            ))}
          </div>
        </section>

        {/* Why Multichannel */}
        <section className="mb-10" id="why-multichannel">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Why Use Multiple Channels?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: "📈", title: "Higher Reply Rates",    desc: "Prospects respond better when reached on the channels they prefer." },
              { icon: "🔄", title: "Smarter Follow-Ups",   desc: "Switch channels automatically based on prospect actions like email opens or bounces." },
              { icon: "🎯", title: "Better Coverage",       desc: "No single channel reaches everyone — multichannel fills the gaps." },
            ].map((item) => (
              <div key={item.title} className="p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <div className="text-2xl mb-2">{item.icon}</div>
                <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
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
          <Link href="/docs/multichannel/multichannel-drip-campaigns"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Multichannel Drip Campaigns
          </Link>
          <Link href="/docs/channel-setup/email-account-setup"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Email Account Setup <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",          label: "Overview" },
            { href: "#channels",          label: "Available Channels" },
            { href: "#why-multichannel",  label: "Why Multichannel?" },
            { href: "#related",           label: "Related Articles" },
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