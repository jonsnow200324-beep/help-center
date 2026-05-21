import Link from "next/link";
import { ChevronRight } from "lucide-react";

const providers = [
  {
    icon: "🔵",
    title: "Google Workspace",
    desc: "Connect via OAuth (recommended) or App Password. Best for Gmail-based sending with high deliverability.",
    href: "/docs/channel-setup/connect-google-workspace-oauth",
  },
  {
    icon: "🟦",
    title: "Office 365 / Outlook",
    desc: "Connect via OAuth or SMTP. Ideal for Microsoft-hosted business email accounts.",
    href: "/docs/channel-setup/connect-office-365",
  },
  {
    icon: "📤",
    title: "SendGrid",
    desc: "Connect via API key. Best for high-volume sending — requires a separate reply-to email account.",
    href: "/docs/channel-setup/connect-sendgrid",
  },
  {
    icon: "📬",
    title: "Mailgun",
    desc: "Connect via API key. Similar to SendGrid — does not support inbound email, so a reply account is required.",
    href: "/docs/channel-setup/connect-mailgun",
  },
  {
    icon: "🔌",
    title: "SMTP / IMAP",
    desc: "Connect any custom email provider using SMTP (sending) and IMAP (receiving) credentials.",
    href: "/docs/channel-setup/connect-smtp-imap",
  },
];

const bestPractices = [
  { icon: "🔁", title: "Use Inbox Rotation",         desc: "Add multiple email accounts and rotate sending across them to reduce spam risks and scale outreach." },
  { icon: "🌡️", title: "Warm Up New Inboxes",        desc: "Enable email warmup before sending campaigns from a new account to build sender reputation gradually." },
  { icon: "🔐", title: "Authenticate Your Domain",   desc: "Set up SPF, DKIM, and DMARC DNS records on your domain to improve deliverability and avoid spam folders." },
  { icon: "📉", title: "Respect Daily Limits",       desc: "Stay within recommended sending limits per inbox (50–100/day for new accounts) to protect your domain health." },
  { icon: "📥", title: "Set a Reply-To Account",     desc: "For providers like SendGrid and Mailgun that don't support inbound email, always configure a separate reply-to account." },
];

const relatedLinks = [
  { label: "Channel Setup",                        href: "/docs/channel-setup" },
  { label: "Connect Google Workspace via OAuth",   href: "/docs/channel-setup/connect-google-workspace-oauth" },
];

export default function EmailAccountSetupPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Channel Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Email Account Setup</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Email Account Setup
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to set up and connect email accounts in 360airo for cold email campaigns with proper configuration, limits, and deliverability settings.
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
            Email account setup in 360airo allows you to connect your email inboxes for sending cold email campaigns. This enables you to send personalized outreach at scale while maintaining deliverability through proper inbox configuration and rotation across multiple accounts.
          </p>
        </section>

        {/* Supported Providers */}
        <section className="mb-10" id="providers">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Supported Email Providers
          </h2>
          <div className="space-y-4">
            {providers.map((p) => (
              <Link key={p.title} href={p.href}
                className="group flex items-start gap-5 p-5 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0
                  bg-slate-200 dark:bg-slate-700">
                  {p.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm mb-1 transition-colors
                    text-slate-900 dark:text-white
                    group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {p.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {p.desc}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-blue-600 dark:group-hover:text-blue-400" />
              </Link>
            ))}
          </div>
        </section>

        {/* Where to Add */}
        <section className="mb-10" id="where-to-add">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Where to Add an Email Account
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl
              border border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-3
                bg-slate-200 dark:bg-slate-700">🚀</div>
              <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
                During Campaign Creation
              </h3>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Go to Campaign → Channel Setup → Send Email From → Add a new email account. You can add the account inline without leaving the campaign setup flow.
              </p>
            </div>
            <div className="p-5 rounded-xl
              border border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-3
                bg-slate-200 dark:bg-slate-700">⚙️</div>
              <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
                From Settings
              </h3>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Navigate to Settings → Team Settings → Add Email Account. All connected accounts are available for use across any campaign.
              </p>
            </div>
          </div>
        </section>

        {/* Deliverability Best Practices */}
        <section className="mb-10" id="best-practices">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Deliverability Best Practices
          </h2>
          <div className="space-y-3">
            {bestPractices.map((item) => (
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

        {/* Info Note */}
        <section className="mb-10" id="note">
          <div className="p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              💡 <strong>Tip:</strong> You can connect <strong>unlimited email accounts</strong> in 360airo. Use inbox rotation across multiple accounts to safely scale your campaign sending volume without risking a single domain's reputation.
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
          <Link href="/docs/channel-setup"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Channel Setup
          </Link>
          <Link href="/docs/channel-setup/connect-google-workspace-oauth"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Connect Google Workspace via OAuth <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",        label: "Overview" },
            { href: "#providers",       label: "Supported Providers" },
            { href: "#where-to-add",    label: "Where to Add" },
            { href: "#best-practices",  label: "Best Practices" },
            { href: "#note",            label: "Pro Tip" },
            { href: "#related",         label: "Related Articles" },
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