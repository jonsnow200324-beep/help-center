import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type FAQ = {
  num: number;
  icon: string;
  question: string;
  badge: string;
  badgeLabel: string;
  border: string;
  headerBg: string;
  accentBg: string;
  accentText: string;
  answer: string;
  bullets?: string[];
  subSections?: { title: string; bullets: string[] }[];
  note?: string;
  noteType?: "info" | "warning" | "success";
  path?: string[];
  actions?: { icon: string; label: string; desc: string }[];
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const faqs: FAQ[] = [
  {
    num: 1,
    icon: "➕",
    question: "Can I add a follow-up email to an existing campaign? Will all completed prospects receive the new follow-up?",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    badgeLabel: "Follow-up Emails",
    border: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    accentBg: "bg-blue-100 dark:bg-blue-500/20",
    accentText: "text-blue-700 dark:text-blue-300",
    answer: "Yes, you can add a new email step (follow-up) to an existing running campaign. Prospects who have not yet replied to the campaign will receive the new follow-up email.",
    bullets: [
      "Prospects who have not replied will receive the new follow-up step",
      "Prospects who have already replied to the campaign will not receive the follow-up",
      "Prospects whose emails bounced will also not receive the follow-up",
    ],
    note: "Adding a follow-up step to a running campaign only affects prospects who are still active in the sequence — it will never re-engage prospects who have already replied or bounced.",
    noteType: "info",
  },
  {
    num: 2,
    icon: "📬",
    question: "Can I send multiple campaigns from the same email account?",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    badgeLabel: "Email Accounts",
    border: "border-teal-200 dark:border-teal-500/30",
    headerBg: "bg-teal-50 dark:bg-teal-500/10",
    accentBg: "bg-teal-100 dark:bg-teal-500/20",
    accentText: "text-teal-700 dark:text-teal-300",
    answer: "Yes, you can send multiple campaigns from the same email account. You will not be charged additionally for sending multiple campaigns from a single email account.",
    note: "There is no limit on the number of campaigns you can run from a single email account. Your per-day sending limits still apply across all campaigns sharing that account.",
    noteType: "success",
  },
  {
    num: 3,
    icon: "📮",
    question: "Can I send campaigns from multiple email accounts? Do I have to pay additionally?",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    badgeLabel: "Email Accounts",
    border: "border-teal-200 dark:border-teal-500/30",
    headerBg: "bg-teal-50 dark:bg-teal-500/10",
    accentBg: "bg-teal-100 dark:bg-teal-500/20",
    accentText: "text-teal-700 dark:text-teal-300",
    answer: "Yes, 360airo supports unlimited email accounts with no additional cost. You can use as many inboxes as you want, even on 360airo's starter plans.",
    note: "Unlimited email accounts are available on all 360airo plans. There is no per-inbox billing — add as many sending accounts as your outreach requires.",
    noteType: "success",
  },
  {
    num: 4,
    icon: "👥",
    question: "Can I add more prospects to an existing campaign?",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    badgeLabel: "Prospects",
    border: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
    accentBg: "bg-purple-100 dark:bg-purple-500/20",
    accentText: "text-purple-700 dark:text-purple-300",
    answer: "Yes, you can keep adding prospects to a running campaign at any time. Newly added prospects will be enrolled in the sequence and will start receiving emails from the first step.",
    note: "New prospects added to a running campaign always start from Step 1 of the email sequence — they will not skip ahead to a later step.",
    noteType: "info",
  },
  {
    num: 5,
    icon: "📨",
    question: "How do I receive replies to a different email account in 360airo?",
    badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    badgeLabel: "Reply Handling",
    border: "border-indigo-200 dark:border-indigo-500/30",
    headerBg: "bg-indigo-50 dark:bg-indigo-500/10",
    accentBg: "bg-indigo-100 dark:bg-indigo-500/20",
    accentText: "text-indigo-700 dark:text-indigo-300",
    answer: "By default, replies to a campaign are received by the same account used to send the emails. However, 360airo allows you to configure a separate account to receive replies — useful in two common scenarios:",
    bullets: [
      "You want to send from one inbox but receive replies in a dedicated reply inbox",
      "You are sending via an ESP like SendGrid or Mailgun that does not support incoming emails — in this case you must configure a separate reply-receiving account",
    ],
    subSections: [
      {
        title: "How to configure",
        bullets: [
          "During campaign creation, 360airo prompts you to select the account to Send Emails From",
          "You will also be prompted to select the account to Receive Replies To",
          "Select the appropriate account for each setting",
          "Click Save Changes to apply the configuration",
        ],
      },
    ],
    note: "This setting can only be configured during campaign creation. If you need to change the reply-receiving account after the campaign is created, you will need to create a new campaign.",
    noteType: "warning",
  },
  {
    num: 6,
    icon: "⛔",
    question: 'Campaign not sending emails? Prospect status shows "Completed: No Reply"?',
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    badgeLabel: "Troubleshooting",
    border: "border-amber-200 dark:border-amber-500/30",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    accentBg: "bg-amber-100 dark:bg-amber-500/20",
    accentText: "text-amber-700 dark:text-amber-300",
    answer: "This is typically caused by 360airo's reply handling settings. By default, when any prospect in a domain replies, the campaign is automatically paused for all prospects under that same domain. You can change this behaviour in Settings.",
    subSections: [
      {
        title: "Step 1 — Change reply handling settings",
        bullets: [
          "Go to Settings → Team Settings → Team Prospect Settings",
          "Locate the Reply Handling options",
          "Update the setting to your preferred behaviour",
          "Click Save — this will apply to all future campaigns",
        ],
      },
      {
        title: "Step 2 — Manually resume affected prospects",
        bullets: [
          "Go inside the affected campaign → Prospects",
          "Click Filters → Add a Filter",
          "Select condition: Has Completed Campaign",
          "Select the affected prospects from the filtered list",
          "Click Actions → Change Prospect Status → Resume Campaign",
        ],
      },
    ],
    note: "Changing the reply handling setting only affects future behaviour — it does not automatically resume already-paused prospects. You must manually resume them using the steps above.",
    noteType: "warning",
  },
  {
    num: 7,
    icon: "🕐",
    question: "My campaign has started but emails are not being sent. Why?",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    badgeLabel: "Troubleshooting",
    border: "border-amber-200 dark:border-amber-500/30",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    accentBg: "bg-amber-100 dark:bg-amber-500/20",
    accentText: "text-amber-700 dark:text-amber-300",
    answer: "360airo starts sending emails from your campaigns within 5 minutes of launch. However, 360airo checks several conditions before sending each email to ensure prospects receive emails at the right time and your sending limits are not exceeded.",
    bullets: [
      "Prospect time zone mismatch — your prospects may have a different time zone than the Fallback Time Zone set in your Campaign Settings. 360airo sends in each prospect's own time zone when provided",
      "Campaign daily limit reached — the campaign has already sent more than the Max Emails to be sent per day from this campaign setting in Campaign Settings",
      "Email account daily limit reached — the sending account has exceeded its Maximum number of emails per day limit in Settings → Team Settings → Email Accounts → Edit Email Setting",
      "Prospect sending limits reached — the prospects have hit the daily or weekly sending limits per prospect under Settings → Team Settings → Team Prospect Settings",
      "Delivery window not configured — check the delivery window From and Till times in Campaign Settings to ensure they are correctly set for your sending hours",
      "SMTP network errors — if you are sending via an SMTP account, intermittent errors from your provider may delay sending. 360airo waits 15–20 minutes and automatically retries in this case",
    ],
    note: "If none of the above explains the issue, reach out to the 360airo support team and we will investigate directly.",
    noteType: "info",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Missing Merge Tags",        href: "/docs/campaigns/merge-tags/missing" },
  { label: "AI Automation Agents",      href: "/docs/automation/ai-agents" },
  { label: "Reply Handling",            href: "/docs/campaigns/reply-handling" },
  { label: "Merge Tags — Overview",     href: "/docs/campaigns/merge-tags" },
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

// ─── Page component ────────────────────────────────────────────────────────────

export default function CampaignsFAQPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Campaigns FAQ</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-blue-200
            dark:from-slate-800/80 dark:to-blue-900/40 text-2xl">
            ❓
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Campaigns FAQ
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Answers to the most common questions about creating, managing, and troubleshooting
          campaigns in 360airo — from adding follow-ups and prospects to fixing delivery issues
          and configuring reply handling.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Quick-jump index */}
        <section className="mb-10" id="index">
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                📋 Questions in this article
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {faqs.map((faq, i) => (
                <a
                  key={faq.num}
                  href={`#faq-${faq.num}`}
                  className={`group flex items-center gap-3 px-5 py-3 transition-all
                    hover:bg-slate-50 dark:hover:bg-slate-800/40
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50/50 dark:bg-slate-800/20"}`}
                >
                  <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center
                    justify-center text-xs font-bold ${faq.accentBg} ${faq.accentText}`}>
                    {faq.num}
                  </span>
                  <span className="text-xs flex-shrink-0">{faq.icon}</span>
                  <p className="text-xs text-slate-600 dark:text-slate-400 flex-1
                    group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                    {faq.question}
                  </p>
                  <span className={`flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-medium
                    border ${faq.border} ${faq.badge} hidden sm:inline-flex`}>
                    {faq.badgeLabel}
                  </span>
                  <ChevronRight className="w-3 h-3 flex-shrink-0 text-slate-400 dark:text-slate-600
                    group-hover:text-slate-600 dark:group-hover:text-slate-400 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ items */}
        <section className="mb-10" id="faqs">
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div
                key={faq.num}
                id={`faq-${faq.num}`}
                className={`rounded-xl overflow-hidden border ${faq.border} scroll-mt-20`}
              >
                {/* Question header */}
                <div className={`flex items-start gap-4 px-5 py-4
                  border-b ${faq.border} ${faq.headerBg}`}>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold mt-0.5
                    ${faq.accentBg} ${faq.accentText}`}>
                    {faq.num}
                  </div>
                  <div className="flex-1">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold
                      border ${faq.border} ${faq.badge} mb-1.5`}>
                      {faq.badgeLabel}
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                      {faq.icon} {faq.question}
                    </p>
                  </div>
                </div>

                {/* Answer body */}
                <div className="px-5 py-4 space-y-4 bg-white dark:bg-slate-800/40">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {faq.answer}
                  </p>

                  {/* Top-level bullets */}
                  {faq.bullets && (
                    <ul className="space-y-2 ml-1">
                      {faq.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-xs leading-relaxed
                            text-slate-500 dark:text-slate-400"
                        >
                          <span className={`flex-shrink-0 mt-0.5 w-4 h-4 rounded-full flex
                            items-center justify-center text-xs
                            ${faq.accentBg} ${faq.accentText}`}>
                            →
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Sub-sections (for multi-step answers) */}
                  {faq.subSections && faq.subSections.map((sub) => (
                    <div key={sub.title} className="space-y-2">
                      <p className={`text-xs font-bold ${faq.accentText}`}>{sub.title}</p>
                      <ul className="space-y-2 ml-1">
                        {sub.bullets.map((b, i) => (
                          <li
                            key={b}
                            className="flex items-start gap-3 text-xs leading-relaxed
                              text-slate-500 dark:text-slate-400"
                          >
                            <span className={`flex-shrink-0 w-5 h-5 rounded-full flex
                              items-center justify-center text-xs font-bold mt-0.5
                              ${faq.accentBg} ${faq.accentText}`}>
                              {i + 1}
                            </span>
                            {/* Highlight Settings paths */}
                            {b.includes("Settings") || b.includes("→") ? (
                              <span>
                                {b.split(" → ").map((seg, si, arr) => (
                                  <span key={seg}>
                                    <code className={`text-xs font-mono px-1.5 py-0.5 rounded
                                      ${faq.accentBg} ${faq.accentText}`}>
                                      {seg}
                                    </code>
                                    {si < arr.length - 1 && (
                                      <span className="text-slate-400 dark:text-slate-600 mx-0.5">→</span>
                                    )}
                                  </span>
                                ))}
                              </span>
                            ) : (
                              b
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  {faq.note && faq.noteType && (
                    <NoteBlock note={faq.note} noteType={faq.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Learn About */}
        <section className="mb-10" id="learn">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Learn About
          </h2>
          <div className="space-y-3">
            {[
              {
                icon: "⚠️",
                title: "Missing Merge Tags",
                desc: "Fix missing merge tag errors in your campaigns — two methods to resolve empty prospect data fields",
                href: "/docs/campaigns/merge-tags/missing",
                badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
                border: "border-amber-200 dark:border-amber-500/30",
                bg: "bg-amber-50 dark:bg-amber-500/10",
                chevron: "text-amber-400 dark:text-amber-500",
              },
              {
                icon: "🤖",
                title: "AI Automation Agents",
                desc: "Automate prospect follow-ups, replies, and campaign actions using 360airo's AI automation agents",
                href: "/docs/automation/ai-agents",
                badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
                border: "border-purple-200 dark:border-purple-500/30",
                bg: "bg-purple-50 dark:bg-purple-500/10",
                chevron: "text-purple-400 dark:text-purple-500",
              },
            ].map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className={`group flex items-center justify-between p-4 rounded-xl
                  transition-all border ${card.border} ${card.bg} hover:shadow-md`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${card.badge}`}>
                    {card.icon}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-0.5">
                      {card.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{card.desc}</p>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform
                  group-hover:translate-x-0.5 ${card.chevron}`} />
              </Link>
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
            href="/docs/campaigns/merge-tags/missing"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Missing Merge Tags
          </Link>
          <Link
            href="/docs/automation/ai-agents"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            AI Automation Agents <ChevronRight className="w-4 h-4" />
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
            { href: "#index",   label: "📋 Questions Index" },
            { href: "#faqs",    label: "❓ All 7 FAQs" },
            { href: "#learn",   label: "📖 Learn About" },
            { href: "#related", label: "Related Articles" },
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

        {/* FAQ quick-jump list */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Jump to Question
          </p>
          <div className="space-y-1.5">
            {faqs.map((faq) => (
              <a
                key={faq.num}
                href={`#faq-${faq.num}`}
                className="flex items-center gap-2 py-1.5 px-2 rounded-lg transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:bg-slate-100 dark:hover:bg-slate-800
                  hover:text-slate-800 dark:hover:text-slate-200"
              >
                <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-bold ${faq.accentBg} ${faq.accentText}`}>
                  {faq.num}
                </span>
                <span className="text-xs leading-snug line-clamp-2">
                  {faq.question.length > 48
                    ? faq.question.slice(0, 48) + "..."
                    : faq.question}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Badge legend */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Categories
          </p>
          <div className="space-y-2">
            {[
              { label: "Follow-up Emails", badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",     border: "border-blue-200 dark:border-blue-500/30" },
              { label: "Email Accounts",   badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",     border: "border-teal-200 dark:border-teal-500/30" },
              { label: "Prospects",        badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300", border: "border-purple-200 dark:border-purple-500/30" },
              { label: "Reply Handling",   badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300", border: "border-indigo-200 dark:border-indigo-500/30" },
              { label: "Troubleshooting",  badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",  border: "border-amber-200 dark:border-amber-500/30" },
            ].map((cat) => (
              <span
                key={cat.label}
                className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium
                  border ${cat.border} ${cat.badge} mr-1`}
              >
                {cat.label}
              </span>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}