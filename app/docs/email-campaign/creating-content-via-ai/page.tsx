import Link from "next/link";
import { ChevronRight } from "lucide-react";

const benefits = [
  { icon: "⏱️", title: "Time-Saving Efficiency", desc: "Automate the process of crafting personalized emails, freeing up your valuable time." },
  { icon: "🎯", title: "Enhanced Personalization", desc: "Deliver tailored content that resonates with each recipient, fostering genuine connections." },
  { icon: "✅", title: "Consistency and Accuracy", desc: "Eliminate errors and ensure professional, polished content in every email." },
  { icon: "📈", title: "Increased Engagement", desc: "Optimize content for maximum engagement, improving open and response rates." },
  { icon: "📊", title: "Scalability", desc: "Scale your outreach efforts without compromising quality or efficiency." },
  { icon: "🔄", title: "Continuous Improvement", desc: "Leverage recipient interactions and feedback to enhance content over time." },
];

export default function CreatingContentViaAIPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-400">Home</Link><span>/</span>
          <Link href="/docs/email-campaign" className="hover:text-blue-400">Email Campaign</Link><span>/</span>
          <span className="text-slate-300">Creating Content via AI</span>
        </nav>

        <h1 className="text-3xl font-bold text-white mb-3">Creating Content via AI</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Learn how to use 360airo&apos;s AI-powered content generation to create personalized cold emails that improve open and reply rates.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Updated March 2026
        </div>

        <hr className="border-slate-700 mb-10" />

        {/* Intro */}
        <section className="mb-10" id="overview">
          <p className="text-slate-300 leading-relaxed text-base mb-4">
            360airo provides AI-powered recommendations that enhance email deliverability, open rates and reply rates. It&apos;s important to review all AI recommendations before you use them in your communication.
          </p>
          <div className="p-4 rounded-xl border border-blue-500/30 bg-blue-600/10">
            <p className="text-blue-200 text-sm leading-relaxed">
              🤖 360airo constantly trains AI to provide recommendations that enhance email deliverability and engagement.
            </p>
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-10" id="benefits">
          <h2 className="text-xl font-semibold text-white mb-6">Benefits of AI-Generated Content</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((b) => (
              <div key={b.title} className="flex items-start gap-4 p-5 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all">
                <div className="w-11 h-11 rounded-xl bg-slate-700 flex items-center justify-center text-2xl flex-shrink-0">{b.icon}</div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">{b.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Learn About */}
        <section className="mb-10" id="learn-more">
          <h2 className="text-xl font-semibold text-white mb-5">Learn About</h2>
          <div className="space-y-3">
            {[
              { label: "Getting Started with AI Content Creation", href: "/docs/email-campaign/ai-email-copywriting-agent" },
              { label: "AI Email Copywriting Agent", href: "/docs/email-campaign/ai-email-copywriting-agent" },
              { label: "AI Email Editing Agent", href: "/docs/email-campaign/ai-email-editing-agent" },
            ].map((link) => (
              <Link key={link.label} href={link.href} className="group flex items-center justify-between p-4 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all">
                <span className="text-slate-300 text-sm font-medium group-hover:text-blue-400 transition-colors">{link.label}</span>
                <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-blue-400 transition-colors" />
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
          <Link href="/docs/email-campaign/smart-email-ai-agent" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">← Smart Email AI Agent</Link>
          <Link href="/docs/email-campaign/ai-email-copywriting-agent" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">AI Email Copywriting Agent <ChevronRight className="w-4 h-4"/></Link>
        </div>
      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">On this page</p>
        <ul className="space-y-2">
          {[{ href: "#overview", label: "Overview" }, { href: "#benefits", label: "Benefits" }, { href: "#learn-more", label: "Learn More" }].map(item => (
            <li key={item.href}><a href={item.href} className="text-xs text-slate-400 hover:text-blue-400 block py-0.5">{item.label}</a></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
