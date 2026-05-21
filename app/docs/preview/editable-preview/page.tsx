import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const beforeStartSteps = [
  {
    step: "01",
    icon: "👁️",
    title: "Go to Preview During Campaign Setup",
    items: [
      "While setting up your campaign, proceed to the Preview step in the campaign creation flow.",
      "You will see a list of all prospects added to the campaign along with their scheduled email steps.",
    ],
  },
  {
    step: "02",
    icon: "🎯",
    title: "Select the Prospect",
    items: [
      "Find the prospect for whom you want to send a custom message.",
      "Click on the prospect's name or row to expand their email sequence preview.",
    ],
  },
  {
    step: "03",
    icon: "✏️",
    title: "Click the Edit Button",
    items: [
      "Next to the email step you want to customise, click the Edit (pencil) button.",
      "The email editor will open with the current template pre-filled for that prospect.",
    ],
  },
  {
    step: "04",
    icon: "💬",
    title: "Make Your Custom Changes",
    items: [
      "Edit the subject line, body, or any part of the email for this specific prospect.",
      "Your changes only apply to this prospect — the original template for all other prospects remains unchanged.",
    ],
  },
  {
    step: "05",
    icon: "💾",
    title: "Click Update to Save",
    items: [
      "Once you are satisfied with the changes, click the Update button to save.",
      "The edited email step will now display an Edited tag next to it, confirming your customisation has been saved.",
    ],
  },
];

const afterStartSteps = [
  {
    step: "01",
    icon: "📂",
    title: "Open the Campaign",
    items: [
      "Navigate to Campaigns in 360airo and open the active campaign you want to edit.",
    ],
  },
  {
    step: "02",
    icon: "👁️",
    title: "Navigate to Preview",
    items: [
      "Inside the campaign, click on the Preview tab.",
      "You will see all prospects and their upcoming scheduled email steps.",
    ],
  },
  {
    step: "03",
    icon: "🎯",
    title: "Select the Prospect & Click Edit",
    items: [
      "Find the specific prospect whose upcoming email you want to personalise.",
      "Click the Edit button next to the relevant email step.",
      "Make your changes and click Update to save — exactly as you would before launch.",
    ],
  },
];

const statusIndicators = [
  {
    badge: "Edited",
    badgeColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    icon: "✏️",
    label: "Email has been edited",
    desc: "The Edited tag appears next to any email step that has been customised for this prospect. The original campaign template was modified.",
  },
  {
    badge: "Sent",
    badgeColor: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
    icon: "✅",
    label: "Email has been sent",
    desc: "The Sent tag confirms the email (whether original or edited) has been successfully delivered to this prospect.",
  },
  {
    badge: "Edited + Sent",
    badgeColor: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
    icon: "✏️✅",
    label: "Edited and already sent",
    desc: "Both tags appear together when an edited email has already been dispatched to the prospect.",
  },
  {
    badge: "Pending",
    badgeColor: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    icon: "🕐",
    label: "Scheduled but not yet sent",
    desc: "No tag or a Pending indicator means the email is scheduled but hasn't been sent yet — you can still edit it.",
  },
];

const useCases = [
  {
    icon: "🏢",
    title: "Reference a specific company detail",
    desc: "Mention a recent news story, product launch, or achievement specific to the prospect's company to make the email feel handcrafted.",
  },
  {
    icon: "👤",
    title: "Address a known pain point",
    desc: "If you've previously spoken to a prospect and know their specific challenge, reference it directly in the edited version.",
  },
  {
    icon: "🔗",
    title: "Include a prospect-specific link",
    desc: "Add a case study, demo link, or resource that is directly relevant to the prospect's industry or role.",
  },
  {
    icon: "🎯",
    title: "Adjust the call to action",
    desc: "Change the CTA for high-value prospects — for example, offering a direct calendar booking link instead of a generic reply request.",
  },
];

const beforeNavPath = [
  "Campaign Setup",
  "Preview Step",
  "Select Prospect",
  "Edit Button",
  "Make Changes",
  "Update",
];

const afterNavPath = [
  "Campaigns",
  "Open Campaign",
  "Preview Tab",
  "Select Prospect",
  "Edit",
  "Update",
];

