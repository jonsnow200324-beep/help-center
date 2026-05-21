import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const bestPractices = [
  {
    icon: "🎯",
    title: "Laser-Focused Segmentation",
    desc: "Slice and dice your email list based on industry, job title, or location. Fuel your outreach with targeted Spintax expressions crafted for each segment — amplifying relevance and effectiveness across every send.",
    tip: "Use 360airo's prospect filtering to create segment-specific campaigns, then write Spintax variations that speak directly to each segment's context.",
    color: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    tipColor: "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10",
    tipTextColor: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🤝",
    title: "Deeper Personalisation",
    desc: "Break free from just using first names. Elevate personalisation by weaving in variables like company names, recent achievements, or known pain points. Ignite a genuine connection that leaves a lasting impression on every prospect.",
    tip: "Combine Spintax with 360airo personalisation fields like {{Company}}, {{Job_Title}}, and {{Industry}} for contextually rich, human-sounding emails.",
    color: "border-green-200 dark:border-green-500/30",
    headerBg: "bg-green-50 dark:bg-green-500/10",
    tipColor: "border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10",
    tipTextColor: "text-green-700 dark:text-green-300",
  },
  {
    icon: "🌍",
    title: "Contextual Relevance",
    desc: "Tailor your Spintax expressions to match each recipient's specific context. Use industry terminology, reference recent developments in their sector, or acknowledge their organisation's known challenges. This shows you understand their world — and builds trust before you even ask for a reply.",
    tip: "Research your target segment before writing Spintax blocks. Even a single contextually relevant phrase per email dramatically improves response rates.",
    color: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
    tipColor: "border-purple-200 dark:border-purple-500/30 bg-purple-50 dark:bg-purple-500/10",
    tipTextColor: "text-purple-700 dark:text-purple-300",
  },
  {
    icon: "📈",
    title: "Gradual Scaling",
    desc: "Start small when deploying Spintax in large campaigns. Test with a smaller group first and gradually increase the volume as you validate your variations. This allows you to refine your copy and optimise your outreach strategy before rolling out to a wider audience.",
    tip: "Use 360airo's campaign scheduling to send to a test group of 50–100 prospects first. Review reply rates before scaling up.",
    color: "border-amber-200 dark:border-amber-500/30",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    tipColor: "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10",
    tipTextColor: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "🔍",
    title: "Quality Assurance",
    desc: "Double-check every Spintax expression for grammar, coherence, and flow. Ensure all variations read naturally in context and make sense as standalone sentences. Even small mistakes — a missing word or an awkward phrase — can harm your credibility with prospects.",
    tip: "Always use the Preview step in the 360airo campaign editor to cycle through generated variations before launching. Read each one aloud to catch issues.",
    color: "border-red-200 dark:border-red-500/30",
    headerBg: "bg-red-50 dark:bg-red-500/10",
    tipColor: "border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10",
    tipTextColor: "text-red-700 dark:text-red-300",
  },
  {
    icon: "🔄",
    title: "Continuous Learning",
    desc: "Stay informed about best practices in cold email outreach and keep experimenting with new Spintax strategies, variables, and messaging angles. Monitor performance metrics — reply rates, click-through rates, and conversions — to identify your winning variations. Use that data to continuously refine your Spintax blocks and outreach approach.",
    tip: "Review 360airo campaign analytics after each send. Identify which subject line and body variations drove the most replies — then double down on those patterns.",
    color: "border-teal-200 dark:border-teal-500/30",
    headerBg: "bg-teal-50 dark:bg-teal-500/10",
    tipColor: "border-teal-200 dark:border-teal-500/30 bg-teal-50 dark:bg-teal-500/10",
    tipTextColor: "text-teal-700 dark:text-teal-300",
  },
];



// ─── Component ───────────────────────────────────────────────────────────────

