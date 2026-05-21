import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function ConnectAmazonSESPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup/email-account-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Email Account Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Connect Amazon SES</span>
        </nav>

        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Connect Your Amazon SES with 360airo
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Amazon Simple Email Service (SES) is ideal for high-volume sending. Connect it to 360airo via SMTP credentials.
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
              "An active AWS account with Amazon SES enabled",
              "Your sending domain or email address verified in SES",
              "SES account moved out of sandbox mode (for sending to unverified addresses)",
              "SMTP credentials generated in SES (not your regular AWS credentials)",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-yellow-100 dark:bg-yellow-500/15 text-yellow-600 dark:text-yellow-400 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10" id="get-smtp-credentials">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Step 1 — Get SES SMTP Credentials
          </h2>
          <div className="space-y-4">
            {[
              { step: "01", icon: "☁️", title: "Open SES Console",              desc: "Log in to AWS → search for Amazon SES → open the SES console." },
              { step: "02", icon: "⚙️", title: "Go to SMTP Settings",           desc: "In the left sidebar, click SMTP Settings." },
              { step: "03", icon: "➕", title: "Create SMTP Credentials",       desc: "Click Create SMTP Credentials. AWS will create an IAM user automatically. Download the credentials CSV." },
              { step: "04", icon: "📋", title: "Note SMTP Endpoint",            desc: "Note your SES SMTP endpoint (e.g. email-smtp.us-east-1.amazonaws.com) and Port (587 or 465)." },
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
              { step: "01", icon: "⚙️", title: "Go to Email Accounts",          desc: "Settings → Team Settings → Email Accounts → Add Email Account." },
              { step: "02", icon: "🔌", title: "Select Amazon SES",              desc: "Choose Amazon SES from the provider list." },
              { step: "03", icon: "📝", title: "Enter SMTP Details",             desc: "Fill in SMTP Host (your SES endpoint), Port 587, and use the SMTP Username and Password from the credentials CSV." },
              { step: "04", icon: "✉️", title: "Enter From Details",             desc: "Enter From Name and From Email (must be a verified SES identity)." },
              { step: "05", icon: "✅", title: "Save & Verify",                 desc: "Click Save. 360airo verifies connectivity through SES." },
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
            New SES accounts are in <strong>sandbox mode</strong> — you can only send to verified email addresses.
            Submit a production access request via AWS Support to remove this restriction.
          </p>
        </div>

        <div className="pt-8 mb-8 flex items-center justify-between border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500">Did this page help you?</p>
          <div className="flex gap-3">
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-green-500 hover:text-green-600 dark:hover:text-green-400">👍 Yes</button>
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400">👎 No</button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/docs/channel-setup/email-account-setup/smtp-imap"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500">
            ← SMTP-IMAP Setup
          </Link>
          <Link href="/docs/channel-setup/email-account-setup/exchange"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500">
            Exchange Setup <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-slate-400 dark:text-slate-500">On this page</p>
        <ul className="space-y-2">
          {[
            { href: "#prerequisites",        label: "Prerequisites" },
            { href: "#get-smtp-credentials", label: "Get SMTP Credentials" },
            { href: "#connect-360airo",      label: "Connect in 360airo" },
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