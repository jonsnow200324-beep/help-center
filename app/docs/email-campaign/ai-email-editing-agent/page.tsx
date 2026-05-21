import Link from "next/link";
import { ChevronRight } from "lucide-react";

const tools = [
  { icon: "✍️", title: "Write with AI",      desc: "By choosing 'Write with AI' users can generate AI-based email content from prompts and audience inputs." },
  { icon: "📄", title: "Your Draft",          desc: "This will contain the email draft that you have saved in the content section. Always copy your generated content here before creating a step." },
  { icon: "🧰", title: "AI Tool Box",         desc: "The AI Tool Box contains tools like fixing grammar, shortening, simplifying, rephrasing, and more to refine your email content." },
  { icon: "📌", title: "Write Subject Line",  desc: "Based on keywords or email content, users can generate AI-based subject lines optimized for high open rates." },
];

export default function AIEmailEditingAgentPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-campaign" className="hover:text-blue-500 dark:hover:text-blue-400">Email Campaign</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">AI Email Editing Agent</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          AI Email Editing Agent
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn to use 360airo&apos;s AI writing tools including content generation, grammar fixes, and subject line creation for better cold emails.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>
        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* AI Writing Tools */}
        <section className="mb-10" id="tools">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            AI Writing Tools
          </h2>
          <div className="space-y-4">
            {tools.map((tool) => (
              <div key={tool.title} className="flex items-start gap-5 p-6 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-blue-400/30 dark:hover:border-blue-500/30
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0
                  bg-slate-200 dark:bg-slate-700">
                  {tool.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-base mb-2 text-slate-900 dark:text-white">
                    {tool.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    {tool.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 mb-8 flex items-center justify-between
          border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-500">Did this page help you?</p>
          <div className="flex gap-3">
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-600
              text-slate-600 dark:text-slate-400
              hover:border-green-500 hover:text-green-600 dark:hover:text-green-400">
              👍 Yes
            </button>
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-600
              text-slate-600 dark:text-slate-400
              hover:border-red-500 hover:text-red-600 dark:hover:text-red-400">
              👎 No
            </button>
          </div>
        </div>

        {/* Prev / Next */}
        <div className="flex items-center justify-between">
          <Link href="/docs/email-campaign/ai-email-copywriting-agent"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← AI Email Copywriting Agent
          </Link>
          <Link href="/docs/email-campaign/create-share-email-templates"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Create & Share Email Templates <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      {/* TOC */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          <li>
            <a href="#tools" className="text-xs block py-0.5 transition-colors
              text-slate-500 dark:text-slate-400
              hover:text-blue-600 dark:hover:text-blue-400">
              AI Writing Tools
            </a>
          </li>
        </ul>
      </aside>
    </div>
  );
}