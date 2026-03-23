import Link from "next/link";
import { ChevronRight } from "lucide-react";

const steps = [
  { step: "01", icon: "🔑", title: "Go to Campaign's Content Section", desc: "Log in to your 360airo account and go to the Campaign's Content section." },
  { step: "02", icon: "🖥️", title: "Click 'Source Code' Icon", desc: "In the email editor, click on the 'Source code' icon to open the Source Code window." },
  { step: "03", icon: "📋", title: "Paste Your HTML Code", desc: "Copy the HTML code from your preferred HTML editor and paste it into the HTML editor section within 360airo. Click Save." },
  { step: "04", icon: "👁️", title: "Preview and Create Step", desc: "Preview your email to ensure it displays correctly, then click 'Create Step' to confirm and save your HTML-based email content as your email step." },
];

export default function InsertHTMLBasedTemplatesPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-400">Home</Link><span>/</span>
          <Link href="/docs/email-campaign" className="hover:text-blue-400">Email Campaign</Link><span>/</span>
          <span className="text-slate-300">Insert HTML Based Templates</span>
        </nav>

        <h1 className="text-3xl font-bold text-white mb-3">Insert HTML Based Templates</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Learn how to add custom HTML email content to 360airo campaigns. Step-by-step guide for using HTML code in cold email templates.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Updated March 2026
        </div>
        <hr className="border-slate-700 mb-10" />

        <section className="mb-4" id="overview">
          <p className="text-slate-300 text-base leading-relaxed">
            Follow these steps to insert HTML-based email content in 360airo campaigns and create engaging, custom-designed emails.
          </p>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold text-white mb-6">Step-by-Step Guide</h2>
          <div className="space-y-4">
            {steps.map((s) => (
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

        {/* Pro tip */}
        <section className="mb-10" id="tip">
          <div className="p-5 rounded-xl border border-green-500/30 bg-green-500/10">
            <p className="text-green-200 text-sm leading-relaxed">
              ✅ By following these steps, you can easily insert your own custom HTML-based email content in 360airo to create engaging, branded email campaigns.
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
          <Link href="/docs/email-campaign/receiving-replies-email-account" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">← Receiving Replies Email Account</Link>
          <Link href="/docs/multichannel" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">Multichannel Drip <ChevronRight className="w-4 h-4"/></Link>
        </div>
      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">On this page</p>
        <ul className="space-y-2">
          {[{ href: "#overview", label: "Overview" }, { href: "#steps", label: "Step-by-Step Guide" }, { href: "#tip", label: "Pro Tip" }].map(item => (
            <li key={item.href}><a href={item.href} className="text-xs text-slate-400 hover:text-blue-400 block py-0.5">{item.label}</a></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
