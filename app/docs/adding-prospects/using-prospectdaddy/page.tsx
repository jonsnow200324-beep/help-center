import Link from "next/link";
import { ChevronRight } from "lucide-react";

const enrichedData = [
  "First name", "Last name", "Business email addresses (professional only)",
  "LinkedIn profile URLs", "Company names", "Job titles / designations", "Location information",
];

const steps = [
  {
    step: "01", icon: "🧩", title: "Install the ProspectDaddy Extension",
    desc: "Open the Chrome Web Store and search for 'ProspectDaddy'. Click 'Add to Chrome' to install. Make sure you're signed into your Chrome account and logged into LinkedIn on the same browser.",
    note: "ProspectDaddy automatically signs in once you're logged into 360airo and LinkedIn on the same browser — no separate login required.",
  },
  {
    step: "02", icon: "🔍", title: "Run a LinkedIn Search",
    desc: "Go to LinkedIn and click on the search bar. Enter your search criteria (e.g., 'Marketing Leaders in San Francisco'). Use LinkedIn's filters to narrow by location, industry, company size, or other criteria.",
    note: null,
  },
  {
    step: "03", icon: "⚡", title: "Enrich Prospect Data",
    desc: "Click the ProspectDaddy extension icon in your Chrome toolbar. Click 'Find Prospects' to start enriching. ProspectDaddy analyzes prospects on the current page. Navigate through additional pages — each page shows 10 results, up to 100 per session.",
    note: null,
  },
  {
    step: "04", icon: "💾", title: "Save and Send Prospects to 360airo",
    desc: "Click 'Save' within the ProspectDaddy extension. Choose: 'Send to 360airo' to add to your account, or 'Send to Campaign' to add directly to a specific campaign. Confirm your selection.",
    note: null,
  },
];

const faqs = [
  { q: "How many prospects can I enrich at once?",       a: "Up to 100 LinkedIn search results per session. Since LinkedIn shows 10 results per page, navigate through 10 pages." },
  { q: "What types of emails does ProspectDaddy provide?", a: "Only business email addresses — not personal emails." },
  { q: "Do I need to sign in separately?",               a: "No. ProspectDaddy auto-signs in when you're logged into 360airo and LinkedIn on the same Chrome browser." },
  { q: "Can I use it on individual LinkedIn profiles?",  a: "Yes. Visit any LinkedIn profile and click the extension to get that person's enriched business email and details." },
  { q: "Can I enrich employees from company pages?",     a: "Yes. Visit a company's LinkedIn page, view their employee list, and use ProspectDaddy to enrich the shown employees." },
  { q: "How do ProspectDaddy credits work?",             a: "Credits are included with your 360airo subscription. Each data enrichment uses credits from your account balance." },
  { q: "Can I send prospects directly to a campaign?",   a: "Yes. When saving, choose 'Send to Campaign' to add them directly to a specific 360airo campaign." },
  { q: "What browsers are supported?",                   a: "ProspectDaddy is a Chrome extension and works on Google Chrome only. Make sure you're signed into your Chrome account before installing." },
];

export default function UsingProspectDaddyPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/adding-prospects" className="hover:text-blue-500 dark:hover:text-blue-400">Adding Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Using ProspectDaddy</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Using ProspectDaddy
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to use the ProspectDaddy Chrome extension to find business emails from LinkedIn and add prospects directly to your 360airo campaigns.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>
        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is ProspectDaddy */}
        <section className="mb-10" id="what-is">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What is ProspectDaddy?
          </h2>
          <p className="leading-relaxed text-base mb-4 text-slate-700 dark:text-slate-300">
            ProspectDaddy is a social-business prospect finder Chrome extension that lets you find the email address of prospects you search on social-business platforms like LinkedIn. It helps you build targeted lead lists directly from LinkedIn — enriching data from search results with business emails, LinkedIn URLs, company names, job titles, and location details.
          </p>
          <div className="p-4 rounded-xl
            border border-green-300 dark:border-green-500/30
            bg-green-50 dark:bg-green-600/10">
            <p className="text-sm text-green-700 dark:text-green-200">
              🎁 <strong>Entitlement:</strong> ProspectDaddy comes <strong>free</strong> with your 360airo subscription. Credits are included with your plan — no additional purchase required.
            </p>
          </div>
        </section>

        {/* Enriched Data */}
        <section className="mb-10" id="enriched-data">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What Enriched Data Does ProspectDaddy Provide?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {enrichedData.map((d, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-xs font-mono font-bold flex-shrink-0
                  text-blue-600 dark:text-blue-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-xs text-slate-700 dark:text-slate-300">{d}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            How to Use ProspectDaddy
          </h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step} className="p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-blue-400/30 dark:hover:border-blue-500/30
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex items-start gap-5">
                  <div className="flex flex-col items-center gap-1 flex-shrink-0">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl
                      bg-slate-200 dark:bg-slate-700">
                      {s.icon}
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      {s.step}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
                      {s.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {s.desc}
                    </p>
                  </div>
                </div>
                {s.note && (
                  <div className="mt-3 ml-15 p-3 rounded-lg
                    border border-amber-300 dark:border-amber-500/20
                    bg-amber-50 dark:bg-amber-500/10">
                    <p className="text-xs text-amber-700 dark:text-amber-200">📝 {s.note}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Notes */}
        <section className="mb-10" id="notes">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Notes</h2>
          <div className="space-y-3">
            {[
              { icon: "👤", text: "You can use ProspectDaddy on a single prospect's LinkedIn profile. Click the extension while viewing their profile to get enriched details." },
              { icon: "🏢", text: "Visit a company's LinkedIn page and view their employee list. Click ProspectDaddy to get enriched data for all shown employees." },
              { icon: "📄", text: "ProspectDaddy processes 10 results per page. To enrich 100 prospects, navigate through 10 LinkedIn search pages." },
              { icon: "🔐", text: "Auto-login: Once signed into 360airo and LinkedIn on Chrome, ProspectDaddy logs you in automatically — no separate credentials needed." },
            ].map((n, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-xl flex-shrink-0">{n.icon}</span>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">{n.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-10" id="faqs">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="p-5 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <h3 className="font-semibold text-sm mb-2 flex items-start gap-2
                  text-slate-900 dark:text-white">
                  <span className="font-mono text-xs mt-0.5 flex-shrink-0
                    text-blue-600 dark:text-blue-400">
                    Q{String(i + 1).padStart(2, "0")}
                  </span>
                  {faq.q}
                </h3>
                <p className="text-xs leading-relaxed pl-8 text-slate-500 dark:text-slate-400">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 mb-8 flex items-center justify-between
          border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-500">Did this page help you?</p>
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
          <Link href="/docs/adding-prospects/from-3rd-party-tools"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← From 3rd Party Tools
          </Link>
          <Link href="/docs/adding-prospects/using-email-finders"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Using Email Finders <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      {/* Table of Contents */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#what-is",       label: "What is ProspectDaddy?" },
            { href: "#enriched-data", label: "Enriched Data" },
            { href: "#steps",         label: "How to Use" },
            { href: "#notes",         label: "Notes" },
            { href: "#faqs",          label: "FAQs" },
          ].map((i) => (
            <li key={i.href}>
              <a href={i.href} className="text-xs block py-0.5 transition-colors
                text-slate-500 dark:text-slate-400
                hover:text-blue-600 dark:hover:text-blue-400">
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}