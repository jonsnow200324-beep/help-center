import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const sharedSteps: Step[] = [
  { num: 1, title: "Sign in to Namecheap", desc: "Log in to your Namecheap account at namecheap.com using your credentials." },
  { num: 2, title: 'Navigate to "Domain List"', desc: 'From your Namecheap dashboard, click on "Domain List" in the left sidebar to view all your registered domains.' },
  { num: 3, title: "Click Manage on Your Domain", desc: "You will be directed to the Domain List page. Locate your domain and click the Manage button on the right-hand side." },
  { num: 4, title: "Open the Advanced DNS Tab", desc: 'Navigate to the "Advanced DNS" tab from the top menu bar on your domain management page.' },
  { num: 5, title: 'Click "Add New Record"', desc: 'Click the "Add New Record" button at the bottom of the DNS records table to open a new record entry row.' },
  { num: 6, title: "Select TXT as Record Type", desc: 'In the Type dropdown, select "TXT Record" from the list of available DNS record types.' },
];

const spfSpecificSteps: Step[] = [
  {
    num: 7,
    title: "Set Host to @",
    desc: 'In the Host field, enter @ to apply the SPF record to your root domain, or specify a subdomain if needed.',
    code: "@",
  },
  {
    num: 8,
    title: "Enter Your SPF Value",
    desc: "In the Value field, enter the SPF record provided by your email service provider. Common examples:",
    examples: [
      { provider: "Google Workspace", value: "v=spf1 include:_spf.google.com ~all" },
      { provider: "Office 365",       value: "v=spf1 include:spf.protection.outlook.com -all" },
      { provider: "Generic SMTP",     value: "v=spf1 include:yourmailprovider.com ~all" },
    ],
    note: "If you already have an SPF record on your domain, do not add a second one — merge the new include into your existing record.",
    noteType: "warning",
  },
  {
    num: 9,
    title: "Save All Changes",
    desc: 'Click the "Save All Changes" button to apply your new SPF record. DNS propagation may take up to 48 hours.',
  },
];

// ✅ FIX 1: Renamed from dkimSpecificSteps → dkimSteps to match JSX reference
const dkimSteps: Step[] = [
  {
    num: 7,
    title: "Set Host to selector1._domainkey",
    desc: "In the Host field, enter the DKIM selector hostname provided by your email service provider.",
    code: "selector1._domainkey",
    note: "Your email provider may use a different selector name (e.g. google._domainkey for Google Workspace). Always use the exact hostname provided by your provider.",
    noteType: "info",
  },
  {
    num: 8,
    title: "Enter Your DKIM Value",
    desc: "In the Value field, paste the full DKIM public key TXT record provided by your email service provider. This is typically a long string beginning with v=DKIM1.",
    code: "v=DKIM1; k=rsa; p=<your-public-key-from-provider>",
    note: "Copy the exact DKIM value from your email provider's admin console — do not modify or truncate it, as even a single character difference will cause DKIM authentication to fail.",
    noteType: "warning",
  },
  {
    num: 9,
    title: "Save All Changes",
    desc: 'Click the "Save All Changes" button. Wait 24–48 hours for DNS propagation before verifying DKIM authentication in 360airo.',
  },
];

const dmarcSpecificSteps: Step[] = [
  {
    num: 7,
    title: "Set Host to _dmarc",
    desc: "In the Host field, enter _dmarc exactly as shown — this is the required subdomain for all DMARC records.",
    code: "_dmarc",
  },
  {
    num: 8,
    title: "Enter Your DMARC Value",
    desc: "In the Value field, enter your DMARC policy record. Use the value provided by your email service provider, or start with the recommended monitor-only policy:",
    examples: [
      { provider: "Monitor only (recommended to start)", value: "v=DMARC1; p=none" },
      { provider: "Quarantine policy",                   value: "v=DMARC1; p=quarantine; rua=mailto:dmarc@yourdomain.com" },
      { provider: "Strict reject policy",                value: "v=DMARC1; p=reject; rua=mailto:dmarc@yourdomain.com" },
    ],
    note: "Always start with p=none to monitor authentication results without affecting email delivery. Upgrade to p=quarantine or p=reject only after reviewing your DMARC reports.",
    noteType: "info",
  },
  {
    num: 9,
    title: "Save All Changes",
    desc: 'Click the "Save All Changes" button to apply your DMARC record. DNS propagation may take up to 48 hours.',
  },
];



// ─── Types ────────────────────────────────────────────────────────────────────

type StepExample = { provider: string; value: string };

type Step = {
  num: number;
  title: string;
  desc: string;
  code?: string;
  examples?: StepExample[];
  note?: string;
  noteType?: "info" | "warning";
};

type AccentKey = "blue" | "green" | "purple";

