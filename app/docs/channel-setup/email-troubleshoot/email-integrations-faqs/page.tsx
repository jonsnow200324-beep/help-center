import Link from "next/link";
import { ChevronRight } from "lucide-react";

const faqs = [
  {
    id: "providers",
    icon: "📧",
    question: "What email providers can I integrate with 360airo?",
    answer: (
      <div className="space-y-2">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          360airo supports all major email providers, including:
        </p>
        <div className="flex flex-wrap gap-2 py-1">
          {["Gmail", "Outlook", "Microsoft 365", "Mailgun", "SendGrid", "Rediff", "Any SMTP/IMAP Service"].map((p) => (
            <span key={p} className="text-xs font-medium px-2.5 py-1 rounded-full
              bg-slate-200 dark:bg-slate-700
              text-slate-700 dark:text-slate-300">
              {p}
            </span>
          ))}
        </div>
        <div className="flex items-start gap-2 p-3 rounded-lg mt-1
          border border-amber-200 dark:border-amber-500/30
          bg-amber-50 dark:bg-amber-500/10">
          <span className="flex-shrink-0 text-base">⚠️</span>
          <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-200">
            <strong>Note:</strong> 360airo supports only <strong>work/professional email accounts</strong>. Free personal accounts (e.g., @gmail.com, @yahoo.com, @outlook.com) are not supported.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "connect",
    icon: "🔌",
    question: "How do I connect my email account to 360airo?",
    answer: (
      <div className="space-y-2">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          You can connect your email account by navigating to:
        </p>
        <div className="flex flex-wrap items-center gap-1.5 py-1">
          {["Settings", "Team Settings", "Email Accounts", "Add Email Account"].map((seg, i, arr) => (
            <span key={seg} className="flex items-center gap-1.5">
              <code className="text-xs font-mono px-2 py-1 rounded
                bg-slate-200 dark:bg-slate-700
                text-slate-700 dark:text-slate-300">
                {seg}
              </code>
              {i < arr.length - 1 && (
                <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
              )}
            </span>
          ))}
        </div>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Then follow the authentication steps for your specific email provider.
        </p>
      </div>
    ),
  },
  {
    id: "multiple",
    icon: "📬",
    question: "Can I integrate multiple email accounts?",
    answer: (
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        Yes — 360airo allows you to connect <strong>unlimited email accounts</strong> on any plan. You can also take advantage of 360airo&apos;s <strong>inbox rotation</strong> feature to distribute campaign sends across multiple inboxes.
      </p>
    ),
  },
  {
    id: "inbox-rotation",
    icon: "🔄",
    question: "Does 360airo support inbox rotation?",
    answer: (
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        Yes! 360airo offers <strong>inbox rotation</strong>, which lets you distribute outgoing emails across multiple connected inboxes. This improves deliverability, reduces the risk of hitting daily sending limits, and helps you avoid spam filters by spreading volume across accounts.
      </p>
    ),
  },
  {
    id: "integration-fails",
    icon: "❌",
    question: "What happens if my email integration fails?",
    answer: (
      <div className="space-y-3">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          If your email integration fails, try the following in order:
        </p>
        <ul className="space-y-2">
          {[
            "Check if you have enabled app access for third-party tools (required by some providers like Google).",
            "Verify that no filters or security settings in your email account are blocking external SMTP/IMAP access.",
            "Double-check your SMTP/IMAP server settings, port numbers, and encryption type.",
            "If your account uses an app-specific password, ensure it hasn't expired or been revoked — contact your admin or ESP if needed.",
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item}</p>
            </li>
          ))}
        </ul>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          You can also try reconnecting via <strong>Settings → Team Settings → Email Accounts → Reconnect</strong>. If the issue persists, contact{" "}
          <a href="mailto:support@360airo.com" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
            360airo support
          </a>.
        </p>
      </div>
    ),
  },
  {
    id: "warmup",
    icon: "🔥",
    question: "Can I warm up my emails through 360airo?",
    answer: (
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        Yes — 360airo offers email warm-up functionality. You can integrate your connected email accounts into the warm-up flow to gradually build sender reputation, improve inbox placement, and avoid spam filters before launching high-volume campaigns.
      </p>
    ),
  },
  {
    id: "custom-domain",
    icon: "🌍",
    question: "Can I use a custom domain for sending emails?",
    answer: (
      <div className="space-y-2">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Yes. You can send emails from your own custom domain by configuring the following DNS authentication records for improved deliverability:
        </p>
        <div className="flex flex-wrap gap-2 py-1">
          {["SPF", "DKIM", "DMARC"].map((rec) => (
            <span key={rec} className="text-xs font-mono font-bold px-2.5 py-1 rounded-full
              bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
              {rec}
            </span>
          ))}
        </div>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          You can also purchase a secondary sending domain and email accounts directly within 360airo in just a few minutes.
        </p>
      </div>
    ),
  },
  {
    id: "change-account",
    icon: "🔀",
    question: "Can I change my integrated email account later?",
    answer: (
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        Yes. You can disconnect any connected email account and integrate a new one at any time by going to <strong>Settings → Email Accounts</strong> and selecting the account you wish to remove or replace.
      </p>
    ),
  },
  {
    id: "security",
    icon: "🔒",
    question: "What security measures does 360airo use for email integration?",
    answer: (
      <div className="space-y-2">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          360airo ensures secure email integration through multiple layers of protection:
        </p>
        <ul className="space-y-2">
          {[
            "OAuth 2.0 authentication for supported providers (Google, Microsoft)",
            "Encrypted connections (TLS/SSL) for all SMTP and IMAP communication",
            "Compliance with each email provider's security policies and API usage guidelines",
            "App-specific passwords for providers that require them",
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <svg className="w-3.5 h-3.5 flex-shrink-0 mt-0.5
                text-green-500 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item}</p>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: "crm",
    icon: "🗂️",
    question: "Can I integrate my email with a CRM through 360airo?",
    answer: (
      <div className="space-y-2">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Yes. 360airo integrates with major CRM platforms, allowing seamless data sync between your email campaigns and your CRM:
        </p>
        <div className="flex flex-wrap gap-2 py-1">
          {["HubSpot", "Pipedrive", "Salesforce", "Zoho CRM"].map((crm) => (
            <span key={crm} className="text-xs font-medium px-2.5 py-1 rounded-full
              bg-slate-200 dark:bg-slate-700
              text-slate-700 dark:text-slate-300">
              {crm}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "email-bot",
    icon: "🤖",
    question: "What is an email bot and how does it affect tracking?",
    answer: (
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        An email bot is an automated system that can open emails, click links, or send auto-replies — which may trigger an &quot;opened&quot; or &quot;clicked&quot; status in 360airo even if the actual recipient hasn&apos;t seen the email. Some email security services also auto-open emails to scan them for spam or malware. If a prospect&apos;s engagement data looks unusual, check their spam folder for delivery issues or consider that their mail server may use automated scanning.
      </p>
    ),
  },
  {
    id: "free-email",
    icon: "🚫",
    question: "Can I use a business Gmail address like mycompany@gmail.com?",
    answer: (
      <div className="space-y-2">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          No. 360airo requires a <strong>work email with a business domain</strong> to register and send campaigns.
        </p>
        <div className="grid grid-cols-2 gap-3 mt-1">
          <div className="p-3 rounded-lg
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <p className="text-xs font-semibold mb-1 text-red-600 dark:text-red-300">❌ Not Supported</p>
            {["john@gmail.com", "john@yahoo.com", "john@outlook.com"].map((e) => (
              <p key={e} className="text-xs font-mono text-red-500 dark:text-red-400">{e}</p>
            ))}
          </div>
          <div className="p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <p className="text-xs font-semibold mb-1 text-green-600 dark:text-green-300">✅ Supported</p>
            {["john@yourcompany.com", "john@yourstartup.io", "john@yourbrand.co"].map((e) => (
              <p key={e} className="text-xs font-mono text-green-600 dark:text-green-400">{e}</p>
            ))}
          </div>
        </div>
      </div>
    ),
  },
];

export default function EmailIntegrationsFAQsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Channel Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Email Integrations FAQs</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Email Integrations FAQs
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Answers to the most common questions about connecting your email account to 360airo — covering setup, security, daily limits, and troubleshooting.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* FAQ count */}
        <div className="flex items-center gap-2 mb-6">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full
            bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
            {faqs.length} Questions
          </span>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Click any question to jump to the answer
          </p>
        </div>

        {/* FAQ List */}
        <section className="mb-10" id="faqs">
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                id={faq.id}
                className="rounded-xl overflow-hidden
                  border border-slate-200 dark:border-slate-700/60
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  transition-colors"
              >
                {/* Question */}
                <div className="flex items-center gap-3 px-5 py-4
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <span className="text-xl flex-shrink-0">{faq.icon}</span>
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white leading-snug">
                    {faq.question}
                  </h3>
                </div>
                {/* Answer */}
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20">
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Still have questions */}
        <section className="mb-10" id="support">
          <div className="p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
              🙋 Still Have a Question?
            </h3>
            <p className="text-sm leading-relaxed mb-3 text-slate-500 dark:text-slate-400">
              If your question isn&apos;t covered above, reach out to the 360airo support team. We&apos;re happy to help you get your email integration set up and your campaigns running smoothly.
            </p>
            <a
              href="mailto:support@360airo.com"
              className="inline-flex items-center gap-1 text-xs font-medium
                text-blue-600 dark:text-blue-400 hover:underline"
            >
              Contact 360airo Support →
            </a>
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-700
          flex items-center justify-between">
          <p className="text-sm text-slate-500">Did this page help you?</p>
          <div className="flex gap-3">
            <button
              type="button"
              className="px-4 py-1.5 rounded-lg text-sm transition-all
                border border-slate-300 dark:border-slate-600
                text-slate-600 dark:text-slate-400
                hover:border-green-500 hover:text-green-600 dark:hover:text-green-400"
            >
              👍 Yes
            </button>
            <button
              type="button"
              className="px-4 py-1.5 rounded-lg text-sm transition-all
                border border-slate-300 dark:border-slate-600
                text-slate-600 dark:text-slate-400
                hover:border-red-500 hover:text-red-600 dark:hover:text-red-400"
            >
              👎 No
            </button>
          </div>
        </div>

      </article>

      {/* TOC — FAQ jump links */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          Questions
        </p>
        <ul className="space-y-1.5">
          {faqs.map((faq) => (
            <li key={faq.id}>
              <a
                href={`#${faq.id}`}
                className="flex items-start gap-1.5 text-xs py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400"
              >
                <span className="flex-shrink-0">{faq.icon}</span>
                <span className="leading-snug">{faq.question.replace("?", "")}</span>
              </a>
            </li>
          ))}
          <li className="pt-2 border-t border-slate-200 dark:border-slate-700">
            <a
              href="#support"
              className="text-xs block py-0.5 transition-colors
                text-slate-500 dark:text-slate-400
                hover:text-blue-600 dark:hover:text-blue-400"
            >
              🙋 Still Have a Question?
            </a>
          </li>
        </ul>
      </aside>
    </div>
  );
}