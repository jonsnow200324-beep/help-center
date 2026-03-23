import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function ReceivingRepliesEmailAccountPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-400">Home</Link><span>/</span>
          <Link href="/docs/email-campaign" className="hover:text-blue-400">Email Campaign</Link><span>/</span>
          <span className="text-slate-300">Receiving Replies Email Account</span>
        </nav>

        <h1 className="text-3xl font-bold text-white mb-3">Receiving Replies Email Account</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Learn how to set up separate email accounts for sending and receiving in 360airo. Perfect for SendGrid, Mailgun, and organized workflows.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Updated March 2026
        </div>
        <hr className="border-slate-700 mb-10" />

        <section className="mb-10" id="overview">
          <p className="text-slate-300 leading-relaxed text-base mb-4">
            In most cases when you send emails in a campaign from a particular email account, you also receive emails to the same account. However, 360airo allows you to send emails from one account and receive replies to a different email account.
          </p>
          <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/10">
            <p className="text-amber-200 text-sm leading-relaxed">
              ⚠️ Email service providers like <strong>SendGrid</strong> and <strong>Mailgun</strong> do not support incoming emails. When you send an email from these providers, you need a separate account to receive replies.
            </p>
          </div>
        </section>

        {/* How to set up */}
        <section className="mb-10" id="setup">
          <h2 className="text-xl font-semibold text-white mb-5">How to Set Up a Separate Reply Account</h2>
          <div className="space-y-4">
            {[
              { step: "01", icon: "📡", title: "Go to Campaign → Channel Setup", desc: "Navigate to your campaign and click on Channel Setup (Email) section." },
              { step: "02", icon: "📤", title: "Select 'Send From'", desc: "Click 'Add from existing' and select the email account you want to send from, then click Next." },
              { step: "03", icon: "📥", title: "Add Receiving Replies Account", desc: "Select a different email account from the sending account, or add a new email account specifically for receiving replies." },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-6 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all">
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

        {/* Free billing note */}
        <section className="mb-10" id="billing">
          <h2 className="text-xl font-semibold text-white mb-4">Do I Need to Pay for an Additional Account?</h2>
          <div className="p-5 rounded-xl border border-green-500/30 bg-green-500/10">
            <p className="text-green-200 text-sm leading-relaxed">
              ✅ <strong>No!</strong> You are not billed for reply-to email accounts. You can connect <strong>unlimited emails for free</strong> in 360airo for receiving replies.
            </p>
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
          <Link href="/docs/email-campaign/integrate-sender-email" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">← Integrate Sender Email</Link>
          <Link href="/docs/email-campaign/insert-html-based-templates" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">Insert HTML Based Templates <ChevronRight className="w-4 h-4"/></Link>
        </div>
      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">On this page</p>
        <ul className="space-y-2">
          {[{ href: "#overview", label: "Overview" }, { href: "#setup", label: "Setup Guide" }, { href: "#billing", label: "Billing Info" }].map(item => (
            <li key={item.href}><a href={item.href} className="text-xs text-slate-400 hover:text-blue-400 block py-0.5">{item.label}</a></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
