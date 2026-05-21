import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const activationMethods = [
  {
    source: "360airo-purchased (Maildoso)",
    providerType: "SMTP / IMAP",
    method: "One-click activation",
    supported: true,
    badge: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  },
  {
    source: "360airo-purchased (Zapmail – Microsoft 365)",
    providerType: "Microsoft 365",
    method: "Not supported",
    supported: false,
    badge: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300",
  },
  {
    source: "360airo-purchased (Zapmail – Google)",
    providerType: "Google Workspace",
    method: "One-click activation",
    supported: true,
    badge: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  },
  {
    source: "External Provider (SMTP / IMAP)",
    providerType: "SMTP / IMAP",
    method: "One-click activation",
    supported: true,
    badge: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  },
  {
    source: "External Provider (Google Workspace)",
    providerType: "Google Workspace",
    method: "Manual — OAuth or App Password",
    supported: true,
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
  },
  {
    source: "External Provider (Microsoft 365)",
    providerType: "Microsoft 365",
    method: "Manual — Email & Password",
    supported: true,
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
  },
];

const pathASteps = [
  {
    step: "01",
    icon: "⚙️",
    title: "Go to Settings",
    items: ["Click Settings from the left-side panel in 360airo."],
  },
  {
    step: "02",
    icon: "📧",
    title: "Select Email Accounts",
    items: ["Select Email Accounts from the Settings menu."],
  },
  {
    step: "03",
    icon: "🔍",
    title: "Find Your Email Account",
    items: [
      "Locate the email account you want to warm up from the list.",
      "Click the Activate Warmup button next to that email account.",
    ],
  },
  {
    step: "04",
    icon: "🚀",
    title: "Warmup Starts Automatically",
    items: [
      "The warmup process begins immediately — no further action needed.",
      "Repeat this for every mailbox you want to warm up.",
      "This is especially important for multichannel outreach campaigns where multiple sending accounts must stay healthy.",
    ],
  },
];

const smtpSteps = [
  { step: "01", icon: "⚙️", title: "Go to Settings → Email Accounts", items: ["Click Settings from the left-side panel in 360airo.", "Select Email Accounts from the Settings menu."] },
  { step: "02", icon: "🔍", title: "Find the SMTP Account", items: ["Locate the SMTP email account you want to warm up."] },
  { step: "03", icon: "🔆", title: "Click Activate Warmup", items: ["Click the Activate Warmup button next to the account.", "The warmup process begins automatically."] },
];

const googleAppPasswordSteps = [
  { step: "01", icon: "🌐", title: "Sign in to Google Account", items: ["Go to myaccount.google.com and sign in to your Google Workspace account."] },
  { step: "02", icon: "🔒", title: "Enable 2-Step Verification", items: ["Go to Security and Sign-in option in the left panel.", "Ensure 2-Step Verification is enabled on your account — this is required for app passwords."] },
  { step: "03", icon: "🔑", title: "Generate an App Password", items: ["Search for App Passwords in the search box and click on App Passwords.", "Give the app the name WarmupHero and click Create.", "Copy the 16-digit password that appears."] },
  { step: "04", icon: "⚙️", title: "Go to 360airo → Email Warmup", items: ["In 360airo, click Settings and then go to Email Warmup.", "Click Connect to Warmup."] },
  { step: "05", icon: "➕", title: "Add Email Account in WarmupHero", items: ["In WarmupHero, click Add Email Account.", "Select Google App Password method."] },
  { step: "06", icon: "💾", title: "Enter Details & Save", items: ["Enter your name, email address, and the 16-digit app password you generated.", "Click Save and Start Warmup."] },
];

const googleOAuthSteps = [
  { step: "01", icon: "🔗", title: "Select OAuth Method", items: ["Select the OAuth method inside WarmupHero."] },
  { step: "02", icon: "📋", title: "Copy Client ID", items: ["Copy the Client ID from WarmupHero.", "Go to your Google Admin Console."] },
  { step: "03", icon: "⚙️", title: "Configure New App", items: ["Click Configure a new app in the Google Admin Console.", "Enter the 360airo Client ID and click Search."] },
  { step: "04", icon: "👥", title: "Select All Users", items: ["Select All Users and click Continue to mark 360airo as a trusted app."] },
  { step: "05", icon: "✅", title: "Set as Trusted", items: ["Select Trusted so the app can warm up with OAuth 2.0.", "Review your changes and click Finish."] },
  { step: "06", icon: "🔑", title: "Connect via OAuth in 360airo", items: ["Return to 360airo and connect your email via OAuth.", "Select Login with Google and enter your email and password to complete the connection."] },
];

