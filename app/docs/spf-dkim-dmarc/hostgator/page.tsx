import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const sharedSteps = [
  {
    num: 1,
    title: "Log in to HostGator",
    desc: "Log in to your HostGator account at hostgator.com using your credentials.",
  },
  {
    num: 2,
    title: 'Go to Home via Profile',
    desc: 'Click on "Profile" in the top-right corner and select "Home" to navigate to your HostGator control panel.',
  },
  {
    num: 3,
    title: "Open Domains from cPanel",
    desc: 'From your cPanel home, locate and click "Domains" to open the domain management section.',
  },
  {
    num: 4,
    title: "Select Your Domain",
    desc: "A domain list will open. Locate your domain and click the three-dot menu (⋯) on the right-hand side to access edit options.",
  },
  {
    num: 5,
    title: "Open the DNS Record Dialog",
    desc: "A dialog box will appear where you can add or edit DNS records. Select the appropriate record type and fill in the required fields as shown in the steps below.",
  },
];

const spfSpecificFields = [
  { label: "Type",   value: "TXT" },
  { label: "Refer",  value: "@" },
  { label: "Value",  value: "v=spf1 +mx +a ip4:<your-ip-address> -all" },
];

const dkimSpecificFields = [
  { label: "Type",   value: "TXT" },
  { label: "Refer",  value: "default._domainkey.<yourdomain>.com." },
  { label: "Value",  value: "Provided by your email service provider" },
];



// ─── Types ────────────────────────────────────────────────────────────────────

type AccentKey = "blue" | "green";

type SharedStep = {
  num: number;
  title: string;
  desc: string;
};

type RecordField = {
  label: string;
  value: string;
};

// ─── Accent colour map ────────────────────────────────────────────────────────

const accentMap: Record<AccentKey, {
  badge: string;
  stepBadge: string;
  fieldRowEven: string;
  fieldRowOdd: string;
  fieldLabel: string;
  fieldValue: string;
  noteBorder: string;
  noteBg: string;
  noteText: string;
}> = {
  blue: {
    badge:        "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    stepBadge:    "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    fieldRowEven: "bg-white dark:bg-slate-800/40",
    fieldRowOdd:  "bg-slate-50 dark:bg-slate-800/20",
    fieldLabel:   "text-blue-600 dark:text-blue-400",
    fieldValue:   "text-slate-700 dark:text-slate-300",
    noteBorder:   "border-blue-200 dark:border-blue-500/30",
    noteBg:       "bg-blue-50 dark:bg-blue-500/10",
    noteText:     "text-blue-700 dark:text-blue-300",
  },
  green: {
    badge:        "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    stepBadge:    "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    fieldRowEven: "bg-white dark:bg-slate-800/40",
    fieldRowOdd:  "bg-slate-50 dark:bg-slate-800/20",
    fieldLabel:   "text-green-600 dark:text-green-400",
    fieldValue:   "text-slate-700 dark:text-slate-300",
    noteBorder:   "border-green-200 dark:border-green-500/30",
    noteBg:       "bg-green-50 dark:bg-green-500/10",
    noteText:     "text-green-700 dark:text-green-300",
  },
};

// ─── SharedStepCard ───────────────────────────────────────────────────────────

