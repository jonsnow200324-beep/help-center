import Link from "next/link";
import { ChevronRight } from "lucide-react";

const issues = [
  {
    icon: "📬",
    category: "Delivery Problems",
    color: "border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10",
    titleColor: "text-red-700 dark:text-red-300",
    problems: [
      {
        q: "Emails landing in spam or promotions",
        a: "Check that SPF, DKIM, and DMARC records are correctly set up for your sending domain. Avoid spam-trigger words in subject lines and message bodies. Ensure your sending domain is warmed up before launching high-volume campaigns.",
      },
      {
        q: "Emails not being delivered at all",
        a: "Verify your email account is connected and authenticated in 360airo. Check if your sending domain or IP has been blacklisted using a tool like MXToolbox. Review your bounce rate — a high bounce rate can trigger delivery blocks.",
      },
      {
        q: "High bounce rates",
        a: "Validate your prospect list before uploading — remove invalid, misspelled, or catch-all email addresses. Use an email verification tool to clean your list. Hard bounces above 5% can damage your sender reputation.",
      },
    ],
  },
  {
    icon: "🔐",
    category: "Authentication Errors",
    color: "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10",
    titleColor: "text-amber-700 dark:text-amber-300",
    problems: [
      {
        q: "SMTP authentication failed",
        a: "Double-check your email address and password in the account settings. If you use Google Workspace or Microsoft 365, make sure you are using an app-specific password or OAuth token — not your regular account password.",
      },
      {
        q: "OAuth token expired or revoked",
        a: "If you connected via OAuth (Google or Microsoft), the token may have expired or been revoked. Go to Settings → Team Settings → Email Accounts, find the affected account, and reconnect it using the OAuth flow.",
      },
      {
        q: "SPF/DKIM/DMARC not passing",
        a: "Log in to your DNS provider and verify that SPF, DKIM, and DMARC records are correctly published for your sending domain. DNS propagation can take up to 48 hours after changes. Use a tool like mail-tester.com to verify your authentication status.",
      },
    ],
  },
  {
    icon: "⚙️",
    category: "Sending Failures",
    color: "border-orange-200 dark:border-orange-500/30 bg-orange-50 dark:bg-orange-500/10",
    titleColor: "text-orange-700 dark:text-orange-300",
    problems: [
      {
        q: "Daily sending limit reached",
        a: "360airo enforces per-account daily sending limits to protect deliverability. Review and adjust the daily sending limit in Settings → Team Settings → Email Accounts. Consider adding more email accounts to distribute the sending volume.",
      },
      {
        q: "Emails stuck in queue / not sending",
        a: "Check that your campaign is active and that the email account assigned to it is connected and healthy. If the account shows a connection error, reconnect it. Also check that the campaign start date and schedule are correctly configured.",
      },
      {
        q: "Sending paused automatically",
        a: "360airo may automatically pause a campaign if it detects a high bounce rate, connection failure, or authentication error. Check the campaign status and email account health in your dashboard and resolve the underlying issue before resuming.",
      },
    ],
  },
  {
    icon: "📊",
    category: "Campaign Performance Issues",
    color: "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-600/10",
    titleColor: "text-blue-700 dark:text-blue-300",
    problems: [
      {
        q: "Low open rates",
        a: "Test different subject lines using A/B testing. Ensure your sending name and domain appear trustworthy to recipients. Check your email authentication is passing — unauthenticated emails are often filtered before being opened.",
      },
      {
        q: "Low reply rates",
        a: "Review your email copy for relevance and personalization. Short, conversational emails outperform long sales pitches in cold outreach. Ensure your follow-up sequence is active and spaced appropriately (3–5 days between steps).",
      },
      {
        q: "Open/click tracking not working",
        a: "Verify that open and click tracking are enabled in your campaign settings. Some email clients (especially Apple Mail Privacy Protection) can inflate or suppress open tracking. Click tracking requires links to be present in the email body.",
      },
    ],
  },
];

