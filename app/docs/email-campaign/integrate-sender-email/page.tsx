import Link from "next/link";
import { ChevronRight } from "lucide-react";

const providers = [
  { label: "Google Workspace", href: "/docs/gmail" },
  { label: "Office 365", href: "/docs/outlook" },
  { label: "SendGrid", href: "/docs/sendgrid" },
  { label: "Mailgun", href: "/docs/mailgun" },
  { label: "SMTP-IMAP", href: "/docs/smtp-imap" },
];

export default function IntegrateSenderEmailPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-400">Home</Link><span>/</span>
          <Link href="/docs/email-campaign" className="hover:text-blue-400">Email Campaign</Link><span>/</span>
          <span className="text-slate-300">Integrate Sender Email</span>
        </nav>

        <h1 className="text-3xl font-bold text-white mb-3">Integrate Sender Email</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Learn how to add email accounts to 360airo for cold email campaigns. Connect emails during campaign creation or through settings.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Updated March 2026
        </div>
        <hr className="border-slate-700 mb-10" />

        <section className="mb-4" id="overview">
          <p className="text-slate-300 text-base leading-relaxed">
            One of the basic steps to get started with your cold email campaigns in 360airo is to connect your account with an email address. You can do this from multiple places.
          </p>
        </section>

        {/* Method A */}
        <section className="mb-10" id="in-campaign">
          <h2 className="text-xl font-semibold text-white mb-6">A. Add Email in a Campaign</h2>
          <div className="space-y-4">
            {[
              { step: "01", icon: "🚀", title: "Create a New Campaign", desc: "Click on Create a New Campaign from the Campaigns section." },
              { step: "02", icon: "⚙️", title: "Go to Channel Setup", desc: "Click on Channel Setup → Send Email From → Add a new email account." },
              { step: "03", icon: "📧", title: "Select Email Account", desc: "Select an email account you wish to integrate. For receiving replies to a different account, click on 'Receive Replies to' and add a new email account." },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-5 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:bg-slate-800 transition-all">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-xl">{s.icon}</div>
                  <span className="text-xs text-slate-600 font-mono font-bold">{s.step}</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">{s.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Method B */}
        <section className="mb-10" id="from-settings">
          <h2 className="text-xl font-semibold text-white mb-6">B. Add Email from Settings</h2>
          <div className="space-y-4">
            {[
              { step: "01", icon: "⚙️", title: "Click on Team Settings", desc: "Navigate to Settings → Team Settings from the sidebar." },
              { step: "02", icon: "➕", title: "Click Add Email Account", desc: "Click on the Add Email Account button." },
              { step: "03", icon: "🔌", title: "Select Email Service Provider", desc: "Select the Email Service Provider you want to send or receive emails from." },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-5 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:bg-slate-800 transition-all">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-xl">{s.icon}</div>
                  <span className="text-xs text-slate-600 font-mono font-bold">{s.step}</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">{s.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Supported providers */}
        <section className="mb-10" id="providers">
          <h2 className="text-xl font-semibold text-white mb-5">Supported Email Providers</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {providers.map((p) => (
              <Link key={p.label} href={p.href} className="group flex items-center justify-between p-4 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all">
                <span className="text-slate-300 text-sm font-medium group-hover:text-blue-400 transition-colors">{p.label}</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-blue-400 transition-colors" />
              </Link>
            ))}
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 border-t border-slate-700 flex items-center justify-between mb-8">
          <p className="text-slate-500 text-sm">Did this page help you?</p>
          <div className="flex gap-3">
            <button className="px-4 py-1.5 rounded-lg border border-slate-600 text-slate-400 hover:border-green-500 hover:text-green-400 text-sm transition-all">👍 Yes</button>
            <button className="px-4 py-1.5 rounded-lg border border-slate-600 text-slate-400 hover:border-red-500 hover:text-red-400 text-sm transition-all">👎 No</button>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <Link href="/docs/email-campaign/add-first-email-follow-ups" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">← Add First Email & Follow-Ups</Link>
          <Link href="/docs/email-campaign/receiving-replies-email-account" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">Receiving Replies Email Account <ChevronRight className="w-4 h-4"/></Link>
        </div>
      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">On this page</p>
        <ul className="space-y-2">
          {[{ href: "#overview", label: "Overview" }, { href: "#in-campaign", label: "Add in a Campaign" }, { href: "#from-settings", label: "Add from Settings" }, { href: "#providers", label: "Supported Providers" }].map(item => (
            <li key={item.href}><a href={item.href} className="text-xs text-slate-400 hover:text-blue-400 block py-0.5">{item.label}</a></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
