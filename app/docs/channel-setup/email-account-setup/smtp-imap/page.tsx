import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function SmtpImapPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup/email-account-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Email Account Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">SMTP-IMAP</span>
        </nav>

        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">SMTP-IMAP Setup</h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Connect any email provider to 360airo using custom SMTP (outgoing) and IMAP (incoming) credentials — works with Zoho, Namecheap, GoDaddy, Hostinger, and more.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>
        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Credentials reference table */}
        <section className="mb-10" id="credentials">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">What You&apos;ll Need</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="text-left py-2 pr-6 text-slate-600 dark:text-slate-400 font-semibold">Field</th>
                  <th className="text-left py-2 text-slate-600 dark:text-slate-400 font-semibold">Example / Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {[
                  ["SMTP Host",     "smtp.zoho.com / mail.yourdomain.com"],
                  ["SMTP Port",     "587 (TLS) or 465 (SSL)"],
                  ["IMAP Host",     "imap.zoho.com / mail.yourdomain.com"],
                  ["IMAP Port",     "993 (SSL) or 143 (TLS)"],
                  ["Email Address", "you@yourdomain.com"],
                  ["Password",      "Your email password or app-specific password"],
                ].map(([field, example]) => (
                  <tr key={field}>
                    <td className="py-2.5 pr-6 font-medium">{field}</td>
                    <td className="py-2.5 text-slate-500 dark:text-slate-400 font-mono text-xs">{example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">Setup Steps</h2>
          <div className="space-y-4">
            {[
              { step: "01", icon: "⚙️", title: "Go to Email Accounts",             desc: "Settings → Team Settings → Email Accounts → Add Email Account." },
              { step: "02", icon: "🔌", title: "Select SMTP-IMAP",                 desc: "Choose SMTP-IMAP from the provider list." },
              { step: "03", icon: "📝", title: "Enter SMTP Details",               desc: "Fill in SMTP Host, Port, and select TLS or SSL. Enter your email address and password." },
              { step: "04", icon: "📥", title: "Enter IMAP Details",               desc: "Fill in IMAP Host, Port, and security type. This allows 360airo to track replies." },
              { step: "05", icon: "✅", title: "Test & Save",                      desc: "Click Test Connection. 360airo will verify both SMTP and IMAP. If successful, click Save." },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl bg-slate-200 dark:bg-slate-700">{s.icon}</div>
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">{s.step}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{s.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Common providers */}
        <section className="mb-10" id="common-providers">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Common Provider Settings</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="text-left py-2 pr-4 text-slate-600 dark:text-slate-400 font-semibold">Provider</th>
                  <th className="text-left py-2 pr-4 text-slate-600 dark:text-slate-400 font-semibold">SMTP Host</th>
                  <th className="text-left py-2 pr-4 text-slate-600 dark:text-slate-400 font-semibold">SMTP Port</th>
                  <th className="text-left py-2 text-slate-600 dark:text-slate-400 font-semibold">IMAP Host</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300 text-xs font-mono">
                {[
                  ["Zoho Mail",   "smtp.zoho.com",      "587", "imap.zoho.com"],
                  ["Namecheap",  "mail.privateemail.com", "587", "mail.privateemail.com"],
                  ["GoDaddy",    "smtpout.secureserver.net", "465", "imap.secureserver.net"],
                  ["Hostinger",  "smtp.hostinger.com",  "587", "imap.hostinger.com"],
                  ["Bluehost",   "mail.yourdomain.com", "465", "mail.yourdomain.com"],
                ].map(([provider, smtpHost, smtpPort, imapHost]) => (
                  <tr key={provider}>
                    <td className="py-2.5 pr-4 font-sans font-medium text-sm text-slate-800 dark:text-slate-200">{provider}</td>
                    <td className="py-2.5 pr-4">{smtpHost}</td>
                    <td className="py-2.5 pr-4">{smtpPort}</td>
                    <td className="py-2.5">{imapHost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mb-10 p-4 rounded-xl flex gap-3
          bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20">
          <span className="text-lg flex-shrink-0">⚠️</span>
          <p className="text-sm text-amber-800 dark:text-amber-300">
            If your provider requires an <strong>app-specific password</strong> (common with Google, Yahoo, and others with 2FA enabled),
            generate one from your email provider&apos;s security settings and use that instead of your regular password.
          </p>
        </div>

        {/* Bulk upload link */}
        <div className="mb-10 p-4 rounded-xl flex items-center justify-between
          bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60">
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-0.5">Setting up many accounts?</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Use CSV bulk upload to connect multiple SMTP/IMAP accounts at once.</p>
          </div>
          <Link href="/docs/channel-setup/email-account-setup/configure-smtp-imap-bulk"
            className="flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap flex-shrink-0 ml-4">
            Bulk Upload Guide <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="pt-8 mb-8 flex items-center justify-between border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500">Did this page help you?</p>
          <div className="flex gap-3">
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-green-500 hover:text-green-600 dark:hover:text-green-400">👍 Yes</button>
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400">👎 No</button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/docs/channel-setup/email-account-setup/connect-mailgun"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500">
            ← Connect Mailgun
          </Link>
          <Link href="/docs/channel-setup/email-account-setup/connect-amazon-ses"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500">
            Connect Amazon SES <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-slate-400 dark:text-slate-500">On this page</p>
        <ul className="space-y-2">
          {[
            { href: "#credentials",       label: "What You'll Need" },
            { href: "#steps",             label: "Setup Steps" },
            { href: "#common-providers",  label: "Common Providers" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-xs block py-0.5 transition-colors text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">{item.label}</a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}