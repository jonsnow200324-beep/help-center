import Link from "next/link";
import { ChevronRight } from "lucide-react";

const createSteps = [
  { step: "01", icon: "🔑", title: "Log In & Navigate to Templates", desc: "Log in to your 360airo account and navigate to the Templates tab from the sidebar." },
  { step: "02", icon: "➕", title: "Click 'Create New Template'", desc: "Click on Create New Template to open the template editor." },
  { step: "03", icon: "✏️", title: "Add Content to Your Template", desc: "Add text, images, and other elements using 360airo's intuitive editor. Use custom fields to personalize your email content." },
  { step: "04", icon: "💾", title: "Save the Template", desc: "Click 'Save Template'. Enter the name of the template in the Label field. If you want to share with your team, check the 'Share with team' option and click Save." },
];

export default function CreateShareEmailTemplatesPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-400">Home</Link><span>/</span>
          <Link href="/docs/email-campaign" className="hover:text-blue-400">Email Campaign</Link><span>/</span>
          <span className="text-slate-300">Create & Share Email Templates</span>
        </nav>

        <h1 className="text-3xl font-bold text-white mb-3">Create & Share Email Templates</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Learn how to create, share, and update email templates in 360airo. Build reusable cold email templates for your outreach campaigns.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Updated March 2026
        </div>
        <hr className="border-slate-700 mb-10" />

        <section className="mb-4" id="overview">
          <p className="text-slate-300 text-base leading-relaxed">
            360airo allows you to create and send personalized emails to your target audience. One of its powerful features is the ability to create and share email templates across your team.
          </p>
        </section>

        {/* Create Template */}
        <section className="mb-10" id="create">
          <h2 className="text-xl font-semibold text-white mb-6">Create a New Template</h2>
          <div className="space-y-4">
            {createSteps.map((s) => (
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

        {/* Share */}
        <section className="mb-10" id="share">
          <h2 className="text-xl font-semibold text-white mb-5">Share Your Template</h2>
          <div className="p-5 rounded-xl border border-slate-700/60 bg-slate-800/40">
            <p className="text-slate-300 text-sm leading-relaxed mb-3">You can share an existing template with your colleagues or team members:</p>
            <ol className="space-y-2">
              {[
                "Click on the Edit Template button next to the name of your template.",
                "Click on the 'Shared with Team' option.",
                "Your template is now shared with your entire team!",
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-400 text-sm">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center flex-shrink-0 font-bold">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Update */}
        <section className="mb-10" id="update">
          <h2 className="text-xl font-semibold text-white mb-5">Updating an Existing Template</h2>
          <div className="p-5 rounded-xl border border-green-500/30 bg-green-500/10">
            <p className="text-green-200 text-sm leading-relaxed">
              💡 Click on the edit button to edit a specific template. After making the changes, you can <strong>update it in all campaigns</strong> by selecting the option <em>&quot;Update all campaign email steps linked with this template&quot;</em>.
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
          <Link href="/docs/email-campaign/ai-email-editing-agent" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">← AI Email Editing Agent</Link>
          <Link href="/docs/email-campaign/add-first-email-follow-ups" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">Add First Email & Follow-Ups <ChevronRight className="w-4 h-4"/></Link>
        </div>
      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">On this page</p>
        <ul className="space-y-2">
          {[{ href: "#overview", label: "Overview" }, { href: "#create", label: "Create a Template" }, { href: "#share", label: "Share Template" }, { href: "#update", label: "Update Template" }].map(item => (
            <li key={item.href}><a href={item.href} className="text-xs text-slate-400 hover:text-blue-400 block py-0.5">{item.label}</a></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