const microsoft365Steps = [
  { step: "01", icon: "⚙️", title: "Go to Email Warmup in 360airo", items: ["Click Settings and navigate to Email Warmup.", "Click Connect to Warmup."] },
  { step: "02", icon: "➕", title: "Add Email Account", items: ["In WarmupHero, click Add Email Account.", "Select Microsoft 365."] },
  { step: "03", icon: "🔑", title: "Enter Credentials", items: ["Enter your Microsoft 365 email address and password to connect to warmup."] },
];

const smtpImapSteps = [
  { step: "01", icon: "🖥️", title: "Select SMTP/IMAP Option", items: ["Select the option to add emails via SMTP/IMAP inside WarmupHero."] },
  { step: "02", icon: "📝", title: "Enter Connection Details", items: ["Enter First Name, Last Name, Email Address, Password, IMAP Host, IMAP Port, SMTP Host, and SMTP Port."] },
  { step: "03", icon: "🚀", title: "Save and Start Warmup", items: ["Click Save and Start Warmup to begin the warmup process."] },
];

const warmupSettings = [
  { icon: "⏸️", label: "Start / Stop Warmup", desc: "Click on the email account and then click Stop Warmup or Start Warmup to toggle the warmup state." },
  { icon: "📊", label: "Monitor Inbox Placement", desc: "Check the sending breakdown by category to track inbox vs. spam placement rates for warmup emails." },
  { icon: "🔢", label: "Change Daily Warmup Volume", desc: "Click Update Settings to change the number of warmup emails sent per day (default: 10 emails/day, recommended maximum: 10)." },
];

const faqs = [
  {
    q: "Do I need a separate WarmupHero account?",
    a: "No. WarmupHero is built directly into 360airo. Whether you use 360airo-purchased or external mailboxes, you connect and activate warmup from your 360airo settings — no separate sign-up needed.",
  },
  {
    q: "Which account types support one-click warmup activation?",
    a: "360airo-purchased mailboxes (Maildoso/Zapmail) and external SMTP accounts support one-click activation. Google Workspace and external Microsoft 365 accounts require a manual connection process.",
  },
  {
    q: "Can I warm up Microsoft 365 accounts purchased through 360airo?",
    a: "No. Microsoft's security policies prevent automated warmup on accounts purchased via 360airo. Externally purchased Microsoft 365 accounts support warmup through a manual connection, though Microsoft accounts may disconnect periodically and require reconnection.",
  },
  {
    q: "Why do I need an app-specific password for Google Workspace?",
    a: "Google blocks sign-ins from third-party apps that use your regular password. An app-specific password lets WarmupHero connect securely without disabling your two-factor authentication.",
  },
  {
    q: "Can I warm up multiple email accounts at once?",
    a: "Yes. Go to Settings → Email Accounts and activate warmup next to each account individually. The number of accounts you can warm up simultaneously depends on your 360airo plan.",
  },
  {
    q: "How long does email warmup take?",
    a: "Most accounts need 2–4 weeks of consistent warmup before they're ready for full-volume cold email campaigns. The exact timeline depends on your account's current reputation and sending history.",
  },
  {
    q: "Should I keep warmup running while sending cold email campaigns?",
    a: "Yes — keeping warmup active alongside your outreach helps maintain your sender reputation, especially during high-volume sending periods.",
  },
  {
    q: "How many warmup emails should I send per day?",
    a: "Send no more than 5–10 warmup emails per day. The default inside WarmupHero is 10 warmup emails per day. You can adjust this from the Update Settings panel inside warmup settings.",
  },
];



// ─── Sub-component: Step List ─────────────────────────────────────────────────

