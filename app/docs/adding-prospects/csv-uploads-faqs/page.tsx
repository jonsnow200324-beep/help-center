import Link from "next/link";
import { ChevronRight } from "lucide-react";

const faqs = [
  {
    q: "How do I upload a CSV file to 360airo?",
    a: "Go to the Prospects tab or directly into a campaign, click 'Upload CSV', select your file, choose how to handle duplicates, map the fields, and complete the import.",
  },
  {
    q: "What file format should I use for uploading prospects?",
    a: "360airo supports CSV (.csv) format only. Ensure your file is properly formatted before uploading.",
  },
  {
    q: "Is there a limit to the number of prospects I can upload at once?",
    a: "Yes — you can only upload 10,000 rows at one go. If you have more, upload them in batches of 10,000.",
  },
  {
    q: "What happens if my CSV has extra columns?",
    a: "You can map extra columns to existing fields or create a new custom field to store additional data.",
  },
  {
    q: "Do I need to include column headers in my CSV file?",
    a: "Yes — including a header for every column is required. A CSV with an empty header will not upload. A header is required even if you do not want to map that column.",
  },
  {
    q: "How does 360airo handle duplicate prospects?",
    a: "During upload, you can choose to Overwrite, Merge, or Ignore duplicates based on unique identifiers like Email ID, Company, First Name, or Last Name.",
  },
  {
    q: "Why did my CSV upload fail?",
    a: "Common reasons: Incorrect file format (must be .csv), missing column headers, or incorrect column mapping. Remove blank/empty column headers and try again.",
  },
  {
    q: "I uploaded my file but can't see the prospects. What should I do?",
    a: "Check if they are in the correct campaign or filter by 'Recently Added' in the Prospects tab. You can also check CSV upload logs at: Settings → Logs → CSV Import Logs.",
  },
  {
    q: "How can I edit prospect data after uploading?",
    a: "Edit individual prospects from the Prospect Management section, or bulk-update using a CSV re-upload with the option 'Update field for duplicate prospect' selected.",
  },
];

export default function CSVUploadsFAQsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/adding-prospects" className="hover:text-blue-500 dark:hover:text-blue-400">Adding Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">CSV Uploads FAQs</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          CSV Uploads FAQs
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Get answers to common CSV upload questions. Fix formatting errors, map custom fields correctly, and troubleshoot upload issues in 360airo.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>
        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* FAQs */}
        <section className="mb-10" id="faqs">
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-blue-400/20 dark:hover:border-blue-500/20
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <h3 className="font-semibold text-sm mb-3 flex items-start gap-3
                  text-slate-900 dark:text-white">
                  <span className="font-mono text-xs mt-0.5 flex-shrink-0 px-1.5 py-0.5 rounded
                    text-blue-600 dark:text-blue-400
                    bg-blue-50 dark:bg-blue-500/10
                    border border-blue-200 dark:border-blue-500/20">
                    Q{String(i + 1).padStart(2, "0")}
                  </span>
                  {faq.q}
                </h3>
                <p className="text-xs leading-relaxed pl-10 text-slate-500 dark:text-slate-400">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Info Box */}
        <div className="p-4 rounded-xl mb-10
          border border-blue-300 dark:border-blue-500/30
          bg-blue-50 dark:bg-blue-600/10">
          <p className="text-sm text-blue-700 dark:text-blue-200">
            📍 <strong>CSV Import Logs path:</strong>{" "}
            <code className="px-1.5 py-0.5 rounded text-xs
              text-blue-600 dark:text-blue-300
              bg-blue-100 dark:bg-blue-500/10">
              Settings → Logs → CSV Import Logs
            </code>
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
          <Link href="/docs/adding-prospects/using-email-finders"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Using Email Finders
          </Link>
          <Link href="/docs/adding-prospects/rearranging-prospect-column"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Rearranging Prospect Column <ChevronRight className="w-4 h-4" />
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
          <li>
            <a href="#faqs" className="text-xs block py-0.5 transition-colors
              text-slate-500 dark:text-slate-400
              hover:text-blue-600 dark:hover:text-blue-400">
              All FAQs ({faqs.length})
            </a>
          </li>
        </ul>
      </aside>
    </div>
  );
}