// ─── Accent colour map ────────────────────────────────────────────────────────

const accentMap: Record<AccentKey, { badge: string; exampleBg: string; exampleText: string }> = {
  blue: {
    badge:       "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    exampleBg:   "bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/30",
    exampleText: "text-blue-700 dark:text-blue-300",
  },
  green: {
    badge:       "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    exampleBg:   "bg-green-50 dark:bg-green-500/10 border-green-200 dark:border-green-500/30",
    exampleText: "text-green-700 dark:text-green-300",
  },
  purple: {
    badge:       "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    exampleBg:   "bg-purple-50 dark:bg-purple-500/10 border-purple-200 dark:border-purple-500/30",
    exampleText: "text-purple-700 dark:text-purple-300",
  },
};

// ─── StepCard ─────────────────────────────────────────────────────────────────

function StepCard({ s, accent }: { s: Step; accent: AccentKey }) {
  const colors = accentMap[accent];

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
      {/* Header */}
      <div className="flex items-center gap-4 px-5 py-3
        bg-slate-100 dark:bg-slate-800/60
        border-b border-slate-200 dark:border-slate-700/60">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center
          text-xs font-mono font-bold flex-shrink-0 ${colors.badge}`}>
          {String(s.num).padStart(2, "0")}
        </div>
        <h4 className="font-semibold text-sm text-slate-900 dark:text-white">{s.title}</h4>
      </div>

      {/* Body */}
      <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>

        {/* Single code value (only when no examples array) */}
        {s.code && !s.examples && (
          <code className="block text-xs font-mono px-3 py-2 rounded-lg
            bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {s.code}
          </code>
        )}

        {/* Multiple provider examples */}
        {s.examples && (
          <div className="space-y-2">
            {/* ✅ FIX 2: key uses index-stable compound — provider string is unique per array */}
            {s.examples.map((ex: StepExample) => (
              <div
                key={ex.provider}
                className={`rounded-lg border p-3 space-y-1 ${colors.exampleBg}`}
              >
                <p className={`text-xs font-semibold ${colors.exampleText}`}>{ex.provider}</p>
                <code className={`block text-xs font-mono break-all ${colors.exampleText} opacity-90`}>
                  {ex.value}
                </code>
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

// ─── SharedSteps (steps 1–6, reused across all three sections) ────────────────

// ✅ FIX 2 (continued): key is now `${accent}-${s.num}` — unique across all
// three rendered instances of SharedSteps so React never sees duplicate keys
// even when the same sharedSteps array is mapped three times on the same page.
function SharedSteps({ accent }: { accent: AccentKey }) {
  return (
    <>
      {sharedSteps.map((s) => (
        <StepCard key={`${accent}-${s.num}`} s={s} accent={accent} />
      ))}
    </>
  );
}

// ─── Page component ───────────────────────────────────────────────────────────

export default function SpfDkimDmarcNamecheapPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-accounts" className="hover:text-blue-500 dark:hover:text-blue-400">Email Accounts</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">SPF, DKIM, DMARC — Namecheap</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200
            dark:from-slate-800 dark:to-slate-700 text-2xl">
            🌐
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            SPF, DKIM, DMARC — Domain Hosted on Namecheap
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Configure SPF, DKIM, and DMARC records on Namecheap for better cold email deliverability. Follow this step-by-step DNS setup guide to authenticate your domain and keep your 360airo emails out of the spam folder.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Intro */}
        <section className="mb-8" id="intro">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            If your domain is registered and managed through Namecheap, you can add all three email authentication records — SPF, DKIM, and DMARC — directly from the Namecheap Advanced DNS panel. All three records follow the same navigation path, with only the Host and Value fields differing between them.
          </p>

          {/* Quick reference badges */}
          <div className="flex flex-wrap gap-2 mb-5">
            {[
              { label: "SPF",   desc: "1 TXT record · Host: @",                    color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { label: "DKIM",  desc: "1 TXT record · Host: selector1._domainkey", color: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
              { label: "DMARC", desc: "1 TXT record · Host: _dmarc",               color: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-500/30" },
            ].map((b) => (
              <div
                key={b.label}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${b.color}`}
              >
                <span className="font-bold">{b.label}</span>
                <span className="opacity-60">—</span>
                <span>{b.desc}</span>
              </div>
            ))}
          </div>

          {/* Propagation warning */}
          <div className="flex items-start gap-3 p-4 rounded-xl
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-lg flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              DNS changes on Namecheap can take up to <strong>24–48 hours</strong> to propagate globally. Plan your setup in advance and verify the records in 360airo's Spam Test Results once propagation is complete.
            </p>
          </div>
        </section>

        {/* Shared navigation path */}
        <section className="mb-8" id="nav-path">
          <div className="p-4 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              All three records share the same navigation path in Namecheap:
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {["Sign In", "Domain List", "Manage", "Advanced DNS", "Add New Record", "TXT Record"].map((seg, i, arr) => (
                <span key={seg} className="flex items-center gap-1.5">
                  <code className={`text-xs font-mono px-2 py-1 rounded
                    ${i === arr.length - 1
                      ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}>
                    {seg}
                  </code>
                  {i < arr.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── SPF ── */}
        <section className="mb-10" id="spf">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2 py-1 rounded text-xs font-mono font-bold
              bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
              SPF
            </span>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              How to Set Up SPF on Namecheap
            </h2>
          </div>
          <div className="space-y-3">
            <SharedSteps accent="blue" />
            {spfSpecificSteps.map((s) => (
              <StepCard key={`spf-${s.num}`} s={s} accent="blue" />
            ))}
          </div>
        </section>

        {/* ── DKIM ── */}
        <section className="mb-10" id="dkim">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2 py-1 rounded text-xs font-mono font-bold
              bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
              DKIM
            </span>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              How to Set Up DKIM on Namecheap
            </h2>
          </div>
          <div className="space-y-3">
            <SharedSteps accent="green" />
            {/* ✅ FIX 1: was dkimSpecificSteps (undefined) — now correctly dkimSteps */}
            {dkimSteps.map((s) => (
              <StepCard key={`dkim-${s.num}`} s={s} accent="green" />
            ))}
          </div>
        </section>

        {/* ── DMARC ── */}
        <section className="mb-10" id="dmarc">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2 py-1 rounded text-xs font-mono font-bold
              bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
              DMARC
            </span>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              How to Set Up DMARC on Namecheap
            </h2>
          </div>
          <div className="space-y-3">
            <SharedSteps accent="purple" />
            {dmarcSpecificSteps.map((s) => (
              <StepCard key={`dmarc-${s.num}`} s={s} accent="purple" />
            ))}
          </div>
        </section>

        {/* All records at a glance */}
        <section className="mb-10" id="records-summary">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            All Records at a Glance
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Namecheap Advanced DNS — Complete Record Reference
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {[
                {
                  record: "SPF",
                  type: "TXT",
                  host: "@",
                  value: "v=spf1 include:_spf.google.com ~all",
                  note: "Replace with your provider's SPF include",
                  badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                },
                {
                  record: "DKIM",
                  type: "TXT",
                  host: "selector1._domainkey",
                  value: "v=DKIM1; k=rsa; p=<your-public-key>",
                  note: "Use exact key from your email provider",
                  badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
                },
                {
                  record: "DMARC",
                  type: "TXT",
                  host: "_dmarc",
                  value: "v=DMARC1; p=none",
                  note: "Start with p=none, upgrade later",
                  badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
                },
              ].map((row, i) => (
                <div
                  key={row.record}
                  className={`px-5 py-4 space-y-2
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${row.badge}`}>
                      {row.record}
                    </span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded
                      bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      Type: {row.type}
                    </span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded
                      bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      Host: {row.host}
                    </span>
                  </div>
                  <code className="block text-xs font-mono px-3 py-2 rounded-lg
                    bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 break-all">
                    {row.value}
                  </code>
                  <p className="text-xs text-slate-500 dark:text-slate-400 italic">{row.note}</p>
                </div>
              ))}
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
                ✅ Verify Your Setup in 360airo
              </p>
            </div>
            <div className="px-5 py-5 bg-green-50/50 dark:bg-green-500/5 space-y-2">
              {[
                "Allow 24–48 hours for DNS propagation after saving all records in Namecheap.",
                "Open any campaign in your 360airo dashboard.",
                "Navigate to the Spam Test Results for that campaign.",
                "Check that SPF, DKIM, and DMARC each show a green pass status.",
                "If any record fails, re-check the Host and Value fields in your Namecheap Advanced DNS panel.",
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

        {/* Support CTA */}
        <section className="mb-10" id="support">
          <div className="flex items-start gap-4 p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <span className="text-2xl flex-shrink-0">🤝</span>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Need Help?</p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-3">
                If you run into any issues configuring SPF, DKIM, or DMARC on Namecheap — or if your records aren't passing verification after 48 hours — reach out to the 360airo support team via in-app chat or email and we'll help you troubleshoot.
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
            { href: "#nav-path",        label: "Navigation Path" },
            { href: "#spf",             label: "📋 SPF Setup (9 steps)" },
            { href: "#dkim",            label: "🔑 DKIM Setup (9 steps)" },
            { href: "#dmarc",           label: "🛡️ DMARC Setup (9 steps)" },
            { href: "#records-summary", label: "All Records at a Glance" },
            { href: "#verify",          label: "✅ Verify in 360airo" },
            { href: "#support",         label: "Need Help?" },
    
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