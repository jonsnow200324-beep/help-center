import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const regions = [
  {
    id: "americas",
    icon: "🌎",
    title: "Americas",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    borderColor: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    countries: [
      { flag: "🇲🇽", name: "Mexico" },
      { flag: "🇺🇸", name: "United States" },
      { flag: "🇨🇦", name: "Canada" },
      { flag: "🇧🇷", name: "Brazil" },
    ],
  },
  {
    id: "europe",
    icon: "🌍",
    title: "Europe",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    borderColor: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
    countries: [
      { flag: "🇦🇹", name: "Austria" },
      { flag: "🇧🇪", name: "Belgium" },
      { flag: "🇩🇰", name: "Denmark" },
      { flag: "🇪🇪", name: "Estonia" },
      { flag: "🇫🇮", name: "Finland / Åland Islands" },
      { flag: "🇫🇷", name: "France" },
      { flag: "🇩🇪", name: "Germany" },
      { flag: "🇮🇸", name: "Iceland" },
      { flag: "🇮🇪", name: "Ireland" },
      { flag: "🇮🇹", name: "Italy" },
      { flag: "🇳🇱", name: "Netherlands" },
      { flag: "🇳🇴", name: "Norway" },
      { flag: "🇵🇱", name: "Poland" },
      { flag: "🇵🇹", name: "Portugal" },
      { flag: "🇪🇸", name: "Spain" },
      { flag: "🇸🇪", name: "Sweden" },
      { flag: "🇨🇭", name: "Switzerland" },
      { flag: "🇬🇧", name: "United Kingdom" },
    ],
  },
  {
    id: "asia",
    icon: "🌏",
    title: "Asia & Middle East",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    borderColor: "border-green-200 dark:border-green-500/30",
    headerBg: "bg-green-50 dark:bg-green-500/10",
    countries: [
      { flag: "🇧🇩", name: "Bangladesh" },
      { flag: "🇭🇰", name: "Hong Kong" },
      { flag: "🇮🇳", name: "India" },
      { flag: "🇮🇩", name: "Indonesia" },
      { flag: "🇮🇱", name: "Israel" },
      { flag: "🇯🇵", name: "Japan" },
      { flag: "🇲🇾", name: "Malaysia" },
      { flag: "🇵🇭", name: "Philippines" },
      { flag: "🇸🇦", name: "Saudi Arabia" },
      { flag: "🇸🇬", name: "Singapore" },
      { flag: "🇱🇰", name: "Sri Lanka" },
      { flag: "🇸🇾", name: "Syria" },
      { flag: "🇹🇭", name: "Thailand" },
      { flag: "🇹🇷", name: "Turkey" },
      { flag: "🇦🇪", name: "United Arab Emirates" },
      { flag: "🇻🇳", name: "Vietnam" },
    ],
  },
  {
    id: "africa",
    icon: "🌍",
    title: "Africa",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    borderColor: "border-amber-200 dark:border-amber-500/30",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    countries: [
      { flag: "🇪🇬", name: "Egypt" },
      { flag: "🇰🇪", name: "Kenya" },
      { flag: "🇲🇺", name: "Mauritius" },
      { flag: "🇳🇬", name: "Nigeria" },
      { flag: "🇿🇦", name: "South Africa" },
    ],
  },
  {
    id: "oceania",
    icon: "🌏",
    title: "Oceania",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    borderColor: "border-teal-200 dark:border-teal-500/30",
    headerBg: "bg-teal-50 dark:bg-teal-500/10",
    countries: [
      { flag: "🇦🇺", name: "Australia / Cocos / Christmas Island" },
      { flag: "🇳🇿", name: "New Zealand" },
    ],
  },
];

const totalCountries = regions.reduce((acc, r) => acc + r.countries.length, 0);

const relatedLinks = [
  { label: "Other Calling Functionalities",         href: "/docs/calling/other-calling-functionalities" },
  { label: "Call Recording",                        href: "/docs/calling/other-calling-functionalities#call-recording" },
  { label: "Making Calls Through 360airo",          href: "/docs/calling/making-calls" },
  { label: "Calling Setup",                         href: "/docs/calling/calling-number-setup" },
  { label: "Calling FAQs",                          href: "/docs/calling/calling-faqs" },
];

