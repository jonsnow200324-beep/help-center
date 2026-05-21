import Link from "next/link";
import { ChevronRight } from "lucide-react";

type StepLink = {
  label: string;
  href: string;
  external: boolean;
};

type StepCode = {
  label: string;
  href: string;
};

type Step = {
  step: string;
  icon: string;
  title: string;
  items: string[];
  link: StepLink | null;
  code: StepCode | null;
};

const steps: Step[] = [
  {
    step: "01",
    icon: "🔑",
    title: "Create an App-Specific Password in Google Workspace",
    items: [
      "Go to your Google Account settings at myaccount.google.com.",
      "Navigate to Security → 2-Step Verification → App passwords (at the bottom of the page).",
      "Select Mail as the app and Other (custom name) as the device — name it '360airo' for easy identification.",
      "Click Generate and copy the 16-character app-specific password that appears. Keep it handy for Step 2.",
    ],
    link: null,
    code: {
      label: "myaccount.google.com/apppasswords",
      href: "https://myaccount.google.com/apppasswords",
    },
  },
  {
    step: "02",
    icon: "⚙️",
    title: "Open Email Account Settings in 360airo",
    items: [
      "Log in to your 360airo account.",
      "Go to Settings in the left sidebar.",
      "Click Team Settings → Email Accounts.",
      "Find and click on the Google Workspace email address you want to reconnect.",
      "Click Edit Email Settings to open the account configuration panel.",
    ],
    link: null,
    code: null,
  },
  {
    step: "03",
    icon: "🔄",
    title: "Reconnect Using App-Specific Password",
    items: [
      "Click Reconnect at the bottom of the email settings panel.",
      "When prompted, select 'Reconnect using App-specific password'.",
      "Paste the 16-character app-specific password you generated in Step 1.",
      "Click Save to apply the new connection settings.",
    ],
    link: null,
    code: null,
  },
  {
    step: "04",
    icon: "✅",
    title: "Repeat for All Google Workspace Accounts",
    items: [
      "Repeat Steps 1–3 for every Google Workspace email account connected to 360airo.",
      "It is recommended to do this proactively for all Google Workspace accounts — not just the ones currently showing errors — to prevent future campaign disruptions.",
    ],
    link: null,
    code: null,
  },
];

const navPath = [
  "360airo Settings",
  "Team Settings",
  "Email Accounts",
  "Click Email",
  "Edit Email Settings",
  "Reconnect",
  "App-Specific Password",
  "Save",
];

const tocItems = [
  { href: "#why",           label: "Why This Is Needed" },
  { href: "#warning",       label: "⚠️ Do NOT Delete Account" },
  { href: "#steps",         label: "Step-by-Step Guide" },
  { href: "#nav-reference", label: "Navigation Path" },
  { href: "#pro-tip",       label: "Do This for All Accounts" },
  { href: "#2fa-note",      label: "2FA Requirement" },
  { href: "#success",       label: "Reconnected!" },
  { href: "#support",       label: "Contact Support" },
];

function StepLinkButton({ link }: { link: StepLink }) {
  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
      >
        {link.label}
      </a>
    );
  }
  return (
    <Link
      href={link.href}
      className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
    >
      {link.label}
    </Link>
  );
}

export default function ReconnectGSuiteAppPasswordPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">
            Home
          </Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400">
            Channel Setup
          </Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">
            Reconnect Google Workspace with App-Specific Password
          </span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Reconnect Google Workspace With App-Specific Password
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Fix Google Workspace connection issues in 360airo by reconnecting with an app-specific
          password. Simple steps to restore email functionality.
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

        {/* Why this is needed */}
        <section className="mb-10" id="why">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Why This Reconnection Is Needed
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-600 dark:text-slate-400">
            Google has recently updated how emails can be sent from third-party tools via their
            service. These changes have caused certain connection issues across many platforms that
            relied on the earlier Gmail integration flow — including 360airo.
          </p>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            If you are experiencing any issues with 360airo campaigns sent from your Google Workspace
            or Gmail account, reconnecting via the <strong>App-Specific Password</strong> flow
            resolves the problem. This is the recommended method going forward for all Google
            Workspace accounts connected to 360airo.
          </p>
        </section>

        {/* Critical warning */}
        <section className="mb-10" id="warning">
          <div className="p-5 rounded-xl border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10">
            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">⚠️</span>
              <div>
                <p className="font-bold text-sm mb-1 text-red-700 dark:text-red-200">
                  Do NOT Delete and Re-add the Account
                </p>
                <p className="text-sm leading-relaxed text-red-600 dark:text-red-300">
                  Do <strong>not</strong> delete your Google Workspace account from 360airo and
                  re-integrate it from scratch. Only <strong>reconnect</strong> the existing account
                  using the App-Specific Password flow. Deleting the account will remove all
                  associated campaign history and data.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Step-by-Step Reconnection Guide
          </h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                {/* Header */}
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

                {/* Body */}
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-2">
                  {s.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item}
                      </p>
                    </div>
                  ))}

                  {s.code !== null && (
                    <div className="pt-1">
                      <a href={s.code.href} target="_blank" rel="noopener noreferrer">
                        <code className="px-3 py-1 rounded-lg text-xs font-mono transition-colors bg-slate-200 dark:bg-slate-700 text-blue-600 dark:text-blue-400 hover:underline">
                          {s.code.label}
                        </code>
                      </a>
                    </div>
                  )}

                  {s.link !== null && (
                    <div className="pt-1">
                      <StepLinkButton link={s.link} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Navigation Path */}
        <section className="mb-10" id="nav-reference">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            360airo Navigation Path
          </h2>
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Follow this exact path inside 360airo to reach the reconnect option:
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {navPath.map((segment, i) => (
                <span key={`${segment}-${i}`} className="flex items-center gap-1.5">
                  <code
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      i === navPath.length - 1
                        ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {segment}
                  </code>
                  {i < navPath.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Pro tip */}
        <section className="mb-10" id="pro-tip">
          <div className="p-5 rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              💡 Do This for All Google Workspace Accounts
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              Even if only one of your Google Workspace accounts is currently showing issues, we
              recommend proactively reconnecting <strong>all</strong> Google Workspace email accounts
              in 360airo using the App-Specific Password flow. This prevents unexpected campaign
              disruptions in the future.
            </p>
          </div>
        </section>

        {/* 2FA requirement */}
        <section className="mb-10" id="2fa-note">
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
              🔒 2-Step Verification Must Be Enabled
            </h3>
            <p className="text-sm leading-relaxed mb-3 text-slate-500 dark:text-slate-400">
              App-specific passwords are only available when{" "}
              <strong>2-Step Verification (2FA)</strong> is enabled on your Google Account. If you
              don&apos;t see the App passwords option in your Google Account Security settings, you
              need to enable 2FA first.
            </p>
            <a
              href="https://myaccount.google.com/signinoptions/two-step-verification"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              Enable 2-Step Verification on Google →
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
        </section>

        {/* Success */}
        <section className="mb-10" id="success">
          <div className="p-5 rounded-xl border border-green-300 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-2 text-green-700 dark:text-green-200">
              🎉 Google Workspace Reconnected
            </h3>
            <p className="text-sm leading-relaxed text-green-700 dark:text-green-200">
              Once reconnected with an App-Specific Password, your Google Workspace account will
              resume sending campaigns through 360airo without further authentication issues. Your
              existing campaign data, sequences, and settings remain fully intact.
            </p>
          </div>
        </section>

        {/* Support */}
        <section className="mb-10" id="support">
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
              🙋 Still Experiencing Issues?
            </h3>
            <p className="text-sm leading-relaxed mb-3 text-slate-500 dark:text-slate-400">
              If your Google Workspace account still fails to connect after following all steps,
              contact 360airo support. Please include the email address you are trying to reconnect
              and a description of any error messages shown.
            </p>
            <a
              href="mailto:support@360airo.com"
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              Contact 360airo Support →
            </a>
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