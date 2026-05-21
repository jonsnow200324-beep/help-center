import Link from "next/link";
import { ChevronRight } from "lucide-react";

const integrations = [
  "Hunter.io", "Anymailfinder", "Clearbit", "Uplead.com", "Aeroleads", "DropContact",
];

const manualSteps = [
  { step: "01", icon: "🔍", title: "Go to the Email Finder Option", desc: "During the campaign creation process, at the prospect upload stage, you will find an Email Finder option." },
  { step: "02", icon: "⚙️", title: "Choose Search Manually",        desc: "Select 'Search Manually' to find email addresses one at a time." },
  { step: "03", icon: "🔑", title: "Select & Connect Your Tool",    desc: "Choose your preferred email finder tool and create/paste your API key. 360airo provides help URLs with instructions to obtain API keys from each tool." },
  { step: "04", icon: "📝", title: "Enter Prospect Details",        desc: "Enter the company domain, first name, and last name of the prospect you want to find an email address for." },
  { step: "05", icon: "✅", title: "Select the Email",              desc: "The email address will be found and displayed. Check the box next to the result and click Next." },
  { step: "06", icon: "🏷️", title: "Add Tags & Save",               desc: "Add tags to help you segment prospects at a later stage, then click 'Save and Assign'." },
];

const csvSearchSteps = [
  { step: "01", icon: "📤", title: "Click Upload CSV & Search", desc: "Click 'Upload CSV & Search' on the Email Finder page." },
  { step: "02", icon: "📁", title: "Upload the CSV File",       desc: "Upload a CSV with prospect first names, last names, and company names." },
  { step: "03", icon: "🔗", title: "Map Columns",               desc: "Map the CSV columns to the appropriate fields, then click Next." },
  { step: "04", icon: "🔍", title: "Select Your Email Finder",  desc: "Choose which email finder tool to use for finding email addresses." },
  { step: "05", icon: "✅", title: "Select Emails to Add",      desc: "Review the found email addresses, select the ones you want, and click Next." },
  { step: "06", icon: "🏷️", title: "Tag & Save",                desc: "Give tags to your prospect list, then click 'Save and Assign'." },
];

export default function UsingEmailFindersPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/adding-prospects" className="hover:text-blue-500 dark:hover:text-blue-400">Adding Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Using Email Finders</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Using Email Finders
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to find prospect email addresses directly in 360airo campaigns using integrated email finder tools — with manual search and bulk CSV options.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>
        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="leading-relaxed text-base mb-4 text-slate-700 dark:text-slate-300">
            360airo lets you find the email addresses of the prospects you want to reach out to — directly inside a campaign. No need to jump between tools. You can search manually for each prospect, or find emails in bulk by uploading a CSV with names and company details.
          </p>
          <div className="mb-5">
            <h3 className="text-sm font-semibold mb-3 text-slate-700 dark:text-slate-300">
              Integrated Email Finder Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {integrations.map((tool) => (
                <span key={tool} className="text-xs px-3 py-1.5 rounded-full
                  border border-slate-300 dark:border-slate-600
                  bg-slate-100 dark:bg-slate-800
                  text-slate-600 dark:text-slate-300">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Method 1: Manual */}
        <section className="mb-10" id="manual">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Method 1: Search Manually
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Find email addresses one prospect at a time using your connected email finder tool.
          </p>
          <div className="space-y-3">
            {manualSteps.map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-blue-400/30 dark:hover:border-blue-500/30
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

        {/* Method 2: CSV */}
        <section className="mb-10" id="csv-search">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Method 2: Upload CSV & Search
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Upload a list of prospects with names and company details and find their email addresses in bulk.
          </p>
          <div className="space-y-3">
            {csvSearchSteps.map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-blue-400/30 dark:hover:border-blue-500/30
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

        {/* Success Box */}
        <div className="p-4 rounded-xl mb-10
          border border-green-300 dark:border-green-500/30
          bg-green-50 dark:bg-green-600/10">
          <p className="text-sm text-green-700 dark:text-green-200">
            🎉 Voila! You now have prospect email addresses found and added to your 360airo campaign — ready for cold email or multichannel outreach.
          </p>
        </div>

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
          <Link href="/docs/adding-prospects/using-prospectdaddy"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Using ProspectDaddy
          </Link>
          <Link href="/docs/adding-prospects/csv-uploads-faqs"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            CSV Uploads FAQs <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",   label: "Overview & Integrations" },
            { href: "#manual",     label: "Search Manually" },
            { href: "#csv-search", label: "Upload CSV & Search" },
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