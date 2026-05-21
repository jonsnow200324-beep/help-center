import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const howItWorksSteps = [
  {
    step: "01",
    icon: "🔍",
    title: "360airo Analyses Your Recipients",
    items: [
      "When a campaign is launched, 360airo scans the email service provider of each prospect's email address.",
      "It identifies whether each recipient is on Google Workspace, Microsoft Outlook, or another provider.",
    ],
  },
  {
    step: "02",
    icon: "🔗",
    title: "Matches Recipients to the Right Inbox",
    items: [
      "Google Workspace recipients are routed through your connected Google Workspace sending inbox.",
      "Microsoft Outlook recipients are routed through your connected Microsoft Outlook sending inbox.",
      "Recipients on other providers are sent through your remaining connected inboxes.",
    ],
  },
  {
    step: "03",
    icon: "📤",
    title: "Emails Are Dispatched With Matched Providers",
    items: [
      "The matched sending inbox is used to dispatch each email — automatically, with no manual intervention required.",
      "This same-provider routing improves deliverability and reduces the likelihood of emails being marked as spam.",
    ],
  },
];

const benefits = [
  {
    icon: "📬",
    title: "Better Inbox Placement",
    desc: "Emails sent from the same provider as the recipient are treated with higher trust by the receiving mail server — improving inbox placement rates across your campaigns.",
    badge: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  },
  {
    icon: "🛡️",
    title: "Reduced Spam Risk",
    desc: "Same-provider sends are less likely to be filtered into spam because the sending domain and receiving domain share trust signals within the same ESP ecosystem.",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
  },
  {
    icon: "🤖",
    title: "Fully Automatic",
    desc: "No manual matching required. Once your inboxes are connected, 360airo's ESP matching engine handles all routing decisions automatically on every campaign launch.",
    badge: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
  },
  {
    icon: "📈",
    title: "Higher Reply Rates",
    desc: "Better inbox placement directly correlates to more opens and replies — improving the overall performance of your cold email campaigns.",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
  },
];

const faqs = [
  {
    q: "How do I set up ESP matching in 360airo?",
    a: "Connect multiple inboxes from different providers (Google Workspace and Microsoft Outlook) in your 360airo account. Once connected, ESP matching activates automatically when you launch a campaign — no manual configuration needed. ESP matching is available on the Expert Plan and Agency Plan.",
  },
  {
    q: "How does ESP matching work if I don't have a Google or Microsoft account connected?",
    a: "ESP matching currently applies only to Google Workspace and Microsoft Outlook accounts — which together cover over 80% of the market. If you don't have both provider types connected, ESP matching will not apply to your campaigns.",
  },
  {
    q: "What happens if I have more Outlook recipients than available Outlook sender inboxes?",
    a: "If your Outlook recipient volume exceeds your connected Outlook sending capacity, any additional emails will be sent through your other connected inboxes. Your campaign continues without interruption.",
  },
  {
    q: "Do I need to manually match ESPs for each contact?",
    a: "No. ESP matching automatically identifies each recipient's email service provider and routes the send through the appropriate connected inbox — saving time and removing any manual work.",
  },
  {
    q: "Can I use ESP matching with only one type of inbox?",
    a: "ESP matching is most beneficial when you have a combination of inbox types (e.g., both Google Workspace and Microsoft Outlook). If you only have one provider type connected, the feature won't apply — there are no alternate inboxes to match with.",
  },
  {
    q: "Can ESP matching improve my campaign performance?",
    a: "Yes. By routing emails through the matching provider, ESP matching improves deliverability and reduces spam filtering — leading to higher open rates and reply rates across your campaigns.",
  },
];

const espProviders = [
  {
    provider: "Google Workspace",
    icon: "🔵",
    recipientDomain: "@gmail.com / Google Workspace",
    routedThrough: "Your connected Google Workspace inbox",
    supported: true,
    badge: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  },
  {
    provider: "Microsoft Outlook",
    icon: "🟦",
    recipientDomain: "@outlook.com / Microsoft 365",
    routedThrough: "Your connected Microsoft Outlook inbox",
    supported: true,
    badge: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  },
  {
    provider: "Other Providers",
    icon: "⬜",
    recipientDomain: "Yahoo, custom domains, etc.",
    routedThrough: "Other connected inboxes",
    supported: false,
    badge: "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-400",
  },
];



// ─── Component ───────────────────────────────────────────────────────────────