// ─── Page component ───────────────────────────────────────────────────────────

export default function CountriesNoRestrictionsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/calling" className="hover:text-blue-500 dark:hover:text-blue-400">Calling</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Countries with No Calling Restrictions</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-green-100 to-teal-200
            dark:from-green-900/40 dark:to-teal-800/40 text-2xl">
            🌍
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Countries with No Calling Restrictions
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          360airo supports seamless outbound calling to {totalCountries}+ countries across 5 regions. While a few countries may have government-imposed VoIP restrictions, all countries listed below are fully supported with no calling limitations.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Intro */}
        <section className="mb-8" id="intro">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-5">
            360airo's calling infrastructure is built to support international outreach across the world's most active sales markets. The countries below have been verified to work without calling restrictions through the 360airo Power Dialer Chrome Extension.
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
            {regions.map((r) => (
              <div key={r.id}
                className={`p-3 rounded-xl text-center border ${r.borderColor} ${r.headerBg}`}>
                <span className="text-2xl block mb-1">{r.icon}</span>
                <p className={`text-lg font-bold ${r.badge.includes("blue") ? "text-blue-700 dark:text-blue-300" : r.badge.includes("purple") ? "text-purple-700 dark:text-purple-300" : r.badge.includes("green") ? "text-green-700 dark:text-green-300" : r.badge.includes("amber") ? "text-amber-700 dark:text-amber-300" : "text-teal-700 dark:text-teal-300"}`}>
                  {r.countries.length}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{r.title}</p>
              </div>
            ))}
          </div>

          {/* Total badge */}
          <div className="flex items-center gap-3 p-4 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-2xl">✅</span>
            <div>
              <p className="text-sm font-bold text-green-700 dark:text-green-300">
                {totalCountries} countries fully supported — no calling restrictions
              </p>
              <p className="text-xs text-green-700 dark:text-green-300 mt-0.5">
                All countries listed below are verified to work seamlessly with the 360airo Power Dialer Chrome Extension.
              </p>
            </div>
          </div>
        </section>

        {/* Region cards */}
        <section className="mb-10" id="countries">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Supported Countries by Region
          </h2>
          <div className="space-y-4">
            {regions.map((region) => (
              <div key={region.id}
                className={`rounded-xl overflow-hidden border ${region.borderColor}`}
                id={region.id}>

                {/* Region header */}
                <div className={`flex items-center justify-between px-5 py-3 ${region.headerBg}
                  border-b ${region.borderColor}`}>
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{region.icon}</span>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">{region.title}</h3>
                  </div>
                  <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${region.badge}`}>
                    {region.countries.length} {region.countries.length === 1 ? "country" : "countries"}
                  </span>
                </div>

                {/* Country grid */}
                <div className="p-4 bg-slate-50 dark:bg-slate-800/20">
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                    {region.countries.map((country) => (
                      <div key={country.name}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg
                          border border-slate-200 dark:border-slate-700/60
                          bg-white dark:bg-slate-800/40">
                        <span className="text-lg flex-shrink-0">{country.flag}</span>
                        <span className="text-xs font-medium text-slate-700 dark:text-slate-300 leading-tight">
                          {country.name}
                        </span>
                        <span className="ml-auto flex-shrink-0">
                          <svg className="w-3.5 h-3.5 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* VoIP restrictions note */}
        <section className="mb-10" id="restrictions-note">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What About Countries Not Listed?
          </h2>
          <div className="rounded-xl overflow-hidden border border-amber-200 dark:border-amber-500/30">
            <div className="px-5 py-3 bg-amber-50 dark:bg-amber-500/10
              border-b border-amber-200 dark:border-amber-500/30">
              <div className="flex items-center gap-2">
                <span className="text-base">⚠️</span>
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 uppercase tracking-widest">
                  VoIP Calling Restrictions
                </p>
              </div>
            </div>
            <div className="px-5 py-4 bg-amber-50/40 dark:bg-amber-500/5 space-y-3">
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Some countries impose government-level or telecom-level restrictions on VoIP (internet-based) calling. These restrictions are set by local regulators and apply to all VoIP providers — they are not specific to 360airo. If a country is not listed above, calling to or from that country may be restricted, throttled, or unavailable.
              </p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Common examples of countries with known VoIP restrictions include China, North Korea, and certain regions in the Middle East. If you need to call prospects in a country not on this list, we recommend checking local telecom regulations before adding those prospects to a calling campaign.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                {[
                  { icon: "🚫", title: "Blocked countries",    desc: "Some governments fully block outbound VoIP calls" },
                  { icon: "⚡", title: "Throttled regions",    desc: "Call quality or success rates may vary in some areas" },
                  { icon: "📋", title: "Your responsibility",  desc: "Comply with local calling laws in target countries" },
                ].map((item) => (
                  <div key={item.title}
                    className="flex items-start gap-2.5 p-3 rounded-lg
                      border border-amber-200 dark:border-amber-500/30
                      bg-white dark:bg-slate-800/40">
                    <span className="text-base flex-shrink-0">{item.icon}</span>
                    <div>
                      <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 mb-0.5">{item.title}</p>
                      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Call recording compliance */}
        <section className="mb-10" id="recording-compliance">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Call Recording Compliance
          </h2>
          <div className="flex items-start gap-3 p-4 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-lg flex-shrink-0">⚖️</span>
            <div>
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-300 mb-1">
                Recording consent laws vary by country
              </p>
              <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300 mb-2">
                Even in countries with no calling restrictions, call recording laws differ. Many jurisdictions — including parts of the United States (two-party consent states), the European Union (GDPR), and Australia — require you to inform all parties before recording a call. It is your responsibility to comply with applicable consent laws in every country you call.
              </p>
              <Link href="/docs/calling/other-calling-functionalities#call-recording"
                className="inline-flex items-center gap-1 text-xs font-medium
                  text-blue-700 dark:text-blue-400 hover:underline">
                Read the Call Recording guide →
              </Link>
            </div>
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
                  hover:border-green-400/30 dark:hover:border-green-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-green-600 dark:group-hover:text-green-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-green-600 dark:group-hover:text-green-400" />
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
        <div className="flex items-center justify-between">
          <Link href="/docs/calling/other-calling-functionalities"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Other Calling Functionalities
          </Link>
          <Link href="/docs/calling/calling-faqs"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Calling FAQs <ChevronRight className="w-4 h-4" />
          </Link>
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
            { href: "#intro",                label: "Overview" },
            { href: "#countries",            label: "🌍 Countries by Region" },
            { href: "#restrictions-note",    label: "⚠️ Restricted Countries" },
            { href: "#recording-compliance", label: "⚖️ Recording Compliance" },
            { href: "#related",              label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-green-600 dark:hover:text-green-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Region jump links in sidebar */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Jump to Region
          </p>
          <div className="space-y-1.5">
            {regions.map((r) => (
              <a key={r.id} href={`#${r.id}`}
                className="flex items-center justify-between py-1.5 px-2 rounded-lg transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-green-600 dark:hover:text-green-400
                  hover:bg-green-50 dark:hover:bg-green-500/10">
                <span className="flex items-center gap-1.5 text-xs">
                  <span>{r.icon}</span>
                  <span>{r.title}</span>
                </span>
                <span className={`text-xs font-mono font-bold px-1.5 py-0.5 rounded ${r.badge}`}>
                  {r.countries.length}
                </span>
              </a>
            ))}
          </div>

          {/* Total count */}
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between px-2 py-1.5 rounded-lg
              bg-green-50 dark:bg-green-500/10
              border border-green-200 dark:border-green-500/30">
              <span className="text-xs font-semibold text-green-700 dark:text-green-300">Total</span>
              <span className="text-xs font-mono font-bold text-green-700 dark:text-green-300">
                {totalCountries} countries
              </span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}