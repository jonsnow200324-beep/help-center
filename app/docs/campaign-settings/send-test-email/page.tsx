import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const steps = [
  {
    step: "01",
    icon: "📂",
    title: "Go to the Content Tab",
    items: [
      "Open the Campaign you want to test in 360airo.",
      "Click on the Content tab inside the campaign.",
    ],
  },
  {
    step: "02",
    icon: "✏️",
    title: "Click the Pencil (Edit) Icon",
    items: [
      "Find the email step you want to preview.",
      "Click the pencil (edit) icon at the top-right corner of the email template.",
      "This opens the email editor for that specific step.",
    ],
  },
  {
    step: "03",
    icon: "📤",
    title: "Click Send Test Mail",
    items: [
      "At the bottom of the email editor screen, click the Send Test Mail button.",
    ],
  },
  {
    step: "04",
    icon: "📧",
    title: "Enter Your Email & Send",
    items: [
      "A popup window will appear labelled Test mail will be sent to.",
      "Enter the email address you want to receive the test email on.",
      "Click Send — the test email will be delivered to your inbox within moments.",
      "Open the email in your inbox to verify formatting, merge tags, links, and signature.",
    ],
  },
];

const contentNavPath = [
  "Campaign",
  "Content Tab",
  "Pencil Icon",
  "Send Test Mail",
  "Enter Email",
  "Send",
];

const whatToCheck = [
  {
    icon: "🔤",
    label: "Merge Tags Resolving",
    desc: "Check that {{first_name}}, {{company}}, and other merge tags are rendering as real values and not showing raw tag syntax.",
  },
  {
    icon: "🔗",
    label: "Links Are Clickable",
    desc: "Click every link in the test email to confirm they navigate to the correct destination and are not broken.",
  },
  {
    icon: "✍️",
    label: "Signature Appears",
    desc: "Confirm your email signature is appended correctly at the bottom of the email.",
  },
  {
    icon: "📐",
    label: "Formatting & Layout",
    desc: "Check that bold, italic, bullets, spacing, and font sizes render correctly in your email client.",
  },
  {
    icon: "📱",
    label: "Mobile Rendering",
    desc: "Open the test email on your phone to check how it looks on mobile — most prospects read emails on mobile devices.",
  },
  {
    icon: "📩",
    label: "Subject Line Preview",
    desc: "Check the subject line and preview text as they appear in your inbox — this is what prospects see before opening.",
  },
];

const tips = [
  {
    icon: "🔁",
    tip: "Test every step in your sequence",
    desc: "Send a test email for each step — not just Step 1. Follow-up emails often have different formatting, reply-chain context, or subjects that need verifying.",
  },
  {
    icon: "📱",
    tip: "Check on desktop and mobile",
    desc: "Email rendering differs between Gmail, Outlook, Apple Mail, and mobile clients. Always check the test on at least two email clients.",
  },
  {
    icon: "👤",
    tip: "Use a real prospect email to test merge tags",
    desc: "If you want merge tags to resolve with real data, send the test to an address that exists as a prospect in your campaign.",
  },
  {
    icon: "🔍",
    tip: "Check the spam folder",
    desc: "If the test email doesn't arrive in your inbox, check spam. A test landing in spam is an early warning sign for deliverability issues.",
  },
];

const tocItems = [
  { href: "#overview",      label: "Overview" },
  { href: "#why-test",      label: "✅ Why Test First" },
  { href: "#steps",         label: "How to Send a Test" },
  { href: "#popup-mockup",  label: "The Popup UI" },
  { href: "#what-to-check", label: "What to Check" },
  { href: "#tips",          label: "Testing Best Practices" },
  { href: "#spam-warning",  label: "⚠️ Not Arriving?" },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function SendTestEmailPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaign-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Campaign Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Send Test Email</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Send Test Email
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to send a test email in 360airo to preview your cold email&apos;s formatting,
          merge tags, links, and signature before launching your campaign to real prospects.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Once you&apos;ve drafted your cold email copy, sending a test email lets you see
            exactly how it will look to your prospects when it lands in their inbox. You can send
            a test directly from the email editor to any email address — making it easy to verify
            formatting, links, and merge tags before your campaign goes live.
          </p>
        </section>

        {/* Why test */}
        <section className="mb-10" id="why-test">
          <div className="p-5 rounded-xl border border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-2 text-green-700 dark:text-green-200">
              ✅ Always Send a Test Before Launching
            </h3>
            <p className="text-sm leading-relaxed text-green-700 dark:text-green-200">
              Sending a test email before launching a campaign is a critical step that catches
              formatting issues, broken links, unresolved merge tags, and missing signatures —
              before they reach real prospects. Never launch a new campaign without testing it
              first.
            </p>
          </div>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Send a Test Email
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Test emails are sent directly from the email editor inside your campaign&apos;s
            Content tab.
          </p>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5 border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {contentNavPath.map((seg, i) => (
                <span key={`nav-${seg}-${i}`} className="flex items-center gap-1.5">
                  <code
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      i === contentNavPath.length - 1
                        ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {seg}
                  </code>
                  {i < contentNavPath.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {steps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div className="flex items-center gap-4 px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0 bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      {s.step}
                    </span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                      {s.title}
                    </h3>
                  </div>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-2">
                  {s.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Send test popup mockup */}
        <section className="mb-10" id="popup-mockup">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            The Send Test Mail Popup
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {/* Modal chrome */}
            <div className="px-4 py-2 flex items-center gap-2 bg-slate-200 dark:bg-slate-700 border-b border-slate-300 dark:border-slate-600">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 ml-2">
                360airo — Send Test Mail
              </span>
            </div>
            {/* Modal body */}
            <div className="p-6 bg-white dark:bg-slate-900 space-y-4">
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1">
                  Test mail will be sent to
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mb-3">
                  Enter the email address where you want to receive the test email.
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 px-3 py-2 rounded-lg text-sm border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500">
                    you@yourdomain.com
                  </div>
                  <button
                    type="button"
                    className="px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                  >
                    Send
                  </button>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  💡 The test email will be sent from the email account connected to this campaign
                  and will arrive in your inbox within a few seconds.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What to check */}
        <section className="mb-10" id="what-to-check">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What to Check in Your Test Email
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {whatToCheck.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              >
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tips */}
        <section className="mb-10" id="tips">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Testing Best Practices
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {tips.map((t, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-4 px-5 py-4 ${
                    i % 2 === 0
                      ? "bg-slate-50 dark:bg-slate-800/20"
                      : "bg-white dark:bg-slate-800/40"
                  }`}
                >
                  <span className="text-xl flex-shrink-0 mt-0.5">{t.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                      {t.tip}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {t.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Spam warning */}
        <section className="mb-10" id="spam-warning">
          <div className="p-5 rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⚠️ Test Email Not Arriving?
            </h3>
            <ul className="space-y-1.5">
              {[
                "Check your spam or junk folder — test emails can occasionally be filtered.",
                "Make sure the email account connected to the campaign is verified and active in 360airo.",
                "If the test consistently goes to spam, review your email content for spam trigger words or check your domain's SPF, DKIM, and DMARC records.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 dark:bg-amber-400" />
                  <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-200">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <p className="text-sm text-slate-500">Did this page help you?</p>
          <div className="flex gap-3">
            <button
              type="button"
              className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-green-500 hover:text-green-600 dark:hover:text-green-400"
            >
              👍 Yes
            </button>
            <button
              type="button"
              className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400"
            >
              👎 No
            </button>
          </div>
        </div>

      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {tocItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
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