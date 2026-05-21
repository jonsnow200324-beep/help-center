import Link from "next/link";
import { ChevronRight } from "lucide-react";

const emailCampaignPages = [
  { icon: "🤖", label: "Email Sequence AI Agent",         href: "/docs/email-campaign/email-sequence-ai-agent",         desc: "Auto-generate full email sequences using AI." },
  { icon: "✨", label: "Smart Email AI Agent",            href: "/docs/email-campaign/smart-email-ai-agent",            desc: "Let AI optimize and improve your emails." },
  { icon: "📝", label: "Creating Content via AI",         href: "/docs/email-campaign/creating-content-via-ai",         desc: "Generate personalized email content with AI." },
  { icon: "✍️", label: "AI Email Copywriting Agent",      href: "/docs/email-campaign/ai-email-copywriting-agent",      desc: "Write high-converting cold email copy using AI." },
  { icon: "🖊️", label: "AI Email Editing Agent",          href: "/docs/email-campaign/ai-email-editing-agent",          desc: "Edit and refine your email drafts with AI." },
  { icon: "📋", label: "Create & Share Email Templates",  href: "/docs/email-campaign/create-share-email-templates",    desc: "Build reusable templates and share with your team." },
  { icon: "📧", label: "Add First Email & Follow-Ups",    href: "/docs/email-campaign/add-first-email-follow-ups",      desc: "Set up your email sequence steps and follow-ups." },
  { icon: "🔗", label: "Integrate Sender Email",          href: "/docs/email-campaign/integrate-sender-email",          desc: "Connect your sending email accounts to 360airo." },
  { icon: "📥", label: "Receiving Replies Email Account", href: "/docs/email-campaign/receiving-replies-email-account", desc: "Configure which account receives prospect replies." },
  { icon: "🌐", label: "Insert HTML Based Templates",     href: "/docs/email-campaign/insert-html-based-templates",     desc: "Use custom HTML email templates in your campaigns." },
];

export default function EmailCampaignPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Email Campaign</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Email Campaign
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to create, configure, and launch high-performing cold email campaigns using 360airo&apos;s AI-powered tools, templates, and sender integrations.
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
          <p className="leading-relaxed text-base text-slate-700 dark:text-slate-300">
            The Email Campaign section in 360airo walks you through everything needed to run successful cold email outreach — from writing AI-powered content and building sequences to integrating sender accounts and managing templates.
          </p>
        </section>

        {/* Pages Grid */}
        <section className="mb-10" id="pages">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            In This Section
          </h2>
          <div className="space-y-3">
            {emailCampaignPages.map((page, i) => (
              <Link
                key={page.href}
                href={page.href}
                className="group flex items-center gap-4 p-5 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-xs font-mono font-bold w-5 flex-shrink-0
                  text-slate-400 dark:text-slate-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0
                  bg-slate-200 dark:bg-slate-700">
                  {page.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm mb-0.5 transition-colors
                    text-slate-900 dark:text-white
                    group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {page.label}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {page.desc}
                  </p>
                </div>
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
          <Link href="/docs/app-section/settings"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Settings
          </Link>
          <Link href="/docs/email-campaign/email-sequence-ai-agent"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Email Sequence AI Agent <ChevronRight className="w-4 h-4" />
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
            <a href="#overview" className="text-xs block py-0.5 transition-colors
              text-slate-500 dark:text-slate-400
              hover:text-blue-600 dark:hover:text-blue-400">
              Overview
            </a>
          </li>
          <li>
            <a href="#pages" className="text-xs block py-0.5 font-medium transition-colors
              text-slate-700 dark:text-slate-300
              hover:text-blue-600 dark:hover:text-blue-400">
              In This Section
            </a>
          </li>
          {emailCampaignPages.map((page) => (
            <li key={page.href} className="pl-3">
              <a href={page.href} className="text-xs flex items-center gap-1.5 py-0.5 transition-colors
                text-slate-500 dark:text-slate-500
                hover:text-blue-600 dark:hover:text-blue-400">
                <span>{page.icon}</span>
                <span className="truncate">{page.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}