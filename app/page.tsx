import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import SearchBar from "@/components/SearchBar";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────────

type Category = {
  icon: string;
  title: string;
  description: string;
  href: string;
  articleCount: number;
  border: string;
  bg: string;
  style: string;
  badge: string;
};

type FeaturedArticle = {
  title: string;
  description: string;
  href: string;
  category: string;
  icon: string;
  border: string;
  bg: string;
  style: string;
};

// ─── Data ──────────────────────────────────────────────────────────────────────

const categories: Category[] = [
  {
    icon: "🚀",
    title: "Getting Started",
    description: "Set up your 360airo account and send your first campaign in minutes",
    href: "/docs/about",
    articleCount: 12,
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
  },
  {
    icon: "📧",
    title: "Campaigns",
    description: "Create, manage, and optimize email & multichannel campaigns",
    href: "/docs/email-campaign",
    articleCount: 25,
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
    badge: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300",
  },
  {
    icon: "📥",
    title: "Inbox & Email Setup",
    description: "Connect Gmail, Outlook, and manage inbox rotation",
    href: "/docs/channel-setup/email-account-setup",
    articleCount: 18,
    border: "border-orange-200 dark:border-orange-500/30",
    bg: "bg-orange-50 dark:bg-orange-500/10",
    style: "text-orange-700 dark:text-orange-300",
    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
  },
  {
    icon: "🔥",
    title: "Deliverability",
    description: "Domain warmup, SPF/DKIM/DMARC, and sender reputation best practices",
    href: "/docs/email-deliverability/warmup-ai-agent",
    articleCount: 15,
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    style: "text-red-700 dark:text-red-300",
    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
  },
  {
    icon: "🔗",
    title: "Integrations",
    description: "Connect HubSpot, Salesforce, Pipedrive, Zapier, and more",
    href: "/docs/integrations/hubspot-integration",
    articleCount: 22,
    border: "border-purple-200 dark:border-purple-500/30",
    bg: "bg-purple-50 dark:bg-purple-500/10",
    style: "text-purple-700 dark:text-purple-300",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
  },
  {
    icon: "👥",
    title: "Prospects & Leads",
    description: "Import, manage, filter, and enrich your lead lists",
    href: "/docs/adding-prospects/manual",
    articleCount: 14,
    border: "border-indigo-200 dark:border-indigo-500/30",
    bg: "bg-indigo-50 dark:bg-indigo-500/10",
    style: "text-indigo-700 dark:text-indigo-300",
    badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
  },
  {
    icon: "📊",
    title: "Analytics & Reports",
    description: "Track opens, clicks, replies, and campaign performance",
    href: "/docs/reports/reports",
    articleCount: 10,
    border: "border-cyan-200 dark:border-cyan-500/30",
    bg: "bg-cyan-50 dark:bg-cyan-500/10",
    style: "text-cyan-700 dark:text-cyan-300",
    badge: "bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300",
  },
  {
    icon: "💳",
    title: "Billing",
    description: "Manage subscriptions, invoices, and your account",
    href: "/docs/billing/billing-faqs",
    articleCount: 8,
    border: "border-pink-200 dark:border-pink-500/30",
    bg: "bg-pink-50 dark:bg-pink-500/10",
    style: "text-pink-700 dark:text-pink-300",
    badge: "bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300",
  },
  {
    icon: "🏢",
    title: "Agencies",
    description: "Multi-client workspaces, team permissions, white-label options",
    href: "/docs/agency-management/managing-agency",
    articleCount: 9,
    border: "border-slate-200 dark:border-slate-600",
    bg: "bg-slate-50 dark:bg-slate-800",
    style: "text-slate-700 dark:text-slate-300",
    badge: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300",
  },
  {
    icon: "🛠️",
    title: "Troubleshooting",
    description: "Fix common errors, delivery issues, and technical problems",
    href: "/docs/troubleshoot/campaign-emails-not-being-sent",
    articleCount: 16,
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
  },
];

