import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

type Email = {
  subject: string;
  content: string;
  sent: boolean;
  shown: boolean;
  deleted?: boolean;
  appended?: boolean;
};

type ScenarioSide = {
  label: string;
  emails: Email[];
  note: string;
  noteColor: string;
};

type Scenario = {
  id: string;
  icon: string;
  title: string;
  badge: string;
  badgeColor: string;
  desc: string;
  before: ScenarioSide;
  after: ScenarioSide;
};

// ─── Data ────────────────────────────────────────────────────────────────────

const scenarios: Scenario[] = [
  {
    id: "different-subject",
    icon: "📨",
    title: "Different Subject Line on Follow-Up",
    badge: "Subject Change",
    badgeColor: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
    desc: "If Content Settings is enabled and your follow-up email has a different subject line from the previous email, the earlier email thread will be appended at the bottom of the follow-up — giving the recipient full context of the conversation even though the emails are in separate threads.",
    before: {
      label: "Without Content Settings",
      emails: [
        { subject: "Quick question about your outreach", content: "Hey Sarah, I wanted to reach out about...", sent: true, shown: false },
        { subject: "Following up on my last note", content: "Hi Sarah, just circling back on my previous email...", sent: true, shown: true },
      ],
      note: "Recipient sees follow-up but has no context of the first email.",
      noteColor: "text-red-500 dark:text-red-400",
    },
    after: {
      label: "With Content Settings ✅",
      emails: [
        { subject: "Following up on my last note", content: "Hi Sarah, just circling back on my previous email...", sent: true, shown: true },
        { subject: "— Previous email appended below —", content: "Hey Sarah, I wanted to reach out about...", sent: true, shown: true, appended: true },
      ],
      note: "Recipient sees the follow-up AND the original email context.",
      noteColor: "text-green-600 dark:text-green-400",
    },
  },
  {
    id: "deleted-email",
    icon: "🗑️",
    title: "Prospect Deleted the Previous Email",
    badge: "Deleted Thread",
    badgeColor: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    desc: "If Content Settings is enabled and the prospect has deleted your previous email, the deleted email's content will still be appended to the follow-up automatically — ensuring the recipient always has the context they need to understand your outreach.",
    before: {
      label: "Without Content Settings",
      emails: [
        { subject: "Quick question about your outreach", content: "Hey Sarah, I wanted to reach out about...", sent: true, shown: false, deleted: true },
        { subject: "Quick question about your outreach", content: "Hi Sarah, just circling back on my previous email...", sent: true, shown: true },
      ],
      note: "First email was deleted — recipient has no context for the follow-up.",
      noteColor: "text-red-500 dark:text-red-400",
    },
    after: {
      label: "With Content Settings ✅",
      emails: [
        { subject: "Quick question about your outreach", content: "Hi Sarah, just circling back on my previous email...", sent: true, shown: true },
        { subject: "— Deleted email restored below —", content: "Hey Sarah, I wanted to reach out about...", sent: true, shown: true, appended: true },
      ],
      note: "Even though the first email was deleted, it is still shown in the follow-up.",
      noteColor: "text-green-600 dark:text-green-400",
    },
  },
];

const benefits = [
  {
    icon: "🧠",
    title: "Always-On Context",
    desc: "Recipients never lose the thread of your conversation, even if they delete earlier emails or receive follow-ups in a separate thread.",
  },
  {
    icon: "📈",
    title: "Higher Reply Rates",
    desc: "When prospects have context, they are more likely to respond — they can immediately understand what you're following up on without digging through their inbox.",
  },
  {
    icon: "🤝",
    title: "More Professional Sequences",
    desc: "Your multi-step campaigns feel cohesive and well-organised to the recipient, reflecting positively on your outreach professionalism.",
  },
  {
    icon: "🔁",
    title: "Works Across Threads",
    desc: "Even when follow-ups go out under a different subject line and create a new email thread, the previous content is still attached for context.",
  },
];

const enableNavPath = [
  "Campaign",
  "Campaign Settings",
  "Content Settings",
  "Check Enable",
  "Save",
];

