import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const setupSteps = [
  {
    step: "01",
    icon: "⚙️",
    title: "Go to Settings",
    items: [
      "From your 360airo dashboard, navigate to Settings.",
      "Click on Email Accounts in the left sidebar.",
      "Find the email account you want to configure and click Edit next to it.",
      "Scroll down to the Custom Tracking Domain section.",
    ],
  },
  {
    step: "02",
    icon: "🌐",
    title: "Create a CNAME DNS Record",
    items: [
      "Log in to your domain provider (e.g. GoDaddy, Namecheap, Cloudflare, Route53).",
      "Navigate to the DNS settings for your domain.",
      "Create a new CNAME record with the following details:",
    ],
    dnsTable: [
      { field: "Type", value: "CNAME" },
      { field: "Host", value: "email.yourdomain.com (your preferred subdomain)" },
      { field: "Value / Points To", value: "verimailten.com" },
      { field: "TTL", value: "Auto or 3600" },
    ],
  },
  {
    step: "03",
    icon: "💾",
    title: "Save the DNS Record",
    items: [
      "Save the CNAME record in your domain provider's DNS panel.",
      "DNS propagation can take anywhere from 15 minutes to 24 hours to fully take effect.",
      "If you experience any issues saving, you can return and complete this step later.",
      "Monitor the current status directly inside the 360airo interface.",
    ],
  },
  {
    step: "04",
    icon: "🔒",
    title: "SSL Setup (Automatic)",
    items: [
      "Once your CNAME record is live, the 360airo team will automatically configure SSL (HTTPS) for your custom tracking subdomain.",
      "This process activates within 24 hours of your DNS record becoming active.",
      "You will see the status change to Active inside 360airo when SSL is ready.",
    ],
  },
  {
    step: "05",
    icon: "✅",
    title: "Verify Your Setup",
    items: [
      "Return to the Email Accounts → Edit view in 360airo.",
      "Check that your CNAME record shows an Active status.",
      "Click Check and Save to complete the configuration.",
      "Your emails will now use your custom tracking domain for all link tracking.",
    ],
  },
];

const benefitCards = [
  {
    icon: "🏷️",
    title: "Your Brand, Not Ours",
    desc: "Links in your emails will show your own domain (e.g. email.yourdomain.com) instead of 360airo's default tracking domain — keeping your brand identity intact.",
    color: "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10",
    textColor: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🤝",
    title: "Builds Prospect Trust",
    desc: "Recipients see links originating from your legitimate business domain, giving them confidence that the email is genuinely from you — not a spoofed or phishing attempt.",
    color: "border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10",
    textColor: "text-green-700 dark:text-green-300",
  },
  {
    icon: "📈",
    title: "Improves Sender Reputation",
    desc: "Custom tracking domains help separate your sending reputation from shared infrastructure, reducing the risk of your emails being flagged due to other senders on a shared domain.",
    color: "border-purple-200 dark:border-purple-500/30 bg-purple-50 dark:bg-purple-500/10",
    textColor: "text-purple-700 dark:text-purple-300",
  },
];



// ─── Component ───────────────────────────────────────────────────────────────

