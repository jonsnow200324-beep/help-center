import Link from "next/link";
import { ChevronRight } from "lucide-react";

const steps = [
  { step: "01", icon: "✍️", title: "Create AI Based Content",        desc: "Edit the content tab inside your campaign and click on the 'Write with AI' button, then click on 'Generate email from prompt'." },
  { step: "02", icon: "💬", title: "Generate Email From Prompts",     desc: "Enter a prompt like: 'Act like a seasoned sales development rep and write a cold email to sell a SaaS sales outreach tool, highlighting its features in bullet points and mentioning pain points it has circumvented.'" },
  { step: "03", icon: "🎯", title: "Target Audience Inputs",         desc: "Input the audience's job role/position (CEO, Sales Head etc.), department, and industry type. This enables 360airo AI to craft much more focused emails." },
  { step: "04", icon: "⚙️", title: "Email Preference Inputs",        desc: "Personalize AI-generated content with: Email Type, Writing Style, Email Structure, and Merge-tags used in emails." },
  { step: "05", icon: "⚡", title: "Click 'Generate Content'",       desc: "Once content is generated, you can try generating different versions. 360airo also provides an AI toolbox to rephrase, shorten, or reword content." },
  { step: "06", icon: "➕", title: "Add New Command in a Version",   desc: "In a specific version (if something is missing), add additional commands like: 'Convert the benefits in bullet points' or 'Add a personalized ice breaker which speaks about XYZ topic'." },
  { step: "07", icon: "📌", title: "Generate Subject Line",          desc: "After finalizing your content, click 'Generate Subject Line' — 360airo AI is trained to provide subject lines optimized for high open rates." },
];

export default function AIEmailCopywritingAgentPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-campaign" className="hover:text-blue-500 dark:hover:text-blue-400">Email Campaign</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">AI Email Copywriting Agent</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          AI Email Copywriting Agent
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Step-by-step guide to creating AI-generated cold email content in 360airo campaigns with prompts, audience targeting, and optimization.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>
        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-4" id="overview">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            The AI content is generated in the{" "}
            <strong className="text-slate-900 dark:text-white">Content section</strong>{" "}
            inside a campaign. Follow the steps below to create AI-powered email copy for your 360airo campaigns.
          </p>
        </section>

        {/* Important Note */}
        <div className="p-4 rounded-xl mb-10
          border border-amber-300 dark:border-amber-500/30
          bg-amber-50 dark:bg-amber-500/10">
          <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
            👍 <strong>Important:</strong> Users need to &quot;Copy Text&quot; from the version and add it to &quot;Your Draft&quot; before &quot;Creating Step&quot;. The various versions generated will not be available after a step is created, session is closed or refreshed. So always &quot;Create a Step&quot; to save &quot;Your Draft&quot;.
          </p>
        </div>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Step-by-Step Guide
          </h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-6 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-blue-400/30 dark:hover:border-blue-500/30
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl
                    bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                    {s.step}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
                    {s.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {s.desc}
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
          <Link href="/docs/email-campaign/creating-content-via-ai"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Creating Content via AI
          </Link>
          <Link href="/docs/email-campaign/ai-email-editing-agent"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            AI Email Editing Agent <ChevronRight className="w-4 h-4" />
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
          {[
            { href: "#overview", label: "Overview" },
            { href: "#steps",    label: "Step-by-Step Guide" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-xs block py-0.5 transition-colors
                text-slate-500 dark:text-slate-400
                hover:text-blue-600 dark:hover:text-blue-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}