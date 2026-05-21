import Link from "next/link";
import { ChevronRight } from "lucide-react";

const faqs = [
  {
    id: "who-can-create",
    icon: "👤",
    question: "Who can create a Sending Holiday Calendar?",
    answer: (
      <div className="space-y-2">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Only an <strong>account Owner</strong> can create a Sending Holiday Calendar in 360airo.
          Team members and admins with lower permission levels cannot create or modify holiday
          calendars.
        </p>
        <div className="flex items-center gap-2 p-3 rounded-lg border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10">
          <span className="text-base flex-shrink-0">⚠️</span>
          <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-200">
            If you don&apos;t see the Sending Holiday Calendar option in Team Settings, contact
            your account owner to set it up.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "what-is-it",
    icon: "📅",
    question: "What is a Sending Holiday Calendar in 360airo?",
    answer: (
      <div className="space-y-2">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          A Sending Holiday Calendar is an <strong>exception list of days</strong> — specific dates
          or date ranges — on which 360airo will <strong>not send campaign emails</strong>. It acts
          as a campaign-level sending block for the holidays you define.
        </p>
        <ul className="space-y-2 pt-1">
          {[
            "Can include individual dates (e.g. Dec 25) or multi-day date ranges (e.g. Dec 24–Jan 1).",
            "Applied based on the prospect's timezone (if available) or the campaign's Fallback Timezone.",
            "Campaign emails will not be sent on any day marked in the selected calendar.",
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <svg
                className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-green-500 dark:text-green-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item}</p>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: "one-calendar-per-campaign",
    icon: "🔢",
    question: "Can two Sending Holiday Calendars be set for one campaign?",
    answer: (
      <div className="space-y-2">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Currently, <strong>only one Sending Holiday Calendar</strong> can be assigned to a
          campaign at a time. If you need to cover holidays across multiple regions, create a
          combined calendar that includes all the relevant holiday dates.
        </p>
        <div className="flex items-start gap-2 p-3 rounded-lg border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-600/10">
          <span className="text-base flex-shrink-0">💡</span>
          <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-200">
            <strong>Tip:</strong> Create a &quot;Global Holidays&quot; calendar that combines
            holidays from all your target regions and assign it to campaigns targeting multiple
            countries.
          </p>
        </div>
      </div>
    ),
  },
];

const createSteps = [
  {
    step: "01",
    icon: "⚙️",
    title: "Go to Team Settings",
    items: [
      "In 360airo, click on Settings in the left sidebar.",
      "Then click on Team Settings.",
    ],
  },
  {
    step: "02",
    icon: "📋",
    title: "Open Sending Holiday Calendars",
    items: [
      "On the Team Settings screen, scroll down to the Prospect Settings section.",
      "Click on Sending Holiday Calendars.",
    ],
  },
  {
    step: "03",
    icon: "➕",
    title: "Add a New Calendar",
    items: [
      "Click the Add New Sending Holiday Calendar button.",
      "Enter a name for your calendar under New Holiday Calendar Name (e.g. 'US Holidays').",
      "Click Add to create the calendar.",
    ],
  },
  {
    step: "04",
    icon: "🗓️",
    title: "Add Holidays to the Calendar",
    items: [
      "Click Add New Sending Holiday inside your newly created calendar.",
      "Enter the Holiday Name (e.g. 'Christmas').",
      "Select the start and end dates for the holiday.",
      "Click Add — your holiday is now saved to the calendar.",
    ],
  },
  {
    step: "05",
    icon: "🔁",
    title: "Add More Holidays (If Needed)",
    items: [
      "Repeat Step 4 to add as many holidays as needed to the same calendar (e.g. add Thanksgiving, New Year's Day, etc. to 'US Holidays').",
      "All holidays added will be respected when this calendar is assigned to a campaign.",
    ],
  },
];

const assignSteps = [
  "While creating or editing a campaign, go to Campaign Settings.",
  "Find the Sending Holiday Calendar dropdown.",
  "Select your calendar name (e.g. 'US Holidays') from the dropdown.",
  "Click Save — the calendar is now active for this campaign.",
];

const createNavPath = [
  "Settings",
  "Team Settings",
  "Prospect Settings",
  "Sending Holiday Calendars",
  "Add New Calendar",
];

const assignNavPath = [
  "Campaign",
  "Campaign Settings",
  "Sending Holiday Calendar Dropdown",
  "Select Calendar",
  "Save",
];

const tocItems = [
  { href: "#overview-faqs",           label: "Overview" },
  { href: "#who-can-create",          label: "Who Can Create?" },
  { href: "#what-is-it",              label: "What Is It?" },
  { href: "#create-calendar",         label: "Create a Calendar" },
  { href: "#example",                 label: "Example: US Holidays" },
  { href: "#assign-calendar",         label: "Assign to a Campaign" },
  { href: "#one-calendar-per-campaign", label: "One Calendar Per Campaign" },
];

export default function SendingHolidayCalendarPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaign-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Campaign Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Sending Holiday Calendar</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Sending Holiday Calendar
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to create and assign a Sending Holiday Calendar in 360airo to automatically
          pause campaign emails on specified holidays — applied per prospect timezone.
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

        {/* FAQs / Overview */}
        <section className="mb-10" id="overview-faqs">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">Overview</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                id={faq.id}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                <div className="flex items-center gap-3 px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
                  <span className="text-xl flex-shrink-0">{faq.icon}</span>
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white leading-snug">
                    {faq.question}
                  </h3>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20">
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Create a Calendar */}
        <section className="mb-10" id="create-calendar">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Create a Sending Holiday Calendar
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these steps to create a new holiday calendar from Team Settings.
          </p>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5 border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {createNavPath.map((seg, i) => (
                <span key={`create-${seg}-${i}`} className="flex items-center gap-1.5">
                  <code
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      i === createNavPath.length - 1
                        ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {seg}
                  </code>
                  {i < createNavPath.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {createSteps.map((s) => (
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

        {/* Example visual */}
        <section className="mb-10" id="example">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Example: US Holidays Calendar
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3 flex items-center justify-between bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
              <div className="flex items-center gap-2">
                <span className="text-lg">🇺🇸</span>
                <span className="font-bold text-sm text-slate-900 dark:text-white">US Holidays</span>
              </div>
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300">
                Active Calendar
              </span>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/60">
              {[
                { name: "Thanksgiving",    date: "Nov 28 – Nov 29" },
                { name: "Christmas",       date: "Dec 24 – Dec 26" },
                { name: "New Year's Day",  date: "Dec 31 – Jan 1" },
                { name: "Independence Day", date: "Jul 4" },
              ].map((holiday) => (
                <div
                  key={holiday.name}
                  className="flex items-center justify-between px-5 py-3 bg-slate-50 dark:bg-slate-800/20"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-400 dark:bg-red-500 flex-shrink-0" />
                    <p className="text-sm text-slate-700 dark:text-slate-300">{holiday.name}</p>
                  </div>
                  <code className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {holiday.date}
                  </code>
                </div>
              ))}
            </div>
            <div className="px-5 py-3 bg-amber-50 dark:bg-amber-500/10 border-t border-amber-200 dark:border-amber-500/30">
              <p className="text-xs text-amber-700 dark:text-amber-200">
                🚫 Prospects targeted in the <strong>US timezone</strong> will not receive any
                campaign emails on the dates above.
              </p>
            </div>
          </div>
        </section>

        {/* Assign to campaign */}
        <section className="mb-10" id="assign-calendar">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Assign a Calendar to a Campaign
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Once your calendar is created, assign it to any campaign in Campaign Settings.
          </p>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5 border border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {assignNavPath.map((seg, i) => (
                <span key={`assign-${seg}-${i}`} className="flex items-center gap-1.5">
                  <code
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      i === assignNavPath.length - 1
                        ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {seg}
                  </code>
                  {i < assignNavPath.length - 1 && (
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
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {assignSteps.map((step, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 px-5 py-3 bg-slate-50 dark:bg-slate-800/20"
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
          </div>

          <div className="mt-4 p-4 rounded-xl border border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10">
            <p className="text-sm leading-relaxed text-green-700 dark:text-green-200">
              ✅ Once assigned, your campaign emails will{" "}
              <strong>automatically skip</strong> sending on any day marked in the selected Sending
              Holiday Calendar.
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

      {/* TOC */}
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