import Link from "next/link";
import { ChevronRight } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: "⚙️",
    title: "Open Team Settings",
    desc: "Navigate to Settings → Team Settings from the left sidebar in your 360airo dashboard.",
  },
  {
    step: "02",
    icon: "📧",
    title: "Go to Email Accounts → Add Email Account",
    desc: "Inside Team Settings, go to the Email Accounts section and click on the Add Email Account button.",
  },
  {
    step: "03",
    icon: "🔴",
    title: "Select Rediff as the Provider",
    desc: "From the list of available Email Service Providers, click on Rediff to open the Rediff configuration form.",
  },
  {
    step: "04",
    icon: "📝",
    title: "Fill In Basic Details & Connect",
    desc: "Enter your Rediff email address and password in the form. Click Test and Continue — 360airo will verify the connection and save your account.",
  },
];

const relatedLinks = [
  {
    label: "Connect Mailgun",
    href: "/docs/channel-setup/email-account-setup/connect-mailgun",
  },
  {
    label: "SMTP / IMAP Setup",
    href: "/docs/channel-setup/email-account-setup/smtp-imap",
  },
  {
    label: "Email Account Setup",
    href: "/docs/channel-setup/email-account-setup",
  },
];

export default function ConnectRediffPage() {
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
          <span className="text-slate-500 dark:text-slate-400">Connect Rediff</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Connect Rediff Account to 360airo
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to connect your Rediff email account to 360airo for cold email campaigns.
          Step-by-step setup guide with configuration instructions.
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
              💡 360airo supports Rediff as a native email provider. You can connect your Rediff
              account in just a few steps directly from Team Settings — no manual SMTP/IMAP
              configuration needed.
            </p>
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
              🎉 Your Rediff account is now connected to 360airo and ready to use in campaigns.
            </p>
          </div>
        </section>

        {/* Troubleshooting */}
        <section className="mb-10" id="troubleshooting">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Troubleshooting
          </h2>
          <div className="space-y-3">
            {[
              {
                q: "The test connection is failing",
                a: "Double-check your Rediff email address and password. Make sure you're using your full Rediff email (e.g. yourname@rediffmail.com) and that your account password is correct.",
              },
              {
                q: "My Rediff account uses 2-step verification",
                a: "If your Rediff account has extra security enabled, you may need to generate an app-specific password from your Rediff account settings to use in place of your regular password.",
              },
              {
                q: "I don't see Rediff in the provider list",
                a: "Scroll through the full list of Email Service Providers. If Rediff is not visible, use the SMTP/IMAP option instead with Rediff's manual server settings.",
              },
            ].map((item) => (
              <div key={item.q} className="p-5 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
                  ❓ {item.q}
                </h3>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SMTP fallback note */}
        <section className="mb-10" id="smtp-fallback">
          <div className="p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
              🔌 Alternative: Connect via SMTP / IMAP
            </h3>
            <p className="text-xs leading-relaxed mb-3 text-slate-500 dark:text-slate-400">
              If the native Rediff integration doesn't work for your account setup, you can connect
              manually using Rediff's SMTP and IMAP server settings via the SMTP/IMAP option in 360airo.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="p-3 rounded-lg
                border border-slate-200 dark:border-slate-700/60
                bg-white dark:bg-slate-800">
                <p className="text-xs font-semibold mb-1 text-slate-700 dark:text-slate-300">📤 SMTP</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">smtp.rediffmail.com</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Port: 465 (SSL)</p>
              </div>
              <div className="p-3 rounded-lg
                border border-slate-200 dark:border-slate-700/60
                bg-white dark:bg-slate-800">
                <p className="text-xs font-semibold mb-1 text-slate-700 dark:text-slate-300">📥 IMAP</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">imap.rediffmail.com</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Port: 993 (SSL)</p>
              </div>
            </div>
            <Link
              href="/docs/channel-setup/email-account-setup/smtp-imap"
              className="inline-flex items-center gap-1 text-xs font-medium
                text-blue-600 dark:text-blue-400 hover:underline">
              View SMTP / IMAP setup guide →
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
            href="/docs/channel-setup/email-account-setup/connect-mailgun"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Connect Mailgun
          </Link>
          <Link
            href="/docs/channel-setup/email-account-setup/connect-namecheap"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Connect Namecheap <ChevronRight className="w-4 h-4" />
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
            { href: "#steps",           label: "Step-by-Step Setup" },
            { href: "#troubleshooting", label: "Troubleshooting" },
            { href: "#smtp-fallback",   label: "SMTP / IMAP Fallback" },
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