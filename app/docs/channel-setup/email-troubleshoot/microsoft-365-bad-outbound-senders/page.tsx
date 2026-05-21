import Link from "next/link";
import { ChevronRight } from "lucide-react";

const resolveSteps = [
  {
    id: "A",
    icon: "🔍",
    label: "Step A",
    labelColor: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300",
    title: "Check for Restricted User Status",
    items: [
      {
        text: "Visit Microsoft's Restricted Users page to check if your sending account has been flagged and restricted.",
        link: { label: "Microsoft Restricted Users Page →", href: "https://security.microsoft.com/restrictedusers", external: true },
      },
      {
        text: "Log in to Microsoft 365 Security Center or review Microsoft's official documentation to understand why the restriction was applied.",
        link: { label: "Microsoft 365 Security Documentation →", href: "https://docs.microsoft.com/en-us/microsoft-365/security", external: true },
      },
      {
        text: "Contact your email account administrator (or do this yourself if you are the admin) to remove your account from the restricted users list before proceeding.",
        link: null,
      },
    ],
  },
  {
    id: "B",
    icon: "🔐",
    label: "Step B",
    labelColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    title: "Enable Authenticated SMTP",
    items: [
      {
        text: "Ensure Authenticated SMTP is active for your Microsoft account — this is required for sending emails through 360airo.",
        link: null,
      },
      {
        text: "For Microsoft 365 accounts purchased directly from Microsoft: follow the 360airo SMTP setup guide.",
        link: { label: "Authenticate SMTP for Microsoft 365 →", href: "/docs/channel-setup/email-account-setup/smtp-microsoft-365", external: false },
      },
      {
        text: "For Microsoft 365 accounts purchased via GoDaddy: refer to GoDaddy's SMTP authentication guide.",
        link: { label: "GoDaddy SMTP Setup Guide →", href: "https://www.godaddy.com/en-in/help/enable-smtp-authentication-40981", external: true },
      },
    ],
  },
  {
    id: "C",
    icon: "📊",
    label: "Step C",
    labelColor: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    title: "Improve Email Deliverability",
    items: [
      {
        text: "Check if your emails are landing in recipients' spam folders. If 1% or more of recipients previously marked your emails as spam, this can trigger Microsoft's outbound sender restrictions.",
        link: null,
      },
      {
        text: "Write short, personalized, conversational emails to increase engagement and reduce the likelihood of spam complaints.",
        link: null,
      },
      {
        text: "Include an unsubscribe link in all outgoing emails to comply with deliverability best practices and minimize spam complaints.",
        link: null,
      },
    ],
  },
  {
    id: "D",
    icon: "✅",
    label: "Step D",
    labelColor: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
    title: "Verify Resolution",
    items: [
      {
        text: "After addressing all the steps above, test your email account by sending a single email through 360airo to confirm it is no longer rejected by Microsoft.",
        link: null,
      },
      {
        text: "If the issue persists, contact 360airo support with your account details and a copy of the rejection/bounce message for fastest resolution.",
        link: { label: "Contact 360airo Support →", href: "mailto:support@360airo.com", external: true },
      },
    ],
  },
];

const preventionTips = [
  {
    icon: "📈",
    title: "Monitor Deliverability Regularly",
    desc: "Use 360airo's built-in spam test and authentication checks to proactively monitor your sending domain's health before issues escalate.",
  },
  {
    icon: "✍️",
    title: "Keep Emails Concise & Relevant",
    desc: "Short, targeted emails tailored to your audience get higher engagement and fewer spam complaints — reducing the risk of Microsoft flagging your account.",
  },
  {
    icon: "🔐",
    title: "Keep Authenticated SMTP Enabled",
    desc: "Periodically verify that Authenticated SMTP remains enabled in your Microsoft Admin Center, especially after account password changes or policy updates.",
  },
  {
    icon: "🚫",
    title: "Stay Off the Restricted Users List",
    desc: "Check the Microsoft Restricted Users page regularly, particularly after high-volume sends, to catch and resolve any new restrictions before they affect campaigns.",
  },
];

