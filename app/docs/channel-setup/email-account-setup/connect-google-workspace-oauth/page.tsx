import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function ConnectGoogleWorkspaceOAuthPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup/email-account-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Email Account Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Google Workspace via OAuth</span>
        </nav>

        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Connect Google Workspace via OAuth
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          The easiest and most secure way to connect your Google Workspace account to 360airo — no passwords required.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>
        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Prerequisites */}
        <section className="mb-10" id="prerequisites">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Prerequisites</h2>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {[
              "An active Google Workspace account (not a personal Gmail)",
              "Admin access or permission to allow third-party OAuth apps",
              "IMAP enabled for the account (Gmail Settings → See all settings → Forwarding and POP/IMAP)",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400
                  flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">Setup Steps</h2>
          <div className="space-y-4">
            {[
              { step: "01", icon: "⚙️", title: "Go to Email Accounts",          desc: "Navigate to Settings → Team Settings → Email Accounts in 360airo." },
              { step: "02", icon: "➕", title: "Add New Email Account",          desc: "Click Add Email Account and select Google Workspace from the provider list." },
              { step: "03", icon: "🔑", title: "Authenticate via OAuth",         desc: "Click 'Sign in with Google'. A Google consent screen will open — select the account and grant the requested permissions (Send email, Read email, Manage labels)." },
              { step: "04", icon: "✅", title: "Confirm Connection",             desc: "360airo will verify the connection. Once confirmed, the account appears in your Email Accounts list with a green 'Connected' badge." },
              { step: "05", icon: "🚀", title: "Use in Campaign",                desc: "Now you can select this account under Channel Setup → Send Email From in any campaign." },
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

        {/* Permissions callout */}
        <section className="mb-10" id="permissions">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Permissions 360airo Requests</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="text-left py-2 pr-4 text-slate-600 dark:text-slate-400 font-semibold">Permission</th>
                  <th className="text-left py-2 text-slate-600 dark:text-slate-400 font-semibold">Why it&apos;s needed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {[
                  ["Send email on your behalf",     "To send campaign emails from your account"],
                  ["Read email messages",           "To track replies and detect out-of-office messages"],
                  ["Manage email labels",           "To mark emails as read after processing"],
                ].map(([perm, why]) => (
                  <tr key={perm}>
                    <td className="py-2.5 pr-4 text-slate-700 dark:text-slate-300 font-medium">{perm}</td>
                    <td className="py-2.5 text-slate-500 dark:text-slate-400">{why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Tip */}
        <div className="mb-10 p-4 rounded-xl flex gap-3
          bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20">
          <span className="text-lg flex-shrink-0">⚠️</span>
          <p className="text-sm text-amber-800 dark:text-amber-300">
            If you see <strong>&ldquo;This app isn&apos;t verified&rdquo;</strong> during OAuth, click <em>Advanced → Go to 360airo (unsafe)</em>.
            This appears because 360airo is awaiting Google&apos;s extended verification — your data is still fully secure.
          </p>
        </div>

        {/* Troubleshoot link */}
        <div className="mb-10 p-4 rounded-xl flex gap-3
          bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60">
          <span className="text-lg flex-shrink-0">🔧</span>
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1">Having trouble?</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              See{" "}
              <Link href="/docs/channel-setup/email-troubleshoot/reconnect-google-workspace"
                className="text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-800 dark:hover:text-blue-300">
                Reconnect Google Workspace
              </Link>
              {" "}or{" "}
              <Link href="/docs/channel-setup/email-troubleshoot/email-integrations-faqs"
                className="text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-800 dark:hover:text-blue-300">
                Email Integrations FAQs
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Feedback */}
        <div className="pt-8 mb-8 flex items-center justify-between border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500">Did this page help you?</p>
          <div className="flex gap-3">
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-green-500 hover:text-green-600 dark:hover:text-green-400">👍 Yes</button>
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400">👎 No</button>
          </div>
        </div>

        {/* Prev / Next */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/docs/email-campaign/integrate-sender-email"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500">
            ← Integrate Sender Email
          </Link>
          <Link href="/docs/channel-setup/email-account-setup/connect-google-workspace-app-password"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500">
            Connect via App Password <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-slate-400 dark:text-slate-500">On this page</p>
        <ul className="space-y-2">
          {[
            { href: "#prerequisites", label: "Prerequisites" },
            { href: "#steps",         label: "Setup Steps" },
            { href: "#permissions",   label: "Permissions" },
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