function SharedStepCard({ s, accent }: { s: SharedStep; accent: AccentKey }) {
  const colors = accentMap[accent];
  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
      <div className="flex items-center gap-4 px-5 py-3
        bg-slate-100 dark:bg-slate-800/60
        border-b border-slate-200 dark:border-slate-700/60">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center
          text-xs font-mono font-bold flex-shrink-0 ${colors.stepBadge}`}>
          {String(s.num).padStart(2, "0")}
        </div>
        <h4 className="font-semibold text-sm text-slate-900 dark:text-white">{s.title}</h4>
      </div>
      <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20">
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>
      </div>
    </div>
  );
}

// ─── RecordFieldsCard (Step 5 DNS dialog) ────────────────────────────────────

function RecordFieldsCard({
  accent,
  fields,
  notes,
}: {
  accent: AccentKey;
  fields: RecordField[];
  notes: { text: string; type: "info" | "warning" }[];
}) {
  const colors = accentMap[accent];
  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
      {/* Header */}
      <div className="flex items-center gap-4 px-5 py-3
        bg-slate-100 dark:bg-slate-800/60
        border-b border-slate-200 dark:border-slate-700/60">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center
          text-xs font-mono font-bold flex-shrink-0 ${colors.stepBadge}`}>
          05
        </div>
        <h4 className="font-semibold text-sm text-slate-900 dark:text-white">
          Add the DNS Record
        </h4>
      </div>
      {/* Body */}
      <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          In the dialog box, fill in the following fields:
        </p>
        {/* Field table */}
        <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700/60">
          {fields.map((f, i) => (
            <div
              key={f.label}
              className={`flex items-start gap-4 px-4 py-3
                ${i % 2 === 0 ? colors.fieldRowEven : colors.fieldRowOdd}
                ${i < fields.length - 1 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}`}
            >
              <span className={`text-xs font-semibold w-16 flex-shrink-0 pt-0.5 ${colors.fieldLabel}`}>
                {f.label}
              </span>
              <code className={`text-xs font-mono break-all ${colors.fieldValue}`}>
                {f.value}
              </code>
            </div>
          ))}
        </div>
        {/* Notes */}
        {notes.map((n, i) => (
          <div
            key={i}
            className={`flex items-start gap-2 p-3 rounded-lg border
              ${n.type === "warning"
                ? "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10"
                : `${colors.noteBorder} ${colors.noteBg}`
              }`}
          >
            <span className="text-sm flex-shrink-0">
              {n.type === "warning" ? "⚠️" : "💡"}
            </span>
            <p className={`text-xs leading-relaxed
              ${n.type === "warning"
                ? "text-amber-700 dark:text-amber-300"
                : colors.noteText
              }`}>
              {n.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page component ───────────────────────────────────────────────────────────

export default function SpfDkimDmarcHostgatorPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-accounts" className="hover:text-blue-500 dark:hover:text-blue-400">Email Accounts</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">SPF, DKIM — HostGator</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200
            dark:from-slate-800 dark:to-slate-700 text-2xl">
            🌐
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            SPF, DKIM, DMARC — Domain Hosted on HostGator
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Configure SPF and DKIM records on HostGator for better cold email deliverability. Follow this step-by-step DNS setup guide to authenticate your domain and keep your 360airo emails out of the spam folder.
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
            If your domain is hosted on HostGator, you can add SPF and DKIM authentication records directly from the HostGator cPanel DNS management interface. Both records follow the same navigation path through cPanel — only the Refer and Value fields differ.
          </p>

          {/* Quick reference badges */}
          <div className="flex flex-wrap gap-2 mb-5">
            {[
              { label: "SPF",  desc: "1 TXT record · Refer: @",                        color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { label: "DKIM", desc: "1 TXT record · Refer: default._domainkey.domain", color: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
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
              DNS changes on HostGator can take up to <strong>24–48 hours</strong> to propagate globally. Plan your setup in advance and verify the records in 360airo's Spam Test Results once propagation is complete.
            </p>
          </div>
        </section>

        {/* Shared nav path */}
        <section className="mb-8" id="nav-path">
          <div className="p-4 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Both SPF and DKIM records share the same HostGator navigation path:
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                "Log In",
                "Profile → Home",
                "cPanel → Domains",
                "Select Domain (⋯)",
                "DNS Dialog",
              ].map((seg, i, arr) => (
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

        {/* ── SPF Section ── */}
        <section className="mb-10" id="spf">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2 py-1 rounded text-xs font-mono font-bold
              bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
              SPF
            </span>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              How to Set Up SPF on HostGator
            </h2>
          </div>
          <div className="space-y-3">
            {sharedSteps.slice(0, 4).map((s) => (
              <SharedStepCard key={`spf-${s.num}`} s={s} accent="blue" />
            ))}
            <RecordFieldsCard
              accent="blue"
              fields={spfSpecificFields}
              notes={[
                {
                  text: "Replace <your-ip-address> with the IP address of your mail server. If you are using Google Workspace or Office 365, use their include directive instead — e.g. v=spf1 include:_spf.google.com ~all",
                  type: "info",
                },
                {
                  text: "Never create more than one SPF TXT record for your domain. If one already exists, merge the new content into the existing record.",
                  type: "warning",
                },
              ]}
            />
          </div>
        </section>

        {/* ── DKIM Section ── */}
        <section className="mb-10" id="dkim">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2 py-1 rounded text-xs font-mono font-bold
              bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
              DKIM
            </span>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              How to Set Up DKIM on HostGator
            </h2>
          </div>
          <div className="space-y-3">
            {sharedSteps.slice(0, 4).map((s) => (
              <SharedStepCard key={`dkim-${s.num}`} s={s} accent="green" />
            ))}
            <RecordFieldsCard
              accent="green"
              fields={dkimSpecificFields}
              notes={[
                {
                  text: "Replace <yourdomain> in the Refer field with your actual domain name — e.g. default._domainkey.yourdomain.com. (keep the trailing dot).",
                  type: "info",
                },
                {
                  text: "The DKIM Value must be copied exactly from your email service provider's admin panel (e.g. Google Admin Console, Microsoft 365, or your SMTP provider). Do not modify or truncate the key — even a single character difference will cause DKIM verification to fail.",
                  type: "warning",
                },
              ]}
            />
          </div>
        </section>

        {/* ── DMARC note ── */}
        <section className="mb-10" id="dmarc">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2 py-1 rounded text-xs font-mono font-bold
              bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
              DMARC
            </span>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Adding a DMARC Record on HostGator
            </h2>
          </div>
          <div className="rounded-xl overflow-hidden
            border border-purple-200 dark:border-purple-500/30">
            <div className="px-5 py-3
              bg-purple-50 dark:bg-purple-500/10
              border-b border-purple-200 dark:border-purple-500/30">
              <p className="text-xs font-semibold text-purple-700 dark:text-purple-300 uppercase tracking-widest">
                🛡️ Optional but Recommended
              </p>
            </div>
            <div className="px-5 py-5 bg-purple-50/50 dark:bg-purple-500/5 space-y-4">
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                DMARC is not covered in the original HostGator setup guide but is strongly recommended for all 360airo sending domains. Follow the same navigation steps as SPF and DKIM, then add a TXT record with the following fields:
              </p>
              {/* DMARC fields table */}
              <div className="rounded-lg overflow-hidden border border-purple-200 dark:border-purple-500/30">
                {[
                  { label: "Type",   value: "TXT" },
                  { label: "Refer",  value: "_dmarc" },
                  { label: "Value",  value: "v=DMARC1; p=none" },
                ].map((f, i, arr) => (
                  <div
                    key={f.label}
                    className={`flex items-start gap-4 px-4 py-3
                      ${i % 2 === 0 ? "bg-white dark:bg-slate-800/40" : "bg-purple-50/60 dark:bg-purple-500/5"}
                      ${i < arr.length - 1 ? "border-b border-purple-200 dark:border-purple-500/30" : ""}`}
                  >
                    <span className="text-xs font-semibold w-16 flex-shrink-0 pt-0.5
                      text-purple-600 dark:text-purple-400">
                      {f.label}
                    </span>
                    <code className="text-xs font-mono text-slate-700 dark:text-slate-300 break-all">
                      {f.value}
                    </code>
                  </div>
                ))}
              </div>
              <div className="flex items-start gap-2 p-3 rounded-lg border
                border-blue-200 dark:border-blue-500/30
                bg-blue-50 dark:bg-blue-500/10">
                <span className="text-sm flex-shrink-0">💡</span>
                <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
                  Start with <code className="font-mono">p=none</code> to monitor authentication results without affecting delivery. Once you have reviewed your DMARC reports, upgrade to <code className="font-mono">p=quarantine</code> or <code className="font-mono">p=reject</code> for stronger enforcement.
                </p>
              </div>
            </div>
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
                HostGator cPanel DNS — Complete Record Reference
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {[
                {
                  record: "SPF",
                  type:   "TXT",
                  refer:  "@",
                  value:  "v=spf1 +mx +a ip4:<your-ip-address> -all",
                  note:   "Replace <your-ip-address> or use provider include",
                  badge:  "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                },
                {
                  record: "DKIM",
                  type:   "TXT",
                  refer:  "default._domainkey.<yourdomain>.com.",
                  value:  "v=DKIM1; k=rsa; p=<your-public-key>",
                  note:   "Copy exact value from your email provider",
                  badge:  "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
                },
                {
                  record: "DMARC",
                  type:   "TXT",
                  refer:  "_dmarc",
                  value:  "v=DMARC1; p=none",
                  note:   "Start with p=none, upgrade later",
                  badge:  "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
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
                      Refer: {row.refer}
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
                "Allow 24–48 hours for DNS propagation after saving all records in HostGator cPanel.",
                "Open any campaign in your 360airo dashboard.",
                "Navigate to the Spam Test Results for that campaign.",
                "Check that SPF, DKIM, and DMARC each show a green pass status.",
                "If any record fails, re-check the Refer and Value fields in your HostGator DNS panel.",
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
                If you run into any issues configuring SPF, DKIM, or DMARC on HostGator — or if your records aren't passing verification after 48 hours — reach out to the 360airo support team via in-app chat or email and we'll help you troubleshoot.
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
            { href: "#spf",             label: "📋 SPF Setup (5 steps)" },
            { href: "#dkim",            label: "🔑 DKIM Setup (5 steps)" },
            { href: "#dmarc",           label: "🛡️ DMARC Record" },
            { href: "#records-summary", label: "All Records at a Glance" },
            { href: "#verify",          label: "✅ Verify in 360airo" },
            { href: "#support",         label: "Need Help?" },
          
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400"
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