const featuredArticles: FeaturedArticle[] = [
  {
    title: "About 360airo",
    description: "Find answers, guides, and best practices for using 360airo to run outreach campaigns.",
    href: "/docs/about",
    category: "Quick Start",
    icon: "🚀",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    title: "How to Create an Email Campaign",
    description: "Step-by-step guide to creating your first email campaign and starting outreach.",
    href: "/docs/email-campaign",
    category: "Campaigns",
    icon: "📧",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
  },
  {
    title: "Warmup AI Agent (WarmupHero)",
    description: "Protect your sender reputation. Learn warmup strategies to avoid spam folders.",
    href: "/docs/email-deliverability/warmup-ai-agent",
    category: "Deliverability",
    icon: "🔥",
    border: "border-red-200 dark:border-red-500/30",
    bg: "bg-red-50 dark:bg-red-500/10",
    style: "text-red-700 dark:text-red-300",
  },
  {
    title: "Connect HubSpot Integration",
    description: "Sync leads and contacts between 360airo and HubSpot CRM seamlessly.",
    href: "/docs/integrations/hubspot-integration",
    category: "Integrations",
    icon: "🔗",
    border: "border-purple-200 dark:border-purple-500/30",
    bg: "bg-purple-50 dark:bg-purple-500/10",
    style: "text-purple-700 dark:text-purple-300",
  },
  {
    title: "Inbox Rotation Setup",
    description: "Distribute campaign sends across multiple inboxes to improve deliverability.",
    href: "/docs/inbox-rotation/inbox-rotation-features",
    category: "Inbox",
    icon: "📥",
    border: "border-orange-200 dark:border-orange-500/30",
    bg: "bg-orange-50 dark:bg-orange-500/10",
    style: "text-orange-700 dark:text-orange-300",
  },
  {
    title: "Understanding Analytics & Reports",
    description: "Learn how to read open rates, click rates, reply rates, and performance metrics.",
    href: "/docs/reports/reports",
    category: "Analytics",
    icon: "📊",
    border: "border-cyan-200 dark:border-cyan-500/30",
    bg: "bg-cyan-50 dark:bg-cyan-500/10",
    style: "text-cyan-700 dark:text-cyan-300",
  },
];

const popularTopics = [
  { label: "Email Warmup",        href: "/docs/email-deliverability/warmup-ai-agent",                                 style: "border-amber-200 dark:border-amber-500/30   bg-amber-50 dark:bg-amber-500/10   text-amber-700 dark:text-amber-300" },
  { label: "SPF / DKIM / DMARC",  href: "/docs/spf-dkim-dmarc/google-workspace",                                      style: "border-red-200 dark:border-red-500/30       bg-red-50 dark:bg-red-500/10       text-red-700 dark:text-red-300" },
  { label: "Inbox Rotation",      href: "/docs/inbox-rotation/inbox-rotation-features",                               style: "border-orange-200 dark:border-orange-500/30 bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-300" },
  { label: "Bounce Shield",       href: "/docs/guides-and-cheatsheets/cheat-sheet-bounce-shield",                     style: "border-blue-200 dark:border-blue-500/30     bg-blue-50 dark:bg-blue-500/10     text-blue-700 dark:text-blue-300" },
  { label: "Human-Like Sending",  href: "/docs/guides-and-cheatsheets/cheat-sheet-human-like-sending",                style: "border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" },
  { label: "Best Send Times",     href: "/docs/guides-and-cheatsheets/cheat-sheet-best-time-to-send",                 style: "border-violet-200 dark:border-violet-500/30 bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300" },
  { label: "360airo Credits",     href: "/docs/smartreach-credits/360airo-credits",                                   style: "border-pink-200 dark:border-pink-500/30     bg-pink-50 dark:bg-pink-500/10     text-pink-700 dark:text-pink-300" },
  { label: "HubSpot Integration", href: "/docs/integrations/hubspot-integration",                                     style: "border-cyan-200 dark:border-cyan-500/30     bg-cyan-50 dark:bg-cyan-500/10     text-cyan-700 dark:text-cyan-300" },
  { label: "LinkedIn Outreach",   href: "/docs/linkedin-outreach/outreach",                                           style: "border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300" },
  { label: "Spam Trigger Words",  href: "/docs/guides-and-cheatsheets/common-spam-trigger-words",                     style: "border-slate-200 dark:border-slate-600      bg-slate-50 dark:bg-slate-800      text-slate-600 dark:text-slate-300" },
];

