import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function ConnectMailgunPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup/email-account-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Email Account Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Connect Mailgun</span>
        </nav>

        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">Connect Mailgun</h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Connect your Mailgun sending domain to 360airo using an API key for reliable email delivery.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>
        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        <section className="mb-10" id="get-api-key">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Step 1 — Get Your Mailgun API Key
          </h2>
          <div className="space-y-4">
            {[
              { step: "01", icon: "🌐", title: "Log in to Mailgun",      desc: "Go to app.mailgun.com and sign in." },
              { step: "02", icon: "⚙️", title: "Open API Security",      desc: "Navigate to Settings → API Keys from the top-right profile menu." },
              { step: "03", icon: "➕", title: "Create a New Key",       desc: "Click Add new key, give it a name, and select Mail Send as the scope. Click Create." },
              { step: "04", icon: "📋", title: "Copy the API Key",       desc: "Copy the key — it is only shown once. Also note your Mailgun domain (e.g. mg.yourdomain.com)." },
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

        <section className="mb-10" id="connect-360airo">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Step 2 — Connect in 360airo
          </h2>
          <div className="space-y-4">
            {[
              { step: "01", icon: "⚙️", title: "Go to Email Accounts",        desc: "Settings → Team Settings → Email Accounts → Add Email Account." },
              { step: "02", icon: "🔌", title: "Select Mailgun",               desc: "Choose Mailgun from the provider list." },
              { step: "03", icon: "🔑", title: "Enter Credentials",            desc: "Paste the API key, enter your Mailgun domain, From Name, and From Email." },
              { step: "04", icon: "🌍", title: "Select Region",                desc: "Choose US or EU depending on where your Mailgun account is hosted." },
              { step: "05", icon: "✅", title: "Save & Verify",               desc: "Click Save. 360airo sends a verification email through Mailgun to confirm the setup." },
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

        <div className="mb-10 p-4 rounded-xl flex gap-3
          bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20">
          <span className="text-lg flex-shrink-0">💡</span>
          <div>
            <p className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-1">Mailgun sandbox domain?</p>
            <p className="text-xs text-blue-700 dark:text-blue-400">
              Sandbox domains only deliver to verified recipients. Add and verify a custom sending domain in Mailgun for production use.
              See the{" "}
              <Link href="/docs/channel-setup/email-troubleshoot/setup-mailgun"
                className="underline underline-offset-2 hover:text-blue-900 dark:hover:text-blue-200">
                Setup Mailgun guide
              </Link>.
            </p>
          </div>
        </div>

        <div className="pt-8 mb-8 flex items-center justify-between border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500">Did this page help you?</p>
          <div className="flex gap-3">
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-green-500 hover:text-green-600 dark:hover:text-green-400">👍 Yes</button>
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400">👎 No</button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/docs/channel-setup/email-account-setup/connect-sendgrid"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500">
            ← Connect SendGrid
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
            { href: "#get-api-key",     label: "Get API Key" },
            { href: "#connect-360airo", label: "Connect in 360airo" },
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