import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const method1Steps = [
  {
    step: "01",
    icon: "⚙️",
    title: "Navigate to Block List Settings",
    items: [
      "From the left sidebar in 360airo, click Settings.",
      "Select Block List from the side menu.",
    ],
  },
  {
    step: "02",
    icon: "➕",
    title: "Add a Single Entry or Upload a CSV",
    items: [
      "In the Block List section, click the + Add button.",
      "You will see 4 options: Add Email, Add Domain, Upload CSV, or Add Phone Number.",
      "Select the appropriate option based on what you want to block.",
      "If uploading a CSV, ensure the file has a single column named email_or_domain.",
    ],
  },
];

const method2Steps = [
  {
    step: "01",
    icon: "👥",
    title: "Navigate to the Prospects Page",
    items: [
      "Go to the Prospects page from the left sidebar in 360airo.",
    ],
  },
  {
    step: "02",
    icon: "🔍",
    title: "Search for the Prospect or Domain",
    items: [
      "Use the search function on the Prospects page to find the specific prospect or domain you want to block.",
    ],
  },
  {
    step: "03",
    icon: "☑️",
    title: "Select the Prospects",
    items: [
      "Once located, select the prospects by clicking their names or the corresponding checkboxes.",
      "You can select multiple prospects at once for bulk blocking.",
    ],
  },
  {
    step: "04",
    icon: "⚡",
    title: "Click Actions",
    items: [
      "In the top right-hand corner of the Prospects page, click the Actions button.",
    ],
  },
  {
    step: "05",
    icon: "🚫",
    title: "Change Category → Do Not Contact",
    items: [
      "From the dropdown menu, select Change Category.",
      "Choose Do Not Contact to update the prospect's status.",
      "These prospects will no longer receive outreach from any campaign in 360airo.",
    ],
  },
];

const addOptions = [
  {
    icon: "📧",
    label: "Add Email",
    desc: "Block a single specific email address from all campaigns.",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
  },
  {
    icon: "🌐",
    label: "Add Domain",
    desc: "Block an entire domain — every email address under that domain is excluded.",
    badge: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
  },
  {
    icon: "📄",
    label: "Upload CSV",
    desc: "Bulk upload a list of emails and/or domains via a CSV file with a single column named email_or_domain.",
    badge: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  },
  {
    icon: "📱",
    label: "Add Phone Number",
    desc: "Block a phone number from multichannel outreach sequences.",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
  },
];

const faqs = [
  {
    q: "What happens when I add an email or domain to the Block List?",
    a: "The email or domain is excluded from all future cold email campaigns across your 360airo account. No outreach will be sent to those recipients from any campaign.",
  },
  {
    q: "Can I add both emails and domains in the same CSV file?",
    a: "Yes. Ensure the CSV has a single column named email_or_domain. Both email addresses and domain names can coexist in the same file. Refer to the sample CSV format for guidance.",
  },
  {
    q: "How do I know if my CSV upload was successful?",
    a: "After uploading, 360airo will display a confirmation message and the uploaded entries will appear in the Block List table. If there is an error, you will see a prompt to check the file format.",
  },
  {
    q: "Does adding a domain block all emails under that domain?",
    a: "Yes. Adding a domain (e.g., domain.com) blocks every email address associated with that domain from receiving your cold emails — including any future addresses created on it.",
  },
  {
    q: "How can I remove entries from the Block List?",
    a: "Manually search for the email or domain in the Block List section and remove it. Once removed, also update the prospect's category in the Prospects section to reflect the change.",
  },
  {
    q: "Is there a limit to how many entries I can add?",
    a: "No. There is no limit on the number of emails or domains you can add. For large volumes, use the CSV upload option to save time and ensure accuracy.",
  },
];



// ─── Component ───────────────────────────────────────────────────────────────

