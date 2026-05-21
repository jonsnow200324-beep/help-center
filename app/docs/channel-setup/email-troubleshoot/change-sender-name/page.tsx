import Link from "next/link";
import { ChevronRight } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: "🔐",
    title: "Log In to Microsoft 365 Admin Center",
    items: [
      "Navigate to admin.microsoft.com and sign in with your Microsoft 365 credentials.",
      "Ensure your account has Global Administrator privileges — only admins can update display names for other users.",
    ],
    code: { label: "admin.microsoft.com", href: "https://admin.microsoft.com" },
  },
  {
    step: "02",
    icon: "👤",
    title: "Update the Display Name",
    items: [
      "Click Active Users in the Admin Center left sidebar.",
      "Find and select your user account from the list.",
      "Click Manage Contact Information.",
      "Locate the Display Name field and enter the new sender name you want to use.",
      "Click Save to apply your changes.",
    ],
    code: null,
  },
  {
    step: "03",
    icon: "⏱️",
    title: "Wait for Microsoft 365 to Apply Changes",
    items: [
      "Allow up to 1 hour for Microsoft 365 to process and propagate the display name update across their infrastructure before proceeding to the next step.",
    ],
    code: null,
  },
  {
    step: "04",
    icon: "🔄",
    title: "Sync the Updated Name in 360airo",
    items: [
      "Log in to your 360airo account.",
      "Go to Settings in the left sidebar.",
      "Click Email Accounts and select the email address you just updated in Microsoft.",
      "Click Reconnect at the bottom of the page to re-sync your account.",
      "Verify that the new name now appears correctly in the Sender Name field.",
    ],
    code: null,
  },
];

const navPath = [
  "admin.microsoft.com",
  "Active Users",
  "Select User",
  "Manage Contact Information",
  "Display Name",
  "Save",
];

const airoPath = [
  "360airo Settings",
  "Email Accounts",
  "Select Email",
  "Reconnect",
];

export default function ChangeSenderNamePage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Channel Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Change Sender Name</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Change Sender Name
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          How to change the Sender Name for your Microsoft 365 email account and sync it with 360airo.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Follow these steps to update the <strong>"From Name"</strong> displayed on your outgoing emails in Microsoft Outlook and sync it with 360airo. This process requires <strong>Global Administrator</strong> privileges in Microsoft 365 and access to your 360airo account settings.
          </p>
        </section>

        {/* Prerequisites */}
        <section className="mb-10" id="prerequisites">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-start gap-3 p-4 rounded-xl
              border border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-600/10">
              <span className="text-xl flex-shrink-0">🔑</span>
              <div>
                <p className="text-xs font-semibold mb-1 text-blue-700 dark:text-blue-200">Microsoft Requirement</p>
                <p className="text-xs leading-relaxed text-blue-600 dark:text-blue-300">
                  Global Administrator privileges in Microsoft 365 Admin Center are required to update user display names.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl
              border border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <span className="text-xl flex-shrink-0">⚙️</span>
              <div>
                <p className="text-xs font-semibold mb-1 text-slate-700 dark:text-slate-300">360airo Requirement</p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Access to your 360airo Settings → Email Accounts page to reconnect the updated account.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Step-by-Step Instructions
          </h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-4 px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                    bg-slate-200 dark:bg-slate-700">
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
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item}</p>
                    </div>
                  ))}
                  {s.code && (
                    <div className="pt-1">
                      <a href={s.code.href} target="_blank" rel="noopener noreferrer">
                        <code className="px-3 py-1 rounded-lg text-xs font-mono transition-colors
                          bg-slate-200 dark:bg-slate-700
                          text-blue-600 dark:text-blue-400 hover:underline">
                          {s.code.label}
                        </code>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Propagation note */}
        <section className="mb-10" id="wait">
          <div className="p-5 rounded-xl
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⏱️ Allow Up to 1 Hour Before Syncing
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              Microsoft 365 may take <strong>up to 1 hour</strong> to fully apply the display name change. If you reconnect in 360airo before the change propagates, the old sender name may still appear. Wait the full period before proceeding to Step 4.
            </p>
          </div>
        </section>

        {/* Navigation paths */}
        <section className="mb-10" id="nav-reference">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Navigation Path Reference
          </h2>
          <div className="space-y-3">
            {/* Microsoft path */}
            <div className="p-4 rounded-xl
              border border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full
                  bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                  Microsoft Admin Center
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {navPath.map((segment, i) => (
                  <span key={segment} className="flex items-center gap-1.5">
                    <code className="text-xs font-mono px-2 py-1 rounded
                      bg-slate-200 dark:bg-slate-700
                      text-slate-700 dark:text-slate-300">
                      {segment}
                    </code>
                    {i < navPath.length - 1 && (
                      <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                    )}
                  </span>
                ))}
              </div>
            </div>
            {/* 360airo path */}
            <div className="p-4 rounded-xl
              border border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full
                  bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300">
                  360airo
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {airoPath.map((segment, i) => (
                  <span key={segment} className="flex items-center gap-1.5">
                    <code className="text-xs font-mono px-2 py-1 rounded
                      bg-slate-200 dark:bg-slate-700
                      text-slate-700 dark:text-slate-300">
                      {segment}
                    </code>
                    {i < airoPath.length - 1 && (
                      <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Success */}
        <section className="mb-10" id="success">
          <div className="p-5 rounded-xl
            border border-green-300 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-2 text-green-700 dark:text-green-200">
              🎉 Sender Name Updated Successfully
            </h3>
            <p className="text-sm leading-relaxed text-green-700 dark:text-green-200">
              Once you've reconnected your account in 360airo and verified the new name appears in the Sender Name field, your outgoing campaigns will display the updated name to recipients. No further action is required.
            </p>
          </div>
        </section>

        {/* Support */}
        <section className="mb-10" id="support">
          <div className="p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
              🙋 Name Not Updating in 360airo?
            </h3>
            <p className="text-sm leading-relaxed mb-3 text-slate-500 dark:text-slate-400">
              If the sender name still shows the old value after waiting 1 hour and reconnecting, try disconnecting and fully re-adding the email account in 360airo. If the issue persists, contact 360airo support with your account email for assistance.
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
            { href: "#overview",      label: "Overview" },
            { href: "#prerequisites", label: "Prerequisites" },
            { href: "#steps",         label: "Step-by-Step Instructions" },
            { href: "#wait",          label: "Wait 1 Hour" },
            { href: "#nav-reference", label: "Navigation Paths" },
            { href: "#success",       label: "Done!" },
            { href: "#support",       label: "Still Not Updating?" },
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