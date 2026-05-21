import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const whySpintax = [
  {
    icon: "🛡️",
    label: "a. Avoiding Spam Filters",
    desc: "Spintax generates unique content variations for each email sent, reducing the chances of your messages being flagged by spam filters that look for identical bulk sends.",
    color: "border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10",
    textColor: "text-red-700 dark:text-red-300",
  },
  {
    icon: "🎯",
    label: "b. Personalisation at Scale",
    desc: "With Spintax, you can craft personalised emails for every recipient without manually writing each one — making your outreach feel tailored even when sending to thousands of prospects.",
    color: "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10",
    textColor: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "📈",
    label: "c. Increased Engagement",
    desc: "Unique and contextually relevant content is far more likely to grab a recipient's attention and generate a positive response than a clearly templated bulk email.",
    color: "border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10",
    textColor: "text-green-700 dark:text-green-300",
  },
];

const bestPractices = [
  {
    icon: "🔍",
    label: "a. Research Your Recipients",
    desc: "Gather relevant information about your prospects before writing your Spintax copy. The more you know about your audience's role, industry, and pain points, the more contextually accurate your Spintax alternatives will be — and the more natural each variation will feel.",
    tip: "Use 360airo's prospect data fields like {{Company}}, {{Job_Title}}, and {{Industry}} alongside Spintax blocks for maximum personalisation.",
  },
  {
    icon: "💬",
    label: "b. Keep It Natural",
    desc: "Craft every Spintax variation to sound human and conversational. Avoid stuffing your blocks with keyword-heavy alternatives or overly formal language. Every option within a {%spin%}...{%endspin%} block should sound like something a real person would naturally write.",
    tip: "Read each variation aloud. If it sounds awkward or robotic, rewrite it before launching.",
  },
  {
    icon: "🧪",
    label: "c. Test and Optimise",
    desc: "Experiment with different Spintax variations across campaigns and track how each performs in 360airo's analytics dashboard. Monitor reply rates and click-through rates to understand which copy angles resonate best with your audience — then refine your Spintax blocks accordingly.",
    tip: "Use the Preview step in the 360airo campaign editor to review generated variations before sending.",
  },
];


// ─── Component ───────────────────────────────────────────────────────────────

export default function SpintaxBestPracticesPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Spintax Best Practices</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200
            dark:from-slate-800 dark:to-slate-700 text-2xl">
            ✨
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Spintax Best Practices
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Improve cold email deliverability with Spintax content variations. Learn how to avoid spam filters and increase engagement with personalised, human-sounding messaging at scale.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Why Spintax */}
        <section className="mb-10" id="why-spintax">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Why Do You Need Spintax for Cold Email Outreach?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-5">
            Spintax offers several key benefits for your cold email outreach campaigns in 360airo — ultimately improving deliverability, personalisation, and response rates. Here's why you should be using it:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {whySpintax.map((item) => (
              <div key={item.label}
                className={`p-4 rounded-xl border ${item.color}`}>
                <span className="text-2xl block mb-2">{item.icon}</span>
                <p className={`text-xs font-bold mb-1 ${item.textColor}`}>{item.label}</p>
                <p className={`text-xs leading-relaxed ${item.textColor} opacity-90`}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How to use — best practices */}
        <section className="mb-10" id="best-practices">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Use Spintax for Cold Email Outreach
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            To get the most out of Spintax in your 360airo campaigns, follow these best practices:
          </p>

          <div className="space-y-4">
            {bestPractices.map((bp) => (
              <div key={bp.label} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-4 px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                    bg-slate-200 dark:bg-slate-700">
                    {bp.icon}
                  </div>
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{bp.label}</h3>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{bp.desc}</p>
                  <div className="flex items-start gap-2 p-3 rounded-lg
                    border border-blue-200 dark:border-blue-500/30
                    bg-blue-50 dark:bg-blue-500/10">
                    <span className="text-sm flex-shrink-0">💡</span>
                    <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">{bp.tip}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick reference */}
        <section className="mb-10" id="quick-reference">
          <div className="p-5 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-3 text-green-700 dark:text-green-200">
              ✅ Spintax Best Practices — Quick Reference
            </h3>
            <ul className="space-y-1.5">
              {[
                "Use 2–5 alternatives per Spintax block to balance variety and quality.",
                "Keep every variation grammatically correct and contextually relevant.",
                "Combine Spintax with personalisation variables like {{First_Name}} and {{Company}}.",
                "Always use the Preview step in 360airo to check all generated variations before launch.",
                "Read each variation aloud — if it sounds robotic, rewrite it.",
                "Apply Spintax across multiple sections: subject line, greeting, body, and CTA.",
                "Track reply rates and click-through rates in 360airo analytics to refine your variations over time.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-1 text-green-600 dark:text-green-400 font-bold text-xs">✓</span>
                  <p className="text-xs leading-relaxed text-green-700 dark:text-green-200">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

  

        {/* Feedback */}
        <div className="pt-8 mb-8 flex items-center justify-between
          border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500">Did this page help you?</p>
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


      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#why-spintax",      label: "Why Use Spintax?" },
            { href: "#best-practices",   label: "Best Practices" },
            { href: "#quick-reference",  label: "✅ Quick Reference" },
           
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