export default function BadOutboundSenderPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/troubleshooting" className="hover:text-blue-500 dark:hover:text-blue-400">Troubleshooting</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Microsoft 365 — Bad Outbound Sender</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Microsoft 365 — Resolution for Bad Outbound Senders
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Resolve the Microsoft Outlook "Access denied, bad outbound sender" error in 360airo to restore your cold email campaigns and protect your sender reputation.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Error Banner */}
        <section className="mb-10" id="error-banner">
          <div className="p-5 rounded-xl
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">🚨</span>
              <div>
                <p className="font-semibold text-sm mb-1 text-red-700 dark:text-red-200">
                  Error: "Access denied, bad outbound sender"
                </p>
                <p className="text-sm leading-relaxed text-red-600 dark:text-red-300">
                  Microsoft Outlook rejected your outgoing email because your account has been flagged as a bad outbound sender. This typically occurs when your account has a high spam complaint rate, is on a restricted senders list, or has Authenticated SMTP disabled.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What is this + How it works */}
        <section className="mb-10" id="overview">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl
              border border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
                🛡️ What This Issue Is
              </h3>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                360airo automatically pauses campaigns when Microsoft Outlook rejects emails with this error to protect your email reputation and prevent further damage to your sender credibility.
              </p>
            </div>
            <div className="p-4 rounded-xl
              border border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
                ⚙️ How 360airo Handles It
              </h3>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                360airo monitors sent emails and analyzes bounce messages. When Microsoft flags your emails with this error, the platform automatically pauses the affected campaigns until you resolve the underlying issue.
              </p>
            </div>
          </div>
        </section>

        {/* Resolution Steps */}
        <section className="mb-10" id="resolve">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Steps to Resolve the Issue
          </h2>
          <div className="space-y-5">
            {resolveSteps.map((s) => (
              <div key={s.id} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-3 px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <span className="text-xl">{s.icon}</span>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full flex-shrink-0 ${s.labelColor}`}>
                    {s.label}
                  </span>
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                    {s.title}
                  </h3>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
                  {s.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                      <div>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {item.text}
                        </p>
                        {item.link && (
                          <Link
                            href={item.link.href}
                            {...(item.link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="inline-flex items-center gap-1 mt-1 text-xs font-medium
                              text-blue-600 dark:text-blue-400 hover:underline">
                            {item.link.label}
                            {item.link.external && (
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                              </svg>
                            )}
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Prevention Tips */}
        <section className="mb-10" id="prevention">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            How to Prevent Future Pauses
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {preventionTips.map((tip) => (
              <div key={tip.title} className="flex items-start gap-4 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-2xl flex-shrink-0">{tip.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {tip.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {tip.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Reference Links */}
        <section className="mb-10" id="quick-links">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Quick Reference Links
          </h2>
          <div className="space-y-3">
            {[
              {
                icon: "🔍",
                label: "Microsoft Restricted Users Page",
                desc: "Check if your account is currently restricted",
                href: "https://security.microsoft.com/restrictedusers",
              },
              {
                icon: "📖",
                label: "Microsoft 365 Security Documentation",
                desc: "Official Microsoft guide to outbound spam protection",
                href: "https://docs.microsoft.com/en-us/microsoft-365/security",
              },
            ].map((link) => (
              <a key={link.label} href={link.href}
                target="_blank" rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex items-start gap-3">
                  <span className="text-xl flex-shrink-0">{link.icon}</span>
                  <div>
                    <p className="text-sm font-medium transition-colors
                      text-slate-700 dark:text-slate-300
                      group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {link.label}
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">{link.desc}</p>
                  </div>
                </div>
                <svg className="w-4 h-4 flex-shrink-0 text-slate-400 dark:text-slate-600
                  group-hover:text-blue-600 dark:group-hover:text-blue-400"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            ))}
          </div>
        </section>

        {/* Support */}
        <section className="mb-10" id="support">
          <div className="p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
              🙋 Still Experiencing the Error?
            </h3>
            <p className="text-sm leading-relaxed mb-3 text-slate-500 dark:text-slate-400">
              If the "Access denied, bad outbound sender" error persists after completing all steps, contact 360airo support. Please include your sending email address, campaign name, and a copy of the rejection message for fastest resolution.
            </p>
            <a href="mailto:support@360airo.com"
              className="inline-flex items-center gap-1 text-xs font-medium
                text-blue-600 dark:text-blue-400 hover:underline">
              Contact 360airo Support →
            </a>
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-700
          flex items-center justify-between">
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

      {/* TOC */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#error-banner", label: "The Error" },
            { href: "#overview",     label: "What This Is" },
            { href: "#resolve",      label: "Steps to Resolve" },
            { href: "#prevention",   label: "Prevent Future Pauses" },
            { href: "#quick-links",  label: "Quick Reference Links" },
            { href: "#support",      label: "Contact Support" },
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