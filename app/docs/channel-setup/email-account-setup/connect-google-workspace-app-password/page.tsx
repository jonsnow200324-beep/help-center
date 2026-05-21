import Link from "next/link";
import { ChevronRight } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: "🌐",
    title: "Sign In to Your Google Account",
    desc: "Go to https://myaccount.google.com and sign in to your Google Workspace account.",
    link: { label: "Open Google Account →", href: "https://myaccount.google.com" },
  },
  {
    step: "02",
    icon: "👤",
    title: "Open Manage Your Account",
    desc: "Click on your profile icon in the top right corner and then click on Manage Your Google Account.",
  },
  {
    step: "03",
    icon: "🔒",
    title: "Go to Security",
    desc: "Navigate to the Security section from the top navigation tabs in your Google Account settings.",
  },
  {
    step: "04",
    icon: "📱",
    title: "Enable 2-Step Verification",
    desc: "2-Step Verification must be enabled before you can generate an App Password. Follow Google's instructions to turn it on.",
    link: { label: "How to enable 2-Step Verification →", href: "https://support.google.com/a/answer/175197" },
  },
  {
    step: "05",
    icon: "🔍",
    title: "Search for App Passwords",
    desc: "In the Security section, use the search box at the top of your Google Account page and search for 'App Passwords'.",
  },
  {
    step: "06",
    icon: "🔑",
    title: "Verify Your Password",
    desc: "Enter your Google account password when prompted and click Next to proceed.",
  },
  {
    step: "07",
    icon: "📲",
    title: "Select App & Device",
    desc: "On the App Passwords screen, select Other (Custom name) as the app type and Other as the device.",
  },
  {
    step: "08",
    icon: "✏️",
    title: "Name the App & Generate",
    desc: "Enter a name like '360airo' for the app and click Generate. Google will create a unique 16-digit password.",
  },
  {
    step: "09",
    icon: "📋",
    title: "Copy the 16-Digit Password",
    desc: "Copy the 16-digit app password shown on screen. Keep this safe — you will need it in the next steps.",
  },
  {
    step: "10",
    icon: "🚀",
    title: "Go to 360airo → Add Email Account",
    desc: "In 360airo, navigate to Settings → Team Settings → Add Email Account, or go to Campaign → Channel Setup → Send Email From → Add a new email account.",
  },
  {
    step: "11",
    icon: "🔌",
    title: "Choose App-Specific Password Option",
    desc: "Select Google Workspace as the provider and choose the App-Specific Password option to connect.",
  },
  {
    step: "12",
    icon: "✅",
    title: "Enter the Password & Connect",
    desc: "Enter your email address and the 16-digit app password you generated. Click Test & Continue to verify and save the connection.",
  },
];

const relatedLinks = [
  {
    label: "Connect Google Workspace via OAuth",
    href: "/docs/channel-setup/email-account-setup/connect-google-workspace-oauth",
  },
  {
    label: "Connect Microsoft 365",
    href: "/docs/channel-setup/email-account-setup/connect-microsoft-365",
  },
];

export default function ConnectGoogleWorkspaceAppPasswordPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Channel Setup</Link>
          <span>/</span>
          <Link href="/docs/channel-setup/email-account-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Email Account Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Connect Google Workspace With App Password</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Connect Google Workspace With App-Specific Password
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Step-by-step guide to connect your Google Workspace account to 360airo using an app-specific
          password for secure cold email campaigns.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* OAuth vs App Password note */}
        <section className="mb-10" id="overview">
          <div className="p-4 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              💡 <strong>OAuth vs App Password:</strong> OAuth is the recommended connection method.
              Use App-Specific Password if your Google Workspace admin has restricted OAuth access or
              if you prefer manual SMTP-based authentication.
            </p>
          </div>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Step-by-Step Instructions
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
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {s.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {s.desc}
                  </p>
                  {s.link && (
                    <a
                      href={s.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-2 text-xs font-medium
                        text-blue-600 dark:text-blue-400 hover:underline">
                      {s.link.label}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Important Note */}
        <section className="mb-10" id="important-note">
          <div className="p-5 rounded-xl
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⚠️ Important: Keep Your App Password Updated
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              To avoid sending issues, regenerate and update your App-Specific Password in 360airo if you have:
            </p>
            <ul className="mt-2 space-y-1">
              {[
                "Recently changed or updated your Google account password",
                "Unblocked or reactivated your Google Workspace account",
                "Revoked app access from your Google Security settings",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-amber-600 dark:text-amber-300">
                  <span className="mt-0.5 flex-shrink-0">•</span>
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
              <Link
                key={link.label}
                href={link.href}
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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/docs/channel-setup/email-account-setup/connect-google-workspace-oauth"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Connect Google Workspace via OAuth
          </Link>
          <Link
            href="/docs/channel-setup/email-account-setup/connect-microsoft-365"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Connect Microsoft 365 <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",       label: "OAuth vs App Password" },
            { href: "#steps",          label: "Step-by-Step Setup" },
            { href: "#important-note", label: "Important Note" },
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