export default function AddToBlockListPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/prospects" className="hover:text-blue-500 dark:hover:text-blue-400">Prospects</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Add Prospects to Block List</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Add Prospects to Block List
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          360airo's Block List feature lets you exclude specific email addresses, domains, and phone numbers from all your cold email campaigns — ensuring compliance, protecting sender reputation, and respecting recipient preferences.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            There are two ways to add prospects to the Block List in 360airo — directly from the Block List settings section, or from the Prospects page by changing a prospect's category to <strong>Do Not Contact</strong>. Both methods immediately suppress outreach to the blocked contact across all campaigns.
          </p>
        </section>

        {/* Method overview cards */}
        <section className="mb-10" id="methods-overview">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a href="#method-1" className="group flex items-start gap-3 p-4 rounded-xl transition-all
              border border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-500/10
              hover:border-blue-400 dark:hover:border-blue-400">
              <span className="text-2xl flex-shrink-0">⚙️</span>
              <div>
                <p className="text-xs font-bold text-blue-700 dark:text-blue-300 mb-0.5">Method 1</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Block List Settings</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Add emails, domains, phone numbers, or bulk upload via CSV from Settings → Block List.
                </p>
              </div>
            </a>
            <a href="#method-2" className="group flex items-start gap-3 p-4 rounded-xl transition-all
              border border-purple-200 dark:border-purple-500/30
              bg-purple-50 dark:bg-purple-500/10
              hover:border-purple-400 dark:hover:border-purple-400">
              <span className="text-2xl flex-shrink-0">👥</span>
              <div>
                <p className="text-xs font-bold text-purple-700 dark:text-purple-300 mb-0.5">Method 2</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Prospects Page</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Change a prospect's category to Do Not Contact directly from the Prospects list.
                </p>
              </div>
            </a>
          </div>
        </section>

        {/* Method 1 */}
        <section className="mb-10" id="method-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="px-2 py-1 rounded-lg text-xs font-bold
              bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
              Method 1
            </div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Adding from Block List Settings
            </h2>
          </div>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The primary method — supports individual entries and bulk CSV uploads with 4 block types.
          </p>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {["Settings", "Block List", "+ Add", "Select Type", "Save"].map((seg, i, arr) => (
                <span key={seg} className="flex items-center gap-1.5">
                  <code className={`text-xs font-mono px-2 py-1 rounded
                    ${i === arr.length - 1
                      ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}>
                    {seg}
                  </code>
                  {i < arr.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4 mb-6">
            {method1Steps.map((s) => (
              <div key={s.step} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-4 px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                    bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">{s.step}</span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{s.title}</h3>
                  </div>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-2">
                  {s.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* 4 add options */}
          <h3 className="text-sm font-semibold mb-3 text-slate-800 dark:text-slate-200">
            The 4 Block Types Available
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {addOptions.map((opt) => (
              <div key={opt.label} className="flex items-start gap-3 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-xl flex-shrink-0">{opt.icon}</span>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{opt.label}</p>
                    <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${opt.badge}`}>
                      {opt.label}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{opt.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CSV note */}
          <div className="mt-4 p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <h3 className="font-semibold text-sm mb-2 text-blue-700 dark:text-blue-200">
              📘 CSV Upload Requirements
            </h3>
            <ul className="space-y-1.5 mb-3">
              {[
                "The CSV must have a single column named exactly: email_or_domain",
                "You can mix email addresses and domain names in the same file.",
                "One entry per row — no headers other than email_or_domain.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 dark:bg-blue-400" />
                  <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-200">{item}</p>
                </li>
              ))}
            </ul>
            <a href="#"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold
                border border-blue-300 dark:border-blue-500/40
                text-blue-700 dark:text-blue-300
                hover:bg-blue-100 dark:hover:bg-blue-500/20 transition-colors">
              📄 View Sample CSV Format ↗
            </a>
          </div>
        </section>

        {/* Method 2 */}
        <section className="mb-10" id="method-2">
          <div className="flex items-center gap-3 mb-2">
            <div className="px-2 py-1 rounded-lg text-xs font-bold
              bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
              Method 2
            </div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Adding from the Prospects Page
            </h2>
          </div>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Use this method when you want to mark existing prospects as Do Not Contact directly from the Prospects list — ideal for quickly blocking contacts you've already imported.
          </p>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {["Prospects", "Search", "Select", "Actions", "Change Category", "Do Not Contact"].map((seg, i, arr) => (
                <span key={seg} className="flex items-center gap-1.5">
                  <code className={`text-xs font-mono px-2 py-1 rounded
                    ${i === arr.length - 1
                      ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 font-bold"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}>
                    {seg}
                  </code>
                  {i < arr.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {method2Steps.map((s) => (
              <div key={s.step} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-4 px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                    bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">{s.step}</span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{s.title}</h3>
                  </div>
                </div>
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-2">
                  {s.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600" />
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* UI mockup */}
        <section className="mb-10" id="ui-mockup">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            The Block List Interface
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            {/* Chrome */}
            <div className="px-4 py-2 flex items-center gap-2
              bg-slate-200 dark:bg-slate-700
              border-b border-slate-300 dark:border-slate-600">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 ml-2">
                360airo — Settings → Block List
              </span>
            </div>

            {/* Toolbar */}
            <div className="flex items-center justify-between px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Block List
                <span className="ml-2 text-xs font-normal text-slate-400 dark:text-slate-500">4 entries</span>
              </p>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 rounded-lg text-xs font-semibold
                  border border-slate-300 dark:border-slate-600
                  text-slate-600 dark:text-slate-400
                  hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                  📄 Upload CSV
                </button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-semibold
                  bg-blue-600 hover:bg-blue-700 text-white transition-colors">
                  + Add
                </button>
              </div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50 bg-white dark:bg-slate-900">
              {[
                { icon: "📧", entry: "unsubscribe@example.com", type: "Email", badge: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300" },
                { icon: "🌐", entry: "@donotcontact.org", type: "Domain", badge: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300" },
                { icon: "📧", entry: "legal@bigcorp.com", type: "Email", badge: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300" },
                { icon: "📱", entry: "+1-555-000-0000", type: "Phone", badge: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300" },
              ].map((row, i) => (
                <div key={row.entry}
                  className={`px-5 py-3 flex items-center justify-between
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                  <div className="flex items-center gap-3">
                    <span className="text-sm">{row.icon}</span>
                    <div>
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{row.entry}</p>
                    </div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${row.badge}`}>
                      {row.type}
                    </span>
                  </div>
                  <button className="text-xs text-red-400 hover:text-red-600 transition-colors px-2 py-1">
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Removing entries */}
        <section className="mb-10" id="removing-entries">
          <div className="p-5 rounded-xl
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <h3 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-200">
              ⚠️ Removing Entries from the Block List
            </h3>
            <ul className="space-y-1.5">
              {[
                "Search for the email or domain in the Block List section and click Remove.",
                "After removing from the Block List, also update the prospect's category in the Prospects section — otherwise the Do Not Contact status may persist.",
                "Removal takes effect immediately for all future campaigns.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 dark:bg-amber-400" />
                  <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-200">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10" id="faq">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-xl overflow-hidden
                border border-slate-200 dark:border-slate-700/60">
                <div className="px-5 py-3
                  bg-slate-100 dark:bg-slate-800/60
                  border-b border-slate-200 dark:border-slate-700/60">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    Q. {faq.q}
                  </p>
                </div>
                <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/20">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{faq.a}</p>
                </div>
              </div>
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


      </article>

      {/* TOC Sidebar */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#overview",          label: "Overview" },
            { href: "#methods-overview",  label: "Two Methods" },
            { href: "#method-1",          label: "Method 1 — Block List Settings" },
            { href: "#method-2",          label: "Method 2 — Prospects Page" },
            { href: "#ui-mockup",         label: "The Interface" },
            { href: "#removing-entries",  label: "⚠️ Removing Entries" },
            { href: "#faq",               label: "FAQ" },
           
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