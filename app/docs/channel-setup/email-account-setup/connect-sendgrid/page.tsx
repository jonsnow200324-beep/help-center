import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function ConnectSendGridPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup/email-account-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Email Account Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Connect SendGrid</span>
        </nav>

        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">Connect SendGrid</h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Use a SendGrid API key to send high-volume cold email campaigns directly through 360airo.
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
            Step 1 — Get Your SendGrid API Key
          </h2>
          <div className="space-y-4">
            {[
              { step: "01", icon: "🌐", title: "Log in to SendGrid",   desc: "Go to app.sendgrid.com and log in to your account." },
              { step: "02", icon: "⚙️", title: "Open API Keys",        desc: "Navigate to Settings → API Keys from the left sidebar." },
              { step: "03", icon: "➕", title: "Create API Key",       desc: "Click Create API Key → give it a name → set permission to Full Access (or at minimum: Mail Send)." },
              { step: "04", icon: "📋", title: "Copy the Key",         desc: "Copy the API key immediately — SendGrid will only show it once." },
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
              { step: "02", icon: "🔌", title: "Select SendGrid",              desc: "Choose SendGrid from the provider list." },
              { step: "03", icon: "🔑", title: "Paste API Key",                desc: "Paste the API key you copied from SendGrid and enter the From Name and From Email address." },
              { step: "04", icon: "✅", title: "Save & Verify",               desc: "Click Save. 360airo will send a test email to verify the connection. Check your inbox." },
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
          bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20">
          <span className="text-lg flex-shrink-0">⚠️</span>
          <p className="text-sm text-amber-800 dark:text-amber-300">
            Your sending domain must be <strong>verified in SendGrid</strong> (Sender Authentication) before emails will deliver.
            Unverified domains will result in bounces or spam filtering.
          </p>
        </div>

        <section className="mb-10" id="domain-setup">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Domain Authentication in SendGrid</h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
            Go to <strong>Settings → Sender Authentication → Authenticate Your Domain</strong> in SendGrid, then add the provided DNS records (CNAME) to your domain registrar.
          </p>
          <Link href="/docs/channel-setup/email-troubleshoot/setup-new-domain-sendgrid"
            className="inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:underline">
            Full domain setup guide <ChevronRight className="w-4 h-4" />
          </Link>
        </section>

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
          <Link href="/docs/channel-setup/email-account-setup/connect-mailgun"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500">
            Connect Mailgun <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-slate-400 dark:text-slate-500">On this page</p>
        <ul className="space-y-2">
          {[
            { href: "#get-api-key",    label: "Get API Key" },
            { href: "#connect-360airo", label: "Connect in 360airo" },
            { href: "#domain-setup",   label: "Domain Authentication" },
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