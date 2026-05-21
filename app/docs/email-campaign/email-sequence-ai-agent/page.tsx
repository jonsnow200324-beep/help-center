import Link from "next/link";
import { ChevronRight } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: "🚀",
    title: "Start a New Campaign",
    items: [
      "Go to the Campaigns section and click 'Create Campaign'",
      "Choose AI-assisted setup when prompted",
    ],
  },
  {
    step: "02",
    icon: "📝",
    title: "Fill in the AI Prompt Form",
    items: [
      "Define who you help (e.g., sales teams)",
      "Select your target segment (e.g., B2B agencies)",
      "Explain the purpose (e.g., to book more meetings)",
      "Mention why you're reaching out (e.g., their company is hiring)",
      "Choose the job title, language, tone, and number of follow-ups",
      "Click 'Create Campaign Sequence'",
    ],
  },
  {
    step: "03",
    icon: "👁️",
    title: "Review AI-Generated Campaign",
    items: [
      "Subject lines — multiple options for email headers",
      "Personalized opening messages — tailored first emails",
      "Follow-up steps — complete sequence of follow-up emails",
      "You can add variants and edit text before launching",
    ],
  },
];

const tips = [
  "Be specific in your inputs for better results",
  "Choose a conversational tone for more replies",
  "Always review and tweak AI-generated emails before sending",
];

export default function EmailSequenceAIAgentPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-campaign" className="hover:text-blue-500 dark:hover:text-blue-400">Email Campaign</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Email Sequence AI Agent</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Email Sequence AI Agent
        </h1>
        <p className="text-base leading-relaxed mb-6 text-slate-600 dark:text-slate-400">
          Learn how to use 360airo&apos;s AI-assisted campaign setup to auto-generate complete cold email sequences and save hours on content creation.
        </p>
        <div className="flex items-center gap-2 text-xs mb-6 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>

        {/* Plan availability */}
        <div className="flex items-start gap-3 p-4 rounded-xl mb-8
          border border-blue-300 dark:border-blue-500/30
          bg-blue-50 dark:bg-blue-600/10">
          <span className="text-xl flex-shrink-0">💎</span>
          <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
            <strong>Plan Availability:</strong> Email Sequence AI Agent is available on Email Outreach Plus or above plans.
          </p>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            How Does Email Sequence AI Agent Work?
          </h2>
          <p className="leading-relaxed text-base text-slate-700 dark:text-slate-300">
            AI-assisted campaign setup uses 360airo&apos;s AI to auto-generate a complete email outreach campaign sequence tailored to your input. It saves you hours by suggesting messaging, follow-ups, and tone — all optimized for engagement in your cold email campaigns.
          </p>
        </section>

        {/* Steps */}
        <section className="mb-10" id="setup">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Setting Up Your AI-Generated Campaign
          </h2>
          <div className="space-y-5">
            {steps.map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-6 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-blue-400/30 dark:hover:border-blue-500/30
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-11 h-11 rounded-lg flex items-center justify-center text-xl
                    bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                    {s.step}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-base mb-3 text-slate-900 dark:text-white">
                    {s.title}
                  </h3>
                  <ul className="space-y-1.5">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-green-500 dark:text-green-400"
                          fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* What AI Creates */}
        <section className="mb-10" id="what-ai-creates">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            What the AI Creates for You
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: "📌", title: "Subject Lines",                 desc: "Multiple options for email headers." },
              { icon: "✉️", title: "Personalized Opening Messages", desc: "Tailored first emails for each prospect." },
              { icon: "🔄", title: "Follow-Up Steps",               desc: "Complete sequence of follow-up emails." },
              { icon: "✏️", title: "Editable Content",              desc: "All generated content can be fully customized." },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tips */}
        <section className="mb-10" id="tips">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Tips for Best Results
          </h2>
          <div className="p-5 rounded-xl space-y-2
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            {tips.map((tip) => (
              <div key={tip} className="flex items-start gap-2 text-sm text-amber-700 dark:text-amber-200">
                <span className="flex-shrink-0">💡</span>
                {tip}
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
          <Link href="/docs/email-campaign"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Email Campaign
          </Link>
          <Link href="/docs/email-campaign/smart-email-ai-agent"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Smart Email AI Agent <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",         label: "How it Works" },
            { href: "#setup",            label: "Setting Up" },
            { href: "#what-ai-creates",  label: "What AI Creates" },
            { href: "#tips",             label: "Tips for Best Results" },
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