export default function ESPMatchingPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-accounts" className="hover:text-blue-500 dark:hover:text-blue-400">Email Accounts</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">ESP Matching</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          ESP Matching
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          360airo's ESP Matching feature automatically routes each outgoing email through the sending inbox that matches the recipient's email service provider — improving deliverability, reducing spam risk, and maximising inbox placement across all your campaigns.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is ESP Matching */}
        <section className="mb-10" id="what-is-esp-matching">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What is ESP Matching?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            ESP Matching is a deliverability feature that analyses your email recipients and automatically routes each send through the connected inbox that matches their email service provider. When the sender and recipient share the same email provider, the email is treated with greater trust by the receiving mail server — leading to significantly better inbox placement rates.
          </p>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            For example: if you have both Google Workspace and Microsoft Outlook inboxes connected in 360airo, the ESP matching engine will automatically route emails to Google recipients through your Google inbox and emails to Outlook recipients through your Microsoft inbox — all without any manual input.
          </p>
        </section>

        {/* Plan availability */}
        <section className="mb-10" id="plan-availability">
          <div className="p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              💡 Plan Availability — Expert & Agency Plans
            </h3>
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              ESP Matching is automatically activated on the <strong>Expert Plan</strong> and <strong>Agency Plan</strong> in 360airo. There is no manual activation required — simply ensure your plan meets the required level and connect your inboxes from different providers.
            </p>
          </div>
        </section>

        {/* Provider routing table */}
        <section className="mb-10" id="provider-routing">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Provider Routing Reference
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            {/* Header */}
            <div className="grid grid-cols-3 px-4 py-2
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Recipient Provider</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Recipient Domain</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Routed Through</p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {espProviders.map((row, i) => (
                <div key={row.provider}
                  className={`grid grid-cols-3 gap-2 px-4 py-3 items-center
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                  <div className="flex items-center gap-2">
                    <span>{row.icon}</span>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{row.provider}</p>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">{row.recipientDomain}</p>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full w-fit ${row.badge}`}>
                      {row.supported ? "✅ Matched" : "⬜ Fallback"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-4 py-3
              border-t border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <p className="text-xs text-slate-400 dark:text-slate-500">
                💡 Google Workspace and Microsoft Outlook together cover over <strong className="text-slate-600 dark:text-slate-300">80% of the market</strong> — making them the primary focus for ESP matching.
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="mb-10" id="how-it-works">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How ESP Matching Works in 360airo
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Once your inboxes are connected, ESP matching runs automatically on every campaign launch — no manual configuration at any point.
          </p>

          {/* Visual flow */}
          <div className="p-5 rounded-xl mb-5
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs font-semibold uppercase tracking-widest mb-4
              text-slate-400 dark:text-slate-500">
              ESP Matching Flow
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                { icon: "🚀", label: "Campaign Launch" },
                { icon: "🔍", label: "Analyse Recipients" },
                { icon: "🔗", label: "Match to Provider" },
                { icon: "📤", label: "Route & Send" },
                { icon: "📬", label: "Inbox Placement" },
              ].map((step, i, arr) => (
                <span key={step.label} className="flex items-center gap-2">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xl">{step.icon}</span>
                    <span className="text-xs text-center text-slate-500 dark:text-slate-400 max-w-16">
                      {step.label}
                    </span>
                  </div>
                  {i < arr.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 flex-shrink-0 mb-4" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {howItWorksSteps.map((s) => (
              <div key={s.step} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-4 px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                    bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">{s.step}</span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{s.title}</h3>
                  </div>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-2">
                  {s.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-10" id="benefits">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Benefits of ESP Matching
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {benefits.map((b) => (
              <div key={b.title} className="flex items-start gap-3 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-2xl flex-shrink-0">{b.icon}</span>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{b.title}</p>
                    <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${b.badge}`}>
                      ↑
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Overflow handling */}
        <section className="mb-10" id="overflow">
          <div className="p-5 rounded-xl
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⚠️ What Happens When Matched Inboxes Hit Their Sending Limit?
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              If you have more Outlook recipients than your connected Outlook inboxes can handle within their daily sending limits, the remaining emails will automatically overflow to your other connected inboxes. Your campaign continues smoothly without interruption — 360airo always finds a valid sending path.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10" id="faq">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                <div className="px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    Q. {faq.q}
                  </p>
                </div>
                <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/20">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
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
            { href: "#what-is-esp-matching", label: "What is ESP Matching?" },
            { href: "#plan-availability",    label: "💡 Plan Availability" },
            { href: "#provider-routing",     label: "Provider Routing Table" },
            { href: "#how-it-works",         label: "How It Works" },
            { href: "#benefits",             label: "Benefits" },
            { href: "#overflow",             label: "⚠️ Overflow Handling" },
            { href: "#faq",                  label: "FAQ" },
          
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