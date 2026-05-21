import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const setupSteps = [
  {
    num: 1,
    icon: "🔐",
    title: "Access DNS Settings",
    desc: "Log in to your domain registrar's website — such as GoDaddy, Namecheap, Cloudflare, or any other DNS provider. Select the domain you want to configure DKIM for, then click Manage DNS or Manage to open the DNS records panel.",
    providers: [
      { label: "GoDaddy",   href: "/docs/email-accounts/spf-dkim-dmarc-godaddy" },
      { label: "Namecheap", href: "/docs/email-accounts/spf-dkim-dmarc-namecheap" },
      { label: "HostGator", href: "/docs/email-accounts/spf-dkim-dmarc-hostgator" },
    ],
  },
  {
    num: 2,
    icon: "📋",
    title: "Add the First CNAME Record",
    desc: "Click Add and select CNAME as the record type. Fill in the following fields:",
    fields: [
      { label: "Type",      value: "CNAME" },
      { label: "Hostname",  value: "selector1._domainkey" },
      { label: "Points to", value: "selector1-[yourdomain]-com._domainkey.[yourdomain].onmicrosoft.com" },
      { label: "TTL",       value: "1 hour (3600 seconds)" },
    ],
    note: "Replace [yourdomain] with your actual domain name — e.g. if your domain is acme.com, the Points to value becomes: selector1-acme-com._domainkey.acme.onmicrosoft.com",
    noteType: "info" as const,
  },
  {
    num: 3,
    icon: "📋",
    title: "Add the Second CNAME Record",
    desc: "Click Add again and select CNAME as the record type. Fill in the following fields for the second selector:",
    fields: [
      { label: "Type",      value: "CNAME" },
      { label: "Hostname",  value: "selector2._domainkey" },
      { label: "Points to", value: "selector2-[yourdomain]-com._domainkey.[yourdomain].onmicrosoft.com" },
      { label: "TTL",       value: "1 hour (3600 seconds)" },
    ],
    note: "Both CNAME records are required for Microsoft 365 DKIM to function. Microsoft uses two selectors (selector1 and selector2) for key rotation — both must be present in your DNS.",
    noteType: "warning" as const,
  },
  {
    num: 4,
    icon: "⏱️",
    title: "Wait for DNS Propagation",
    desc: "Save both records. Allow 24–48 hours for the DNS records to propagate globally before verifying DKIM status.",
    checks: [
      "In 360airo, go to Settings → Domain Health → Spam Test Report to check DKIM status.",
      "Alternatively, go to Settings → Email Accounts → Health Checks next to the respective email address to run a live per-account check.",
    ],
    note: "If DKIM still shows as inactive after 48 hours, the issue may originate from Microsoft's side. In some cases, DKIM must also be enabled within the Microsoft 365 Defender portal — see the Microsoft note below.",
    noteType: "info" as const,
  },
];

const cnameSummary = [
  {
    record: "CNAME 1",
    hostname: "selector1._domainkey",
    pointsTo: "selector1-[yourdomain]-com._domainkey.[yourdomain].onmicrosoft.com",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
  },
  {
    record: "CNAME 2",
    hostname: "selector2._domainkey",
    pointsTo: "selector2-[yourdomain]-com._domainkey.[yourdomain].onmicrosoft.com",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
  },
];



// ─── Types ────────────────────────────────────────────────────────────────────

type NoteType = "info" | "warning";

type SetupStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  providers?: { label: string; href: string }[];
  fields?: { label: string; value: string }[];
  checks?: string[];
  note?: string;
  noteType?: NoteType;
};

// ─── StepCard ─────────────────────────────────────────────────────────────────