function StepList({ steps }: { steps: typeof pathASteps }) {
  return (
    <div className="space-y-3">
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
              <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">{s.step}</span>
              <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{s.title}</h3>
            </div>
          </div>
          <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-2">
            {s.items.map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Sub-component: Nav Path ──────────────────────────────────────────────────

function NavPath({ segments }: { segments: string[] }) {
  return (
    <div className="p-4 rounded-xl mb-5
      border border-slate-200 dark:border-slate-700/60
      bg-slate-50 dark:bg-slate-800/40">
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
      <div className="flex flex-wrap items-center gap-1.5">
        {segments.map((seg, i) => (
          <span key={seg} className="flex items-center gap-1.5">
            <code className={`text-xs font-mono px-2 py-1 rounded
              ${i === segments.length - 1
                ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
              }`}>
              {seg}
            </code>
            {i < segments.length - 1 && (
              <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function WarmupAIAgentPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-accounts" className="hover:text-blue-500 dark:hover:text-blue-400">Email Accounts</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Warmup AI Agent (WarmupHero)</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Warmup AI Agent (WarmupHero)
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          WarmupHero is 360airo's built-in email warmup agent. It gradually sends and engages with emails from your accounts so email providers start trusting your sender reputation — which means more of your cold emails land in the primary inbox instead of spam.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* How warmup works */}
        <section className="mb-10" id="how-warmup-works">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            How Email Warmup Works
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            When you connect a new or inactive email account, the WarmupHero agent starts by sending a small number of emails to verified inboxes. These emails get opened, replied to, and moved out of spam — all automatically. Over time, the sending volume increases as your sender reputation builds.
          </p>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            The result: email providers like Gmail, Outlook, and Yahoo recognise your account as a trustworthy sender, so your cold email campaigns see significantly better inbox placement rates.
          </p>

          {/* Warmup cycle visual */}
          <div className="mt-6 p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs font-semibold uppercase tracking-widest mb-4
              text-slate-400 dark:text-slate-500">
              Warmup Cycle — Automated by WarmupHero
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                { icon: "📤", label: "Send warmup email" },
                { icon: "📨", label: "Received in verified inbox" },
                { icon: "👁️", label: "Email opened" },
                { icon: "💬", label: "Replied to" },
                { icon: "✅", label: "Moved out of spam" },
                { icon: "📈", label: "Reputation builds" },
              ].map((step, i, arr) => (
                <span key={step.label} className="flex items-center gap-2">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xl">{step.icon}</span>
                    <span className="text-xs text-center text-slate-500 dark:text-slate-400 max-w-16">{step.label}</span>
                  </div>
                  {i < arr.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 flex-shrink-0 mb-4" />
                  )}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Plan availability */}
        <section className="mb-10" id="plan-availability">
          <div className="p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              💡 Plan Availability
            </h3>
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              Email warmup is available on all 360airo plans. The number of email accounts you can warm up simultaneously depends on your current plan. You can check your active plan under Billing inside 360airo.
            </p>
          </div>
        </section>

        {/* Activation methods table */}
        <section className="mb-10" id="activation-methods">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Activation Methods by Provider Type
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            {/* Table header */}
            <div className="grid grid-cols-3 px-4 py-2
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Email Source</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Provider Type</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Activation Method</p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {activationMethods.map((row, i) => (
                <div key={row.source}
                  className={`grid grid-cols-3 gap-2 px-4 py-3 items-center
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                  <p className="text-xs text-slate-700 dark:text-slate-300">{row.source}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{row.providerType}</p>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full w-fit ${row.badge}`}>
                    {row.method}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Path A */}
        <section className="mb-10" id="path-a">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Path A — 360airo-Purchased Mailboxes
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            If you bought your secondary domains from 360airo (via Maildoso or Zapmail Google), you can activate warmup with a single click.
          </p>
          <NavPath segments={["Settings", "Email Accounts", "Find Email", "Activate Warmup"]} />
          <StepList steps={pathASteps} />
          <div className="mt-4 p-4 rounded-xl
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <p className="text-xs leading-relaxed text-red-600 dark:text-red-300">
              ⚠️ <strong>Note:</strong> Microsoft 365 mailboxes purchased through 360airo do not support automated email warmup. Due to Microsoft's security policies, warmup activities cannot be performed on these accounts.
            </p>
          </div>
        </section>

        {/* Path B */}
        <section className="mb-10" id="path-b">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Path B — External Mailboxes
          </h2>
          <p className="text-sm mb-6 text-slate-500 dark:text-slate-400">
            If your domains and mailboxes come from an external provider, the activation process depends on the type of email account you are using.
          </p>

          {/* SMTP */}
          <div className="mb-8" id="smtp-external">
            <div className="flex items-center gap-2 mb-4">
              <div className="px-2 py-1 rounded-lg text-xs font-bold
                bg-slate-200 dark:bg-slate-700
                text-slate-600 dark:text-slate-300">
                SMTP / IMAP Accounts
              </div>
              <span className="text-xs text-slate-400 dark:text-slate-500">— One-click activation</span>
            </div>
            <NavPath segments={["Settings", "Email Accounts", "Find SMTP Account", "Activate Warmup"]} />
            <StepList steps={smtpSteps} />
          </div>

          {/* Google App Password */}
          <div className="mb-8" id="google-app-password">
            <div className="flex items-center gap-2 mb-2">
              <div className="px-2 py-1 rounded-lg text-xs font-bold
                bg-blue-100 dark:bg-blue-500/20
                text-blue-700 dark:text-blue-300">
                Google Workspace — App Password Method
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Google requires app-specific passwords for third-party connections. Your regular Gmail password won't work when connecting with WarmupHero.
            </p>
            <StepList steps={googleAppPasswordSteps} />
            <div className="mt-4 p-4 rounded-xl
              border border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-500/10">
              <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-200">
                🎥 <strong>Video walkthrough:</strong>{" "}
                <Link href="https://www.loom.com/share/5ed95ca73e82443c869816cfa44a4a01"
                  target="_blank"
                  className="underline hover:text-blue-500">
                  How to connect Gmail to WarmupHero ↗
                </Link>
              </p>
            </div>
          </div>

          {/* Google OAuth */}
          <div className="mb-8" id="google-oauth">
            <div className="flex items-center gap-2 mb-2">
              <div className="px-2 py-1 rounded-lg text-xs font-bold
                bg-blue-100 dark:bg-blue-500/20
                text-blue-700 dark:text-blue-300">
                Google Workspace — OAuth Method
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Alternatively, connect your Google Workspace account using the OAuth 2.0 method via the Google Admin Console.
            </p>
            <StepList steps={googleOAuthSteps} />
          </div>

          {/* Microsoft 365 external */}
          <div className="mb-8" id="microsoft-365-external">
            <div className="flex items-center gap-2 mb-2">
              <div className="px-2 py-1 rounded-lg text-xs font-bold
                bg-amber-100 dark:bg-amber-500/20
                text-amber-700 dark:text-amber-300">
                Microsoft 365 (External) — Manual Connection
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Externally purchased Microsoft 365 accounts can be connected manually via email and password.
            </p>
            <StepList steps={microsoft365Steps} />
            <div className="mt-4 p-4 rounded-xl
              border border-amber-200 dark:border-amber-500/30
              bg-amber-50 dark:bg-amber-500/10">
              <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-200">
                ⚠️ Microsoft 365 accounts may disconnect periodically from warmup due to Microsoft's security policies. If this happens, simply reconnect using the same manual process above.
              </p>
            </div>
          </div>

          {/* SMTP/IMAP manual */}
          <div id="smtp-imap-manual">
            <div className="flex items-center gap-2 mb-2">
              <div className="px-2 py-1 rounded-lg text-xs font-bold
                bg-slate-200 dark:bg-slate-700
                text-slate-600 dark:text-slate-300">
                SMTP / IMAP — Manual Connection
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              For accounts requiring full SMTP/IMAP credentials, enter your server details directly in WarmupHero.
            </p>
            <StepList steps={smtpImapSteps} />
          </div>
        </section>

        {/* Warmup settings */}
        <section className="mb-10" id="warmup-settings">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Managing Your Warmup Settings
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            Once warmup is active, you have full control and visibility from the warmup settings panel. Navigate to <code className="text-xs font-mono px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700">Settings → Email Warmup</code> and click on the email account to manage it.
          </p>
          <div className="space-y-3">
            {warmupSettings.map((s) => (
              <div key={s.label} className="flex items-start gap-4 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-2xl flex-shrink-0">{s.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{s.label}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Daily limit recommendation */}
          <div className="mt-4 p-5 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-2 text-green-700 dark:text-green-200">
              ✅ Recommended Daily Warmup Volume
            </h3>
            <p className="text-sm leading-relaxed text-green-700 dark:text-green-200">
              Send no more than <strong>5–10 warmup emails per day</strong>. The default in WarmupHero is <strong>10 emails/day</strong>. You can adjust this from the <em>Update Settings</em> panel inside your warmup configuration. Keep warmup running even while your campaign is active — it helps maintain your sender reputation during high-volume outreach.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10" id="faq">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                <div className="px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    Q. {faq.q}
                  </p>
                </div>
                <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/20">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {faq.a}
                  </p>
                </div>
              </div>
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



      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#how-warmup-works",        label: "How Warmup Works" },
            { href: "#plan-availability",        label: "💡 Plan Availability" },
            { href: "#activation-methods",       label: "Activation Methods" },
            { href: "#path-a",                   label: "Path A — 360airo Mailboxes" },
            { href: "#path-b",                   label: "Path B — External Mailboxes" },
            { href: "#smtp-external",            label: "↳ SMTP / IMAP" },
            { href: "#google-app-password",      label: "↳ Google App Password" },
            { href: "#google-oauth",             label: "↳ Google OAuth" },
            { href: "#microsoft-365-external",   label: "↳ Microsoft 365" },
            { href: "#smtp-imap-manual",         label: "↳ SMTP/IMAP Manual" },
            { href: "#warmup-settings",          label: "Managing Warmup Settings" },
            { href: "#faq",                      label: "FAQ" },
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