export default function SpintaxIntegrationPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">How to Leverage the Spintax Integration in 360airo</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200
            dark:from-slate-800 dark:to-slate-700 text-2xl">
            ⚡
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            How to Leverage the Spintax Integration in 360airo
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to use Spintax in 360airo to create unique email variations, avoid spam filters, and improve cold email campaign performance — with advanced best practices for teams serious about deliverability and engagement.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Intro */}
        <section className="mb-10" id="intro">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Best Practices to Use Spintax
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Unleash the true potential of Spintax in your cold email outreach with these power-packed best practices. Whether you're running campaigns for a handful of prospects or scaling to thousands, these principles will help you get the most out of 360airo's built-in Spintax support.
          </p>
        </section>

        {/* Best Practices */}
        <section className="mb-10" id="best-practices">
          <div className="space-y-4">
            {bestPractices.map((bp, index) => (
              <div key={bp.title} className={`rounded-xl overflow-hidden border ${bp.color}`}>
                {/* Header */}
                <div className={`flex items-center gap-4 px-5 py-3 border-b ${bp.color} ${bp.headerBg}`}>
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                    bg-white/60 dark:bg-slate-800/60">
                    {bp.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      0{index + 1}
                    </span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{bp.title}</h3>
                  </div>
                </div>
                {/* Body */}
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{bp.desc}</p>
                  <div className={`flex items-start gap-2 p-3 rounded-lg border ${bp.tipColor}`}>
                    <span className="text-sm flex-shrink-0">💡</span>
                    <p className={`text-xs leading-relaxed ${bp.tipTextColor}`}>{bp.tip}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Metrics to track */}
        <section className="mb-10" id="metrics">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Metrics to Track in 360airo
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Use 360airo's campaign analytics to measure the effectiveness of your Spintax variations. Focus on these core metrics:
          </p>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Performance Metrics
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {[
                {
                  metric: "Reply Rate",
                  why: "The strongest signal that your Spintax copy is resonating. A rising reply rate means your variations feel genuine.",
                  icon: "💬",
                  badge: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
                  badgeText: "Primary",
                },
                {
                  metric: "Click-Through Rate",
                  why: "Indicates whether your CTA Spintax variations are compelling enough to drive action beyond the inbox.",
                  icon: "🔗",
                  badge: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
                  badgeText: "Secondary",
                },
                {
                  metric: "Bounce Rate",
                  why: "A rising bounce rate can indicate list quality issues — make sure your Spintax variations aren't masking underlying deliverability problems.",
                  icon: "⚠️",
                  badge: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
                  badgeText: "Monitor",
                },
                {
                  metric: "Spam Complaints",
                  why: "If complaints rise after adding Spintax, revisit your variations for tone or relevance issues — some options may be triggering spam signals.",
                  icon: "🛡️",
                  badge: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300",
                  badgeText: "Watch",
                },
              ].map((row, i) => (
                <div key={row.metric}
                  className={`flex items-start gap-4 px-5 py-4
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                  <span className="text-xl flex-shrink-0 mt-0.5">{row.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{row.metric}</p>
                      <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${row.badge}`}>
                        {row.badgeText}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{row.why}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mb-10" id="conclusion">
          <div className="p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <h3 className="font-semibold text-sm mb-3 text-slate-900 dark:text-white">
              Conclusion
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 mb-3">
              Spintax is a powerful tool that can significantly enhance your cold email outreach campaigns in 360airo. By leveraging its potential thoughtfully, you can improve email deliverability, engage recipients more effectively, and increase your chances of generating positive responses.
            </p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Use Spintax with the recipient's perspective in mind — every variation should feel like it was written for them, not generated at random. Continually optimise your approach using 360airo's analytics, and keep refining your copy to stay ahead of spam filters and inbox competition. 360airo's built-in Spintax support is designed to make this process seamless, so you can focus on writing great outreach rather than managing the mechanics.
            </p>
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
            { href: "#intro",           label: "Best Practices Overview" },
            { href: "#best-practices",  label: "6 Best Practices" },
            { href: "#metrics",         label: "Metrics to Track" },
            { href: "#conclusion",      label: "Conclusion" },
       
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