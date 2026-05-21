import Link from "next/link";
import { ChevronRight } from "lucide-react";

const features = [
  { icon: "📧", text: "Send cold emails at scale using multiple inboxes and smart inbox rotation" },
  { icon: "🔁", text: "Reach prospects through Email, LinkedIn, Phone Calls, and WhatsApp — all in one sequence" },
  { icon: "🌐", text: "Buy fully authenticated domains and email accounts ready for outreach" },
  { icon: "🔥", text: "Warm up your inboxes and domains automatically to protect your sender reputation" },
  { icon: "🤖", text: "Write personalized AI-powered email content that feels human and converts" },
  { icon: "⚙️", text: "Build and manage multi-step sequences with advanced scheduling and logic" },
  { icon: "📊", text: "Track email performance in real-time — opens, clicks, replies, and meetings booked" },
  { icon: "🔍", text: "Find leads directly inside the platform using the built-in LeadFinder tool" },
  { icon: "👥", text: "Collaborate with team members, assign prospects, and track individual performance" },
  { icon: "🔗", text: "Integrate with CRMs, lead gen tools, and automation platforms like HubSpot, Salesforce, Zapier" },
];

const whoIsItFor = [
  { icon: "🚀", title: "Solo Founders",  description: "Launch outreach campaigns without a big team. 360airo automates the heavy lifting." },
  { icon: "🧑‍💼", title: "SDR Teams",    description: "Scale outbound with multi-inbox sending, inbox rotation, and real-time analytics." },
  { icon: "🏢", title: "Agencies",       description: "Manage multiple client workspaces, white-label campaigns, and team permissions." },
  { icon: "🎯", title: "Recruiters",     description: "Reach top talent via personalized outreach sequences across email and LinkedIn." },
];

export default function AboutPage() {
  return (
    <div className="flex">

      {/* ── Article ── */}
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-8
          text-slate-500 dark:text-slate-500">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Quick Start</span>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">About 360airo</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          About 360airo
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Find answers, guides, and best practices for using 360airo. Explore our
          help center to set up, run, and optimize your outreach campaigns.
        </p>

        {/* Updated */}
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is 360airo */}
        <section className="mb-10" id="what-is-360airo">
          <p className="leading-relaxed text-base mb-4 text-slate-700 dark:text-slate-300">
            <a
              href="https://360airo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
            >
              360airo
            </a>{" "}
            is a sales engagement platform built for cold email outreach. It helps
            businesses of all sizes automate personalized email campaigns, improve
            email deliverability, and book more meetings at scale.
          </p>
          <p className="leading-relaxed text-base text-slate-700 dark:text-slate-300">
            Whether you&apos;re an individual founder, an SDR team, an agency, or a
            recruiter — 360airo offers all the tools you need to run high-performing
            outbound campaigns from start to finish.
          </p>
        </section>

        {/* Who is it for */}
        <section className="mb-10" id="who-is-it-for">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Who is it for?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {whoIsItFor.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 p-5 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/40 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* What can you do */}
        <section className="mb-10" id="what-can-you-do">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            What can you do with 360airo?
          </h2>
          <ul className="space-y-3">
            {features.map((f, i) => (
              <li
                key={i}
                className="flex items-start gap-3 p-4 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/40
                  bg-slate-50 dark:bg-slate-800/30
                  hover:bg-slate-100 dark:hover:bg-slate-800/60"
              >
                <span className="text-lg flex-shrink-0">{f.icon}</span>
                <span className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {f.text}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Video Walkthrough */}
        <section className="mb-10" id="walkthrough">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Product Walkthrough
          </h2>
          <div className="aspect-video rounded-xl flex items-center justify-center
            border border-slate-200 dark:border-slate-700
            bg-slate-100 dark:bg-slate-800">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center mx-auto mb-3 cursor-pointer hover:bg-red-700 transition-colors">
                <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                360airo Product Walkthrough
              </p>
              <p className="text-xs mt-1 text-slate-500 dark:text-slate-500">
                Watch how to set up and run your first campaign
              </p>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs hover:underline mt-2 inline-block text-blue-600 dark:text-blue-400"
              >
                Watch on YouTube →
              </a>
            </div>
          </div>
        </section>

        {/* Next Steps */}
        <section className="mb-10" id="next-steps">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Next Steps
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { href: "/docs/usp",           icon: "⚡", title: "Our USP",               desc: "See what makes 360airo unique and different from others." },
              { href: "/docs/free-trial",     icon: "🎁", title: "Free Trial Features",   desc: "Explore everything included in your 14-day free trial." },
              { href: "/docs/email-campaign", icon: "📧", title: "Create Email Campaign", desc: "Step-by-step guide to launching your first campaign." },
              { href: "/docs/deliverability", icon: "📬", title: "Deliverability Guide",  desc: "Set up SPF, DKIM, DMARC and warmup for better inbox rates." },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-start gap-4 p-5 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/40 dark:hover:border-blue-500/40
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 transition-colors
                    text-slate-900 dark:text-white
                    group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 mb-8 flex items-center justify-between
          border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-500">
            Did this page help you?
          </p>
          <div className="flex items-center gap-3">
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
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Help Center Home
          </Link>
          <Link
            href="/docs/usp"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Our USP <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      {/* ── Table of Contents (Right) ── */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#what-is-360airo", label: "What is 360airo?" },
            { href: "#who-is-it-for",   label: "Who is it for?" },
            { href: "#what-can-you-do", label: "What can you do?" },
            { href: "#walkthrough",     label: "Product Walkthrough" },
            { href: "#next-steps",      label: "Next Steps" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>

    </div>
  );
}