const tocItems = [
  { href: "#what-is-it",        label: "How It Helps" },
  { href: "#how-to-enable",     label: "How to Enable" },
  { href: "#scenarios",         label: "When It Makes a Difference" },
  { href: "#different-subject", label: "↳ Different Subject Line" },
  { href: "#deleted-email",     label: "↳ Deleted Email" },
  { href: "#benefits",          label: "Benefits" },
  { href: "#tip",               label: "💡 Recommendation" },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function ContentSettingsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaign-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Campaign Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Content Settings</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Content Settings
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to use Content Settings in 360airo to automatically append previous emails at
          the bottom of follow-ups — giving recipients full context throughout your cold email
          sequences.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is it */}
        <section className="mb-10" id="what-is-it">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            How Does Content Settings Help?
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Enabling Content Settings in 360airo will{" "}
            <strong>automatically append previously sent emails</strong> at the bottom of each
            follow-up in your sequence. This ensures that even when a prospect hasn&apos;t seen or
            has deleted your earlier emails, they still receive the full context of your
            conversation when the follow-up lands in their inbox.
          </p>
        </section>

        {/* How to enable */}
        <section className="mb-10" id="how-to-enable">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            How to Enable Content Settings
          </h2>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5 border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {enableNavPath.map((seg, i) => (
                <span key={`nav-${seg}-${i}`} className="flex items-center gap-1.5">
                  <code
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      i === enableNavPath.length - 1
                        ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {seg}
                  </code>
                  {i < enableNavPath.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Steps
              </p>
            </div>
            {[
              "Select your campaign and go to Campaign Settings.",
              "Find the Content Settings section.",
              "Check the checkbox to enable appending previous emails to follow-ups.",
              "Click Save — previous email content will now be appended to all follow-up steps in this campaign.",
            ].map((step, i) => (
              <div
                key={i}
                className={`flex items-start gap-4 px-5 py-3 border-t border-slate-200 dark:border-slate-700/50 ${
                  i % 2 === 0
                    ? "bg-slate-50 dark:bg-slate-800/20"
                    : "bg-white dark:bg-slate-800/40"
                }`}
              >
                <span className="flex-shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center mt-0.5 bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                  {i + 1}
                </span>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 pt-0.5">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Scenarios */}
        <section className="mb-10" id="scenarios">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            When Content Settings Makes a Difference
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Two common scenarios where enabling Content Settings directly impacts whether your
            follow-up makes sense to the recipient.
          </p>

          <div className="space-y-5">
            {scenarios.map((scenario) => (
              <div
                key={scenario.id}
                id={scenario.id}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                {/* Scenario header */}
                <div className="flex items-center gap-3 px-5 py-4 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
                  <span className="text-2xl flex-shrink-0">{scenario.icon}</span>
                  <div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full inline-block mb-1 ${scenario.badgeColor}`}>
                      {scenario.badge}
                    </span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                      {scenario.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 border-b border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {scenario.desc}
                  </p>
                </div>

                {/* Before / After */}
                <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-700/60">

                  {/* Before */}
                  <div className="p-4 bg-red-50/50 dark:bg-red-500/5">
                    <p className="text-xs font-semibold mb-3 text-red-600 dark:text-red-400">
                      ❌ {scenario.before.label}
                    </p>
                    <div className="space-y-2">
                      {scenario.before.emails.map((email, i) => (
                        <div
                          key={i}
                          className={`p-2.5 rounded-lg border text-xs ${
                            email.deleted
                              ? "border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 opacity-50"
                              : email.shown
                              ? "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60"
                              : "border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/20 opacity-40"
                          }`}
                        >
                          <p
                            className={`font-semibold mb-0.5 ${
                              email.deleted
                                ? "text-red-400 dark:text-red-500 line-through"
                                : email.shown
                                ? "text-slate-700 dark:text-slate-300"
                                : "text-slate-400 dark:text-slate-600"
                            }`}
                          >
                            {email.subject}
                          </p>
                          <p className="text-slate-400 dark:text-slate-500 truncate">
                            {email.content}
                          </p>
                        </div>
                      ))}
                    </div>
                    <p className={`text-xs mt-2 leading-snug ${scenario.before.noteColor}`}>
                      {scenario.before.note}
                    </p>
                  </div>

                  {/* After */}
                  <div className="p-4 bg-green-50/50 dark:bg-green-500/5">
                    <p className="text-xs font-semibold mb-3 text-green-600 dark:text-green-400">
                      {scenario.after.label}
                    </p>
                    <div className="space-y-2">
                      {scenario.after.emails.map((email, i) => (
                        <div
                          key={i}
                          className={`p-2.5 rounded-lg border text-xs ${
                            email.appended
                              ? "border-dashed border-green-300 dark:border-green-500/40 bg-green-50 dark:bg-green-500/10"
                              : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60"
                          }`}
                        >
                          <p
                            className={`font-semibold mb-0.5 ${
                              email.appended
                                ? "text-green-600 dark:text-green-400"
                                : "text-slate-700 dark:text-slate-300"
                            }`}
                          >
                            {email.subject}
                          </p>
                          <p className="text-slate-400 dark:text-slate-500 truncate">
                            {email.content}
                          </p>
                        </div>
                      ))}
                    </div>
                    <p className={`text-xs mt-2 leading-snug ${scenario.after.noteColor}`}>
                      {scenario.after.note}
                    </p>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-10" id="benefits">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Benefits of Enabling Content Settings
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              >
                <span className="text-2xl flex-shrink-0">{b.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {b.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tip */}
        <section className="mb-10" id="tip">
          <div className="p-5 rounded-xl border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-600/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              💡 Recommended for All Multi-Step Sequences
            </h3>
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              We recommend enabling Content Settings for any campaign that has more than one email
              step. It ensures your prospects always have context when reading follow-ups, which
              directly improves the likelihood of a reply — especially for longer sequences with
              3–7 steps.
            </p>
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <p className="text-sm text-slate-500">Did this page help you?</p>
          <div className="flex gap-3">
            <button
              type="button"
              className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-green-500 hover:text-green-600 dark:hover:text-green-400"
            >
              👍 Yes
            </button>
            <button
              type="button"
              className="px-4 py-1.5 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400"
            >
              👎 No
            </button>
          </div>
        </div>

      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {tocItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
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