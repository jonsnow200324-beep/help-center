import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type OverviewSectionConfig = {
  id: string;
  step: string;
  title: string;
  image: string;
  alt: string;
  color: "blue" | "violet" | "emerald";
  intro: string;
  explain: string;
  bullets: string[];
  note: string;
};

const overviewSections: OverviewSectionConfig[] = [
  {
    id: "performance-overview",
    step: "Step 01",
    title: "Performance Overview",
    image: "/overview-performance.png",
    alt: "360Airo dashboard performance overview",
    color: "blue",
    intro:
      "The Performance Overview section gives users a quick summary of campaign health. It is the first area users should check when they want to understand how their outreach is performing overall.",
    explain:
      "This image tells users whether their campaigns are active, healthy, and moving in the right direction. Instead of opening every campaign one by one, they can use this area to understand total campaign volume, delivery progress, and engagement trends in a few seconds.",
    bullets: [
      "📊 Total Campaigns shows how many campaigns exist in the account.",
      "👥 Total Recipients shows how many contacts were reached across campaigns.",
      "📬 Avg Open Rate helps users understand how many recipients are opening emails.",
      "🔗 Avg Click Rate shows whether users are clicking links inside emails.",
      "✅ Emails Delivered shows how many emails were successfully sent.",
      "⚠️ Bounce Rate helps identify delivery issues or poor list quality.",
      "🗓️ The date filter in the top-right helps users review performance for a selected time period.",
    ],
    note:
      "Best use: Start here when you want a quick snapshot of overall campaign performance before taking any action.",
  },
  {
    id: "quick-actions",
    step: "Step 02",
    title: "Quick Actions",
    image: "/overview-quick-actions.png",
    alt: "360Airo dashboard quick actions",
    color: "violet",
    intro:
      "The Quick Actions section helps users move faster by giving direct shortcuts to the most common tasks. It reduces the need to open every feature from the sidebar one by one.",
    explain:
      "This image tells users what they can do next. After checking the performance summary, they can immediately start work from this area, whether that means creating a campaign, importing contacts, viewing analytics, or managing accounts.",
    bullets: [
      "🚀 Create Campaign helps users start a new outreach campaign quickly.",
      "📥 Import Contacts lets users add prospects or subscribers into the platform.",
      "📈 View Analytics opens performance-focused insights and reporting areas.",
      "🧩 Browse Templates helps users choose and reuse email templates.",
      "🗂️ Segment Lists allows users to work with grouped contact lists.",
      "📮 Email Accounts helps users manage sender accounts used for campaigns.",
      "🏷️ Labels like Popular, New, and Pro make featured actions easier to notice.",
    ],
    note:
      "Best use: Use this section when you already know what task you want to do and want to jump there quickly.",
  },
  {
    id: "recent-campaigns",
    step: "Step 03",
    title: "Recent Campaigns Table",
    image: "/overview-recent-campaigns.png",
    alt: "360Airo dashboard recent campaigns table",
    color: "emerald",
    intro:
      "The Recent Campaigns Table gives users a detailed view of campaign activity. It is useful for reviewing campaign names, statuses, recipients, sending activity, and recent performance from one place.",
    explain:
      "This image tells users what is happening at the campaign level. It helps them identify drafts, compare campaigns, search for a specific campaign, and open the right one for editing or review.",
    bullets: [
      "📝 Campaign shows the campaign name and basic identity.",
      "🏷️ Type helps users understand the campaign format, such as manual or AI-personalized.",
      "📌 Status shows whether the campaign is in draft or another stage.",
      "👥 Recipients shows how many prospects are assigned to the campaign.",
      "📤 Sent shows how many emails have already gone out.",
      "📉 Performance gives a quick look at engagement metrics.",
      "📅 Date helps users understand recency and campaign activity timing.",
      "🔎 Search, filters, and action icons help users find and manage campaigns faster.",
      "➕ New Campaign gives direct access to create a new campaign from the same page.",
    ],
    note:
      "Best use: Use this section when you want to inspect actual campaign records and manage individual campaigns more closely.",
  },
];