// ─── Page Component ────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-200">
      <Header />
      <Sidebar />

      <main className="ml-64 mt-14 min-h-screen">

        {/* ── Hero Section ── */}
        <div className="border-b border-slate-200 dark:border-slate-800 px-10 py-14
          bg-white dark:bg-slate-900 transition-colors duration-200">

          {/* Breadcrumb */}
          <nav aria-label="breadcrumb"
            className="flex items-center gap-2 text-sm text-slate-400 dark:text-slate-500 mb-6 flex-wrap">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Home</span>
            <span>/</span>
            <span className="text-slate-400 dark:text-slate-500">Help Center</span>
          </nav>

          {/* Title */}
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-2xl text-3xl
              bg-gradient-to-br from-blue-100 to-blue-200
              dark:from-blue-900/40 dark:to-blue-800/40">
              💬
            </div>
            <div>
              <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
                360airo Help Center
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                Guides, references, and best practices for every feature
              </p>
            </div>
          </div>

          <p className="text-slate-500 dark:text-slate-400 text-base mb-8 max-w-2xl leading-relaxed">
            Find answers, guides, and best practices for using 360airo. Explore
            our help center to set up, run, and optimize your outreach campaigns.
          </p>

          {/* Search */}
          <SearchBar />

          {/* Stats bar */}
          <div className="flex items-center gap-4 mt-8 flex-wrap">
            {[
              {
                icon: "📚",
                label: "149 Articles",
                style: "text-blue-600 dark:text-blue-400",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
              },
              {
                icon: "🗂️",
                label: "10 Categories",
                style: "text-emerald-600 dark:text-emerald-400",
                border: "border-emerald-200 dark:border-emerald-500/30",
                bg: "bg-emerald-50 dark:bg-emerald-500/10",
              },
              {
                icon: "🔄",
                label: "Updated April 2026",
                style: "text-violet-600 dark:text-violet-400",
                border: "border-violet-200 dark:border-violet-500/30",
                bg: "bg-violet-50 dark:bg-violet-500/10",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border
                  text-xs font-bold ${stat.border} ${stat.bg} ${stat.style}`}
              >
                <span>{stat.icon}</span>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="px-10 py-10">

          {/* ── Featured Articles ── */}
          <section className="mb-12" id="featured">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Featured Articles
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Most visited guides across 360airo
                </p>
              </div>
              <Link
                href="/docs/about"
                className="flex items-center gap-1 text-sm font-medium transition-colors
                  text-blue-600 dark:text-blue-400
                  hover:text-blue-700 dark:hover:text-blue-300"
              >
                View all <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredArticles.map((article) => (
                <Link
                  key={article.href}
                  href={article.href}
                  className={`group flex items-start gap-4 p-5 rounded-xl border transition-all duration-200
                    ${article.border} ${article.bg}
                    hover:shadow-sm hover:scale-[1.01]`}
                >
                  <span className="text-2xl flex-shrink-0 mt-0.5">{article.icon}</span>
                  <div className="min-w-0">
                    <span className={`text-xs font-bold uppercase tracking-wide ${article.style}`}>
                      {article.category}
                    </span>
                    <h3 className={`font-semibold text-sm mt-0.5 mb-1 transition-colors
                      text-slate-900 dark:text-white group-hover:${article.style}`}>
                      {article.title}
                    </h3>
                    <p className="text-xs leading-relaxed line-clamp-2
                      text-slate-500 dark:text-slate-400">
                      {article.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* ── Categories Grid ── */}
          <section id="categories" className="mb-12">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Browse by Category
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Find documentation by topic area
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-bold border
                border-slate-200 dark:border-slate-700
                bg-slate-50 dark:bg-slate-800
                text-slate-500 dark:text-slate-400">
                {categories.length} categories
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {categories.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  className={`group flex flex-col gap-3 p-5 rounded-xl border transition-all duration-200
                    hover:shadow-sm hover:scale-[1.01]
                    ${cat.border} ${cat.bg}`}
                >
                  {/* Icon + count row */}
                  <div className="flex items-start justify-between">
                    <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl
                      ${cat.badge}`}>
                      {cat.icon}
                    </span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full
                      ${cat.badge}`}>
                      {cat.articleCount} articles
                    </span>
                  </div>

                  {/* Text */}
                  <div>
                    <p className={`text-sm font-bold mb-1 transition-colors ${cat.style}`}>
                      {cat.title}
                    </p>
                    <p className="text-xs leading-relaxed line-clamp-2
                      text-slate-500 dark:text-slate-400">
                      {cat.description}
                    </p>
                  </div>

                  {/* Footer link */}
                  <div className={`flex items-center gap-1 text-xs font-medium mt-auto transition-colors ${cat.style}`}>
                    <span>Browse articles</span>
                    <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* ── Popular Topics ── */}
          <section className="mb-12" id="popular-topics">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Popular Topics
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Quick links to frequently searched subjects
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {popularTopics.map((tag) => (
                <Link
                  key={tag.label}
                  href={tag.href}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all
                    hover:shadow-sm hover:scale-105 ${tag.style}`}
                >
                  {tag.label}
                </Link>
              ))}
            </div>
          </section>

          {/* ── Quick Access: Guides & Cheatsheets ── */}
          <section className="mb-12" id="guides">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Guides &amp; Cheat Sheets
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Essential reading for better cold email results
                </p>
              </div>
              <Link
                href="/docs/guides-and-cheatsheets/best-practices-cold-emailing"
                className="flex items-center gap-1 text-sm font-medium transition-colors
                  text-blue-600 dark:text-blue-400
                  hover:text-blue-700 dark:hover:text-blue-300"
              >
                View all <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800 rounded-xl overflow-hidden border
              border-slate-200 dark:border-slate-700/60">
              {[
                { label: "Best Practices for Cold Emailing",      href: "/docs/guides-and-cheatsheets/best-practices-cold-emailing",           icon: "📩", desc: "The foundational guide every cold emailer should read first" },
                { label: "Open Rate Cheat Sheet",                 href: "/docs/guides-and-cheatsheets/open-rate-cheat-sheet",                   icon: "👀", desc: "Tactics to lift your open rates across every campaign" },
                { label: "Bounce Rate Cheat Sheet",               href: "/docs/guides-and-cheatsheets/bounce-rate-cheat-sheet",                 icon: "⚡", desc: "Identify and reduce hard & soft bounces before they hurt your domain" },
                { label: "Reply Rate Cheat Sheet",                href: "/docs/guides-and-cheatsheets/reply-rate-cheat-sheet",                  icon: "💬", desc: "Write emails people actually respond to" },
                { label: "Common Spam-Trigger Words",             href: "/docs/guides-and-cheatsheets/common-spam-trigger-words",               icon: "🚫", desc: "449 flagged words sorted into 9 categories — avoid all of them" },
                { label: "Avoid Spam Cheat Sheet",                href: "/docs/guides-and-cheatsheets/avoid-spam-cheat-sheet",                  icon: "🛡️", desc: "A checklist for keeping every email out of the spam folder" },
                { label: "Cheat Sheet: Human-Like Sending",       href: "/docs/guides-and-cheatsheets/cheat-sheet-human-like-sending",          icon: "🧑", desc: "Make your campaigns look less like automation, more like 1-to-1 email" },
                { label: "Cheat Sheet: Bounce Shield",            href: "/docs/guides-and-cheatsheets/cheat-sheet-bounce-shield",               icon: "🔒", desc: "Protect your sending reputation with 360airo&apos;s bounce shield" },
                { label: "Cheat Sheet: Best Time to Send Emails", href: "/docs/guides-and-cheatsheets/cheat-sheet-best-time-to-send",           icon: "🕐", desc: "Data-backed send windows that maximise opens and replies" },
              ].map((guide, i) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className={`group flex items-center justify-between gap-4 px-5 py-3.5 transition-all
                    hover:bg-slate-50 dark:hover:bg-slate-800
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-900" : "bg-slate-50/50 dark:bg-slate-800/30"}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-lg flex-shrink-0">{guide.icon}</span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-white
                        group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                        {guide.label}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {guide.desc}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 flex-shrink-0 text-slate-400 dark:text-slate-600
                    group-hover:text-blue-600 dark:group-hover:text-blue-400
                    group-hover:translate-x-0.5 transition-all" />
                </Link>
              ))}
            </div>
          </section>

          {/* ── Contact CTA ── */}
          <section
            id="contact"
            className="p-8 rounded-2xl border text-center
              border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/30
              transition-colors duration-200"
          >
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4
              bg-gradient-to-br from-blue-100 to-blue-200
              dark:from-blue-900/40 dark:to-blue-800/40">
              🙋
            </div>

            <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">
              Can&apos;t find what you&apos;re looking for?
            </h3>
            <p className="mb-6 max-w-md mx-auto text-sm leading-relaxed
              text-slate-500 dark:text-slate-400">
              Our support team is ready to help with any questions about
              360airo — from campaign setup to deliverability troubleshooting.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="mailto:support@360airo.com"
                className="px-6 py-2.5 rounded-lg text-sm font-bold transition-all
                  bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600
                  text-white shadow-sm hover:shadow-md"
              >
                📧 Contact Support
              </a>
              <a
                href="https://360airo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-lg text-sm font-bold transition-all border
                  border-slate-300 dark:border-slate-600
                  text-slate-700 dark:text-slate-300
                  hover:border-slate-400 dark:hover:border-slate-500
                  hover:text-slate-900 dark:hover:text-white
                  hover:bg-white dark:hover:bg-slate-800"
              >
                🌐 Visit 360airo
              </a>
            </div>

            {/* Support meta */}
            <div className="flex items-center justify-center gap-6 mt-6 flex-wrap">
              {[
                { icon: "⚡", label: "Average reply under 2 hours" },
                { icon: "🌍", label: "Support across all timezones" },
                { icon: "💬", label: "Email & live chat support" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500"
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}