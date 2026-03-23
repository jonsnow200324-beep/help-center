import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import SearchBar from "@/components/SearchBar";
import CategoryCard from "@/components/CategoryCard";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const categories = [
  { icon: "🚀", title: "Getting Started", description: "Set up your 360airo account and send your first campaign in minutes", href: "/docs/getting-started", articleCount: 12, gradient: "bg-gradient-to-br from-blue-500 to-blue-700" },
  { icon: "📧", title: "Campaigns", description: "Create, manage, and optimize email & multichannel campaigns", href: "/docs/campaigns", articleCount: 25, gradient: "bg-gradient-to-br from-emerald-500 to-emerald-700" },
  { icon: "📥", title: "Inbox & Email Setup", description: "Connect Gmail, Outlook, and manage inbox rotation", href: "/docs/inbox", articleCount: 18, gradient: "bg-gradient-to-br from-orange-500 to-orange-700" },
  { icon: "🔥", title: "Deliverability", description: "Domain warmup, SPF/DKIM/DMARC, and sender reputation best practices", href: "/docs/deliverability", articleCount: 15, gradient: "bg-gradient-to-br from-red-500 to-red-700" },
  { icon: "🔗", title: "Integrations", description: "Connect HubSpot, Salesforce, Pipedrive, Zapier, and more", href: "/docs/integrations", articleCount: 22, gradient: "bg-gradient-to-br from-purple-500 to-purple-700" },
  { icon: "👥", title: "Prospects & Leads", description: "Import, manage, filter, and enrich your lead lists", href: "/docs/prospects", articleCount: 14, gradient: "bg-gradient-to-br from-indigo-500 to-indigo-700" },
  { icon: "📊", title: "Analytics", description: "Track opens, clicks, replies, and campaign performance", href: "/docs/analytics", articleCount: 10, gradient: "bg-gradient-to-br from-cyan-500 to-cyan-700" },
  { icon: "💳", title: "Billing", description: "Manage subscriptions, invoices, and your account", href: "/docs/billing", articleCount: 8, gradient: "bg-gradient-to-br from-pink-500 to-pink-700" },
  { icon: "🏢", title: "Agencies", description: "Multi-client workspaces, team permissions, white-label options", href: "/docs/agencies", articleCount: 9, gradient: "bg-gradient-to-br from-slate-500 to-slate-700" },
  { icon: "🛠️", title: "Troubleshooting", description: "Fix common errors, delivery issues, and technical problems", href: "/docs/troubleshooting", articleCount: 16, gradient: "bg-gradient-to-br from-amber-500 to-amber-700" },
];

const featuredArticles = [
  { title: "About 360airo", description: "Find answers, guides, and best practices for using 360airo to run outreach campaigns.", href: "/docs/about", category: "Quick Start", icon: "🚀" },
  { title: "How to create Email Campaign?", description: "Step-by-step guide to creating your first email campaign and starting outreach.", href: "/docs/email-campaign", category: "Campaigns", icon: "📧" },
  { title: "Domain Warmup Best Practices", description: "Protect your sender reputation. Learn warmup strategies to avoid spam folders.", href: "/docs/domain-warmup", category: "Deliverability", icon: "🔥" },
  { title: "Connect HubSpot Integration", description: "Sync leads and contacts between 360airo and HubSpot CRM seamlessly.", href: "/docs/hubspot", category: "Integrations", icon: "🔗" },
  { title: "Inbox Rotation Setup", description: "Distribute campaign sends across multiple inboxes to improve deliverability.", href: "/docs/inbox-rotation", category: "Inbox", icon: "📥" },
  { title: "Understanding Analytics", description: "Learn how to read open rates, click rates, reply rates, and performance metrics.", href: "/docs/analytics", category: "Analytics", icon: "📊" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <Sidebar />
      <main className="ml-64 mt-14 min-h-screen">

        {/* ── Hero Section ── */}
        <div className="border-b border-slate-800 px-10 py-14 bg-slate-900">
          <h1 className="text-4xl font-bold text-white mb-3">360airo Help Center</h1>
          <p className="text-slate-400 text-lg mb-8 max-w-2xl leading-relaxed">
            Find answers, guides, and best practices for using 360airo. Explore our
            help center to set up, run, and optimize your outreach campaigns.
          </p>
          <SearchBar />
        </div>

        <div className="px-10 py-10">

          {/* ── Featured Articles ── */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-white">Featured Articles</h2>
              <Link
                href="/docs"
                className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"
              >
                View all <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredArticles.map((article) => (
                <Link
                  key={article.href}
                  href={article.href}
                  className="group flex items-start gap-4 p-5 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/40 hover:bg-slate-800 transition-all duration-200"
                >
                  <span className="text-2xl flex-shrink-0 mt-0.5">{article.icon}</span>
                  <div>
                    <span className="text-xs text-blue-400 font-medium uppercase tracking-wide">
                      {article.category}
                    </span>
                    <h3 className="text-white font-semibold text-sm mt-0.5 mb-1 group-hover:text-blue-400 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">
                      {article.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* ── Categories Grid ── */}
          <section>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-white">Browse by Category</h2>
              <span className="text-sm text-slate-500">{categories.length} categories</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {categories.map((cat) => (
                <CategoryCard key={cat.href} {...cat} />
              ))}
            </div>
          </section>

          {/* ── Contact CTA ── */}
          <section className="mt-16 p-8 rounded-2xl border border-slate-700/60 bg-slate-800/30 text-center">
            <h3 className="text-xl font-semibold text-white mb-2">
              Can&apos;t find what you&apos;re looking for?
            </h3>
            <p className="text-slate-400 mb-6">
              Our support team is ready to help with any questions about 360airo.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="mailto:support@360airo.com"
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Contact Support
              </a>
              <a
                href="https://360airo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white rounded-lg text-sm font-medium transition-all"
              >
                Visit 360airo
              </a>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