export default function CustomTrackingDomainPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-accounts" className="hover:text-blue-500 dark:hover:text-blue-400">Email Accounts</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Custom Tracking Domain</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200
            dark:from-slate-800 dark:to-slate-700 text-2xl">
            🔗
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Custom Tracking Domain
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Set up a custom tracking domain in 360airo to track email link clicks while keeping your own domain name visible to prospects — building trust, protecting your sender reputation, and keeping your brand front and centre.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is it */}
        <section className="mb-10" id="what-is-it">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What is a Custom Tracking Domain and How Does it Help?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            A Custom Tracking Domain lets you track email link clicks while keeping your own domain name visible to prospects — instead of 360airo's default tracking domain appearing in your links. This builds trust with recipients and improves your sender reputation by clearly showing that links originate from your legitimate business domain.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {benefitCards.map((card) => (
              <div key={card.title}
                className={`p-4 rounded-xl border ${card.color}`}>
                <span className="text-2xl block mb-2">{card.icon}</span>
                <p className={`text-xs font-bold mb-1 ${card.textColor}`}>{card.title}</p>
                <p className={`text-xs leading-relaxed ${card.textColor} opacity-90`}>{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How link tracking works */}
        <section className="mb-10" id="how-link-tracking-works">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            How Link Tracking Works
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-5">
            When you include links in your cold emails, 360airo needs to replace them with trackable versions in order to monitor who clicks what and when. Without a custom tracking domain, this substitution makes the tracking domain visible to your prospects.
          </p>

          {/* Before / After comparison */}
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60 mb-5">
            <div className="px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Link Transformation — Before vs. After Custom Tracking Domain
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">

              {/* Row 1 — original */}
              <div className="grid grid-cols-3 divide-x divide-slate-200 dark:divide-slate-700/50">
                <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/20">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Scenario</p>
                </div>
                <div className="px-4 py-3 bg-amber-50 dark:bg-amber-500/10">
                  <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 mb-1">❌ Without Custom Domain</p>
                </div>
                <div className="px-4 py-3 bg-green-50 dark:bg-green-500/10">
                  <p className="text-xs font-semibold text-green-700 dark:text-green-300 mb-1">✅ With Custom Domain</p>
                </div>
              </div>

              {/* Row 2 — original link */}
              <div className="grid grid-cols-3 divide-x divide-slate-200 dark:divide-slate-700/50">
                <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/20">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Your original link</p>
                </div>
                <div className="px-4 py-3 bg-amber-50/60 dark:bg-amber-500/5">
                  <code className="text-xs font-mono text-slate-600 dark:text-slate-400">yourdomain.com/yourlink</code>
                </div>
                <div className="px-4 py-3 bg-green-50/60 dark:bg-green-500/5">
                  <code className="text-xs font-mono text-slate-600 dark:text-slate-400">yourdomain.com/yourlink</code>
                </div>
              </div>

              {/* Row 3 — what prospect sees */}
              <div className="grid grid-cols-3 divide-x divide-slate-200 dark:divide-slate-700/50">
                <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/20">
                  <p className="text-xs text-slate-500 dark:text-slate-400">What prospect sees in email</p>
                </div>
                <div className="px-4 py-3 bg-amber-50/60 dark:bg-amber-500/5">
                  <code className="text-xs font-mono text-amber-700 dark:text-amber-400 font-bold">
                    track.360airo.com/yourlink
                  </code>
                  <p className="text-xs text-amber-600 dark:text-amber-500 mt-1">360airo domain exposed</p>
                </div>
                <div className="px-4 py-3 bg-green-50/60 dark:bg-green-500/5">
                  <code className="text-xs font-mono text-green-700 dark:text-green-400 font-bold">
                    email.yourdomain.com/yourlink
                  </code>
                  <p className="text-xs text-green-600 dark:text-green-500 mt-1">Your domain shown</p>
                </div>
              </div>

              {/* Row 4 — click tracked */}
              <div className="grid grid-cols-3 divide-x divide-slate-200 dark:divide-slate-700/50">
                <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/20">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Click tracked in 360airo?</p>
                </div>
                <div className="px-4 py-3 bg-amber-50/60 dark:bg-amber-500/5">
                  <span className="text-xs font-bold text-green-600 dark:text-green-400">✓ Yes</span>
                </div>
                <div className="px-4 py-3 bg-green-50/60 dark:bg-green-500/5">
                  <span className="text-xs font-bold text-green-600 dark:text-green-400">✓ Yes</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Note — not mandatory */}
        <section className="mb-10" id="note">
          <div className="p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              💡 Note — Custom Tracking Domain is Optional but Recommended
            </h3>
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              Using a custom tracking domain is not mandatory in 360airo, but it is strongly recommended. It helps build your sending reputation, gives recipients confidence that links are genuinely from your business, and reduces the likelihood of your emails being flagged by spam filters that scrutinise tracking domains.
            </p>
          </div>
        </section>

        {/* How to enable */}
        <section className="mb-10" id="how-to-enable">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Enable Custom Tracking Domain
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The setup takes around 5 minutes. DNS propagation may take up to 24 hours.
          </p>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {["Settings", "Email Accounts", "Edit", "Custom Tracking Domain"].map((seg, i, arr) => (
                <span key={seg} className="flex items-center gap-1.5">
                  <code className={`text-xs font-mono px-2 py-1 rounded
                    ${i === arr.length - 1
                      ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}>
                    {seg}
                  </code>
                  {i < arr.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {setupSteps.map((s) => (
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

                  {/* DNS table for step 02 */}
                  {s.dnsTable && (
                    <div className="mt-3 rounded-lg overflow-hidden
                      border border-slate-200 dark:border-slate-700/60">
                      <div className="grid grid-cols-2 divide-y divide-slate-200 dark:divide-slate-700/50">
                        <div className="px-3 py-2 bg-slate-200 dark:bg-slate-700">
                          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Field</p>
                        </div>
                        <div className="px-3 py-2 bg-slate-200 dark:bg-slate-700">
                          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Value</p>
                        </div>
                        {s.dnsTable.map((row, i) => (
                          <>
                            <div key={`field-${i}`}
                              className={`px-3 py-2 ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">{row.field}</p>
                            </div>
                            <div key={`val-${i}`}
                              className={`px-3 py-2 ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                              <code className="text-xs font-mono text-slate-700 dark:text-slate-300">{row.value}</code>
                            </div>
                          </>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Status UI mockup */}
        <section className="mb-10" id="status-mockup">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Custom Tracking Domain Status Interface
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            {/* Chrome */}
            <div className="px-4 py-2 flex items-center gap-2
              bg-slate-200 dark:bg-slate-700
              border-b border-slate-300 dark:border-slate-600">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 ml-2">
                360airo — Settings → Email Accounts → Edit
              </span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 space-y-4">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Custom Tracking Domain
              </p>

              {/* Input row */}
              <div className="flex items-center gap-3">
                <div className="flex-1 px-3 py-2 rounded-lg
                  border border-slate-200 dark:border-slate-700
                  bg-slate-50 dark:bg-slate-800">
                  <code className="text-xs font-mono text-slate-700 dark:text-slate-300">
                    email.yourdomain.com
                  </code>
                </div>
                <button className="px-4 py-2 rounded-lg text-xs font-semibold
                  bg-blue-600 text-white">
                  Check & Save
                </button>
              </div>

              {/* CNAME status */}
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 rounded-lg
                  border border-green-200 dark:border-green-500/30
                  bg-green-50 dark:bg-green-500/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-green-700 dark:text-green-300">CNAME Record</p>
                      <p className="text-xs text-green-600 dark:text-green-400">email.yourdomain.com → verimailten.com</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full
                    bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
                    Active
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg
                  border border-green-200 dark:border-green-500/30
                  bg-green-50 dark:bg-green-500/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-green-700 dark:text-green-300">SSL Certificate</p>
                      <p className="text-xs text-green-600 dark:text-green-400">HTTPS enabled — Configured by 360airo</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full
                    bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
                    Active
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-400 dark:text-slate-500">
                ✅ Custom tracking domain is active. All email links will now use <code className="font-mono">email.yourdomain.com</code>.
              </p>
            </div>
          </div>
        </section>

        {/* DNS propagation tip */}
        <section className="mb-10" id="dns-tip">
          <div className="p-5 rounded-xl
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⏱️ DNS Propagation Times
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              DNS changes typically take between <strong>15 minutes and 24 hours</strong> to propagate globally. If the status shows as Pending after saving, wait a few hours and click <strong>Check and Save</strong> again. Do not delete and recreate the CNAME record during this window — it will restart the propagation timer.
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
            { href: "#what-is-it",               label: "What is a Custom Tracking Domain?" },
            { href: "#how-link-tracking-works",  label: "How Link Tracking Works" },
            { href: "#note",                     label: "💡 Optional but Recommended" },
            { href: "#how-to-enable",            label: "How to Enable" },
            { href: "#status-mockup",            label: "Status Interface" },
            { href: "#dns-tip",                  label: "⏱️ DNS Propagation Times" },
         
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