import Link from "next/link";
import { ChevronRight } from "lucide-react";

const csvColumns = [
  { col: "email",          desc: "The email address to connect" },
  { col: "password",       desc: "Email account password or app password" },
  { col: "smtp_host",      desc: "SMTP server hostname" },
  { col: "smtp_port",      desc: "SMTP port (e.g. 465 or 587)" },
  { col: "imap_host",      desc: "IMAP server hostname" },
  { col: "imap_port",      desc: "IMAP port (e.g. 993)" },
  { col: "from_name",      desc: "Display name shown to recipients" },
  { col: "daily_limit",    desc: "Max emails to send per day from this account" },
  { col: "min_delay",      desc: "Minimum delay between emails (in seconds)" },
  { col: "max_delay",      desc: "Maximum delay between emails (in seconds)" },
];

const limits = [
  { icon: "📨", label: "Max sending quota",   value: "200+ emails per account per upload" },
  { icon: "⏱️", label: "Minimum delay",       value: "Less than 90 seconds" },
  { icon: "⏳", label: "Maximum delay",       value: "Up to 1000 seconds" },
  { icon: "📁", label: "Max file size",       value: "10 MB per CSV upload" },
];

const steps = [
  {
    step: "01",
    icon: "⬇️",
    title: "Download the Sample CSV & Prepare Your File",
    bullets: [
      "Log in to your 360airo account.",
      "Go to Settings → Email Accounts.",
      "Click on Upload Emails (for SMTP/IMAP).",
      "Download the sample CSV file to use as a template.",
    ],
  },
  {
    step: "02",
    icon: "📝",
    title: "Fill In Your SMTP / IMAP Details",
    bullets: [
      "Open the sample CSV and fill in each row with one email account's details.",
      "Follow the exact column structure shown in the sample file.",
      "Each row represents one email account to be connected.",
    ],
  },
  {
    step: "03",
    icon: "📤",
    title: "Upload Your File",
    bullets: [
      "Click Select your file and choose the completed CSV from your computer.",
      "Click Next to proceed to the field mapping step.",
      "Map the CSV columns to the correct 360airo fields and click Next.",
    ],
  },
  {
    step: "04",
    icon: "✅",
    title: "Finalize the Import",
    bullets: [
      "Click Start Import and wait for the upload to complete.",
      "Go to CSV Import Logs to verify the file was uploaded successfully.",
      "Any errors will be flagged per row so you can fix and re-upload.",
    ],
  },
];

const relatedLinks = [
  { label: "SMTP / IMAP Setup",   href: "/docs/channel-setup/smtp-imap" },
  { label: "Connect SendGrid",    href: "/docs/channel-setup/connect-sendgrid" },
];

export default function SmtpImapBulkUploadPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Channel Setup</Link>
          <span>/</span>
          <Link href="/docs/channel-setup/smtp-imap" className="hover:text-blue-500 dark:hover:text-blue-400">SMTP / IMAP</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Bulk Upload Emails via CSV</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Configure SMTP/IMAP Accounts (Bulk Upload via CSV)
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Connect multiple email accounts at once via SMTP/IMAP using a CSV upload for high-deliverability outreach at scale.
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
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Overview
          </h2>
          <p className="text-base leading-relaxed mb-4 text-slate-700 dark:text-slate-300">
            360airo allows you to connect unlimited SMTP/IMAP email accounts — Gmail, Outlook, custom domains, and more — to send and receive emails directly from your own inboxes. This ensures branded, high-trust outreach with full reply tracking and inbox rotation to scale safely.
          </p>
          <div className="p-4 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              💡 Use the bulk CSV upload when you need to onboard <strong>10, 50, or 100+ inboxes</strong> at once — far faster than adding accounts one by one through the UI.
            </p>
          </div>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Step-by-Step Tutorial
          </h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-blue-400/30 dark:hover:border-blue-500/30
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl
                    bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                    {s.step}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
                    {s.title}
                  </h3>
                  <ul className="space-y-1">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="flex-shrink-0 mt-0.5 text-slate-400 dark:text-slate-600">•</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CSV Column Reference */}
        <section className="mb-10" id="csv-structure">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            CSV Column Structure
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Your CSV must follow this exact column structure. Each row represents one email account.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700
                  bg-slate-100 dark:bg-slate-800">
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
                    Column Name
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody>
                {csvColumns.map((row, i) => (
                  <tr key={row.col} className={`border-b border-slate-200 dark:border-slate-700/50
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : ""}`}>
                    <td className="px-4 py-3">
                      <code className="text-xs font-mono px-1.5 py-0.5 rounded
                        bg-slate-200 dark:bg-slate-700
                        text-slate-700 dark:text-slate-300">
                        {row.col}
                      </code>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400">
                      {row.desc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Download sample button */}
          <div className="mt-4">
            <a href="/sample-smtp-imap-upload.csv" download
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
                border border-blue-300 dark:border-blue-500/40
                bg-blue-50 dark:bg-blue-600/10
                text-blue-700 dark:text-blue-300
                hover:bg-blue-100 dark:hover:bg-blue-600/20">
              ⬇️ Download Sample CSV
            </a>
          </div>
        </section>

        {/* Limits */}
        <section className="mb-10" id="limits">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Upload Limits & Constraints
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {limits.map((item) => (
              <div key={item.label} className="flex items-center gap-4 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Important note */}
        <section className="mb-10" id="note">
          <div className="p-5 rounded-xl
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⚠️ Before You Upload
            </h3>
            <ul className="space-y-1.5">
              {[
                "Make sure IMAP is enabled on each email account before uploading.",
                "Use app-specific passwords for accounts with 2-step verification (e.g. Gmail).",
                "Verify SMTP and IMAP hostnames carefully — a typo will fail the connection for that row.",
                "Check the CSV Import Logs after upload to identify and fix any rows with errors.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-amber-600 dark:text-amber-300">
                  <span className="flex-shrink-0 mt-0.5">•</span>
                  {item}
                </li>
              ))}
            </ul>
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
          <Link href="/docs/channel-setup/smtp-imap"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← SMTP / IMAP
          </Link>
          <Link href="/docs/channel-setup/connect-sendgrid"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Connect SendGrid <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",       label: "Overview" },
            { href: "#steps",          label: "Step-by-Step Tutorial" },
            { href: "#csv-structure",  label: "CSV Column Structure" },
            { href: "#limits",         label: "Upload Limits" },
            { href: "#note",           label: "Before You Upload" },
            { href: "#related",        label: "Related Articles" },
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