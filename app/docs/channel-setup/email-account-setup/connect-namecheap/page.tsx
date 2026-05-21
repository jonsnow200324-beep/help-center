import Link from "next/link";
import { ChevronRight } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: "⚙️",
    title: "Go to Team Settings",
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
    icon: "🟠",
    title: "Select Namecheap as the Provider",
    desc: "From the list of available Email Service Providers, click on Namecheap to open the Namecheap configuration form.",
  },
  {
    step: "04",
    icon: "📝",
    title: "Fill In Basic Details & Connect",
    desc: "Enter your Namecheap email address and password in the form. Click Test and Continue — 360airo will verify the connection and save your account.",
  },
];

const smtpFallback = [
  { label: "📤 SMTP Host", value: "mail.privateemail.com", sub: "Port: 465 (SSL)" },
  { label: "📥 IMAP Host", value: "mail.privateemail.com", sub: "Port: 993 (SSL)" },
];

const relatedLinks = [
  {
    label: "Connect Rediff Account",
    href: "/docs/channel-setup/email-account-setup/connect-rediff",
  },
  {
    label: "Connect Amazon SES",
    href: "/docs/channel-setup/email-account-setup/connect-amazon-ses",
  },
  {
    label: "SMTP / IMAP Setup",
    href: "/docs/channel-setup/email-account-setup/smtp-imap",
  },
];

export default function ConnectNamecheapPage() {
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
          <span className="text-slate-500 dark:text-slate-400">Connect Namecheap</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Connect Namecheap Account to 360airo
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to connect your Namecheap email account to 360airo for cold email campaigns.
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
              💡 360airo supports Namecheap Private Email as a native email provider. You can connect
              your Namecheap-hosted email account in just a few steps directly from Team Settings —
              no manual SMTP/IMAP configuration needed.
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
              🎉 Your Namecheap email account is now connected to 360airo and ready to use in campaigns.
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
                a: "Verify that you are using the correct full email address (e.g. you@yourdomain.com) and the correct password. Make sure IMAP/SMTP access is enabled in your Namecheap Private Email settings.",
              },
              {
                q: "I don't see Namecheap in the provider list",
                a: "Scroll through the full list of Email Service Providers. If Namecheap is not visible, use the SMTP/IMAP option with Namecheap's Private Email server settings as a fallback.",
              },
              {
                q: "My email is hosted on Namecheap but uses a custom domain",
                a: "This setup is fully supported. Enter your custom domain email address (e.g. you@yourdomain.com) — Namecheap's Private Email servers handle the routing regardless of the domain name.",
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

        {/* SMTP Fallback */}
        <section className="mb-10" id="smtp-fallback">
          <div className="p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
              🔌 Alternative: Connect via SMTP / IMAP
            </h3>
            <p className="text-xs leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
              If the native Namecheap integration doesn't work, connect manually using Namecheap's
              Private Email server settings via the SMTP/IMAP option in 360airo.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {smtpFallback.map((item) => (
                <div key={item.label} className="p-3 rounded-lg
                  border border-slate-200 dark:border-slate-700/60
                  bg-white dark:bg-slate-800">
                  <p className="text-xs font-semibold mb-1 text-slate-700 dark:text-slate-300">{item.label}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{item.value}</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">{item.sub}</p>
                </div>
              ))}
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
            href="/docs/channel-setup/email-account-setup/connect-rediff"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Connect Rediff
          </Link>
          <Link
            href="/docs/channel-setup/email-account-setup/connect-amazon-ses"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Connect Amazon SES <ChevronRight className="w-4 h-4" />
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