import Link from "next/link";
import { ChevronRight } from "lucide-react";

const senderIssues = [
  {
    icon: "🚫",
    title: "Spam-Blocked Domain or IP",
    desc: "Email providers may block your domain or IP address if they detect spammy sending behavior — such as high bounce rates, spam complaints, or bulk unsolicited messages.",
  },
  {
    icon: "❌",
    title: "Invalid Recipient Address",
    desc: "The recipient's email address might not exist, has a typo, or has been deactivated. Sending to invalid addresses increases your bounce rate and damages sender reputation.",
  },
  {
    icon: "🛡️",
    title: "Recipient Server Policies",
    desc: "The recipient's email server may have policies that actively reject emails from certain senders, domains, or IP ranges that haven't established a trusted reputation.",
  },
];

const receiverIssues = [
  {
    icon: "📨",
    title: "Incorrect MX Records (Most Common)",
    desc: "Misconfigured MX records direct your emails to the wrong mail server, causing them to be rejected. This is the most frequent cause of the 550 5.4.1 error.",
  },
  {
    icon: "⚙️",
    title: "Domain Configuration Issues",
    desc: "Problems with domain setup in services like Microsoft 365 or Google Workspace — such as missing SPF, DKIM, or DMARC records — can cause delivery failures.",
  },
  {
    icon: "🔒",
    title: "Directory-Based Edge Blocking (DBEB)",
    desc: "Misconfigurations in Microsoft's DBEB feature can cause valid emails to be rejected at the edge before they even reach the mailbox.",
  },
  {
    icon: "🔄",
    title: "Hybrid Deployment Configuration Issues",
    desc: "Problems in the setup between on-premises Exchange and Exchange Online in a hybrid environment can disrupt mail flow and trigger 550 errors.",
  },
];

const fixSteps = [
  {
    step: "01",
    icon: "📊",
    category: "Sender",
    categoryColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    title: "Check Your Sending Practices",
    items: [
      "Log in to 360airo and navigate to the Campaigns tab.",
      "Review your email content for spammy words (e.g., \"free,\" \"urgent\") and replace them with professional language.",
      "Limit sending volume to 50–100 emails per day for new domains to build a healthy sending reputation.",
      "Use 360airo's analytics to monitor bounce rates and adjust sending frequency if bounce rates are high.",
    ],
  },
  {
    step: "02",
    icon: "✅",
    category: "Sender",
    categoryColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    title: "Verify Recipient Email Addresses",
    items: [
      "Go to the Prospects tab in 360airo.",
      "Upload your email list and use the built-in verification tool to check for invalid addresses.",
      "Remove or correct any flagged addresses before launching your campaign.",
    ],
  },
  {
    step: "03",
    icon: "✏️",
    category: "Sender",
    categoryColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    title: "Adjust Email Content",
    items: [
      "Open your campaign in 360airo and edit the email template.",
      "Ensure the subject line is clear and relevant (e.g., \"Meeting Request\" instead of \"Amazing Offer!!\").",
      "Add personalization variables such as the recipient's first name to improve engagement and reduce spam filter triggers.",
    ],
  },
  {
    step: "04",
    icon: "🤝",
    category: "Sender",
    categoryColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    title: "Contact Recipients (If Possible)",
    items: [
      "If you know the recipient, ask them to add your sending domain to their trusted senders list.",
      "Use 360airo's LinkedIn outreach feature to send a connection message requesting this, if applicable.",
    ],
  },
  {
    step: "05",
    icon: "🌍",
    category: "Receiver",
    categoryColor: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    title: "Verify MX Records",
    items: [
      "Access your domain provider's DNS settings (e.g., GoDaddy, Namecheap, Cloudflare).",
      "For Google Workspace: ensure MX records point to ASPMX.L.GOOGLE.COM and its alternates.",
      "For Microsoft 365: ensure MX records point to <yourdomain>.mail.protection.outlook.com.",
      "Save changes and wait 24–48 hours for DNS propagation to complete.",
    ],
  },
  {
    step: "06",
    icon: "🔐",
    category: "Receiver",
    categoryColor: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    title: "Check Domain Setup (SPF / DKIM / DMARC)",
    items: [
      "Log in to your email provider (Google Workspace or Microsoft 365).",
      "Use their built-in troubleshooting tools to verify your domain is correctly set up.",
      "Fix any missing or misconfigured SPF, DKIM, or DMARC records by following your provider's instructions.",
    ],
  },
  {
    step: "07",
    icon: "🏢",
    category: "Receiver",
    categoryColor: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    title: "Review Directory-Based Edge Blocking (DBEB)",
    items: [
      "If using Microsoft 365, log in to the Exchange Admin Center.",
      "Navigate to Mail Flow → Accepted Domains and ensure your domain is listed.",
      "Check Transport Rules and Edge Server settings to confirm emails from your domain are not being blocked.",
    ],
  },
  {
    step: "08",
    icon: "🔄",
    category: "Receiver",
    categoryColor: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    title: "Fix Hybrid Deployment Issues",
    items: [
      "If using a hybrid Exchange setup, run the Hybrid Configuration Wizard from the Exchange Admin Center.",
      "Verify that both Send and Receive connectors are correctly configured between on-premises Exchange and Exchange Online.",
    ],
  },
];

const mxRecords = [
  {
    provider: "Google Workspace",
    icon: "🔵",
    records: [
      { priority: "1",  value: "ASPMX.L.GOOGLE.COM" },
      { priority: "5",  value: "ALT1.ASPMX.L.GOOGLE.COM" },
      { priority: "5",  value: "ALT2.ASPMX.L.GOOGLE.COM" },
      { priority: "10", value: "ALT3.ASPMX.L.GOOGLE.COM" },
      { priority: "10", value: "ALT4.ASPMX.L.GOOGLE.COM" },
    ],
  },
  {
    provider: "Microsoft 365",
    icon: "🟦",
    records: [
      { priority: "0", value: "<yourdomain>.mail.protection.outlook.com" },
    ],
  },
];

