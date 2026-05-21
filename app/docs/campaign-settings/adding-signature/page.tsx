import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const setupSteps = [
  {
    step: "01",
    icon: "⚙️",
    title: "Open Settings",
    items: [
      "Click on Settings from the left side panel in your 360airo dashboard.",
    ],
  },
  {
    step: "02",
    icon: "📧",
    title: "Go to Your Email Account",
    items: [
      "Inside Settings, navigate to General Settings and click on Email Account.",
      "Click on the specific email account for which you want to add a signature.",
      "Click on the Email Signature tab.",
      "Add your signature content — you can include your name, title, company, phone number, website, or social links.",
      "Click Save to store your signature against this email account.",
    ],
  },
  {
    step: "03",
    icon: "👁️",
    title: "Review in Campaign Preview",
    items: [
      "Open any Campaign in 360airo.",
      "Go to the Preview tab inside the campaign.",
      "Your signature will appear appended at the bottom of the email preview — confirming it is correctly set up.",
    ],
  },
];

const setupNavPath = [
  "Settings",
  "General Settings",
  "Email Account",
  "Select Email",
  "Email Signature Tab",
  "Add Signature",
  "Save",
];

const previewNavPath = ["Campaign", "Preview Tab"];

const signatureElements = [
  { icon: "👤", label: "Full Name",        example: "e.g. Sarah Mitchell" },
  { icon: "💼", label: "Job Title",        example: "e.g. Head of Growth" },
  { icon: "🏢", label: "Company Name",     example: "e.g. Acme Inc." },
  { icon: "📞", label: "Phone Number",     example: "e.g. +1 (555) 000-1234" },
  { icon: "🌐", label: "Website URL",      example: "e.g. https://acme.com" },
  { icon: "🔗", label: "LinkedIn / Social", example: "e.g. linkedin.com/in/sarahmitchell" },
];

const tocItems = [
  { href: "#overview",           label: "Overview" },
  { href: "#auto-append",        label: "✅ Auto-Appending" },
  { href: "#setup-steps",        label: "How to Add a Signature" },
  { href: "#preview",            label: "Review in Preview Tab" },
  { href: "#signature-elements", label: "What to Include" },
  { href: "#per-account",        label: "💡 Per Email Account" },
  { href: "#duplicate-warning",  label: "⚠️ Avoid Duplicates" },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function AddingTheSignaturePage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaign-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Campaign Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Adding the Signature</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Adding the Signature
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to add a professional email signature to your 360airo email accounts. Once
          added, your signature will automatically be appended to the bottom of every campaign
          email sent from that account.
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
            A professional email signature gives your cold outreach credibility and provides
            recipients with a quick way to learn more about you and your company. In 360airo,
            signatures are configured at the <strong>email account level</strong> — meaning each
            connected email address can have its own unique signature that auto-appends to every
            email sent from it.
          </p>
        </section>

        {/* Auto-append note */}
        <section className="mb-10" id="auto-append">
          <div className="p-5 rounded-xl border border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-2 text-green-700 dark:text-green-200">
              ✅ Automatic Signature Appending
            </h3>
            <p className="text-sm leading-relaxed text-green-700 dark:text-green-200">
              Once you have added a signature to an email account in 360airo, it will{" "}
              <strong>automatically be appended</strong> at the end of every email sent from that
              account across all your campaigns. You do not need to manually insert it into each
              email step.
            </p>
          </div>
        </section>

        {/* Steps */}
        <section className="mb-10" id="setup-steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Add Your Email Signature
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Signatures are set up in Settings under your Email Account, not inside the campaign
            itself.
          </p>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5 border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {setupNavPath.map((seg, i) => (
                <span key={`setup-${seg}-${i}`} className="flex items-center gap-1.5">
                  <code
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      i === setupNavPath.length - 1
                        ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {seg}
                  </code>
                  {i < setupNavPath.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {setupSteps.map((s) => (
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

        {/* Preview section */}
        <section className="mb-10" id="preview">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            How to Review Your Signature
          </h2>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5 border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {previewNavPath.map((seg, i) => (
                <span key={`preview-${seg}-${i}`} className="flex items-center gap-1.5">
                  <code
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      i === previewNavPath.length - 1
                        ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {seg}
                  </code>
                  {i < previewNavPath.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Email preview mockup */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {/* Email client chrome */}
            <div className="px-4 py-2 flex items-center gap-2 bg-slate-200 dark:bg-slate-700 border-b border-slate-300 dark:border-slate-600">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 ml-2">
                Campaign Preview — Step 1
              </span>
            </div>
            {/* Email content */}
            <div className="p-5 bg-white dark:bg-slate-900 space-y-3">
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <p className="text-xs text-slate-400 dark:text-slate-600 mb-0.5">Subject</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Quick question about your outreach strategy
                </p>
              </div>
              <div className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 space-y-2">
                <p>Hey {`{{first_name}}`},</p>
                <p>
                  I came across your profile and thought there might be a great fit between what
                  we do and what your team is working on...
                </p>
                <p>
                  Would love to connect for a quick 15-minute call this week. Are you open to it?
                </p>
              </div>
              {/* Signature block */}
              <div className="pt-3 mt-3 border-t border-slate-200 dark:border-slate-700">
                <p className="text-xs font-semibold text-slate-400 dark:text-slate-600 uppercase tracking-widest mb-2">
                  — Signature auto-appended ↓
                </p>
                <div className="p-3 rounded-lg border border-dashed border-blue-300 dark:border-blue-500/40 bg-blue-50 dark:bg-blue-500/10">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Sarah Mitchell
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Head of Growth · Acme Inc.
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    📞 +1 (555) 000-1234
                  </p>
                  <p className="text-xs text-blue-600 dark:text-blue-400">
                    🌐 https://acme.com
                  </p>
                </div>
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
            The dashed blue block shows where your signature appears automatically at the bottom
            of every sent email.
          </p>
        </section>

        {/* What to include */}
        <section className="mb-10" id="signature-elements">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What to Include in Your Signature
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {signatureElements.map((el) => (
              <div
                key={el.label}
                className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              >
                <span className="text-xl flex-shrink-0">{el.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {el.label}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">{el.example}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Per account note */}
        <section className="mb-10" id="per-account">
          <div className="p-5 rounded-xl border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-600/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              💡 Signatures Are Per Email Account
            </h3>
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              In 360airo, each connected email account can have its own unique signature. If you
              are using inbox rotation across multiple sender accounts in a campaign, make sure
              each account has its own signature configured — so every email, regardless of which
              inbox it goes out from, includes the correct sender details.
            </p>
          </div>
        </section>

        {/* Warning — duplicates */}
        <section className="mb-10" id="duplicate-warning">
          <div className="p-5 rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⚠️ Avoid Manually Typing Your Signature in Email Steps
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              Since 360airo automatically appends your saved signature to the bottom of every
              email, do <strong>not</strong> manually type your signature inside the email body of
              any campaign step. Doing so will result in a{" "}
              <strong>duplicate signature</strong> appearing in your sent emails.
            </p>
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