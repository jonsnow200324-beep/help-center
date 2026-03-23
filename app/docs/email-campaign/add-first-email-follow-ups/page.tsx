import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function AddFirstEmailFollowUpsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-400">Home</Link><span>/</span>
          <Link href="/docs/email-campaign" className="hover:text-blue-400">Email Campaign</Link><span>/</span>
          <span className="text-slate-300">Add First Email & Follow-Ups</span>
        </nav>

        <h1 className="text-3xl font-bold text-white mb-3">Add First Email & Follow-Ups</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Learn how to add your first email and set up follow-up sequences in 360airo campaigns. Step-by-step guide for email automation.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Updated March 2026
        </div>
        <hr className="border-slate-700 mb-10" />

        {/* Add first email */}
        <section className="mb-10" id="first-email">
          <h2 className="text-xl font-semibold text-white mb-6">Add Your First Email</h2>
          <div className="space-y-4">
            {[
              { step: "01", icon: "🎯", title: "Choose Campaign Type", desc: "Choose the type of campaign you want to create, then select 'Create campaign manually'." },
              { step: "02", icon: "📋", title: "Navigate to Content Step", desc: "You'll be taken to a 5-step campaign setup. The first step is the Content step, where you can write your opening email." },
              { step: "03", icon: "✨", title: "Personalize Your Email", desc: "Make your email more personal by adding merge tags (like the recipient's name or company), emojis, or personalized images. This helps improve open and reply rates." },
              { step: "04", icon: "💾", title: "Save the Step", desc: "Once you're done, click 'Save Step' to save your first email." },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-6 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-xl">{s.icon}</div>
                  <span className="text-xs text-slate-600 font-mono font-bold">{s.step}</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-2">{s.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Add follow-ups */}
        <section className="mb-10" id="follow-ups">
          <h2 className="text-xl font-semibold text-white mb-6">Add Follow-Ups</h2>
          <div className="space-y-4">
            {[
              { step: "01", icon: "➕", title: "Click 'Add New Step'", desc: "After you've added your first email, click on 'Add new step' to create a follow-up email." },
              { step: "02", icon: "⏱️", title: "Set Days to Wait", desc: "In the 'Days to wait from the previous task' section, enter how many days you want to wait before this follow-up is sent. Then click Next." },
              { step: "03", icon: "🔄", title: "Add Multiple Follow-Ups", desc: "You can add multiple follow-ups, each with its own content and timing. This helps keep your message at the top of your recipient's inbox." },
              { step: "04", icon: "💾", title: "Save Each Step", desc: "Once you're done with each follow-up, click 'Save Step'." },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-6 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-xl">{s.icon}</div>
                  <span className="text-xs text-slate-600 font-mono font-bold">{s.step}</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-2">{s.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Important note */}
        <section className="mb-10" id="note">
          <div className="p-5 rounded-xl border border-blue-500/30 bg-blue-600/10">
            <p className="text-blue-200 text-sm leading-relaxed">
              📘 <strong>Important Note:</strong> If a prospect responds to your 360airo campaign, further follow-ups scheduled for that particular prospect in that campaign will be <strong>automatically stopped</strong>.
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
          <Link href="/docs/email-campaign/create-share-email-templates" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">← Create & Share Email Templates</Link>
          <Link href="/docs/email-campaign/integrate-sender-email" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">Integrate Sender Email <ChevronRight className="w-4 h-4"/></Link>
        </div>
      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">On this page</p>
        <ul className="space-y-2">
          {[{ href: "#first-email", label: "Add Your First Email" }, { href: "#follow-ups", label: "Add Follow-Ups" }, { href: "#note", label: "Important Note" }].map(item => (
            <li key={item.href}><a href={item.href} className="text-xs text-slate-400 hover:text-blue-400 block py-0.5">{item.label}</a></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
