import Link from "next/link";

export default function CommonIssuesMicrosoft365Page() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/troubleshooting" className="hover:text-blue-500 dark:hover:text-blue-400">Troubleshooting</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Common Issues With Microsoft 365 Emails</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Common Issues With Microsoft 365 Emails
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Resolve the "Access denied, traffic not accepted from this IP" error when sending emails through Office 365 in 360airo cold email campaigns.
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
                  Error: 5.7.708 — "Access denied, traffic not accepted from this IP"
                </p>
                <p className="text-sm leading-relaxed text-red-600 dark:text-red-300">
                  All outgoing emails are being rejected with this message. This means Microsoft has flagged the sending IP as low-reputation or restricted for outbound traffic.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What causes it */}
        <section className="mb-10" id="cause">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What Causes This Error?
          </h2>
          <div className="p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-sm leading-relaxed mb-3 text-slate-600 dark:text-slate-400">
              The IP address involved belongs to <strong>Microsoft</strong>. 360airo uses the Microsoft API to send outgoing emails on your behalf. This error is most commonly seen with:
            </p>
            <ul className="space-y-2">
              {[
                "Outlook / Microsoft 365 subscriptions that are currently on a free trial",
                "Newly subscribed Microsoft 365 accounts that haven't yet established a sending reputation",
                "GoDaddy-managed Microsoft 365 accounts without email forwarding enabled",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Microsoft doc callout */}
          <div className="mt-4 p-4 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200 mb-2">
              📖 Microsoft documents this exact error in their official support documentation:
            </p>
            <blockquote className="border-l-2 border-blue-400 dark:border-blue-500 pl-4 italic text-sm text-blue-700 dark:text-blue-300 mb-3">
              "This error can happen when you are trying out a Microsoft 365 trial tenant. If you receive this error before you can purchase licenses, contact support to request an exception for the low reputation IP address until you're able to purchase licenses."
            </blockquote>
            <a href="https://docs.microsoft.com/en-us/exchange/mail-flow-best-practices/non-delivery-reports-in-exchange-online/fix-error-code-5-7-700-through-5-7-750#57708-access-denied-traffic-not-accepted-from-this-ip"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium
                text-blue-600 dark:text-blue-400 hover:underline">
              View Microsoft Documentation for Error 5.7.708 →
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </section>

        {/* Resolution — split by account type */}
        <section className="mb-10" id="resolution">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Resolution — Based on How You Purchased Microsoft 365
          </h2>

          {/* Path 1 — Direct from Microsoft */}
          <div className="mb-5 rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <span className="text-xl">🏢</span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full
                bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                Signed up directly on Microsoft's website
              </span>
            </div>
            <div className="px-5 py-5 bg-slate-50 dark:bg-slate-800/20 space-y-4">
              <div className="flex items-start gap-2">
                <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  If your Microsoft 365 subscription is currently on a <strong>free trial</strong>, upgrading to a paid subscription has been observed to resolve this error. Microsoft's infrastructure assigns better IP reputation to paid accounts.
                </p>
              </div>
              <div className="p-4 rounded-xl
                border border-amber-200 dark:border-amber-500/30
                bg-amber-50 dark:bg-amber-500/10">
                <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
                  ⚠️ <strong>Before upgrading your plan</strong>, we strongly recommend contacting{" "}
                  <a href="https://support.microsoft.com/en-us"
                    target="_blank" rel="noopener noreferrer"
                    className="font-medium underline hover:no-underline">
                    Microsoft Support
                  </a>{" "}
                  first. They are best positioned to resolve this issue and may be able to grant an IP exception without requiring you to upgrade immediately.
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  As documented by Microsoft: you can <strong>request an exception</strong> for the low-reputation IP address from Microsoft Support while you are still on a trial, allowing you to continue sending before purchasing a full licence.
                </p>
              </div>
              <a href="https://support.microsoft.com/en-us"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium
                  text-blue-600 dark:text-blue-400 hover:underline">
                Contact Microsoft Support →
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>

          {/* Path 2 — GoDaddy */}
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <span className="text-xl">🛒</span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full
                bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                Purchased Microsoft 365 via GoDaddy
              </span>
            </div>
            <div className="px-5 py-5 bg-slate-50 dark:bg-slate-800/20 space-y-4">
              <div className="flex items-start gap-2">
                <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  For GoDaddy-managed Microsoft 365 accounts, <strong>enabling email forwarding</strong> has been observed to resolve this "traffic not accepted" error. This adjusts GoDaddy's outbound spam filter policy, which can be overly restrictive by default.
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Follow GoDaddy's official guide to edit your outbound spam filter policy for email forwarding:
                </p>
              </div>
              <a href="https://www.godaddy.com/help/edit-my-outbound-spam-filter-policy-for-email-forwarding-40080"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium
                  text-blue-600 dark:text-blue-400 hover:underline">
                GoDaddy: Edit Outbound Spam Filter Policy for Email Forwarding →
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* Quick Summary */}
        <section className="mb-10" id="summary">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Quick Resolution Summary
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="grid grid-cols-3 px-5 py-2
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Scenario</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Cause</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Fix</p>
            </div>
            {[
              {
                scenario: "Microsoft trial account",
                cause: "Low-reputation IP assigned to trial tenants",
                fix: "Contact Microsoft Support for IP exception or upgrade to paid",
                rowColor: "bg-slate-50 dark:bg-slate-800/20",
              },
              {
                scenario: "New Microsoft 365 account",
                cause: "No established sending reputation yet",
                fix: "Contact Microsoft Support; allow time for reputation to build",
                rowColor: "bg-white dark:bg-slate-800/40",
              },
              {
                scenario: "GoDaddy-managed account",
                cause: "GoDaddy outbound spam filter too restrictive",
                fix: "Enable email forwarding via GoDaddy outbound spam filter settings",
                rowColor: "bg-slate-50 dark:bg-slate-800/20",
              },
            ].map((row) => (
              <div key={row.scenario} className={`grid grid-cols-3 px-5 py-3
                border-t border-slate-200 dark:border-slate-700/50 ${row.rowColor}`}>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300 pr-3">{row.scenario}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 pr-3">{row.cause}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{row.fix}</p>
              </div>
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
              If the error persists after following the steps above, contact 360airo support with your Microsoft account email address, subscription type, and a copy of the rejection bounce message for fastest resolution.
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
            { href: "#cause",        label: "What Causes This?" },
            { href: "#resolution",   label: "Resolution by Account Type" },
            { href: "#summary",      label: "Quick Summary Table" },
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