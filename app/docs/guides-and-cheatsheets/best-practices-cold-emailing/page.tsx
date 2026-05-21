import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type PracticeArea = {
  id: string;
  icon: string;
  label: string;
  border: string;
  bg: string;
  headerBg: string;
  style: string;
  numColor: string;
  items: PracticeItem[];
  note?: { type: "info" | "warning" | "success"; text: string };
};

type PracticeItem = {
  icon: string;
  label: string;
  desc: string;
};

type KeyArea = {
  id: string;
  icon: string;
  label: string;
  border: string;
  bg: string;
  style: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const keyAreas: KeyArea[] = [
  { id: "domain-setup",    icon: "🌐", label: "Email & Domain Setup",     border: "border-blue-200 dark:border-blue-500/30",    bg: "bg-blue-50 dark:bg-blue-500/10",    style: "text-blue-700 dark:text-blue-300" },
  { id: "sending-limits",  icon: "📊", label: "Safe Sending Limits",      border: "border-amber-200 dark:border-amber-500/30",  bg: "bg-amber-50 dark:bg-amber-500/10",  style: "text-amber-700 dark:text-amber-300" },
  { id: "prospects",       icon: "🎯", label: "Right Prospects",          border: "border-emerald-200 dark:border-emerald-500/30", bg: "bg-emerald-50 dark:bg-emerald-500/10", style: "text-emerald-700 dark:text-emerald-300" },
  { id: "content",         icon: "✍️", label: "Email Content & Testing",  border: "border-violet-200 dark:border-violet-500/30", bg: "bg-violet-50 dark:bg-violet-500/10", style: "text-violet-700 dark:text-violet-300" },
  { id: "personalization", icon: "🧠", label: "Personalization",          border: "border-pink-200 dark:border-pink-500/30",    bg: "bg-pink-50 dark:bg-pink-500/10",    style: "text-pink-700 dark:text-pink-300" },
  { id: "custom-ips",      icon: "🖥️", label: "Custom IPs",              border: "border-cyan-200 dark:border-cyan-500/30",    bg: "bg-cyan-50 dark:bg-cyan-500/10",    style: "text-cyan-700 dark:text-cyan-300" },
  { id: "tracking",        icon: "🚫", label: "Avoid Open & Click Tracking", border: "border-red-200 dark:border-red-500/30", bg: "bg-red-50 dark:bg-red-500/10",      style: "text-red-700 dark:text-red-300" },
];

const practiceAreas: PracticeArea[] = [
  {
    id: "domain-setup",
    icon: "🌐",
    label: "Set Up a Strong Email & Domain Setup",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
    numColor: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    items: [
      {
        icon: "🌐",
        label: "Use a separate sending domain",
        desc: "Always use a separate (dummy) domain for cold emails — never your main company domain. Prefer .com TLDs for better deliverability results.",
      },
      {
        icon: "🔐",
        label: "Configure SPF, DKIM, and DMARC",
        desc: "Ensure SPF, DKIM, and DMARC DNS records are correctly set up before sending any campaigns. Use the 360airo spam test tool to verify your authentication setup.",
      },
      {
        icon: "🔥",
        label: "Warm up new email accounts",
        desc: "Gradually warm up every new email account over 2–3 weeks before sending cold campaigns at volume. Rushing warmup is the most common cause of early deliverability failure.",
      },
      {
        icon: "🏥",
        label: "Monitor domain health regularly",
        desc: "Regularly check your sending domain's health using MXToolbox to detect blacklistings, DNS misconfigurations, or SPF/DKIM failures before they affect your campaigns.",
      },
    ],
    note: {
      type: "warning",
      text: "Never send cold emails from your primary business domain — if it gets blacklisted, your entire company's email communication is at risk. Always use a dedicated cold outreach domain.",
    },
  },
  {
    id: "sending-limits",
    icon: "📊",
    label: "Stick to Safe Email Sending Limits",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
    numColor: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    items: [
      {
        icon: "📈",
        label: "Start at 10 emails/day and ramp slowly",
        desc: "Begin with 10 emails per day per account and increase gradually to 30–40 emails per day over two weeks. Aggressive ramp-up triggers spam filters.",
      },
      {
        icon: "📬",
        label: "Use 10 accounts per 5,000 prospects",
        desc: "For every 5,000 prospects, use at least 10 email accounts across separate Google Workspace or Outlook setups (Google Workspace preferred). Keep each account in its own separate workspace.",
      },
      {
        icon: "🔁",
        label: "Keep 2× backup accounts ready",
        desc: "Maintain twice the number of backup accounts relative to your active accounts. For 10 active accounts, have 20 backup accounts warmed and ready to rotate in if needed.",
      },
      {
        icon: "📧",
        label: "Use only 2–3 email addresses per domain",
        desc: "Limit each sending domain to 2–3 email addresses. Using more than 3 addresses per domain increases the risk of domain-level reputation damage.",
      },
    ],
    note: {
      type: "info",
      text: "Keeping each email account in a separate Google Workspace or Outlook tenancy provides domain isolation — if one account is flagged, it does not affect the others.",
    },
  },
  {
    id: "prospects",
    icon: "🎯",
    label: "Reach Out to the Right Prospects",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    headerBg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
    numColor: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300",
    items: [
      {
        icon: "📋",
        label: "Build accurate, well-segmented lists",
        desc: "Target only relevant, well-researched prospects. Narrow, well-segmented lists consistently deliver higher open and reply rates than broad, untargeted ones. Tools like Clay can assist with data enrichment.",
      },
      {
        icon: "✅",
        label: "Validate every email before sending",
        desc: "Always validate your prospect list before launching a campaign. Use tools like NeverBounce or ZeroBounce — or use 360airo's built-in email validation feature — to eliminate invalid and risky addresses.",
      },
      {
        icon: "🧹",
        label: "Remove unresponsive prospects",
        desc: "Regularly remove prospects who have not engaged after multiple follow-ups. Continuing to email unresponsive contacts drives down open rates and risks campaign suspension.",
      },
    ],
    note: {
      type: "success",
      text: "360airo has a built-in email validation feature — use it before every campaign launch to clean your list without needing a third-party tool.",
    },
  },
  {
    id: "content",
    icon: "✍️",
    label: "Write and Test Better Email Content",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
    numColor: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    items: [
      {
        icon: "🚫",
        label: "Avoid spammy words, links, and images",
        desc: "Never include spam-trigger words, untracked links, or images in your first email. Keep your first touchpoint short, plain-text, and conversational.",
      },
      {
        icon: "🔀",
        label: "Use spintax to randomise content",
        desc: "Use spintax to randomise subject lines and email body content across sends. This reduces the chance of your emails being pattern-matched as bulk mail by spam filters.",
      },
      {
        icon: "🧪",
        label: "Test inbox placement regularly",
        desc: "Before and during active campaigns, test your emails with inbox placement tools to verify they are landing in the primary inbox — not spam or promotions.",
      },
      {
        icon: "📝",
        label: "Try different subject line versions",
        desc: "Manually A/B test different subject line approaches — question vs statement, short vs long, personalised vs generic — to find the highest-performing format for your audience.",
      },
    ],
    note: {
      type: "warning",
      text: "Plain text emails consistently outperform HTML-formatted emails for cold outreach deliverability. Avoid adding images, HTML buttons, or heavy formatting in your first email.",
    },
  },
  {
    id: "personalization",
    icon: "🧠",
    label: "Use Personalization Tools",
    border: "border-pink-200 dark:border-pink-500/30",
    bg: "bg-pink-50 dark:bg-pink-500/10",
    headerBg: "bg-pink-50 dark:bg-pink-500/10",
    style: "text-pink-700 dark:text-pink-300",
    numColor: "bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300",
    items: [
      {
        icon: "🤖",
        label: "Use AI and enrichment tools to personalise",
        desc: "Use tools like Clay combined with AI to generate genuinely personalised first lines, relevant context, and tailored messaging at scale. Personalised emails drive significantly higher engagement and reply rates.",
      },
      {
        icon: "🏷️",
        label: "Use 360airo merge tags throughout",
        desc: "Use 360airo's built-in merge tags for first name, company name, job title, and custom fields throughout your email body and subject line to make every message feel 1:1.",
      },
    ],
    note: {
      type: "info",
      text: "Even one genuinely personalised sentence per email — referencing the prospect's company, recent news, or role — can increase reply rates by 2–3× compared to fully generic templates.",
    },
  },
  {
    id: "custom-ips",
    icon: "🖥️",
    label: "Consider Using Custom IPs",
    border: "border-cyan-200 dark:border-cyan-500/30",
    bg: "bg-cyan-50 dark:bg-cyan-500/10",
    headerBg: "bg-cyan-50 dark:bg-cyan-500/10",
    style: "text-cyan-700 dark:text-cyan-300",
    numColor: "bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300",
    items: [
      {
        icon: "🖥️",
        label: "Custom IPs for high-volume sending",
        desc: "If you are sending emails at scale, using a dedicated custom IP gives you complete control over your sending reputation — your deliverability is not affected by other senders on the same IP.",
      },
      {
        icon: "💬",
        label: "Contact 360airo support to set up custom IPs",
        desc: "Reach out to the 360airo support team if you would like help setting up dedicated custom IPs for your account. The team will guide you through the setup and warming process.",
      },
    ],
    note: {
      type: "info",
      text: "Custom IPs are recommended for users sending more than 500 emails per day across multiple accounts. Below this threshold, shared infrastructure with proper warmup and list hygiene is typically sufficient.",
    },
  },
  {
    id: "tracking",
    icon: "🚫",
    label: "Avoid Open & Click Tracking",
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    headerBg: "bg-red-50 dark:bg-red-500/10",
    style: "text-red-700 dark:text-red-300",
    numColor: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
    items: [
      {
        icon: "👁️",
        label: "Disable open and click tracking",
        desc: "Skip tracking opens and clicks in your cold email campaigns. Open tracking pixels and click-tracking redirects are well-known spam filter triggers that actively hurt deliverability.",
      },
      {
        icon: "💬",
        label: "Focus on replies, leads, and conversions",
        desc: "Instead of tracking opens and clicks, measure success by actual replies, positive responses, and meetings booked. These are the metrics that matter for cold outreach — not vanity open statistics.",
      },
      {
        icon: "🛡️",
        label: "Protect your sender reputation",
        desc: "Disabling tracking removes the tracking subdomain from your emails entirely — reducing the number of signals spam filters use to classify your emails as bulk mail.",
      },
    ],
    note: {
      type: "warning",
      text: "Open rates tracked via pixel are increasingly inaccurate due to Apple Mail Privacy Protection and similar features — and the tracking pixel itself can trigger spam filters. Replies are a far more reliable signal.",
    },
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Suspended Campaigns",             href: "/docs/campaigns/suspended-campaigns" },
  { label: "Open Rate Cheat Sheet",           href: "/docs/campaigns/open-rate-cheat-sheet" },
  { label: "Campaign Emails Not Being Sent",  href: "/docs/campaigns/campaign-emails-not-sent" },
  { label: "Billing FAQs",                    href: "/docs/billing/billing-faqs" },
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

export default function ColdEmailBestPracticesPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Best Practices for Cold Emailing</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-emerald-200
            dark:from-blue-900/40 dark:to-emerald-800/40 text-2xl">
            📘
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Best Practices for Cold Emailing
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          360airo helps your emails land in the primary inbox — giving your
          campaigns the best chance of success. Follow these best practices
          across 7 key areas to improve deliverability, protect your sender
          reputation, and get more replies.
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
            📘 7 key areas — deliverability guide
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Overview
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            While using 360airo, following a few best practices makes a
            significant difference in how your emails perform. The 7 key areas
            below cover everything from domain setup and sending limits to
            content quality, personalization, and tracking settings.
          </p>

          {/* 7 key areas overview grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2 mb-5">
            {keyAreas.map((area, i) => (
              <a key={area.id} href={`#${area.id}`}
                className={`flex items-center gap-2 p-3 rounded-xl border
                  transition-all hover:shadow-sm ${area.border} ${area.bg}`}>
                <span className="text-lg flex-shrink-0">{area.icon}</span>
                <span className={`text-xs font-bold leading-tight line-clamp-2 ${area.style}`}>
                  {area.label}
                </span>
              </a>
            ))}
          </div>

          <NoteBlock
            noteType="info"
            note="Deliverability is not a one-time setup — it requires consistent attention across all 7 areas. Even a single area neglected (such as prospect list quality or tracking settings) can significantly reduce your open rates and trigger 360airo's automated campaign review."
          />
        </section>

        {/* 7 practice area sections */}
        <section className="mb-10" id="practices">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            7 Key Areas
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Apply best practices across every one of these areas for the
            strongest possible email deliverability from your 360airo account.
          </p>

          <div className="space-y-6">
            {practiceAreas.map((area, idx) => (
              <div key={area.id} id={area.id}
                className={`rounded-xl overflow-hidden border ${area.border}`}>

                {/* Area header */}
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${area.border} ${area.headerBg}`}>
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center
                    text-xl flex-shrink-0 ${area.numColor}`}>
                    {area.icon}
                  </span>
                  <p className={`flex-1 text-sm font-bold ${area.style}`}>
                    {area.label}
                  </p>
                  <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center
                    justify-center text-xs font-mono font-bold
                    bg-white dark:bg-slate-800/60 text-slate-500 dark:text-slate-400
                    border border-slate-200 dark:border-slate-700">
                    {idx + 1}
                  </span>
                </div>

                {/* Area body */}
                <div className="px-5 py-4 space-y-3 bg-white dark:bg-slate-800/30">
                  <div className="space-y-2">
                    {area.items.map((item) => (
                      <div key={item.label}
                        className={`flex items-start gap-3 p-3 rounded-lg border
                          ${area.border} ${area.bg}`}>
                        <span className="text-base flex-shrink-0 mt-0.5">{item.icon}</span>
                        <div>
                          <p className={`text-xs font-bold mb-0.5 ${area.style}`}>
                            {item.label}
                          </p>
                          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {area.note && (
                    <NoteBlock note={area.note.text} noteType={area.note.type} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sending limits cheat-sheet */}
        <section className="mb-10" id="limits-cheatsheet">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Sending Limits Quick Reference
          </h2>
          <div className="rounded-xl overflow-hidden border
            border-amber-200 dark:border-amber-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-amber-200 dark:border-amber-500/30
              bg-amber-50 dark:bg-amber-500/10">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300">
                📊
              </span>
              <p className="text-sm font-bold text-amber-700 dark:text-amber-300">
                Recommended sending limits at a glance
              </p>
            </div>
            <div className="divide-y divide-amber-100 dark:divide-amber-500/20">
              {[
                { icon: "🚀", label: "Starting volume",          value: "10 emails / day per account",                bg: "bg-white dark:bg-slate-800/30" },
                { icon: "📈", label: "Target volume (2 weeks)",  value: "30–40 emails / day per account",              bg: "bg-amber-50/50 dark:bg-amber-500/5" },
                { icon: "📬", label: "Accounts per 5k prospects",value: "10 accounts across separate workspaces",      bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🔁", label: "Backup account ratio",     value: "2× active accounts (10 active → 20 backups)", bg: "bg-amber-50/50 dark:bg-amber-500/5" },
                { icon: "📧", label: "Emails per domain",        value: "2–3 addresses maximum per domain",            bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🏢", label: "Preferred provider",       value: "Google Workspace (Outlook as secondary)",     bg: "bg-amber-50/50 dark:bg-amber-500/5" },
              ].map((row) => (
                <div key={row.label}
                  className={`flex items-center gap-4 px-5 py-3 ${row.bg}`}>
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center
                    text-base flex-shrink-0
                    bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300">
                    {row.icon}
                  </span>
                  <p className="text-xs text-slate-500 dark:text-slate-400 flex-1">
                    {row.label}
                  </p>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300 text-right">
                    {row.value}
                  </p>
                </div>
              ))}
            </div>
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
                Need help with deliverability or custom IP setup?
              </p>
              <p className="text-xs leading-relaxed text-blue-600 dark:text-blue-400 mb-3">
                The 360airo support team can help you with custom IP
                configuration, domain setup reviews, warmup strategy, and
                any deliverability questions you have.
              </p>
              <Link
                href="/support"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs
                  font-bold transition-all
                  bg-blue-600 dark:bg-blue-500 text-white
                  hover:bg-blue-700 dark:hover:bg-blue-600">
                Contact 360airo Support →
              </Link>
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
            href="/docs/campaigns/suspended-campaigns"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Suspended Campaigns
          </Link>
          <Link
            href="/docs/campaigns/open-rate-cheat-sheet"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Open Rate Cheat Sheet <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",         label: "📘 Overview" },
            { href: "#practices",        label: "✅ 7 Key Areas" },
            { href: "#limits-cheatsheet",label: "📊 Limits Cheat Sheet" },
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

        {/* 7 key areas quick-nav */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            7 Key Areas
          </p>
          <div className="space-y-1.5">
            {keyAreas.map((area) => (
              <a key={area.id} href={`#${area.id}`}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${area.border} ${area.bg}`}>
                <span className="text-base flex-shrink-0">{area.icon}</span>
                <span className={`text-xs font-bold leading-tight line-clamp-1 ${area.style}`}>
                  {area.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Limits quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Sending Limits
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "🚀", label: "Start",    value: "10/day",    style: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30" },
              { icon: "📈", label: "Target",   value: "30–40/day", style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "📧", label: "Per domain",value: "2–3 max",   style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "🔁", label: "Backups",  value: "2× active", style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
            ].map((lim) => (
              <div key={lim.label}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border ${lim.style}`}>
                <span className="text-base">{lim.icon}</span>
                <span className="text-xs font-medium flex-1">{lim.label}</span>
                <span className="text-xs font-bold opacity-80">{lim.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10">
            <span className="text-sm flex-shrink-0">🚫</span>
            <p className="text-xs leading-relaxed text-red-700 dark:text-red-300">
              Disable open & click tracking — tracking pixels trigger
              spam filters and hurt deliverability.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">🔥</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Warm up every new account for 2–3 weeks before sending
              cold campaigns at full volume.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">✅</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              360airo has built-in email validation — use it before
              every campaign to clean your list.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}