import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type CreditRow = {
  feature: string;
  action: string;
  credits: number;
  featureStyle: string;
  featureBg: string;
  featureBorder: string;
};

type CreditFeatureGuide = {
  id: string;
  icon: string;
  label: string;
  border: string;
  bg: string;
  headerBg: string;
  style: string;
  steps: CreditStep[];
};

type CreditStep = {
  step: number;
  label: string;
  bullets: string[];
  note?: string;
  noteType?: "info" | "warning" | "success";
};

type FAQ = {
  icon: string;
  question: string;
  answer: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const creditRows: CreditRow[] = [
  {
    feature: "LeadFinder",
    action: "Unlock an email address",
    credits: 5,
    featureStyle: "text-blue-700 dark:text-blue-300",
    featureBg: "bg-blue-50 dark:bg-blue-500/10",
    featureBorder: "border-blue-200 dark:border-blue-500/30",
  },
  {
    feature: "LeadFinder",
    action: "Unlock a phone number",
    credits: 30,
    featureStyle: "text-blue-700 dark:text-blue-300",
    featureBg: "bg-blue-50 dark:bg-blue-500/10",
    featureBorder: "border-blue-200 dark:border-blue-500/30",
  },
  {
    feature: "ProspectDaddy",
    action: "Save a prospect's email address",
    credits: 5,
    featureStyle: "text-violet-700 dark:text-violet-300",
    featureBg: "bg-violet-50 dark:bg-violet-500/10",
    featureBorder: "border-violet-200 dark:border-violet-500/30",
  },
  {
    feature: "ProspectDaddy",
    action: "Save a LinkedIn Profile URL",
    credits: 5,
    featureStyle: "text-violet-700 dark:text-violet-300",
    featureBg: "bg-violet-50 dark:bg-violet-500/10",
    featureBorder: "border-violet-200 dark:border-violet-500/30",
  },
  {
    feature: "Smart Email AI Agent",
    action: "Preview an AI-generated email for a prospect",
    credits: 1,
    featureStyle: "text-emerald-700 dark:text-emerald-300",
    featureBg: "bg-emerald-50 dark:bg-emerald-500/10",
    featureBorder: "border-emerald-200 dark:border-emerald-500/30",
  },
  {
    feature: "Smart Email AI Agent",
    action: "Send campaign email to that prospect",
    credits: 1,
    featureStyle: "text-emerald-700 dark:text-emerald-300",
    featureBg: "bg-emerald-50 dark:bg-emerald-500/10",
    featureBorder: "border-emerald-200 dark:border-emerald-500/30",
  },
];

const featureGuides: CreditFeatureGuide[] = [
  {
    id: "leadfinder",
    icon: "🔍",
    label: "LeadFinder Credits",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
    steps: [
      {
        step: 1,
        label: "Go to Lead Finder",
        bullets: [
          "Log in to your 360airo account and navigate to Lead Finder from the left sidebar",
          "Apply filters — Industry, Location, Job Title, Company Size, and more — to find relevant leads",
        ],
      },
      {
        step: 2,
        label: "Select your leads",
        bullets: [
          "From the results list, select the leads you want to import using the checkboxes",
          "Click Import Leads in the top-right corner of the results panel",
        ],
      },
      {
        step: 3,
        label: "Choose contact details to unlock",
        bullets: [
          "A pop-up window will appear with two unlock options — Email (5 credits each) or Phone Number (30 credits each)",
          "Select the contact details you want to unlock for your selected leads",
        ],
        note: "Phone number unlock costs 30 credits per number — significantly more than email unlock at 5 credits. Only unlock phone numbers for high-priority leads to preserve your credit balance.",
        noteType: "warning",
      },
      {
        step: 4,
        label: "Choose list and campaign",
        bullets: [
          "Inside the same pop-up, select the List where the imported leads should be added",
          "Optionally select an active Campaign to assign these leads immediately after import",
          "Click Import to confirm — your credits will be deducted immediately after confirmation",
        ],
      },
    ],
  },
  {
    id: "prospectdaddy",
    icon: "🧩",
    label: "ProspectDaddy Credits",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
    steps: [
      {
        step: 1,
        label: "Open LinkedIn and search",
        bullets: [
          "Go to LinkedIn in your Chrome browser and enter your search criteria in the search bar",
          "Browse the results to find the prospects you want to enrich and save to 360airo",
        ],
      },
      {
        step: 2,
        label: "Use the ProspectDaddy Chrome extension",
        bullets: [
          "Click the ProspectDaddy extension icon in your Chrome toolbar to activate the panel",
          "Click Find Prospects to begin enriching prospect data from the current LinkedIn page",
        ],
      },
      {
        step: 3,
        label: "Save the prospect",
        bullets: [
          "Click Save Prospect to save the enriched data to your 360airo account",
          "Saving a prospect's email address costs 5 credits — saving a LinkedIn Profile URL also costs 5 credits",
          "Credits are deducted immediately after you confirm the save action",
        ],
        note: "ProspectDaddy, LeadFinder, and the Smart Email AI Agent all draw from the same shared 360airo credit balance — monitor your usage across all three features together.",
        noteType: "info",
      },
    ],
  },
  {
    id: "ai-agent",
    icon: "🤖",
    label: "Smart Email AI Agent Credits",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    headerBg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
    steps: [
      {
        step: 1,
        label: "Campaign setup (required once per campaign)",
        bullets: [
          "Required: Company Name and a description of what your company does",
          "Optional: Company website, company location, target audience, and any additional company context",
          "This setup is completed once per campaign — it does not use credits",
        ],
      },
      {
        step: 2,
        label: "Step setup — choose Co-Pilot or Auto mode",
        bullets: [
          "Customise your email step and choose your generation mode — Co-Pilot (you review each email) or Auto (fully automated)",
          "Preview your AI-generated email step — previewing costs 1 credit per prospect previewed",
        ],
      },
      {
        step: 3,
        label: "Credit usage at send time",
        bullets: [
          "When the AI generates the final version of the email before sending, 1 additional credit is used per prospect",
          "Total cost per prospect using the Smart Email AI Agent: 1 credit (preview) + 1 credit (send) = 2 credits per prospect",
        ],
        note: "If you preview an email for a prospect but do not send, only 1 credit is used. The second credit is only charged when the campaign actually sends the AI-generated email to that prospect.",
        noteType: "success",
      },
    ],
  },
];

const faqs: FAQ[] = [
  {
    icon: "💰",
    question: "How many credits does it cost to unlock an email via LeadFinder?",
    answer: "Each email address unlock costs 5 credits. Phone number unlocks cost 30 credits each.",
  },
  {
    icon: "⏱️",
    question: "Are credits deducted before or after I confirm the import?",
    answer: "Credits are deducted immediately after you confirm the action — whether you are importing leads through LeadFinder or saving a prospect via ProspectDaddy.",
  },
  {
    icon: "🤖",
    question: "How are credits used in the Smart Email AI Agent?",
    answer: "Previewing an AI-generated email for a prospect costs 1 credit. When the campaign sends the generated email to that prospect, 1 more credit is charged — 2 credits total per prospect.",
  },
  {
    icon: "📊",
    question: "Where can I check how many credits I have left?",
    answer: "Go to Settings → Logs → 360airo Credit Usage. You will see your current credit balance and a full detailed usage log showing dates, users, feature types, and credits charged for each action.",
  },
  {
    icon: "➕",
    question: "How do I buy more credits?",
    answer: "Go to Settings → 360airo Credit Usage and click the Add Credits button in the top-right corner. Follow the purchase steps to top up your credit balance.",
  },
  {
    icon: "🔗",
    question: "Do LeadFinder, ProspectDaddy, and the AI Agent credits come from the same balance?",
    answer: "Yes — all three features draw from a single shared 360airo credit balance. Usage across LeadFinder, ProspectDaddy, and the Smart Email AI Agent is all tracked in the same credit usage log.",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Internship Outreach Guide",        href: "/docs/campaigns/internship-outreach-guide" },
  { label: "Best Time to Send Emails",         href: "/docs/campaigns/best-time-to-send-emails" },
  { label: "New Campaign Review Guide",        href: "/docs/campaigns/new-campaign-launch-review" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function NoteBlock({
  note,
  noteType,
}: {
  note: string;
  noteType: "info" | "warning" | "success";
}) {
  const styles = {
    info:    { border: "border-blue-200 dark:border-blue-500/30",   bg: "bg-blue-50 dark:bg-blue-500/10",   text: "text-blue-700 dark:text-blue-300",   icon: "💡" },
    warning: { border: "border-amber-200 dark:border-amber-500/30", bg: "bg-amber-50 dark:bg-amber-500/10", text: "text-amber-700 dark:text-amber-300", icon: "⚠️" },
    success: { border: "border-green-200 dark:border-green-500/30", bg: "bg-green-50 dark:bg-green-500/10", text: "text-green-700 dark:text-green-300", icon: "✅" },
  };
  const s = styles[noteType];
  return (
    <div className={`flex items-start gap-2 p-3 rounded-lg border ${s.border} ${s.bg}`}>
      <span className="text-sm flex-shrink-0">{s.icon}</span>
      <p className={`text-xs leading-relaxed ${s.text}`}>{note}</p>
    </div>
  );
}

// ─── Page Component ────────────────────────────────────────────────────────────

export default function AiroCreditsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/account" className="hover:text-blue-500 dark:hover:text-blue-400">Account</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">360airo Credits</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-amber-100 to-violet-200
            dark:from-amber-900/40 dark:to-violet-800/40 text-2xl">
            💎
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            360airo Credits
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          360airo Credits are a shared currency used across multiple
          platform features. You can spend credits to unlock lead contact
          details through LeadFinder, enrich prospect data via
          ProspectDaddy, and generate AI-powered cold emails using the
          Smart Email AI Agent — all from a single shared credit balance.
        </p>

        <div className="flex items-center gap-4 mb-8 flex-wrap">
          <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Updated April 2026
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10
            text-amber-700 dark:text-amber-300 text-xs font-bold">
            💎 3 features · 6 credit actions · 200 free credits on trial
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Plan availability */}
        <section className="mb-10" id="plan-availability">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Plan Availability
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            360airo Credits are available across all subscription plans.
            Credit pricing and bundled amounts may vary depending on your
            subscription tier — check your plan details under Settings for
            current credit pricing and included amounts.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-start gap-3 p-4 rounded-xl
              border border-emerald-200 dark:border-emerald-500/30
              bg-emerald-50 dark:bg-emerald-500/10">
              <span className="text-xl flex-shrink-0">🆓</span>
              <div>
                <p className="text-xs font-bold mb-0.5 text-emerald-700 dark:text-emerald-300">
                  14-Day Free Trial
                </p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  All new 360airo accounts receive 200 free credits during the
                  14-day free trial — use them to try LeadFinder, ProspectDaddy,
                  and the Smart Email AI Agent before upgrading.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl
              border border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-500/10">
              <span className="text-xl flex-shrink-0">💎</span>
              <div>
                <p className="text-xs font-bold mb-0.5 text-blue-700 dark:text-blue-300">
                  All Paid Plans
                </p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  360airo Credits are available on every paid plan. Bundled
                  amounts and per-credit pricing vary by tier — check
                  Settings → Credit Usage for your plan's current allocation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Credit cost table */}
        <section className="mb-10" id="credit-costs">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Credit Cost Per Action
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            Credits are deducted each time you perform a specific action
            inside 360airo. The table below shows the exact cost per action
            across all three credit-enabled features.
          </p>

          <div className="rounded-xl overflow-hidden border
            border-slate-200 dark:border-slate-700/60">
            {/* Table header */}
            <div className="grid grid-cols-3 border-b
              border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              {["Feature", "Action", "Credits"].map((h) => (
                <div key={h} className="px-4 py-3 border-r last:border-r-0
                  border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-400">{h}</p>
                </div>
              ))}
            </div>
            {/* Table rows */}
            {creditRows.map((row, i) => (
              <div key={`${row.feature}-${row.action}`}
                className={`grid grid-cols-3 border-b last:border-b-0
                  border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                <div className="px-4 py-3 border-r border-slate-200 dark:border-slate-700/60">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-md
                    text-xs font-bold border ${row.featureBorder} ${row.featureBg} ${row.featureStyle}`}>
                    {row.feature}
                  </span>
                </div>
                <div className="px-4 py-3 border-r border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs text-slate-600 dark:text-slate-300">{row.action}</p>
                </div>
                <div className="px-4 py-3 flex items-center">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md
                    text-xs font-bold border
                    border-amber-200 dark:border-amber-500/30
                    bg-amber-50 dark:bg-amber-500/10
                    text-amber-700 dark:text-amber-300">
                    💎 {row.credits}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <NoteBlock
              noteType="info"
              note="All three features — LeadFinder, ProspectDaddy, and the Smart Email AI Agent — draw from a single shared 360airo credit balance. Monitor your total credit usage across all features in Settings → Logs → 360airo Credit Usage."
            />
          </div>
        </section>

        {/* Feature-by-feature credit guides */}
        <section className="mb-10" id="feature-guides">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Use Credits — Feature Guides
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow the step-by-step walkthrough for each feature to
            understand exactly when and how credits are deducted.
          </p>

          <div className="space-y-6">
            {featureGuides.map((guide) => (
              <div key={guide.id} id={guide.id}
                className={`rounded-xl overflow-hidden border ${guide.border}`}>
                {/* Guide header */}
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${guide.border} ${guide.headerBg}`}>
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center
                    text-xl flex-shrink-0 ${guide.bg}`}>
                    {guide.icon}
                  </span>
                  <p className={`text-sm font-bold ${guide.style}`}>{guide.label}</p>
                </div>
                {/* Steps */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/30 space-y-4">
                  {guide.steps.map((step, si) => (
                    <div key={step.step}>
                      {/* Step connector */}
                      <div className="flex items-start gap-3">
                        <div className="flex flex-col items-center flex-shrink-0">
                          <span className={`w-7 h-7 rounded-lg flex items-center justify-center
                            text-xs font-bold flex-shrink-0 border
                            ${guide.border} ${guide.bg} ${guide.style}`}>
                            {step.step}
                          </span>
                          {si < guide.steps.length - 1 && (
                            <div className="w-px h-3 bg-slate-200 dark:bg-slate-700 mt-1" />
                          )}
                        </div>
                        <div className="flex-1 space-y-2 pb-1">
                          <p className={`text-xs font-bold ${guide.style}`}>{step.label}</p>
                          <div className="space-y-1">
                            {step.bullets.map((b) => (
                              <div key={b} className="flex items-start gap-2">
                                <span className={`flex-shrink-0 text-xs mt-0.5 font-bold ${guide.style}`}>→</span>
                                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{b}</p>
                              </div>
                            ))}
                          </div>
                          {step.note && step.noteType && (
                            <NoteBlock note={step.note} noteType={step.noteType} />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Check balance & add credits */}
        <section className="mb-10" id="manage-credits">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Check Balance & Add More Credits
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Check balance */}
            <div className="rounded-xl overflow-hidden border
              border-blue-200 dark:border-blue-500/30">
              <div className="flex items-center gap-3 px-4 py-3
                border-b border-blue-200 dark:border-blue-500/30
                bg-blue-50 dark:bg-blue-500/10">
                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                  bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                  📊
                </span>
                <p className="text-xs font-bold text-blue-700 dark:text-blue-300">
                  How to check your credit balance
                </p>
              </div>
              <div className="px-4 py-3 bg-white dark:bg-slate-800/30 space-y-2">
                {[
                  "Go to Settings in the left sidebar",
                  "Scroll to the Logs section",
                  "Click on 360airo Credit Usage",
                  "View your current balance and full usage log",
                ].map((step, i) => (
                  <div key={step} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center
                      text-xs font-bold flex-shrink-0
                      bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300
                      border border-blue-200 dark:border-blue-500/30">
                      {i + 1}
                    </span>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{step}</p>
                  </div>
                ))}
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 pt-1">
                  The usage log shows dates, users, feature types, and
                  credits charged for every individual action taken.
                </p>
              </div>
            </div>

            {/* Add credits */}
            <div className="rounded-xl overflow-hidden border
              border-emerald-200 dark:border-emerald-500/30">
              <div className="flex items-center gap-3 px-4 py-3
                border-b border-emerald-200 dark:border-emerald-500/30
                bg-emerald-50 dark:bg-emerald-500/10">
                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                  bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                  ➕
                </span>
                <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  How to add more credits
                </p>
              </div>
              <div className="px-4 py-3 bg-white dark:bg-slate-800/30 space-y-2">
                {[
                  "Go to Settings in the left sidebar",
                  "Open 360airo Credit Usage",
                  "Click Add Credits in the top-right corner",
                  "Complete the purchase process to top up",
                ].map((step, i) => (
                  <div key={step} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center
                      text-xs font-bold flex-shrink-0
                      bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300
                      border border-emerald-200 dark:border-emerald-500/30">
                      {i + 1}
                    </span>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{step}</p>
                  </div>
                ))}
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 pt-1">
                  Credits are added to your shared balance immediately
                  after purchase and available across all three features.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-10" id="faq">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={faq.question}
                className={`p-4 rounded-xl border
                  border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                <div className="flex items-start gap-3 mb-1">
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center
                    text-base flex-shrink-0 mt-0.5
                    bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300
                    border border-amber-200 dark:border-amber-500/30">
                    {faq.icon}
                  </span>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {faq.question}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 pl-10">
                  {faq.answer}
                </p>
              </div>
            ))}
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
                key={link.href}
                href={link.href}
                className="group flex items-center justify-between p-4 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-amber-400/30 dark:hover:border-amber-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-amber-600 dark:group-hover:text-amber-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-amber-600 dark:group-hover:text-amber-400" />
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
        <div className="flex items-center justify-between">
          <Link
            href="/docs/campaigns/internship-outreach-guide"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Internship Outreach Guide
          </Link>
          <Link
            href="/docs/account/billing"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Billing & Plans <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-1.5">
          {[
            { href: "#plan-availability", label: "🆓 Plan Availability" },
            { href: "#credit-costs",      label: "💎 Credit Costs Table" },
            { href: "#feature-guides",    label: "📖 Feature Guides" },
            { href: "#manage-credits",    label: "➕ Check & Add Credits" },
            { href: "#faq",               label: "❓ FAQs" },
            { href: "#related",           label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-amber-600 dark:hover:text-amber-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 3 feature guides quick-nav */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Feature Guides
          </p>
          <div className="space-y-1.5">
            {featureGuides.map((g) => (
              <a key={g.id} href={`#${g.id}`}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${g.border} ${g.bg}`}>
                <span className="text-base flex-shrink-0">{g.icon}</span>
                <span className={`text-xs font-bold line-clamp-1 ${g.style}`}>{g.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Quick cost reference */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Quick Cost Reference
          </p>
          <div className="space-y-1.5">
            {[
              { label: "LeadFinder email",   credits: "5",  style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { label: "LeadFinder phone",   credits: "30", style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { label: "ProspectDaddy",      credits: "5",  style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
              { label: "AI Agent preview",   credits: "1",  style: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30" },
              { label: "AI Agent send",      credits: "1",  style: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30" },
            ].map((r) => (
              <div key={r.label}
                className={`flex items-center justify-between px-2 py-1.5 rounded-lg border ${r.style}`}>
                <span className="text-xs font-medium line-clamp-1">{r.label}</span>
                <span className="text-xs font-bold flex-shrink-0">💎 {r.credits}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">🆓</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              New accounts get 200 free credits on the
              14-day trial — use them to test all 3 features.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Phone unlock = 30 credits each. Only unlock
              for high-priority leads to preserve balance.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">📊</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Check balance: Settings → Logs →
              360airo Credit Usage.
            </p>
          </div>
        </div>

        {/* Add Credits CTA */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <Link
            href="/settings/credits"
            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl
              text-xs font-bold transition-all w-full
              bg-amber-500 dark:bg-amber-400 text-white dark:text-amber-900
              hover:bg-amber-600 dark:hover:bg-amber-500">
            💎 Add Credits
          </Link>
        </div>
      </aside>
    </div>
  );
}