function StepCard({ s }: { s: SetupStep }) {
  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
      {/* Header */}
      <div className="flex items-center gap-4 px-5 py-3
        bg-slate-100 dark:bg-slate-800/60
        border-b border-slate-200 dark:border-slate-700/60">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
          bg-green-100 dark:bg-green-500/20">
          {s.icon}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
            Step {String(s.num).padStart(2, "0")}
          </span>
          <h4 className="font-semibold text-sm text-slate-900 dark:text-white">
            {s.title}
          </h4>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>

        {/* Provider quick links */}
        {s.providers && (
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
              DNS setup guides by provider:
            </p>
            <div className="flex flex-wrap gap-2">
              {s.providers.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg
                    border border-slate-200 dark:border-slate-700/60
                    bg-white dark:bg-slate-800/40
                    text-slate-600 dark:text-slate-400
                    hover:border-green-400/50 dark:hover:border-green-500/40
                    hover:text-green-700 dark:hover:text-green-300
                    transition-all"
                >
                  {p.label}
                  <ChevronRight className="w-3 h-3" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Field table */}
        {s.fields && (
          <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {s.fields.map((f, i) => (
              <div
                key={f.label}
                className={`flex items-start gap-4 px-4 py-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-slate-50 dark:bg-slate-800/20"}
                  ${i < s.fields!.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
              >
                <span className="text-xs font-semibold w-24 flex-shrink-0 pt-0.5
                  text-green-600 dark:text-green-400">
                  {f.label}
                </span>
                <code className="text-xs font-mono text-slate-700 dark:text-slate-300 break-all">
                  {f.value}
                </code>
              </div>
            ))}
          </div>
        )}

        {/* Numbered checks */}
        {s.checks && (
          <div className="space-y-2">
            {s.checks.map((c, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="flex-shrink-0 mt-0.5 w-4 h-4 rounded-full text-xs font-bold
                  flex items-center justify-center
                  bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                  {i + 1}
                </span>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{c}</p>
              </div>
            ))}
          </div>
        )}

        {/* Note */}
        {s.note && (
          <div className={`flex items-start gap-2 p-3 rounded-lg border
            ${s.noteType === "warning"
              ? "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10"
              : "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10"
            }`}>
            <span className="text-sm flex-shrink-0">
              {s.noteType === "warning" ? "⚠️" : "💡"}
            </span>
            <p className={`text-xs leading-relaxed
              ${s.noteType === "warning"
                ? "text-amber-700 dark:text-amber-300"
                : "text-blue-700 dark:text-blue-300"
              }`}>
              {s.note}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Page component ───────────────────────────────────────────────────────────

export default function DkimMicrosoft365Page() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-accounts" className="hover:text-blue-500 dark:hover:text-blue-400">Email Accounts</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">DKIM Setup — Microsoft 365</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200
            dark:from-slate-800 dark:to-slate-700 text-2xl">
            🔑
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Setting Up DKIM for Microsoft 365 Accounts
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Configure DKIM authentication for your Microsoft 365 domain to improve email deliverability and avoid spam filters in your 360airo cold email campaigns.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is this feature */}
        <section className="mb-8" id="what-is-dkim">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What Is This Feature?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            Configuring DKIM (DomainKeys Identified Mail) for your Microsoft 365 domain adds a cryptographic digital signature to every email you send — authenticating that the message genuinely came from your domain and has not been modified in transit. This helps your 360airo campaign emails avoid spam filters and builds sender reputation over time.
          </p>

          {/* How it works panel */}
          <div className="rounded-xl overflow-hidden border border-green-200 dark:border-green-500/30 mb-5">
            <div className="px-5 py-3 bg-green-50 dark:bg-green-500/10
              border-b border-green-200 dark:border-green-500/30">
              <p className="text-xs font-semibold text-green-700 dark:text-green-300 uppercase tracking-widest">
                ⚙️ How It Works
              </p>
            </div>
            <div className="px-5 py-4 bg-green-50/40 dark:bg-green-500/5 space-y-2">
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                Microsoft 365 DKIM uses two CNAME records in your domain's DNS — <code className="font-mono text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-500/20 px-1 py-0.5 rounded">selector1._domainkey</code> and <code className="font-mono text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-500/20 px-1 py-0.5 rounded">selector2._domainkey</code> — that point to Microsoft's signing infrastructure. Microsoft rotates between these two selectors automatically, which is why both records are required.
              </p>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                After adding both CNAME records and waiting for DNS propagation, you can verify DKIM status in 360airo's Spam Test Report or Email Health Checks. If issues persist after 48 hours, DKIM may also need to be enabled within the Microsoft 365 Defender portal directly.
              </p>
            </div>
          </div>

          {/* Benefit cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: "📥", title: "Inbox Placement",     desc: "DKIM-signed emails are treated as trustworthy by receiving servers, improving placement over spam." },
              { icon: "🔄", title: "Automatic Key Rotation", desc: "Microsoft 365 rotates between selector1 and selector2 automatically — no manual key management needed." },
              { icon: "📊", title: "Sender Reputation",   desc: "Consistent DKIM authentication builds positive domain reputation, compounding deliverability gains over time." },
            ].map((b) => (
              <div key={b.title}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40 space-y-1.5">
                <span className="text-xl">{b.icon}</span>
                <p className="text-xs font-bold text-slate-900 dark:text-white">{b.title}</p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CNAME records at a glance */}
        <section className="mb-8" id="cname-ref">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">
              Microsoft 365 DKIM — 2 CNAME Records Required
            </p>
            <div className="space-y-3">
              {cnameSummary.map((row) => (
                <div key={row.record} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${row.badge}`}>
                      {row.record}
                    </span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded
                      bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      Type: CNAME
                    </span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded
                      bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      Host: {row.hostname}
                    </span>
                  </div>
                  <code className="block text-xs font-mono px-3 py-2 rounded-lg
                    bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 break-all">
                    {row.pointsTo}
                  </code>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 italic mt-3">
              Replace [yourdomain] with your actual domain name in both records.
            </p>
          </div>
        </section>

        {/* Setup steps */}
        <section className="mb-10" id="setup-steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Set Up DKIM for Microsoft 365
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these four steps to add both DKIM CNAME records and verify authentication in 360airo.
          </p>

          {/* Progress indicator */}
          <div className="flex items-center gap-1 mb-6 overflow-x-auto pb-1">
            {setupSteps.map((s, i) => (
              <div key={s.num} className="flex items-center gap-1 flex-shrink-0">
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-full
                  bg-green-100 dark:bg-green-500/20">
                  <span className="text-xs font-mono font-bold text-green-700 dark:text-green-300">
                    {s.num}
                  </span>
                  <span className="text-xs text-green-700 dark:text-green-300 hidden sm:block">
                    {s.icon}
                  </span>
                </div>
                {i < setupSteps.length - 1 && (
                  <div className="w-6 h-px bg-slate-300 dark:bg-slate-600 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>

          <div className="space-y-3">
            {setupSteps.map((s) => (
              <StepCard key={`setup-${s.num}`} s={s} />
            ))}
          </div>
        </section>

        {/* Microsoft 365 Defender note */}
        <section className="mb-10" id="m365-defender">
          <div className="rounded-xl overflow-hidden
            border border-blue-200 dark:border-blue-500/30">
            <div className="px-5 py-3 bg-blue-50 dark:bg-blue-500/10
              border-b border-blue-200 dark:border-blue-500/30">
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-300 uppercase tracking-widest">
                🏢 Microsoft 365 Defender — Enable DKIM Signing
              </p>
            </div>
            <div className="px-5 py-5 bg-blue-50/40 dark:bg-blue-500/5 space-y-3">
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                In some Microsoft 365 tenants, DKIM signing must also be explicitly enabled from within the Microsoft 365 Defender portal — adding CNAME records to your DNS alone is not always sufficient.
              </p>
              <div className="space-y-2">
                {[
                  "Sign in to the Microsoft 365 Defender portal at security.microsoft.com.",
                  "Navigate to Email & Collaboration → Policies & Rules → Threat Policies.",
                  "Under Rules, select DKIM.",
                  "Find your domain in the list and toggle DKIM signing to Enabled.",
                  "If the toggle is greyed out, ensure both CNAME records have propagated in your DNS first.",
                ].map((inst, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full text-xs font-bold
                      flex items-center justify-center
                      bg-blue-200 dark:bg-blue-500/30 text-blue-700 dark:text-blue-300">
                      {i + 1}
                    </span>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{inst}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-start gap-2 p-3 rounded-lg border
                border-amber-200 dark:border-amber-500/30
                bg-amber-50 dark:bg-amber-500/10">
                <span className="text-sm flex-shrink-0">⚠️</span>
                <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
                  If DKIM still shows as inactive in 360airo after completing both the DNS setup and the Defender portal steps, the issue may be on Microsoft's side. In some cases, DKIM does not significantly impact deliverability for all Microsoft 365 domains — ensure SPF and DMARC are also correctly configured as additional layers of authentication.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Verify in 360airo */}
        <section className="mb-10" id="verify">
          <div className="rounded-xl overflow-hidden
            border border-green-200 dark:border-green-500/30">
            <div className="px-5 py-3
              bg-green-50 dark:bg-green-500/10
              border-b border-green-200 dark:border-green-500/30">
              <p className="text-xs font-semibold text-green-700 dark:text-green-300 uppercase tracking-widest">
                ✅ Verify DKIM Status in 360airo
              </p>
            </div>
            <div className="px-5 py-5 bg-green-50/50 dark:bg-green-500/5 space-y-2">
              {[
                "Add both CNAME records to your DNS and save.",
                "Wait 24–48 hours for DNS propagation to complete.",
                "In 360airo, go to Settings → Domain Health → Spam Test Report.",
                "Expand the report for your domain and check that DKIM shows a green pass status.",
                "Alternatively, go to Settings → Email Accounts → Health Checks next to your email address for a live per-account check.",
                "If DKIM is still failing, confirm DKIM signing is also enabled in the Microsoft 365 Defender portal.",
              ].map((inst, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full text-xs font-bold
                    flex items-center justify-center
                    bg-green-200 dark:bg-green-500/30 text-green-700 dark:text-green-300">
                    {i + 1}
                  </span>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{inst}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Troubleshooting */}
        <section className="mb-10" id="troubleshooting">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Troubleshooting DKIM for Microsoft 365
          </h2>
          <div className="space-y-3">
            {[
              {
                q: "DKIM is showing as inactive immediately after adding the CNAME records.",
                a: "This is expected. DNS propagation takes 24–48 hours. Do not attempt to verify DKIM in 360airo until at least 24 hours have passed after adding the records.",
              },
              {
                q: "DKIM is still failing after 48 hours.",
                a: "Check two things: (1) Verify both CNAME records are present in your DNS with the correct hostname and Points to values — replace [yourdomain] with your actual domain name. (2) Log in to the Microsoft 365 Defender portal and ensure DKIM signing is toggled on for your domain under Email & Collaboration → Policies & Rules → Threat Policies → DKIM.",
              },
              {
                q: "The DKIM toggle in Microsoft 365 Defender is greyed out.",
                a: "The DKIM toggle in Defender cannot be enabled until both CNAME records have propagated. If you just added the records, wait 24–48 hours and then try again.",
              },
              {
                q: "Does DKIM work the same way for all Microsoft 365 domains?",
                a: "Not always. For some Microsoft 365 tenants, DKIM may not fully propagate or may not significantly impact deliverability due to how Microsoft handles signing. In these cases, ensuring SPF and DMARC are correctly configured provides additional authentication coverage.",
              },
              {
                q: "Do I need to repeat this for every email account I add in 360airo?",
                a: "No. DKIM for Microsoft 365 is configured at the domain level — once both CNAME records are in place and DKIM signing is enabled in Defender, all email accounts on that domain benefit automatically.",
              },
            ].map((item) => (
              <div key={item.q}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
                <div className="px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    ❓ {item.q}
                  </p>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Support CTA */}
        <section className="mb-10" id="support">
          <div className="flex items-start gap-4 p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <span className="text-2xl flex-shrink-0">🤝</span>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Need Help?</p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-3">
                If your DKIM records are not passing verification after 48 hours — or if you need help navigating the Microsoft 365 Defender portal — reach out to the 360airo support team via in-app chat or email.
              </p>
              <Link href="/support"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all
                  bg-slate-900 dark:bg-white text-white dark:text-slate-900
                  hover:bg-slate-700 dark:hover:bg-slate-100">
                Contact Support
                <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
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
            { href: "#what-is-dkim",   label: "What Is This Feature?" },
            { href: "#cname-ref",      label: "CNAME Records Reference" },
            { href: "#setup-steps",    label: "🔑 Setup Steps (4 steps)" },
            { href: "#m365-defender",  label: "🏢 Microsoft 365 Defender" },
            { href: "#verify",         label: "✅ Verify in 360airo" },
            { href: "#troubleshooting",label: "Troubleshooting (5 FAQs)" },
            { href: "#support",        label: "Need Help?" },
          
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-green-600 dark:hover:text-green-400"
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