const colorClasses = {
  blue: {
    step: "text-blue-600 dark:text-blue-400",
    heading: "text-blue-700 dark:text-blue-300",
    note: "text-blue-700 dark:text-blue-300",
  },
  violet: {
    step: "text-violet-600 dark:text-violet-400",
    heading: "text-violet-700 dark:text-violet-300",
    note: "text-violet-700 dark:text-violet-300",
  },
  emerald: {
    step: "text-emerald-600 dark:text-emerald-400",
    heading: "text-emerald-700 dark:text-emerald-300",
    note: "text-emerald-700 dark:text-emerald-300",
  },
};

function OverviewSection({
  step,
  title,
  image,
  alt,
  intro,
  explain,
  bullets,
  note,
  color,
  showDivider = true,
}: {
  step: string;
  title: string;
  image: string;
  alt: string;
  intro: string;
  explain: string;
  bullets: string[];
  note: string;
  color: "blue" | "violet" | "emerald";
  showDivider?: boolean;
}) {
  const theme = colorClasses[color];

  return (
    <section className="mb-8" aria-labelledby={title}>
      <div className="mb-4">
        <p className={`text-sm font-semibold uppercase tracking-widest ${theme.step}`}>
          {step}
        </p>
      </div>

      <h2 className="text-2xl font-semibold mb-4 text-slate-900 dark:text-white">
        {title}
      </h2>

      <p className="text-base leading-relaxed mb-5 text-slate-700 dark:text-slate-300">
        {intro}
      </p>

      <div className="mb-6">
        <h3 className={`text-sm font-semibold mb-2 ${theme.heading}`}>
          What this image is telling
        </h3>
        <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
          {explain}
        </p>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold mb-3 text-slate-900 dark:text-white">
          Key points to explain
        </h3>
        <div className="space-y-3">
          {bullets.map((bullet) => (
            <p
              key={bullet}
              className="text-base leading-relaxed text-slate-700 dark:text-slate-300"
            >
              {bullet}
            </p>
          ))}
        </div>
      </div>

      <p className={`text-sm leading-relaxed mb-10 ${theme.note}`}>
        💡 {note}
      </p>

      <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700/60">
        <Image
          src={image}
          alt={alt}
          width={1600}
          height={900}
          unoptimized
          className="block w-full h-auto"
        />
      </div>

      {showDivider && (
        <div className="pt-12 pb-14">
          <hr className="m-0 h-px border-0 bg-slate-200 dark:bg-slate-800" />
        </div>
      )}
    </section>
  );
}

export default function CampaignDashboardPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">
        <nav className="flex items-center gap-2 text-sm mb-8 text-slate-500 dark:text-slate-500">
          <Link
            href="/"
            className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
          >
            Home
          </Link>
          <span>/</span>
          <Link
            href="/docs/app-section"
            className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
          >
            App Section
          </Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Dashboard Overview</span>
        </nav>

        <h1 className="text-3xl font-bold mb-10 text-slate-900 dark:text-white">
          Dashboard Overview
        </h1>

        <div className="mb-10 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-900">
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src="https://www.youtube-nocookie.com/embed/ow_ln5Dm3oc"
              title="360Airo Dashboard Overview Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Updated May 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        <section id="overview" className="mb-12">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Page Walkthrough
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            The screenshots below are arranged in the same order users naturally view the dashboard. First comes the performance summary, then the quick action shortcuts, and finally the recent campaigns table for detailed campaign tracking.
          </p>
        </section>

        {overviewSections.map((section, index) => (
          <div key={section.id} id={section.id}>
            <OverviewSection
              {...section}
              showDivider={index !== overviewSections.length - 1}
            />
          </div>
        ))}

        <div className="pt-8 mb-8 flex items-center justify-between border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-500">
            Did this page help you?
          </p>
          <div className="flex items-center gap-3">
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

        <div className="flex items-center justify-between">
          <Link
            href="/docs/app-section/quick-start"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Quick Start
          </Link>
          <Link
            href="/docs/app-section/prospects"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500"
          >
            Prospects <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </article>

      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#overview", label: "Page Walkthrough" },
            { href: "#performance-overview", label: "Performance Overview" },
            { href: "#quick-actions", label: "Quick Actions" },
            { href: "#recent-campaigns", label: "Recent Campaigns Table" },
          ].map((item) => (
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