// ✅ Microsoft Consent Approval removed
const relatedLinks = [
  {
    label: "Setup New Domain in SendGrid",
    href: "/docs/channel-setup/email-troubleshoot/setup-new-domain-sendgrid",
  },
  {
    label: "Email Troubleshoot",
    href: "/docs/channel-setup/email-troubleshoot",
  },
];

export default function Error550541Page() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Channel Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Microsoft 550 5.4.1 Error</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Microsoft Emails Getting Rejected with "550 5.4.1" Error
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Resolve the 550 5.4.1 recipient address rejected error to ensure your cold email campaigns reach inboxes. Step-by-step troubleshooting guide.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is this error */}
        <section className="mb-10" id="what-is-it">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What is the 550 5.4.1 Error?
          </h2>
          <div className="p-5 rounded-xl
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10 mb-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">🚨</span>
              <div>
                <p className="font-semibold text-sm mb-1 text-red-700 dark:text-red-200">
                  Error: 550 5.4.1 Recipient Address Rejected: Access Denied
                </p>
                <p className="text-sm leading-relaxed text-red-600 dark:text-red-300">
                  This error means an email was rejected due to sender or receiver-side issues — such as spam flags, misconfigured DNS records, or server policies. Fixing it ensures your 360airo cold email campaigns successfully reach recipients' inboxes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Causes */}
        <section className="mb-10" id="causes">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Reasons for the 550 5.4.1 Error
          </h2>

          {/* Sender Issues */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-full
                bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                Sender Issues
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400">Problems originating from your side</p>
            </div>
            <div className="space-y-3">
              {senderIssues.map((item) => (
                <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Receiver Issues */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-full
                bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                Receiver Issues
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400">Problems on the recipient's side</p>
            </div>
            <div className="space-y-3">
              {receiverIssues.map((item) => (
                <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works overview */}
        <section className="mb-8" id="how-it-works">
          <div className="p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              💡 How to Approach This Fix
            </h3>
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              The steps below cover both <strong>sender-side</strong> (your 360airo setup) and <strong>receiver-side</strong> (recipient's configuration) solutions. Work through them in order — most 550 5.4.1 errors are resolved by Steps 1–3. You can also reverse these steps to undo changes if needed.
            </p>
          </div>
        </section>

        {/* Fix Steps */}
        <section className="mb-10" id="fix-steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Step-by-Step Fix Instructions
          </h2>
          <div className="space-y-4">
            {fixSteps.map((s) => (
              <div key={s.step} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                {/* Step header */}
                <div className="flex items-center gap-4 px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                    bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <div className="flex items-center gap-2 flex-1">
                    <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-600">
                      {s.step}
                    </span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                      {s.title}
                    </h3>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${s.categoryColor}`}>
                    {s.category}
                  </span>
                </div>
                {/* Step body */}
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20">
                  <ul className="space-y-2">
                    {s.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="flex-shrink-0 mt-1 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* MX Record Reference */}
        <section className="mb-10" id="mx-reference">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            MX Record Reference
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Use these correct MX record values when verifying or reconfiguring your DNS settings:
          </p>
          <div className="space-y-4">
            {mxRecords.map((provider) => (
              <div key={provider.provider} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-2 px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <span className="text-base">{provider.icon}</span>
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                    {provider.provider}
                  </h3>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full ml-1
                    bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                    MX
                  </span>
                </div>
                <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
                  {provider.records.map((rec, i) => (
                    <div key={i} className={`flex items-center gap-6 px-5 py-3
                      ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                      <div className="flex-shrink-0 w-20">
                        <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">Priority</p>
                        <p className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">{rec.priority}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">Mail Server</p>
                        <code className="text-xs font-mono text-slate-600 dark:text-slate-400">{rec.value}</code>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Success callout */}
        <section className="mb-10" id="resolution">
          <div className="p-5 rounded-xl
            border border-green-300 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-2 text-green-700 dark:text-green-200">
              🎉 Error Resolved?
            </h3>
            <p className="text-sm leading-relaxed text-green-700 dark:text-green-200">
              By addressing the potential issues above and following the recommended steps, you should be able to fully resolve the <strong>"550 5.4.1 Recipient Address Rejected: Access Denied"</strong> error and resume sending campaigns through 360airo without delivery failures.
            </p>
          </div>
        </section>

        {/* Support */}
        <section className="mb-10" id="support">
          <div className="p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
              🙋 Still Getting the Error?
            </h3>
            <p className="text-sm leading-relaxed mb-3 text-slate-500 dark:text-slate-400">
              If the error persists after following all steps, contact the 360airo support team. Share your domain name, sending email account, and a copy of the bounce/rejection message for fastest resolution.
            </p>
            <a href="mailto:support@360airo.com"
              className="inline-flex items-center gap-1 text-xs font-medium
                text-blue-600 dark:text-blue-400 hover:underline">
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
        <div className="pt-8 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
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
            { href: "#what-is-it",   label: "What is the Error?" },
            { href: "#causes",       label: "Causes" },
            { href: "#how-it-works", label: "How to Approach" },
            { href: "#fix-steps",    label: "Step-by-Step Fix" },
            { href: "#mx-reference", label: "MX Record Reference" },
            { href: "#resolution",   label: "Error Resolved?" },
            { href: "#support",      label: "Contact Support" },
            { href: "#related",      label: "Related Articles" },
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