const tocItems = [
  { href: "#overview",          label: "Overview" },
  { href: "#key-callout",       label: "💡 Prospect-Level Edits" },
  { href: "#before-start",      label: "Editing Before Campaign Start" },
  { href: "#after-start",       label: "Editing After Campaign Start" },
  { href: "#preview-mockup",    label: "Preview Interface" },
  { href: "#status-indicators", label: "Status Indicators" },
  { href: "#use-cases",         label: "When to Use" },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function EditablePreviewPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaign-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Campaign Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Editable Preview</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Editable Preview
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to send custom, personalised messages to specific prospects in 360airo using
          Editable Previews — without changing the template for the rest of your campaign.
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

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Most campaigns include a handful of high-value or unique prospects for whom a generic
            template just isn&apos;t enough. With 360airo&apos;s Editable Preview feature, you
            can personalise the email content for any individual prospect at any point — before or
            after the campaign is launched — without affecting the emails scheduled for everyone
            else.
          </p>
        </section>

        {/* Key callout */}
        <section className="mb-10" id="key-callout">
          <div className="p-5 rounded-xl border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              💡 Prospect-Level Personalisation
            </h3>
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              Edits made through Editable Preview apply{" "}
              <strong>only to the specific prospect</strong> you are editing. The original
              campaign template remains completely unchanged for all other prospects in the
              campaign.
            </p>
          </div>
        </section>

        {/* Before campaign starts */}
        <section className="mb-10" id="before-start">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Editing Before the Campaign Starts
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The best time to personalise is during the campaign setup flow, before you launch.
          </p>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5 border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {beforeNavPath.map((seg, i) => (
                <span key={`before-${i}`} className="flex items-center gap-1.5">
                  <code
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      i === beforeNavPath.length - 1
                        ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {seg}
                  </code>
                  {i < beforeNavPath.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {beforeStartSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div className="flex items-center gap-4 px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0 bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      {s.step}
                    </span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                      {s.title}
                    </h3>
                  </div>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-2">
                  {s.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* After campaign starts */}
        <section className="mb-10" id="after-start">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Editing After the Campaign Has Started
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            You can still personalise upcoming emails even after a campaign is live — as long as
            the email for that step hasn&apos;t been sent yet.
          </p>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5 border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {afterNavPath.map((seg, i) => (
                <span key={`after-${i}`} className="flex items-center gap-1.5">
                  <code
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      i === afterNavPath.length - 1
                        ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {seg}
                  </code>
                  {i < afterNavPath.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {afterStartSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div className="flex items-center gap-4 px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0 bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      {s.step}
                    </span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                      {s.title}
                    </h3>
                  </div>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-2">
                  {s.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-4 rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10">
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-200">
              ⚠️ <strong>Note:</strong> You can only edit an email step for a prospect if it
              hasn&apos;t been sent yet. Once an email has been dispatched, it cannot be recalled
              or modified.
            </p>
          </div>
        </section>

        {/* Preview mockup */}
        <section className="mb-10" id="preview-mockup">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            The Editable Preview Interface
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {/* Chrome bar */}
            <div className="px-4 py-2 flex items-center gap-2 bg-slate-200 dark:bg-slate-700 border-b border-slate-300 dark:border-slate-600">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 ml-2">
                360airo — Campaign Preview
              </span>
            </div>

            {/* Prospect rows */}
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50 bg-white dark:bg-slate-900">

              {/* Prospect 1 — no edits */}
              <div className="px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                    JD
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">Jane Doe</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">jane@acmecorp.com · Step 1</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="px-3 py-1 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  ✏️ Edit
                </button>
              </div>

              {/* Prospect 2 — edited */}
              <div className="px-5 py-3 flex items-center justify-between bg-blue-50/40 dark:bg-blue-500/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-blue-200 dark:bg-blue-500/30 text-blue-700 dark:text-blue-300">
                    MS
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      Mark Smith
                      <span className="ml-2 px-1.5 py-0.5 rounded text-xs font-bold bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-300">
                        Edited
                      </span>
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">mark@globaltech.io · Step 1</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="px-3 py-1 rounded-lg text-xs font-medium border border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-500/10"
                >
                  ✏️ Edit
                </button>
              </div>

              {/* Prospect 3 — edited + sent */}
              <div className="px-5 py-3 flex items-center justify-between bg-green-50/40 dark:bg-green-500/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-green-200 dark:bg-green-500/30 text-green-700 dark:text-green-300">
                    PK
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      Priya Kumar
                      <span className="ml-2 px-1.5 py-0.5 rounded text-xs font-bold bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-300">
                        Edited
                      </span>
                      <span className="ml-1 px-1.5 py-0.5 rounded text-xs font-bold bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-300">
                        Sent
                      </span>
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">priya@startupxyz.com · Step 1</p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled
                  className="px-3 py-1 rounded-lg text-xs font-medium cursor-not-allowed border border-slate-200 dark:border-slate-700 text-slate-300 dark:text-slate-600"
                >
                  ✓ Sent
                </button>
              </div>

            </div>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
            The <strong className="text-blue-500">Edited</strong> badge appears on any prospect
            whose email has been customised. The{" "}
            <strong className="text-green-500">Sent</strong> badge confirms delivery. Once sent,
            the email can no longer be edited.
          </p>
        </section>

        {/* Status indicators reference */}
        <section className="mb-10" id="status-indicators">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Status Indicators Reference
          </h2>
          <div className="space-y-3">
            {statusIndicators.map((s) => (
              <div
                key={s.badge}
                className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              >
                <span className="text-xl flex-shrink-0">{s.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${s.badgeColor}`}>
                      {s.badge}
                    </span>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      — {s.label}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Use cases */}
        <section className="mb-10" id="use-cases">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            When to Use Editable Preview
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {useCases.map((u) => (
              <div
                key={u.title}
                className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40"
              >
                <span className="text-xl flex-shrink-0">{u.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                    {u.title}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {u.desc}
                  </p>
                </div>
              </div>
            ))}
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