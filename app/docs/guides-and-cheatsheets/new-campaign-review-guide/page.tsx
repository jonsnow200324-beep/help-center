import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ReviewRequirementGroup = {
  id: string;
  icon: string;
  label: string;
  border: string;
  bg: string;
  headerBg: string;
  style: string;
  items: ReviewRequirementItem[];
};

type ReviewRequirementItem = {
  icon: string;
  label: string;
  bullets: string[];
};

type ProcessStep = {
  step: number;
  icon: string;
  label: string;
  desc: string;
  border: string;
  bg: string;
  style: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const processSteps: ProcessStep[] = [
  {
    step: 1,
    icon: "🆕",
    label: "New organisation detected",
    desc: "When you create your first campaign as a new organisation on 360airo, the platform automatically flags it for review before any emails are sent.",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    step: 2,
    icon: "⏸️",
    label: "Campaign placed under review",
    desc: "Your campaign is paused in a review queue. No emails are sent to your prospects during this period — the campaign remains inactive until the 360airo team completes their assessment.",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
  },
  {
    step: 3,
    icon: "🔍",
    label: "360airo team reviews your campaign",
    desc: "The 360airo compliance team examines your campaign content, email subject lines, prospect list quality, sending domain setup, and overall compliance with 360airo's anti-spam guidelines.",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
  {
    step: 4,
    icon: "✅",
    label: "Campaign approved and activated",
    desc: "If your campaign meets all requirements, the 360airo team approves it and your campaign begins sending. If issues are found, you will be notified with specific guidance on what to fix before resubmitting.",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
  },
];

const requirementGroups: ReviewRequirementGroup[] = [
  {
    id: "content-requirements",
    icon: "✍️",
    label: "Content Requirements",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
    items: [
      {
        icon: "🚨",
        label: "Avoid spammy language",
        bullets: [
          "Remove all spam-trigger words and phrases from both subject lines and email body copy",
          "Use professional, conversational language — write like a human, not a sales script",
          "Focus on providing genuine value rather than aggressive, hype-driven sales language",
        ],
      },
      {
        icon: "📝",
        label: "Write relevant subject lines",
        bullets: [
          "Keep subject lines clear, descriptive, and under 50 characters",
          "Avoid all caps, excessive exclamation marks, or deceptive clickbait phrasing",
          "Ensure the subject line accurately reflects and matches your email's actual content",
        ],
      },
      {
        icon: "💡",
        label: "Create valuable email content",
        bullets: [
          "Offer genuine, specific value to your prospects — make it clear why you are reaching out",
          "Keep emails concise and focused — under 100 words is ideal for cold outreach",
          "Include a single, clear, professional call to action — one ask per email",
        ],
      },
    ],
  },
  {
    id: "prospect-list-requirements",
    icon: "📋",
    label: "Prospect List Requirements",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    headerBg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
    items: [
      {
        icon: "🏢",
        label: "Use business email addresses only",
        bullets: [
          "Remove all free personal email addresses — @gmail.com, @yahoo.com, @aol.com, @hotmail.com, and similar",
          "Focus exclusively on corporate and business domain email addresses for B2B outreach",
          "Ensure your prospect list contains valid, professional contacts relevant to your offering",
        ],
      },
      {
        icon: "🧹",
        label: "Maintain list quality",
        bullets: [
          "Upload clean, verified prospect lists — run 360airo's email validation before campaign submission",
          "Remove all duplicate entries and obviously invalid email addresses from your list",
          "Target prospects who are genuinely relevant to what you are offering — quality over quantity",
        ],
      },
    ],
  },
  {
    id: "technical-requirements",
    icon: "⚙️",
    label: "Technical Requirements",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
    items: [
      {
        icon: "📊",
        label: "Limit email volume for new campaigns",
        bullets: [
          "Avoid launching at full sending volume on a new account — start with reasonable daily limits",
          "Begin with 20–30 emails per day per account for new organisations on 360airo",
          "Gradually increase volume only after your first campaign has been approved and is performing well",
        ],
      },
      {
        icon: "🔗",
        label: "Handle links and attachments carefully",
        bullets: [
          "Include only relevant, trustworthy links that go to established, recognisable domains",
          "Avoid shortened URLs (bit.ly, tinyurl.com, etc.) — they appear suspicious to spam filters",
          "Do not include any attachments in initial cold emails — share resources via hosted links instead",
        ],
      },
      {
        icon: "🔍",
        label: "Check your domain reputation",
        bullets: [
          "Verify your sending email domain is not listed on any global blacklists before submitting",
          "Use MXToolbox (mxtoolbox.com) to check your domain's blacklist status across all major lists",
          "Resolve any blacklisting issues completely before submitting your campaign for review",
        ],
      },
    ],
  },
  {
    id: "best-practices-compliance",
    icon: "✅",
    label: "Best Practices Compliance",
    border: "border-pink-200 dark:border-pink-500/30",
    bg: "bg-pink-50 dark:bg-pink-500/10",
    headerBg: "bg-pink-50 dark:bg-pink-500/10",
    style: "text-pink-700 dark:text-pink-300",
    items: [
      {
        icon: "🛡️",
        label: "Follow anti-spam guidelines",
        bullets: [
          "Review 360airo's Avoid Spam Cheat Sheet and apply every recommendation before submitting",
          "Implement proper email authentication — SPF, DKIM, and DMARC must all be configured and passing",
          "Maintain responsible sender practices from day one to build a strong long-term reputation",
        ],
      },
      {
        icon: "💬",
        label: "Apply cold email best practices",
        bullets: [
          "Personalise every email using 360airo's merge tags — name, company, role, and custom fields",
          "Write in a conversational, genuinely human tone — avoid corporate or robotic phrasing",
          "Include a clear, functioning unsubscribe option in every email in your sequence",
        ],
      },
    ],
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Restart Campaign Paused Guide",    href: "/docs/campaigns/campaign-paused-high-bounces" },
  { label: "Human-Like Sending Cheat Sheet",   href: "/docs/campaigns/human-like-sending-best-practices" },
  { label: "Avoid Spam Cheat Sheet",           href: "/docs/campaigns/avoid-spam-cheat-sheet" },
  { label: "Common Spam-Trigger Words",        href: "/docs/campaigns/common-spam-trigger-words" },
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

export default function NewCampaignReviewGuidePage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">New Campaign Review Guide</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-violet-200
            dark:from-blue-900/40 dark:to-violet-800/40 text-2xl">
            🔍
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            New Campaign Review Guide
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          360airo automatically reviews campaigns from new organisations to
          ensure the platform is not used for spam. This process protects
          all users' email deliverability and maintains 360airo's sender
          reputation across shared infrastructure. Follow this guide to
          understand how review works and exactly what your campaign needs
          to pass.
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
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10
            text-blue-700 dark:text-blue-300 text-xs font-bold">
            🔍 4-step review process · 4 requirement groups · 10 criteria
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is campaign review */}
        <section className="mb-10" id="what-is-review">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Is Campaign Review and Why Does It Exist?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            360airo automatically reviews all campaigns created by new
            organisations before they begin sending. This review process
            exists to prevent the platform from being used to send spam,
            protect the deliverability of every user on 360airo's shared
            infrastructure, and ensure all outreach meets anti-spam
            compliance standards from day one.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {[
              { icon: "🛡️", label: "Platform Protection",    desc: "Prevents spammers from damaging the shared IP and domain reputation that all 360airo users depend on.",              border: "border-blue-200 dark:border-blue-500/30",    bg: "bg-blue-50 dark:bg-blue-500/10",    style: "text-blue-700 dark:text-blue-300" },
              { icon: "📬", label: "User Deliverability",    desc: "Protects inbox placement rates for all existing 360airo users by blocking non-compliant campaigns at the source.",  border: "border-violet-200 dark:border-violet-500/30", bg: "bg-violet-50 dark:bg-violet-500/10", style: "text-violet-700 dark:text-violet-300" },
              { icon: "✅", label: "Compliance Assurance",   desc: "Ensures new organisations understand and follow anti-spam best practices from their very first campaign.",            border: "border-emerald-200 dark:border-emerald-500/30",bg: "bg-emerald-50 dark:bg-emerald-500/10",style: "text-emerald-700 dark:text-emerald-300" },
            ].map((card) => (
              <div key={card.label}
                className={`p-4 rounded-xl border ${card.border} ${card.bg}`}>
                <span className="text-2xl mb-2 block">{card.icon}</span>
                <p className={`text-xs font-bold mb-1 ${card.style}`}>{card.label}</p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <NoteBlock
            noteType="info"
            note="The review process only applies to campaigns from new organisations on 360airo. Once your first campaign is reviewed and approved, subsequent campaigns from your organisation will not require manual review — provided your sending metrics remain healthy."
          />
        </section>

        {/* How the review process works */}
        <section className="mb-10" id="review-process">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How the Review Process Works
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            When you create your first campaigns as a new organisation,
            they are automatically placed in a review queue. Here is what
            happens at each stage.
          </p>

          <div className="relative space-y-3">
            {processSteps.map((step, i) => (
              <div key={step.step} className="flex items-start gap-4">
                {/* Step connector line */}
                <div className="flex flex-col items-center flex-shrink-0">
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center
                    text-xl ${step.bg} border ${step.border}`}>
                    {step.icon}
                  </span>
                  {i < processSteps.length - 1 && (
                    <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 mt-1" />
                  )}
                </div>
                <div className={`flex-1 pb-3 rounded-xl border ${step.border} ${step.bg}
                  px-4 py-3`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono opacity-50
                      text-slate-500 dark:text-slate-400">
                      Step {step.step}
                    </span>
                    <p className={`text-xs font-bold ${step.style}`}>{step.label}</p>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Requirements for approval */}
        <section className="mb-10" id="requirements">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Requirements for Campaign Approval
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Your campaign must meet all of the following criteria across four
            areas to pass the 360airo review and begin sending emails to
            your prospects.
          </p>

          <div className="space-y-6">
            {requirementGroups.map((group) => (
              <div key={group.id} id={group.id}
                className={`rounded-xl overflow-hidden border ${group.border}`}>
                {/* Group header */}
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${group.border} ${group.headerBg}`}>
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center
                    text-xl flex-shrink-0 ${group.bg}`}>
                    {group.icon}
                  </span>
                  <p className={`text-sm font-bold ${group.style}`}>{group.label}</p>
                </div>
                {/* Group items */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/30 space-y-3">
                  {group.items.map((item, i) => (
                    <div key={item.label}
                      className={`p-3 rounded-lg border ${group.border}
                        ${i % 2 === 0 ? group.bg : "bg-white dark:bg-slate-800/20"}`}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-base">{item.icon}</span>
                        <p className={`text-xs font-bold ${group.style}`}>{item.label}</p>
                      </div>
                      <div className="space-y-1 pl-1">
                        {item.bullets.map((b) => (
                          <div key={b} className="flex items-start gap-2">
                            <span className={`flex-shrink-0 text-xs mt-0.5 font-bold ${group.style}`}>→</span>
                            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{b}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pre-submission checklist */}
        <section className="mb-10" id="checklist">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Pre-Submission Checklist
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            Verify every item below before submitting your first campaign
            on 360airo. Campaigns that meet all criteria consistently pass
            review on the first submission.
          </p>

          <div className="rounded-xl overflow-hidden border
            border-emerald-200 dark:border-emerald-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-emerald-200 dark:border-emerald-500/30
              bg-emerald-50 dark:bg-emerald-500/10">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                ✅
              </span>
              <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                Check every item before submitting your campaign for review
              </p>
            </div>
            <div className="divide-y divide-emerald-100 dark:divide-emerald-500/20">
              {[
                { icon: "🚨", label: "All spam-trigger words removed from subject lines and body",          bg: "bg-white dark:bg-slate-800/30" },
                { icon: "📝", label: "Subject line is clear, relevant, and under 50 characters",           bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "💡", label: "Email content offers genuine value — concise and focused",           bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🏢", label: "Prospect list uses business domains only — no free email providers", bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "✅", label: "Email validation run — invalid and duplicate addresses removed",     bg: "bg-white dark:bg-slate-800/30" },
                { icon: "📊", label: "Daily sending volume set to 20–30 emails per account to start",     bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "🔗", label: "No shortened URLs — no attachments in any campaign email",          bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🔍", label: "Domain blacklist check completed via MXToolbox — clean",            bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "🔐", label: "SPF, DKIM, and DMARC all configured and passing",                  bg: "bg-white dark:bg-slate-800/30" },
                { icon: "💬", label: "Emails personalised with merge tags and conversational tone",       bg: "bg-emerald-50/50 dark:bg-emerald-500/5" },
                { icon: "↩️", label: "Unsubscribe option present and functional in every email",         bg: "bg-white dark:bg-slate-800/30" },
              ].map((row) => (
                <div key={row.label}
                  className={`flex items-center gap-4 px-5 py-3 ${row.bg}`}>
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center
                    text-base flex-shrink-0
                    bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                    {row.icon}
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 flex-1">{row.label}</p>
                  <span className="flex-shrink-0 w-5 h-5 rounded border-2
                    border-emerald-300 dark:border-emerald-500/50" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What happens if rejected */}
        <section className="mb-10" id="if-rejected">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What Happens If Your Campaign Is Not Approved?
          </h2>

          <div className="rounded-xl overflow-hidden border
            border-amber-200 dark:border-amber-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-amber-200 dark:border-amber-500/30
              bg-amber-50 dark:bg-amber-500/10">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300">
                ⚠️
              </span>
              <p className="text-sm font-bold text-amber-700 dark:text-amber-300">
                If your campaign does not pass review
              </p>
            </div>
            <div className="divide-y divide-amber-100 dark:divide-amber-500/20">
              {[
                { icon: "📧", label: "You will be notified",          desc: "The 360airo team will contact you with specific details about which criteria your campaign did not meet.", bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🔧", label: "Fix the identified issues",     desc: "Address every issue highlighted in the notification — content, list quality, technical setup, or authentication.", bg: "bg-amber-50/50 dark:bg-amber-500/5" },
                { icon: "🔁", label: "Resubmit for review",           desc: "Once all fixes are in place, reach out to the 360airo support team via email or in-app chat to request re-review.", bg: "bg-white dark:bg-slate-800/30" },
                { icon: "✅", label: "Campaign approved on resubmit", desc: "After verifying your changes, the 360airo team will approve your campaign and it will begin sending immediately.", bg: "bg-amber-50/50 dark:bg-amber-500/5" },
              ].map((item) => (
                <div key={item.label}
                  className={`flex items-start gap-4 px-5 py-3 ${item.bg}`}>
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center
                    text-base flex-shrink-0 mt-0.5
                    bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <NoteBlock
              noteType="info"
              note="If you have questions about why your campaign was not approved or need help understanding what changes to make, contact the 360airo support team directly — we are here to help you get your campaign running correctly."
            />
          </div>
        </section>

        {/* Support CTA */}
        <section className="mb-10" id="support">
          <div className="flex items-center gap-4 p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-3xl flex-shrink-0">💬</span>
            <div className="flex-1">
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300 mb-1">
                Questions about your campaign review?
              </p>
              <p className="text-xs leading-relaxed text-blue-600 dark:text-blue-400 mb-3">
                The 360airo support team can help you understand the review
                requirements, identify what needs to change in your campaign,
                and approve your campaign once all issues are resolved.
              </p>
              <div className="flex gap-3 flex-wrap">
                <Link
                  href="mailto:support@360airo.com"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs
                    font-bold transition-all
                    bg-blue-600 dark:bg-blue-500 text-white
                    hover:bg-blue-700 dark:hover:bg-blue-600">
                  📧 Email support@360airo.com
                </Link>
                <Link
                  href="/support"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs
                    font-bold transition-all border
                    border-blue-300 dark:border-blue-500/50
                    text-blue-700 dark:text-blue-300
                    hover:bg-blue-100 dark:hover:bg-blue-500/20">
                  💬 Open in-app chat
                </Link>
              </div>
            </div>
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
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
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
        <div className="flex items-center justify-between">
          <Link
            href="/docs/campaigns/campaign-paused-high-bounces"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Restart Campaign Paused Guide
          </Link>
          <Link
            href="/docs/campaigns/human-like-sending-best-practices"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Human-Like Sending Cheat Sheet <ChevronRight className="w-4 h-4" />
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
            { href: "#what-is-review",   label: "🔍 What Is Review" },
            { href: "#review-process",   label: "⚙️ 4-Step Process" },
            { href: "#requirements",     label: "📋 4 Requirement Groups" },
            { href: "#checklist",        label: "✅ Pre-Submit Checklist" },
            { href: "#if-rejected",      label: "⚠️ If Not Approved" },
            { href: "#support",          label: "💬 Support" },
            { href: "#related",          label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 4-step process quick-nav */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Review Process
          </p>
          <div className="space-y-1.5">
            {processSteps.map((s) => (
              <a key={s.step} href="#review-process"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${s.border} ${s.bg}`}>
                <span className="text-base flex-shrink-0">{s.icon}</span>
                <span className={`text-xs font-bold line-clamp-1 flex-1 ${s.style}`}>
                  {s.label}
                </span>
                <span className="text-xs font-mono opacity-50 flex-shrink-0">{s.step}</span>
              </a>
            ))}
          </div>
        </div>

        {/* 4 requirement groups quick-nav */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Requirements
          </p>
          <div className="space-y-1.5">
            {requirementGroups.map((g) => (
              <a key={g.id} href={`#${g.id}`}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${g.border} ${g.bg}`}>
                <span className="text-base flex-shrink-0">{g.icon}</span>
                <span className={`text-xs font-bold line-clamp-1 ${g.style}`}>{g.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">💡</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              First campaigns only — once approved, future
              campaigns from your org skip manual review.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">✅</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              Campaigns that meet all 11 checklist criteria
              consistently pass review on first submission.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">📊</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Start at 20–30 emails/day — not the 150 max —
              for all new accounts on first campaign launch.
            </p>
          </div>
        </div>

        {/* Support CTA */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <Link
            href="mailto:support@360airo.com"
            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl
              text-xs font-bold transition-all w-full
              bg-blue-600 dark:bg-blue-500 text-white
              hover:bg-blue-700 dark:hover:bg-blue-600">
            📧 Email 360airo Support
          </Link>
        </div>
      </aside>
    </div>
  );
}