const quickChecklist = [
  "Email account connected and authenticated in Team Settings",
  "SPF, DKIM, and DMARC records published and verified for sending domain",
  "Sending domain warmed up before launching high-volume campaigns",
  "Prospect list cleaned and validated — no invalid or catch-all addresses",
  "Daily sending limits set appropriately for account age and reputation",
  "Campaign schedule and start date correctly configured",
  "Subject lines and message body free of spam-trigger words",
];

const relatedLinks = [
  { label: "WhatsApp Content Setup",      href: "/docs/channel-setup/whatsapp-content-setup" },
  { label: "Unlimited Email Accounts",    href: "/docs/channel-setup/unlimited-email-accounts" },
  { label: "Email Account Setup",         href: "/docs/channel-setup/email-account-setup" },
];

export default function EmailTroubleshootPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/troubleshooting" className="hover:text-blue-500 dark:hover:text-blue-400">Troubleshooting</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Email Troubleshoot</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Email Troubleshoot
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to troubleshoot common email issues in 360airo including delivery problems, authentication errors, and campaign performance issues.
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
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Email troubleshooting in 360airo helps you identify and resolve common issues that can affect your cold email campaigns — including delivery problems, authentication errors, sending failures, and performance issues that could impact your outreach effectiveness and sender reputation.
          </p>
        </section>

        {/* Quick Checklist */}
        <section className="mb-10" id="checklist">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Quick Health Checklist
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            Before diving into specific issues, run through this checklist to catch the most common root causes:
          </p>
          <div className="p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <div className="space-y-2.5">
              {quickChecklist.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5
                    border-2 border-slate-300 dark:border-slate-600">
                    <div className="w-2.5 h-2.5 rounded-sm bg-slate-300 dark:bg-slate-600" />
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Issue Categories */}
        {issues.map((category) => (
          <section key={category.category} className="mb-10"
            id={category.category.toLowerCase().replace(/\s+/g, "-")}>
            <div className={`flex items-center gap-3 px-5 py-3 rounded-t-xl
              border ${category.color}`}>
              <span className="text-xl">{category.icon}</span>
              <h2 className="text-base font-semibold" style={{}} >
                <span className={category.titleColor}>{category.category}</span>
              </h2>
            </div>
            <div className="border border-t-0 border-slate-200 dark:border-slate-700/60 rounded-b-xl overflow-hidden">
              {category.problems.map((p, i) => (
                <div key={p.q} className={`p-5
                  ${i !== category.problems.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}
                  ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                  <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
                    ❓ {p.q}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {p.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Contact support */}
        <section className="mb-10" id="support">
          <div className="p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              🙋 Still Having Issues?
            </h3>
            <p className="text-sm leading-relaxed mb-3 text-blue-700 dark:text-blue-200">
              If you've gone through the troubleshooting steps above and are still experiencing email issues, reach out to the 360airo support team. Please include your campaign name, email account details, and a description of the issue for a faster resolution.
            </p>
            <a href="mailto:support@360airo.com"
              className="inline-flex items-center gap-1 text-xs font-medium
                text-blue-700 dark:text-blue-300 hover:underline">
              Contact 360airo Support →
            </a>
          </div>
        </section>

        {/* Related Articles */}
        <section className="mb-10" id="related">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Related Articles
          </h2>
          <div className="space-y-3">
            {relatedLinks.map((link) => (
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

        {/* Prev / Next */}
        <div className="flex items-center justify-between">
          <Link href="/docs/channel-setup/whatsapp-content-setup"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← WhatsApp Content Setup
          </Link>
          <Link href="/docs/channel-setup/unlimited-email-accounts"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Unlimited Email Accounts <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",             label: "Overview" },
            { href: "#checklist",            label: "Quick Health Checklist" },
            { href: "#delivery-problems",    label: "Delivery Problems" },
            { href: "#authentication-errors",label: "Authentication Errors" },
            { href: "#sending-failures",     label: "Sending Failures" },
            { href: "#campaign-performance-issues", label: "Performance Issues" },
            { href: "#support",              label: "Contact Support" },
            { href: "#related",              label: "Related Articles" },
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