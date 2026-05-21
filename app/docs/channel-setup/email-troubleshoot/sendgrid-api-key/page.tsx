import Link from "next/link";
import { ChevronRight } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: "🔐",
    title: "Log In to Your SendGrid Account",
    desc: "Go to sendgrid.com and sign in to your SendGrid account. Make sure you have admin-level access to generate API keys.",
  },
  {
    step: "02",
    icon: "⚙️",
    title: "Go to Settings → API Keys",
    desc: "From your SendGrid dashboard, click on Settings in the left sidebar and then select API Keys from the submenu.",
  },
  {
    step: "03",
    icon: "➕",
    title: "Click Create API Key",
    desc: "On the API Keys page, click the Create API Key button in the top right corner to begin generating a new key.",
  },
  {
    step: "04",
    icon: "✏️",
    title: "Name Your Key & Configure Permissions",
    desc: "Give your API key a recognizable name (e.g. '360airo Integration'). Choose Full Access or customize permissions — at minimum, enable Mail Send access. Click Create & View when done.",
  },
  {
    step: "05",
    icon: "📋",
    title: "Copy Your API Key",
    desc: "SendGrid will display your API key only once. Copy it immediately and store it somewhere safe. You will not be able to view it again after closing this screen.",
  },
  {
    step: "06",
    icon: "🔗",
    title: "Paste the API Key into 360airo",
    desc: "Go to 360airo → Settings → Team Settings → Email Accounts → Add Email Account → Select SendGrid. Paste your copied API key into the API Key field and click Test and Continue.",
  },
];

const permissions = [
  { permission: "Mail Send",       required: "✅ Required",  note: "Core permission for sending emails" },
  { permission: "Email Activity",  required: "Recommended",  note: "View send, open, click, and bounce events" },
  { permission: "Suppressions",    required: "Recommended",  note: "Manage unsubscribes and bounce lists" },
  { permission: "Template Engine", required: "Optional",     note: "Only needed if using SendGrid templates" },
];

const relatedLinks = [
  {
    label: "Unlimited Email Accounts",
    href: "/docs/channel-setup/email-troubleshoot/unlimited-email-accounts",
  },
  {
    label: "Setup Mailgun",
    href: "/docs/channel-setup/email-troubleshoot/setup-mailgun",
  },
  {
    label: "Connect Amazon SES",
    href: "/docs/channel-setup/email-account-setup/connect-amazon-ses",
  },
];

export default function SendGridAPIKeyPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Channel Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Finding Your SendGrid API Key</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Finding Your SendGrid API Key
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to generate and copy your SendGrid API key to connect your account with 360airo
          for cold email campaigns.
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
              💡 360airo connects to SendGrid via an API key. You will need to generate this key
              from inside your SendGrid account and paste it into 360airo during the email account
              setup. The API key is shown only once by SendGrid — make sure to copy it before
              closing the screen.
            </p>
          </div>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Step-by-Step: Generate Your SendGrid API Key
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
              🎉 Your SendGrid account is now connected to 360airo and ready to send emails in your campaigns.
            </p>
          </div>
        </section>

        {/* API Key shown once warning */}
        <section className="mb-10" id="warning">
          <div className="p-5 rounded-xl
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <h3 className="font-semibold text-sm mb-2 text-red-700 dark:text-red-200">
              🚨 Your API Key Is Shown Only Once
            </h3>
            <p className="text-sm leading-relaxed text-red-700 dark:text-red-200">
              SendGrid displays your API key only at the moment of creation. Once you close or
              navigate away from the screen,{" "}
              <strong>you cannot retrieve it again</strong>. Copy and save your key immediately.
              If you lose it, you will need to delete the key and create a new one.
            </p>
          </div>
        </section>

        {/* Permissions table */}
        <section className="mb-10" id="permissions">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Recommended API Key Permissions
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            When creating a Restricted Access API key, enable at least these permissions for
            360airo to function correctly:
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700
                  bg-slate-100 dark:bg-slate-800">
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Permission</th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Required?</th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Purpose</th>
                </tr>
              </thead>
              <tbody>
                {permissions.map((row, i) => (
                  <tr key={row.permission} className={`border-b border-slate-200 dark:border-slate-700/50
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : ""}`}>
                    <td className="px-4 py-3 text-xs font-semibold text-slate-700 dark:text-slate-300">{row.permission}</td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400">{row.required}</td>
                    <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3 text-slate-400 dark:text-slate-500">
            💡 If unsure, choose <strong>Full Access</strong> during key creation for the simplest setup.
          </p>
        </section>

        {/* Sender verification note */}
        <section className="mb-10" id="sender-verification">
          <div className="p-5 rounded-xl
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⚠️ Verify Your Sender Identity in SendGrid First
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              Before connecting SendGrid to 360airo, make sure your sending domain or email address
              is verified in SendGrid under{" "}
              <strong>Settings → Sender Authentication</strong>. SendGrid will reject sends from
              unverified senders even if the API key is valid.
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
            href="/docs/channel-setup/email-troubleshoot/unlimited-email-accounts"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Unlimited Email Accounts
          </Link>
          <Link
            href="/docs/channel-setup/email-troubleshoot/setup-mailgun"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Setup Mailgun <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",            label: "Overview" },
            { href: "#steps",               label: "Generate API Key" },
            { href: "#warning",             label: "Key Shown Only Once" },
            { href: "#permissions",         label: "API Permissions" },
            { href: "#sender-verification", label: "Sender Verification" },
            { href: "#related",             label: "Related Articles" },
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