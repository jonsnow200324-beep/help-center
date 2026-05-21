import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function ConnectMicrosoft365Page() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup/email-account-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Email Account Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Connect Microsoft 365</span>
        </nav>

        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Connect Microsoft 365 (Office 365)
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Connect your Microsoft 365 / Outlook account to 360airo to send cold email campaigns using your business email.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>
        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        <section className="mb-10" id="prerequisites">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Prerequisites</h2>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {[
              "A Microsoft 365 Business or Enterprise account",
              "SMTP AUTH must be enabled for your account by your M365 Admin",
              "Modern Authentication (OAuth) or App Password configured",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">Setup Steps</h2>
          <div className="space-y-4">
            {[
              { step: "01", icon: "⚙️", title: "Navigate to Email Accounts",       desc: "Go to Settings → Team Settings → Email Accounts in 360airo." },
              { step: "02", icon: "➕", title: "Add New Email Account",             desc: "Click Add Email Account and choose Microsoft 365 / Outlook." },
              { step: "03", icon: "🔑", title: "Sign in with Microsoft",            desc: "Click 'Sign in with Microsoft'. Approve the OAuth consent screen that lists the required permissions." },
              { step: "04", icon: "✅", title: "Verify Connection",                 desc: "360airo sends a test connection request. Once verified, the account shows as Connected." },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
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

        {/* Admin note */}
        <div className="mb-10 p-4 rounded-xl flex gap-3
          bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20">
          <span className="text-lg flex-shrink-0">🛡️</span>
          <div>
            <p className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-1">Admin consent required?</p>
            <p className="text-xs text-blue-700 dark:text-blue-400">
              If your M365 admin has restricted third-party OAuth, they must grant admin consent at{" "}
              <code className="bg-blue-100 dark:bg-blue-500/20 px-1 rounded text-xs">portal.azure.com</code>.
              See the{" "}
              <Link href="/docs/channel-setup/email-troubleshoot/microsoft-consent-approval"
                className="underline underline-offset-2 hover:text-blue-900 dark:hover:text-blue-200">
                Microsoft Consent Approval guide
              </Link>.
            </p>
          </div>
        </div>

        {/* Common issues */}
        <section className="mb-10" id="issues">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Common Issues</h2>
          <div className="space-y-3">
            {[
              {
                title: '550 5.4.1 Error',
                desc: 'This usually means SMTP AUTH is disabled for your account.',
                link: { label: 'See fix →', href: '/docs/channel-setup/email-troubleshoot/microsoft-550-error' },
              },
              {
                title: 'Bad Outbound Sender',
                desc: 'Your account may be flagged. Follow the resolution steps.',
                link: { label: 'See fix →', href: '/docs/channel-setup/email-troubleshoot/microsoft-365-bad-outbound-senders' },
              },
              {
                title: 'Consent Error',
                desc: 'Admin has not approved the 360airo application in Azure AD.',
                link: { label: 'See fix →', href: '/docs/channel-setup/email-troubleshoot/microsoft-consent-approval' },
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start justify-between gap-4 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-0.5">{item.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
                <Link href={item.link.href}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap flex-shrink-0">
                  {item.link.label}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 mb-8 flex items-center justify-between border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500">Did this page help you?</p>
          <div className="flex gap-3">
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-green-500 hover:text-green-600 dark:hover:text-green-400">👍 Yes</button>
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400">👎 No</button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/docs/email-campaign/integrate-sender-email"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500">
            ← Integrate Sender Email
          </Link>
          <Link href="/docs/channel-setup/email-account-setup/smtp-imap"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500">
            SMTP-IMAP Setup <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-slate-400 dark:text-slate-500">On this page</p>
        <ul className="space-y-2">
          {[
            { href: "#prerequisites", label: "Prerequisites" },
            { href: "#steps",         label: "Setup Steps" },
            { href: "#issues",        label: "Common Issues" },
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