import Link from "next/link";
import { ChevronRight } from "lucide-react";

const tools = [
  { icon: "✍️", title: "Write with AI", desc: "By choosing 'Write with AI' users can generate AI-based email content from prompts and audience inputs." },
  { icon: "📄", title: "Your Draft", desc: "This will contain the email draft that you have saved in the content section. Always copy your generated content here before creating a step." },
  { icon: "🧰", title: "AI Tool Box", desc: "The AI Tool Box contains tools like fixing grammar, shortening, simplifying, rephrasing, and more to refine your email content." },
  { icon: "📌", title: "Write Subject Line", desc: "Based on keywords or email content, users can generate AI-based subject lines optimized for high open rates." },
];

export default function AIEmailEditingAgentPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-400">Home</Link><span>/</span>
          <Link href="/docs/email-campaign" className="hover:text-blue-400">Email Campaign</Link><span>/</span>
          <span className="text-slate-300">AI Email Editing Agent</span>
        </nav>

        <h1 className="text-3xl font-bold text-white mb-3">AI Email Editing Agent</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Learn to use 360airo&apos;s AI writing tools including content generation, grammar fixes, and subject line creation for better cold emails.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Updated March 2026
        </div>
        <hr className="border-slate-700 mb-10" />

        <section className="mb-10" id="tools">
          <h2 className="text-xl font-semibold text-white mb-6">AI Writing Tools</h2>
          <div className="space-y-4">
            {tools.map((tool) => (
              <div key={tool.title} className="flex items-start gap-5 p-6 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all">
                <div className="w-12 h-12 rounded-xl bg-slate-700 flex items-center justify-center text-2xl flex-shrink-0">{tool.icon}</div>
                <div>
                  <h3 className="text-white font-semibold text-base mb-2">{tool.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{tool.desc}</p>
                </div>
              </div>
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
          <Link href="/docs/email-campaign/ai-email-copywriting-agent" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">← AI Email Copywriting Agent</Link>
          <Link href="/docs/email-campaign/create-share-email-templates" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">Create & Share Email Templates <ChevronRight className="w-4 h-4"/></Link>
        </div>
      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">On this page</p>
        <ul className="space-y-2">
          <li><a href="#tools" className="text-xs text-slate-400 hover:text-blue-400 block py-0.5">AI Writing Tools</a></li>
        </ul>
      </aside>
    </div>
  );
}
