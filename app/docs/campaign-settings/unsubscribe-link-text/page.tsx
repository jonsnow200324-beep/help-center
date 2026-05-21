import Link from "next/link";
import { ChevronRight } from "lucide-react";

const methods = [
  {
    id: "email-body",
    icon: "✍️",
    number: "01",
    title: "In the Email Body",
    badge: "Merge Tag",
    badgeColor: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
    summary: "Insert an unsubscribe link anywhere inside your email content using a merge tag.",
    steps: [
      "Open the email editor for your campaign step.",
      "Place your cursor at the exact location in the email body where you want the unsubscribe link to appear.",
      "Click the Insert Merge Tag button in the toolbar.",
      "Select the unsubscribe_link merge tag from the dropdown.",
      "The merge tag will be inserted at your cursor position and will automatically render as a clickable unsubscribe link when the email is sent.",
    ],
  },
  {
    id: "campaign-settings",
    icon: "⚙️",
    number: "02",
    title: "In Campaign Settings",
    badge: "Campaign Level",
    badgeColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    summary: "Add a standardised unsubscribe link or text automatically appended to the end of every email in the campaign.",
    steps: [
      "Select the campaign you are sending emails from and go to Channel Setup.",
      "Find the Unsubscribe option and select either the Unsubscribe Link or Unsubscribe Text radio button depending on your preference.",
      "Edit the text in the box to personalise the unsubscribe message if required.",
      "Click Save — the unsubscribe option will now be automatically appended to all emails in this campaign.",
    ],
  },
];

const mergeTagExample = `Hi {{first_name}},

I wanted to reach out about...

[Your email content here]

Best regards,
{{sender_name}}

{{unsubscribe_link}}`;

const navPath = [
  "Campaign",
  "Channel Setup",
  "Unsubscribe Option",
  "Select Link or Text",
  "Edit Text",
  "Save",
];

const tocItems = [
  { href: "#overview",          label: "Overview" },
  { href: "#compliance",        label: "🛡️ Compliance" },
  { href: "#methods-overview",  label: "Two Methods" },
  { href: "#email-body",        label: "Method 01 — Email Body" },
  { href: "#campaign-settings", label: "Method 02 — Campaign Settings" },
  { href: "#duplicate-warning", label: "⚠️ Avoid Duplicates" },
  { href: "#comparison",        label: "Which Method to Use?" },
];

export default function UnsubscribeLinkTextPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaign-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Campaign Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Unsubscribe Link / Text</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Unsubscribe Link / Text
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to add unsubscribe links or text to your 360airo campaign emails. Two methods
          available — insert directly in the email body via merge tag, or configure once at the
          campaign settings level.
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
            360airo gives you full control over how unsubscribe options are presented to your
            prospects. You can add an unsubscribe link or text in{" "}
            <strong>two different places</strong> — inside the email body itself, or appended
            automatically via campaign settings.
          </p>
        </section>

        {/* Compliance note */}
        <section className="mb-10" id="compliance">
          <div className="p-5 rounded-xl border border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-2 text-green-700 dark:text-green-200">
              🛡️ Compliance Best Practice
            </h3>
            <p className="text-sm leading-relaxed text-green-700 dark:text-green-200">
              Including an unsubscribe option in every cold email is a best practice for compliance
              with CAN-SPAM, GDPR, and other email regulations. It also protects your sender
              reputation by giving recipients a clean opt-out path rather than marking your email
              as spam.
            </p>
          </div>
        </section>

        {/* Two methods overview cards */}
        <section className="mb-10" id="methods-overview">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Two Ways to Add an Unsubscribe Option
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {methods.map((m) => (
              <a
                key={m.id}
                href={`#${m.id}`}
                className="group flex items-start gap-4 p-4 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-2xl flex-shrink-0">{m.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      {m.number}
                    </span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${m.badgeColor}`}>
                      {m.badge}
                    </span>
                  </div>
                  <p className="font-semibold text-sm mb-1 transition-colors text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {m.title}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {m.summary}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Method 1 — Email Body */}
        <section className="mb-10" id="email-body">
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
              <span className="text-2xl">✍️</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                    Method 01
                  </span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300">
                    Merge Tag
                  </span>
                </div>
                <h2 className="font-bold text-base text-slate-900 dark:text-white">
                  In the Email Body
                </h2>
              </div>
            </div>

            {/* Steps */}
            <div className="px-5 py-4 space-y-2 bg-slate-50 dark:bg-slate-800/20">
              {methods[0].steps.map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center mt-0.5 bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                    {i + 1}
                  </span>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 pt-0.5">
                    {step}
                  </p>
                </div>
              ))}
            </div>

            {/* Merge tag example */}
            <div className="px-5 pb-5 bg-slate-50 dark:bg-slate-800/20">
              <p className="text-xs font-semibold uppercase tracking-widest mb-2 text-slate-400 dark:text-slate-500">
                Example Email with Merge Tag
              </p>
              <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700/60">
                <div className="px-3 py-2 flex items-center gap-2 bg-slate-200 dark:bg-slate-700 border-b border-slate-300 dark:border-slate-600">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    email-body.txt
                  </span>
                </div>
                <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto bg-slate-900 dark:bg-slate-950 text-slate-300 dark:text-slate-400">
                  {mergeTagExample.split("\n").map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.includes("{{unsubscribe_link}}")
                          ? "text-purple-400 dark:text-purple-300 font-bold"
                          : line.includes("{{")
                          ? "text-blue-400 dark:text-blue-300"
                          : ""
                      }
                    >
                      {line || "\u00A0"}
                    </div>
                  ))}
                </pre>
              </div>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
                <span className="text-purple-500 dark:text-purple-400 font-mono font-bold">
                  {"{{unsubscribe_link}}"}
                </span>{" "}
                renders as a live clickable link when the email is delivered.
              </p>
            </div>
          </div>
        </section>

        {/* Method 2 — Campaign Settings */}
        <section className="mb-10" id="campaign-settings">
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
              <span className="text-2xl">⚙️</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                    Method 02
                  </span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                    Campaign Level
                  </span>
                </div>
                <h2 className="font-bold text-base text-slate-900 dark:text-white">
                  In Campaign Settings
                </h2>
              </div>
            </div>

            {/* Nav path */}
            <div className="px-5 pt-4 pb-2 bg-slate-50 dark:bg-slate-800/20">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Navigation path:</p>
              <div className="flex flex-wrap items-center gap-1.5 mb-4">
                {navPath.map((seg, i) => (
                  <span key={`nav-${seg}-${i}`} className="flex items-center gap-1.5">
                    <code
                      className={`text-xs font-mono px-2 py-1 rounded ${
                        i === navPath.length - 1
                          ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                          : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {seg}
                    </code>
                    {i < navPath.length - 1 && (
                      <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Steps */}
            <div className="px-5 pb-4 space-y-2 bg-slate-50 dark:bg-slate-800/20">
              {methods[1].steps.map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center mt-0.5 bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                    {i + 1}
                  </span>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 pt-0.5">
                    {step}
                  </p>
                </div>
              ))}
            </div>

            {/* Link vs Text visual */}
            <div className="px-5 pb-5 bg-slate-50 dark:bg-slate-800/20">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-slate-400 dark:text-slate-500">
                Link vs Text — What&apos;s the Difference?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl border border-purple-200 dark:border-purple-500/30 bg-purple-50 dark:bg-purple-500/10">
                  <p className="text-xs font-bold mb-2 text-purple-700 dark:text-purple-300">
                    🔗 Unsubscribe Link
                  </p>
                  <p className="text-xs leading-relaxed text-purple-700/80 dark:text-purple-300/80 mb-2">
                    A clickable hyperlink appended to the end of the email. Clean and minimal.
                  </p>
                  <div className="p-2 rounded bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-500/30">
                    <p className="text-xs text-blue-600 dark:text-blue-400 underline">
                      Click here to unsubscribe
                    </p>
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-600/10">
                  <p className="text-xs font-bold mb-2 text-blue-700 dark:text-blue-300">
                    📝 Unsubscribe Text
                  </p>
                  <p className="text-xs leading-relaxed text-blue-700/80 dark:text-blue-300/80 mb-2">
                    A plain text message with an unsubscribe option. More conversational and
                    personalised.
                  </p>
                  <div className="p-2 rounded bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-500/30">
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      If you&apos;d prefer not to receive these emails, reply with
                      &quot;unsubscribe&quot;.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Duplicate warning */}
        <section className="mb-10" id="duplicate-warning">
          <div className="p-5 rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⚠️ Avoid Duplicate Unsubscribe Links
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              If you have set an unsubscribe link in <strong>both</strong> the email body (via the{" "}
              <code className="text-xs font-mono bg-amber-100 dark:bg-amber-900/40 px-1 py-0.5 rounded">
                {"{{unsubscribe_link}}"}
              </code>{" "}
              merge tag) <strong>and</strong> in Campaign Settings, your sent emails will contain{" "}
              <strong>two unsubscribe links</strong>. Choose one method per campaign to keep your
              emails clean.
            </p>
          </div>
        </section>

        {/* Quick comparison */}
        <section className="mb-10" id="comparison">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Which Method Should I Use?
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="grid grid-cols-3 px-5 py-2 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Scenario</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Best Method</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Why</p>
            </div>
            {[
              {
                scenario: "You want control over exact placement",
                method: "Email Body Merge Tag",
                why: "Place it anywhere — mid-email, footer, or as inline text",
                bg: "bg-slate-50 dark:bg-slate-800/20",
              },
              {
                scenario: "You want a consistent footer on all emails",
                method: "Campaign Settings",
                why: "Automatically appended to every email without editing each step",
                bg: "bg-white dark:bg-slate-800/40",
              },
              {
                scenario: "You're running a multi-step sequence",
                method: "Campaign Settings",
                why: "Set once, applies to all steps in the campaign automatically",
                bg: "bg-slate-50 dark:bg-slate-800/20",
              },
            ].map((row) => (
              <div
                key={row.scenario}
                className={`grid grid-cols-3 px-5 py-3 border-t border-slate-200 dark:border-slate-700/50 ${row.bg}`}
              >
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {row.scenario}
                </p>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {row.method}
                </p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {row.why}
                </p>
              </div>
            ))}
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

      {/* TOC */}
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