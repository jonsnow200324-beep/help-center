import Link from "next/link";
import { ChevronRight } from "lucide-react";

const priorities = [
  {
    level: "Critical",
    color: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300",
    dot: "bg-red-500",
    desc: "Highest priority — executed first in the task queue. Use for time-sensitive follow-ups.",
  },
  {
    level: "High",
    color: "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300",
    dot: "bg-orange-500",
    desc: "Second priority tier — for important outreach steps that need prompt attention.",
  },
  {
    level: "Normal",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    dot: "bg-blue-500",
    desc: "Default priority level — used for standard outreach steps in your sequence.",
  },
  {
    level: "Low",
    color: "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300",
    dot: "bg-slate-400",
    desc: "Lowest priority — executed last. Use for non-urgent follow-up messages.",
  },
];

const steps = [
  {
    step: "01",
    icon: "💬",
    title: "Click the WhatsApp Icon in the Sequence Builder",
    desc: "While building or editing your campaign sequence, click the WhatsApp icon to add a WhatsApp outreach step at the desired position in your sequence.",
  },
  {
    step: "02",
    icon: "📝",
    title: "Add Internal Notes (Optional)",
    desc: "Use the Notes field to add internal context or reminders for your team. These notes are for internal use only and are never sent to prospects.",
  },
  {
    step: "03",
    icon: "✉️",
    title: "Write Your WhatsApp Message",
    desc: "Type your WhatsApp message in the Message Body field. This is the message that will be sent to your prospects. Use personalization variables like {{first_name}} and {{company}} to tailor each message.",
  },
  {
    step: "04",
    icon: "🎯",
    title: "Set the Priority Level",
    desc: "Assign a priority level to the WhatsApp step — Critical, High, Normal, or Low. This determines the order in which tasks are queued and executed relative to other outreach actions.",
  },
  {
    step: "05",
    icon: "✅",
    title: "Save & Add to Sequence",
    desc: "Click Save to add the WhatsApp step to your sequence. It will be executed at the configured delay after the previous step when the campaign is active.",
  },
];

const bestPractices = [
  {
    icon: "🙋",
    title: "Always Get Consent First",
    desc: "Only message contacts who have expressed interest or given prior consent. Sending unsolicited WhatsApp messages can get your number flagged or banned.",
  },
  {
    icon: "✍️",
    title: "Keep Messages Short & Personal",
    desc: "WhatsApp is a conversational channel — keep messages concise, warm, and relevant. Avoid long-form sales pitches in the first touch.",
  },
  {
    icon: "⏱️",
    title: "Use Appropriate Delays",
    desc: "Space out your WhatsApp steps with realistic time delays. Sending too many messages too quickly feels aggressive and increases block rates.",
  },
  {
    icon: "🔀",
    title: "Combine with Email Steps",
    desc: "WhatsApp works best as part of a multichannel sequence — pair it with email touchpoints to reinforce your outreach without overwhelming any single channel.",
  },
];

const relatedLinks = [
  {
    label: "WhatsApp Account Setup",
    href: "/docs/channel-setup/whatsapp-account-setup",
  },
];

export default function WhatsAppContentSetupPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/channel-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Channel Setup</Link>
          <span>/</span>
          <Link href="/docs/channel-setup/whatsapp-account-setup" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">WhatsApp Account Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">WhatsApp Content Setup</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          WhatsApp Content Setup
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Add WhatsApp messaging to your 360airo multichannel campaigns. Create WhatsApp outreach
          steps with personalized messages for cold outreach sequences.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            To add WhatsApp outreach steps to your campaign content, click on the WhatsApp icon
            during the sequence creation process. You can add internal notes and a personalized
            message body that will be sent to your prospects. Always ensure you respect your
            prospects&apos; privacy and never send unsolicited messages.
          </p>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            How to Set Up WhatsApp Content
          </h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-green-400/30 dark:hover:border-green-500/30
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl
                    bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                    {s.step}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    {s.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Priority Levels */}
        <section className="mb-10" id="priority">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Outreach Action Priority Levels
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Each outreach action in 360airo is assigned a priority level. This determines how tasks
            are ordered and executed in the task queue:
          </p>
          <div className="space-y-3">
            {priorities.map((p) => (
              <div key={p.level} className="flex items-start gap-4 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <div className="flex items-center gap-2 min-w-[80px]">
                  <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${p.dot}`} />
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${p.color}`}>
                    {p.level}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Personalization Variables */}
        <section className="mb-10" id="variables">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Personalization Variables
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            Use these variables in your WhatsApp message body to automatically personalize each
            message for the recipient:
          </p>
          <div className="rounded-xl border border-slate-200 dark:border-slate-700/60 overflow-hidden">
            {[
              { variable: "{{first_name}}",     desc: "Prospect's first name" },
              { variable: "{{last_name}}",      desc: "Prospect's last name" },
              { variable: "{{company}}",        desc: "Prospect's company name" },
              { variable: "{{job_title}}",      desc: "Prospect's job title" },
              { variable: "{{sender_name}}",    desc: "Your name as the sender" },
              { variable: "{{custom_field_1}}", desc: "Custom field from your prospect list" },
            ].map((row, i) => (
              <div key={row.variable} className={`flex items-center gap-4 px-5 py-3
                ${i !== 5 ? "border-b border-slate-200 dark:border-slate-700/50" : ""}
                ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                <code className="text-xs font-mono px-2 py-1 rounded flex-shrink-0
                  bg-slate-200 dark:bg-slate-700
                  text-slate-700 dark:text-slate-300">
                  {row.variable}
                </code>
                <p className="text-xs text-slate-500 dark:text-slate-400">{row.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Best Practices */}
        <section className="mb-10" id="best-practices">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            WhatsApp Outreach Best Practices
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {bestPractices.map((item) => (
              <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Privacy warning */}
        <section className="mb-10" id="privacy">
          <div className="p-5 rounded-xl
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⚠️ Respect Prospect Privacy
            </h3>
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              WhatsApp is a personal communication channel. Always ensure you have a valid reason
              to contact each prospect and never send unsolicited bulk messages. High block and
              report rates can result in your WhatsApp number being permanently banned by Meta.
            </p>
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
                key={link.label}
                href={link.href}
                className="group flex items-center justify-between p-4 rounded-xl transition-all
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800">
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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/docs/channel-setup/whatsapp-account-setup"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← WhatsApp Account Setup
          </Link>
        </div>

      </article>

      {/* TOC */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#overview",       label: "Overview" },
            { href: "#steps",          label: "How to Set Up Content" },
            { href: "#priority",       label: "Priority Levels" },
            { href: "#variables",      label: "Personalization Variables" },
            { href: "#best-practices", label: "Best Practices" },
            { href: "#privacy",        label: "Privacy Warning" },
            { href: "#related",        label: "Related Articles" },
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