import Link from "next/link";
import { ChevronRight } from "lucide-react";

const benefits = [
  { icon: "⏱️", title: "Time-Saving Efficiency",     desc: "Automate the process of crafting personalized emails, freeing up your valuable time." },
  { icon: "🎯", title: "Enhanced Personalization",    desc: "Deliver tailored content that resonates with each recipient, fostering genuine connections." },
  { icon: "✅", title: "Consistency and Accuracy",    desc: "Eliminate errors and ensure professional, polished content in every email." },
  { icon: "📈", title: "Increased Engagement",        desc: "Optimize content for maximum engagement, improving open and response rates." },
  { icon: "📊", title: "Scalability",                 desc: "Scale your outreach efforts without compromising quality or efficiency." },
  { icon: "🔄", title: "Continuous Improvement",      desc: "Leverage recipient interactions and feedback to enhance content over time." },
];

export default function CreatingContentViaAIPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-campaign" className="hover:text-blue-500 dark:hover:text-blue-400">Email Campaign</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Creating Content via AI</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Creating Content via AI
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to use 360airo&apos;s AI-powered content generation to create personalized cold emails that improve open and reply rates.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>
        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="leading-relaxed text-base mb-4 text-slate-700 dark:text-slate-300">
            360airo provides AI-powered recommendations that enhance email deliverability, open rates and reply rates. It&apos;s important to review all AI recommendations before you use them in your communication.
          </p>
          <div className="p-4 rounded-xl
            border border-blue-300 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              🤖 360airo constantly trains AI to provide recommendations that enhance email deliverability and engagement.
            </p>
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-10" id="benefits">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Benefits of AI-Generated Content
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((b) => (
              <div key={b.title} className="flex items-start gap-4 p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-blue-400/30 dark:hover:border-blue-500/30
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0
                  bg-slate-200 dark:bg-slate-700">
                  {b.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{b.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Learn More */}
        <section className="mb-10" id="learn-more">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Learn About
          </h2>
          <div className="space-y-3">
            {[
              { label: "Getting Started with AI Content Creation", href: "/docs/email-campaign/ai-email-copywriting-agent" },
              { label: "AI Email Copywriting Agent",               href: "/docs/email-campaign/ai-email-copywriting-agent" },
              { label: "AI Email Editing Agent",                   href: "/docs/email-campaign/ai-email-editing-agent" },
            ].map((link) => (
              <Link key={link.label} href={link.href}
                className="group flex items-center justify-between p-4 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800">
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-blue-600 dark:group-hover:text-blue-400" />
              </Link>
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
          <Link href="/docs/email-campaign/smart-email-ai-agent"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Smart Email AI Agent
          </Link>
          <Link href="/docs/email-campaign/ai-email-copywriting-agent"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            AI Email Copywriting Agent <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",    label: "Overview" },
            { href: "#benefits",    label: "Benefits" },
            { href: "#learn-more",  label: "Learn More" },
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