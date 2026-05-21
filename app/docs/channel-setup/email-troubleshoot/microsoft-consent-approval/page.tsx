import Link from "next/link";
import { ChevronRight } from "lucide-react";

const adminSteps = [
  {
    step: "01",
    icon: "🏢",
    title: "Go to Microsoft Azure Portal → Microsoft Entra ID",
    desc: "Log in to your Microsoft Azure portal at portal.azure.com. In the left sidebar or search bar, find and click on Microsoft Entra ID (formerly Azure Active Directory).",
  },
  {
    step: "02",
    icon: "🗂️",
    title: "Click Enterprise Applications → Admin Consent Requests",
    desc: "Inside Microsoft Entra ID, click on Enterprise Applications in the left menu. Then navigate to the Admin Consent Requests tab to see pending approval requests from your organization's users.",
  },
  {
    step: "03",
    icon: "✅",
    title: "Find and Approve the 360airo Request",
    desc: "Once a user from your organization has requested access to 360airo through the OAuth flow, the admin will see it listed under consent requests. Review the request and click Approve to grant access.",
  },
  {
    step: "04",
    icon: "🔍",
    title: "Verify 360airo Appears in All Applications",
    desc: "After granting consent, users can verify 360airo is approved by checking the All Applications tab on the same Enterprise Applications page. 360airo should now appear in the list.",
  },
];

const fallbackSteps = [
  {
    step: "01",
    icon: "⚙️",
    title: "Go to Consent and Permissions → Admin Consent Settings",
    desc: "In the Azure portal, go to Microsoft Entra ID → Enterprise Applications → Consent and Permissions → Admin Consent Settings.",
  },
  {
    step: "02",
    icon: "🔘",
    title: "Enable User Consent Requests",
    desc: "Under User consent for applications, find the option \"Users can request admin consent to apps they are unable to consent to\" and set it to Yes.",
  },
  {
    step: "03",
    icon: "💾",
    title: "Save Your Settings",
    desc: "Click Save to apply the new consent settings. Note: these changes only affect future consent operations — existing consent grants remain unchanged.",
  },
  {
    step: "04",
    icon: "🔄",
    title: "Re-trigger the Request from 360airo",
    desc: "After updating the admin consent settings, the user needs to go back to 360airo and reconnect their Microsoft account to trigger a fresh consent request. The admin can then approve it under Enterprise Applications.",
  },
];

const relatedLinks = [
  {
    label: "Email Account Setup",
    href: "/docs/channel-setup/email-account-setup",
  },
];

export default function MicrosoftConsentApprovalPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Channel Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Microsoft Consent Approval</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Microsoft Consent Approval
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Resolve the "Need Admin Approval" error when connecting Office 365 accounts to 360airo by getting administrator consent through the Microsoft portal.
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
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Some Outlook / Office 365 accounts require consent from their O365 administrator before connecting with 360airo. If you are seeing the <strong>"Need Admin Approval"</strong> message while connecting your Microsoft account, your IT admin needs to approve the 360airo application through the Microsoft Admin Portal.
          </p>
        </section>

        {/* Error Banner */}
        <section className="mb-10" id="error-banner">
          <div className="p-5 rounded-xl
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">⚠️</span>
              <div>
                <p className="font-semibold text-sm mb-1 text-amber-700 dark:text-amber-200">
                  "Need Admin Approval" — What This Means
                </p>
                <p className="text-sm leading-relaxed text-amber-600 dark:text-amber-300">
                  Your Microsoft 365 organization has restricted which third-party applications users can connect to. An administrator must explicitly approve 360airo before your team can use Microsoft accounts for outreach campaigns.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Method 1 — Admin Consent via Enterprise Apps */}
        <section className="mb-10" id="admin-consent">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0
              bg-slate-900 dark:bg-white text-white dark:text-slate-900">
              1
            </div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Approving 360airo via Enterprise Applications
            </h2>
          </div>
          <div className="p-4 rounded-xl mb-5
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <p className="text-sm text-blue-700 dark:text-blue-200">
              🔑 These steps must be performed by your <strong>IT Administrator</strong> with access to the Microsoft Azure portal.
            </p>
          </div>
          <div className="space-y-4">
            {adminSteps.map((s) => (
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
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Method 2 — Fallback */}
        <section className="mb-10" id="fallback-consent">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0
              bg-slate-900 dark:bg-white text-white dark:text-slate-900">
              2
            </div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              If Users Cannot Send an Approval Request
            </h2>
          </div>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            In certain cases, users may not see the option to send an approval request to their admin from within the 360airo OAuth flow. If this happens, your IT admin should follow the steps below to enable user consent requests in Microsoft Entra ID first.
          </p>
          <div className="p-4 rounded-xl mb-5
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              📖 Refer to Microsoft's official documentation for detailed guidance:{" "}
              <a href="https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent?pivots=portal"
                target="_blank" rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                Configure user consent settings — Microsoft Entra →
              </a>
            </p>
          </div>
          <div className="space-y-4">
            {fallbackSteps.map((s) => (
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
              📝 Important Note on Consent Settings
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              Any updates to user consent settings only affect <strong>future consent operations</strong> for applications. Existing consent grants remain unchanged, and users continue to have access based on previously granted permissions. After changing the admin settings, the user must re-trigger the connection request from 360airo to generate a new consent request that the admin can then approve under Enterprise Applications.
            </p>
          </div>
        </section>

        {/* Quick Nav Path Reference */}
        <section className="mb-10" id="nav-reference">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Azure Portal Navigation Reference
          </h2>
          <div className="space-y-3">
            {[
              {
                label: "Approve Consent Request",
                path: ["Azure Portal", "Microsoft Entra ID", "Enterprise Applications", "Admin Consent Requests"],
                color: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
              },
              {
                label: "Verify Approval",
                path: ["Azure Portal", "Microsoft Entra ID", "Enterprise Applications", "All Applications"],
                color: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
              },
              {
                label: "Enable User Consent Requests",
                path: ["Azure Portal", "Microsoft Entra ID", "Enterprise Applications", "Consent and Permissions", "Admin Consent Settings"],
                color: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
              },
            ].map((nav) => (
              <div key={nav.label} className="p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${nav.color}`}>
                    {nav.label}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {nav.path.map((segment, i) => (
                    <span key={segment} className="flex items-center gap-1.5">
                      <code className="text-xs font-mono px-2 py-0.5 rounded
                        bg-slate-200 dark:bg-slate-700
                        text-slate-700 dark:text-slate-300">
                        {segment}
                      </code>
                      {i < nav.path.length - 1 && (
                        <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Success */}
        <section className="mb-10" id="success">
          <div className="p-5 rounded-xl
            border border-green-300 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-2 text-green-700 dark:text-green-200">
              🎉 Consent Approved — You're Ready
            </h3>
            <p className="text-sm leading-relaxed text-green-700 dark:text-green-200">
              Once the admin has approved 360airo in the Microsoft Entra ID portal, all users in the organization can connect their Microsoft 365 / Outlook accounts to 360airo and start sending cold email campaigns without further interruption.
            </p>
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
            { href: "#overview",         label: "Overview" },
            { href: "#error-banner",     label: "What This Error Means" },
            { href: "#admin-consent",    label: "1. Approve via Enterprise Apps" },
            { href: "#fallback-consent", label: "2. If No Approval Option" },
            { href: "#important-note",   label: "Important Note" },
            { href: "#nav-reference",    label: "Azure Navigation Reference" },
            { href: "#success",          label: "Consent Approved" },
            { href: "#related",          label: "Related Articles" },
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