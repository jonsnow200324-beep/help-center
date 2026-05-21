import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type SetupStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  path?: string[];
  noteType?: "info" | "warning" | "success";
  note?: string;
};

type Feature = {
  icon: string;
  label: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  style: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const setupSteps: SetupStep[] = [
  {
    num: 1,
    icon: "🔍",
    title: "Go to LeadFinder",
    desc: "After logging in to your 360airo account, click LeadFinder in the left sidebar to open the lead discovery dashboard.",
    path: ["360airo Dashboard", "LeadFinder"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 2,
    icon: "🎛️",
    title: "Apply Filters",
    desc: "On the left side of the LeadFinder page, apply filters to generate a specific and refined list of prospects tailored to your Ideal Customer Profile (ICP). Filter by industry, job title, company size, geography, and more.",
    path: ["LeadFinder", "Filters Panel", "Apply Filters"],
    noteType: "info" as const,
    note: "Combining multiple filters — such as job title, company size, and location — significantly narrows your results and improves the quality and relevance of your prospect list.",
  },
  {
    num: 3,
    icon: "✅",
    title: "Select Prospects",
    desc: 'After applying your filters, you will receive a refined list of matching prospects. Choose to select all of them at once, or individually select specific prospects based on your campaign needs. Then click "Import leads to a list".',
    path: ["Filtered Results", "Select Prospects", "Import Leads to a List"],
    noteType: "info" as const,
    note: 'Use "Select All" for bulk imports when running broad outreach campaigns, or manually select individual prospects for highly targeted, personalised sequences.',
  },
  {
    num: 4,
    icon: "📋",
    title: "Choose Import Options",
    desc: 'After clicking "Import leads to a list", a prompt will appear. The email option is selected by default. If needed, you can also check the phone number option to import phone data alongside email addresses.',
    path: ["Import Prompt", "Email ✓", "Phone (optional)"],
    noteType: "success" as const,
    note: "Email is selected by default as the primary contact method for 360airo cold email campaigns. Enable phone number import if you also plan to run SMS or call-based outreach sequences.",
  },
  {
    num: 5,
    icon: "📥",
    title: "Select List and Import",
    desc: 'Select an existing list from the dropdown, or create a new one to organise your imported leads. Then click "Import" to add the selected prospects directly into your 360airo list — ready to use in campaigns.',
    path: ["Select / Create List", "Import ✓"],
    noteType: "success" as const,
    note: "Leads imported via LeadFinder are immediately available in your selected 360airo list and can be added to any campaign right away — no CSV export or manual upload needed.",
  },
];

const features: Feature[] = [
  {
    icon: "🗄️",
    label: "200M+ Record Database",
    desc: "Search across a database of over 200 million verified contact records spanning multiple industries, job functions, company sizes, and geographic locations worldwide.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🎯",
    label: "ICP-Based Targeting",
    desc: "Filter prospects by your Ideal Customer Profile — including job title, seniority, industry, company size, location, and more — to find exactly the right people for your outreach.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
  {
    icon: "⚡",
    label: "One-Click Import",
    desc: "Import discovered leads directly into a 360airo list in a single click — no CSV download, no manual upload. Leads are instantly available for use in any campaign.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    style: "text-green-700 dark:text-green-300",
  },
  {
    icon: "📞",
    label: "Email + Phone Import",
    desc: "Import email addresses by default, with the option to also import phone numbers — enabling multichannel sequences including cold email, SMS, and call-based outreach from the same prospect list.",
    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
    border: "border-orange-200 dark:border-orange-500/30",
    bg: "bg-orange-50 dark:bg-orange-500/10",
    style: "text-orange-700 dark:text-orange-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Multichannel Reports",                   href: "/docs/reports/multichannel" },
  { label: "Managing Teams",                         href: "/docs/team/managing-teams" },
  { label: "Types of Campaign Reports",              href: "/docs/reports/types" },
  { label: "Campaign and Account Based Reports",     href: "/docs/reports/campaign-and-account" },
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

function PathBadges({ path }: { path: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 mt-2">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code className={`text-xs font-mono px-2 py-0.5 rounded ${
            i === arr.length - 1
              ? "bg-green-200 dark:bg-green-500/30 text-green-800 dark:text-green-200 font-bold"
              : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
          }`}>
            {seg}
          </code>
          {i < arr.length - 1 && (
            <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
          )}
        </span>
      ))}
    </div>
  );
}

// ─── Page Component ────────────────────────────────────────────────────────────

export default function AiroLeadFinderPage() {
  return (
    <div className="flex bg-white dark:bg-slate-900 min-h-screen transition-colors duration-200">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-8 flex-wrap
          text-slate-500 dark:text-slate-400">
          <Link href="/"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/docs"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            Docs
          </Link>
          <span>/</span>
          <Link href="/docs/integrations"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            Integrations
          </Link>
          <span>/</span>
          <Link href="/docs/integrations/leadfinder"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            LeadFinder
          </Link>
          <span>/</span>
          <span className="text-slate-400 dark:text-slate-500">Airo LeadFinder</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl text-2xl
            bg-gradient-to-br from-blue-100 to-violet-200
            dark:from-blue-900/40 dark:to-violet-800/40">
            🔍
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            360airo LeadFinder
          </h1>
        </div>

        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Find high-quality leads with 360airo LeadFinder. Search over 200 million
          records using advanced filters to discover and import prospects perfectly
          matched to your Ideal Customer Profile — directly into your 360airo
          campaigns.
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
            🔍 200M+ records · 5-step import · ICP targeting
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What is 360airo LeadFinder?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            360airo LeadFinder is a powerful built-in lead discovery tool that
            lets you enhance your outreach strategy by effortlessly discovering
            and connecting with high-quality prospects. With an intuitive interface
            and advanced search capabilities, you can quickly identify leads tailored
            to your exact ICP — without leaving 360airo.
          </p>

          {/* Stats banner */}
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            {[
              { icon: "🗄️", value: "200M+",   label: "Contact records",      style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "🌍", value: "Global",   label: "Geographic coverage",  style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
              { icon: "⚡", value: "1-Click",  label: "Import to campaigns",  style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
              { icon: "🎯", value: "ICP",      label: "Targeted filtering",   style: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30" },
            ].map((stat) => (
              <div key={stat.label}
                className={`flex-1 flex flex-col items-center gap-1 py-4 px-3
                  rounded-xl border text-center ${stat.style}`}>
                <span className="text-2xl">{stat.icon}</span>
                <p className="text-lg font-bold">{stat.value}</p>
                <p className="text-xs font-medium opacity-80">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {features.map((f) => (
              <div key={f.label}
                className={`flex items-start gap-3 p-4 rounded-xl border ${f.border} ${f.bg}`}>
                <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                  text-xl flex-shrink-0 ${f.badge}`}>
                  {f.icon}
                </span>
                <div>
                  <p className={`text-xs font-bold mb-1 ${f.style}`}>{f.label}</p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap p-5 rounded-xl border
            border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            {[
              { icon: "🎛️", label: "Apply Filters",    style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "👤", label: "Select Prospects", style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
              { icon: "📋", label: "Import Options",   style: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30" },
              { icon: "📥", label: "Add to List",      style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
            ].map((node, i, arr) => (
              <div key={node.label} className="flex items-center gap-2">
                <div className={`flex flex-col items-center gap-1 px-3 py-2
                  rounded-xl border ${node.style}`}>
                  <span className="text-xl">{node.icon}</span>
                  <span className="text-xs font-bold">{node.label}</span>
                </div>
                {i < arr.length - 1 && (
                  <ChevronRight className="w-4 h-4 flex-shrink-0
                    text-slate-400 dark:text-slate-600" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Setup Steps */}
        <section className="mb-10" id="how-to">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Search for New Leads
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these 5 simple steps to discover and import high-quality
            prospects into your 360airo campaigns using LeadFinder.
          </p>

          <div className="space-y-4">
            {setupSteps.map((step, i) => (
              <div key={step.num}
                className="rounded-xl overflow-hidden border
                  border-slate-200 dark:border-slate-700/60">

                {/* Step header */}
                <div className={`flex items-center gap-4 px-5 py-4
                  border-b border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0
                    ? "bg-slate-100 dark:bg-slate-800/60"
                    : "bg-white dark:bg-slate-800/40"}`}>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold
                    bg-blue-100 dark:bg-blue-500/20
                    text-blue-700 dark:text-blue-300">
                    {step.num}
                  </div>
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-lg flex-shrink-0">{step.icon}</span>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {step.title}
                    </p>
                  </div>
                </div>

                {/* Step body */}
                <div className={`px-5 py-4 space-y-3
                  ${i % 2 === 0
                    ? "bg-white dark:bg-slate-800/30"
                    : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                  {step.path && <PathBadges path={step.path} />}
                  {step.noteType && step.note && (
                    <NoteBlock note={step.note} noteType={step.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Completion banner */}
          <div className="mt-5 flex items-center gap-3 p-4 rounded-xl border
            border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-xl flex-shrink-0">🎉</span>
            <div>
              <p className="text-sm font-bold mb-0.5
                text-green-700 dark:text-green-300">
                Leads imported and ready!
              </p>
              <p className="text-xs leading-relaxed text-green-600 dark:text-green-400">
                Your LeadFinder prospects are now in your selected 360airo list
                and are immediately available to add to any cold email campaign.
                No CSV export or manual upload required.
              </p>
            </div>
          </div>
        </section>

        {/* Import Options Reference */}
        <section className="mb-10" id="import-options">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Import Options Reference
          </h2>

          <div className="rounded-xl overflow-hidden border
            border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                📋
              </span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                What data can you import with each lead?
              </p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700/40">
              {[
                {
                  icon: "📧",
                  label: "Email Address",
                  default_: true,
                  desc: "Primary contact data — selected by default for all LeadFinder imports. Required for cold email campaigns.",
                  badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                },
                {
                  icon: "📞",
                  label: "Phone Number",
                  default_: false,
                  desc: "Optional — check the phone number option in the import prompt to include phone data for SMS or call-based outreach sequences.",
                  badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
                },
              ].map((opt, i) => (
                <div key={opt.label}
                  className={`flex items-start gap-4 px-5 py-3
                    ${i % 2 === 0
                      ? "bg-white dark:bg-slate-800/30"
                      : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 mt-0.5 ${opt.badge}`}>
                    {opt.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        {opt.label}
                      </p>
                      {opt.default_ ? (
                        <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold
                          bg-green-100 dark:bg-green-500/20
                          text-green-700 dark:text-green-300
                          border border-green-200 dark:border-green-500/30">
                          ✅ Default
                        </span>
                      ) : (
                        <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold
                          bg-slate-100 dark:bg-slate-700
                          text-slate-500 dark:text-slate-400
                          border border-slate-200 dark:border-slate-600">
                          Optional
                        </span>
                      )}
                    </div>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {opt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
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
                icon: "📡",
                title: "Multichannel Reports",
                desc: "Track LinkedIn, Email, WhatsApp, and General Task performance across all team members in 360airo's multichannel task reporting view",
                href: "/docs/reports/multichannel",
                badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
                border: "border-indigo-200 dark:border-indigo-500/30",
                bg: "bg-indigo-50 dark:bg-indigo-500/10",
                chevron: "text-indigo-400 dark:text-indigo-500",
              },
              {
                icon: "👥",
                title: "Managing Teams",
                desc: "Invite team members, assign roles, and manage your 360airo team — organise senders, set permissions, and coordinate outreach across your organisation",
                href: "/docs/team/managing-teams",
                badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
                border: "border-violet-200 dark:border-violet-500/30",
                bg: "bg-violet-50 dark:bg-violet-500/10",
                chevron: "text-violet-400 dark:text-violet-500",
              },
            ].map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className={`group flex items-center justify-between p-4 rounded-xl
                  transition-all border hover:shadow-md ${card.border} ${card.bg}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${card.badge}`}>
                    {card.icon}
                  </span>
                  <div>
                    <p className="text-sm font-bold mb-0.5
                      text-slate-900 dark:text-white">
                      {card.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {card.desc}
                    </p>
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
                  hover:bg-white dark:hover:bg-slate-800"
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
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Did this page help you?
          </p>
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
            href="/docs/reports/multichannel"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Multichannel Reports
          </Link>
          <Link
            href="/docs/team/managing-teams"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Managing Teams <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800
        bg-white dark:bg-slate-900 transition-colors duration-200">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-1.5">
          {[
            { href: "#overview",       label: "🔍 What is LeadFinder?" },
            { href: "#how-to",         label: "⚙️ Search Steps (5)" },
            { href: "#import-options", label: "📋 Import Options" },
            { href: "#learn",          label: "📖 Learn About" },
            { href: "#related",        label: "Related Articles" },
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

        {/* 5 steps quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            5 Search Steps
          </p>
          <div className="space-y-1.5">
            {setupSteps.map((step) => (
              <a key={step.num} href="#how-to"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-blue-100 dark:bg-blue-500/20
                  text-blue-700 dark:text-blue-300">
                  {step.num}
                </span>
                <span className="line-clamp-1">{step.icon} {step.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Stats quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            LeadFinder Stats
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "🗄️", value: "200M+",  label: "Records",   style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "🌍", value: "Global", label: "Coverage",  style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
              { icon: "⚡", value: "1-Click",label: "Import",    style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
            ].map((stat) => (
              <div key={stat.label}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border ${stat.style}`}>
                <span className="text-base flex-shrink-0">{stat.icon}</span>
                <span className="text-xs font-bold">{stat.value}</span>
                <span className="text-xs opacity-70">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Import data quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Import Data
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "📧", label: "Email",  status: "✅ Default", style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "📞", label: "Phone",  status: "Optional",  style: "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-600" },
            ].map((opt) => (
              <div key={opt.label}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border ${opt.style}`}>
                <span className="text-base flex-shrink-0">{opt.icon}</span>
                <span className="text-xs font-medium">{opt.label}</span>
                <span className="ml-auto text-xs opacity-70">{opt.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700 space-y-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">🎯</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Combine multiple filters — job title, company size, and location —
              to generate the most targeted and campaign-ready prospect lists.
            </p>
          </div>

          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-sm flex-shrink-0">⚡</span>
            <p className="text-xs leading-relaxed text-green-700 dark:text-green-300">
              Leads imported via LeadFinder are instantly available in your
              360airo list — no CSV export or manual upload needed.
            </p>
          </div>

          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">📞</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Enable phone number import if you plan to use imported leads in
              SMS or call-based multichannel sequences.
            </p>
          </div>
        </div>

      </aside>
    </div>
  );
}