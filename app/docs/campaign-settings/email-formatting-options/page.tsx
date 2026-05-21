import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const formattingOptions = [
  {
    id: "bold",
    icon: "𝐁",
    label: "Bold",
    badge: "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300",
    shortcut: "Ctrl + B",
    desc: "Use bold to highlight important words, key phrases, or calls to action in your email body.",
    how: "Select the text you want to bold, then click the Bold button (B) in the formatting toolbar.",
    tip: "Use bold sparingly — highlighting too much text dilutes its impact. Reserve it for the single most important phrase per email.",
  },
  {
    id: "italic",
    icon: "𝑰",
    label: "Italic",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    shortcut: "Ctrl + I",
    desc: "Italics add subtle emphasis or are used for titles, quotes, and product names.",
    how: "Select the text you want to italicise, then click the Italic button (I) in the formatting toolbar.",
    tip: "Italics work best for short phrases, book/product titles, or a single word needing gentle emphasis.",
  },
  {
    id: "underline",
    icon: "U̲",
    label: "Underline",
    badge: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
    shortcut: "Ctrl + U",
    desc: "Underline can be used for emphasis, though use with caution — prospects may confuse underlined text with hyperlinks.",
    how: "Select the text you want to underline, then click the Underline button (U) in the formatting toolbar.",
    tip: "Avoid underlining text that isn't a link — it causes confusion. Use bold for emphasis instead.",
  },
  {
    id: "lists",
    icon: "≡",
    label: "Bullet & Numbered Lists",
    badge: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
    shortcut: null,
    desc: "Lists help organise benefits, features, or action items into scannable, easy-to-read chunks.",
    how: "Select the text you want to format as a list, then click the Bulleted List or Numbered List button in the formatting toolbar.",
    tip: "For cold emails, keep lists to 3–5 items maximum. Long lists feel like proposals, not conversations.",
  },
  {
    id: "font",
    icon: "Aa",
    label: "Font Style & Size",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    shortcut: null,
    desc: "Customise the font family and font size of your email text to match your brand or improve readability.",
    how: "Select the text you want to change, then choose your desired font from the font dropdown in the toolbar. To change size, use the font size dropdown.",
    tip: "Stick to standard fonts (Arial, Georgia, Times New Roman) for maximum email client compatibility. Exotic fonts may not render on the recipient's device.",
  },
  {
    id: "alignment",
    icon: "⇔",
    label: "Text Alignment & Indent",
    badge: "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-400",
    shortcut: null,
    desc: "Control the alignment and indentation of your text — left, center, right, or justified — to structure your email layout.",
    how: "Select the text you want to align, then click the Align button in the formatting toolbar and choose your desired alignment option.",
    tip: "Left-aligned text is best for cold emails — it feels natural and conversational. Center alignment is fine for one-line headers only.",
  },
];

const toolbarButtons = [
  { symbol: "B",  label: "Bold",          style: "font-black" },
  { symbol: "I",  label: "Italic",        style: "italic" },
  { symbol: "U",  label: "Underline",     style: "underline" },
  { symbol: "≡",  label: "Bullet List",   style: "" },
  { symbol: "1.", label: "Numbered List", style: "" },
  { symbol: "Aa", label: "Font",          style: "" },
  { symbol: "12", label: "Font Size",     style: "" },
  { symbol: "⇔",  label: "Align",         style: "" },
];

const coldEmailTips = [
  {
    icon: "✂️",
    tip: "Keep formatting minimal for cold emails",
    desc: "Heavy formatting (multiple fonts, coloured text, large images) makes cold emails look like marketing blasts. Plain-text-style emails with light formatting get higher reply rates.",
  },
  {
    icon: "📱",
    tip: "Format for mobile readability",
    desc: "Most prospects read emails on mobile. Short paragraphs, clear spacing, and minimal font size variation ensure your email is easy to read on a small screen.",
  },
  {
    icon: "🔍",
    tip: "Use Send Test Email to verify rendering",
    desc: "Always send a test email to verify your formatting looks correct in a real inbox before launching. What looks good in the editor may render differently in Gmail or Outlook.",
  },
  {
    icon: "📏",
    tip: "Consistent font size throughout",
    desc: "Mixing multiple font sizes in a single email looks unprofessional. Stick to one body font size and one slightly larger size for headings if needed.",
  },
];

const tocItems = [
  { href: "#overview",           label: "Overview" },
  { href: "#toolbar",            label: "The Formatting Toolbar" },
  { href: "#formatting-options", label: "Formatting Options" },
  { href: "#bold",               label: "↳ Bold" },
  { href: "#italic",             label: "↳ Italic" },
  { href: "#underline",          label: "↳ Underline" },
  { href: "#lists",              label: "↳ Lists" },
  { href: "#font",               label: "↳ Font Style & Size" },
  { href: "#alignment",          label: "↳ Alignment & Indent" },
  { href: "#cold-email-tips",    label: "Cold Email Tips" },
  { href: "#do-dont",            label: "Do's & Don'ts" },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function EmailFormattingOptionsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaign-setup" className="hover:text-blue-500 dark:hover:text-blue-400">Campaign Setup</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Email Formatting Options</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Email Formatting Options
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to use 360airo&apos;s text formatting options — bold, italic, underline,
          lists, font styles, and alignment — to create professional and well-structured cold
          emails.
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

        {/* Overview */}
        <section className="mb-10" id="overview">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            360airo&apos;s email editor includes a rich formatting toolbar that gives you full
            control over the visual presentation of your campaign emails. From basic text emphasis
            to font customisation and list formatting — all options are accessible directly from
            the toolbar above the email body editor.
          </p>
        </section>

        {/* Toolbar visual */}
        <section className="mb-10" id="toolbar">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            The Formatting Toolbar
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            {/* Editor chrome */}
            <div className="px-4 py-2 flex items-center gap-2 bg-slate-200 dark:bg-slate-700 border-b border-slate-300 dark:border-slate-600">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 ml-2">
                360airo — Email Editor
              </span>
            </div>
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-1 px-3 py-2 bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700/60">
              {toolbarButtons.map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  title={btn.label}
                  className={`w-8 h-8 rounded flex items-center justify-center text-xs transition-colors border border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:border-slate-300 dark:hover:border-slate-600 ${btn.style}`}
                >
                  {btn.symbol}
                </button>
              ))}
            </div>
            {/* Fake email body */}
            <div className="p-4 bg-white dark:bg-slate-900 min-h-24">
              <p className="text-sm text-slate-400 dark:text-slate-600 italic">
                Start typing your email here...
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
            All formatting options are accessible from the toolbar above the email body editor
            inside the Campaign Content tab.
          </p>
        </section>

        {/* Formatting options */}
        <section className="mb-10" id="formatting-options">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Formatting Options Reference
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            A complete guide to every formatting option available in the 360airo email editor.
          </p>

          <div className="space-y-3">
            {formattingOptions.map((opt, i) => (
              <div
                key={opt.id}
                id={opt.id}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                {/* Header */}
                <div className="flex items-center gap-3 px-5 py-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-base font-bold flex-shrink-0 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                    {opt.icon}
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                      {opt.label}
                    </h3>
                    {opt.shortcut && (
                      <code className="text-xs font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                        {opt.shortcut}
                      </code>
                    )}
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${opt.badge}`}>
                      {opt.label}
                    </span>
                  </div>
                </div>
                {/* Body */}
                <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {opt.desc}
                  </p>
                  <div className="flex items-start gap-2">
                    <span className="flex-shrink-0 text-xs font-semibold text-slate-400 dark:text-slate-600 mt-0.5 w-12">
                      How:
                    </span>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {opt.how}
                    </p>
                  </div>
                  <div className="flex items-start gap-2 p-3 rounded-lg border border-blue-100 dark:border-blue-500/20 bg-blue-50 dark:bg-blue-500/10">
                    <span className="text-xs flex-shrink-0">💡</span>
                    <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
                      {opt.tip}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cold email formatting tips */}
        <section className="mb-10" id="cold-email-tips">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Formatting Tips for Cold Emails
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {coldEmailTips.map((t, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-4 px-5 py-4 ${
                    i % 2 === 0
                      ? "bg-slate-50 dark:bg-slate-800/20"
                      : "bg-white dark:bg-slate-800/40"
                  }`}
                >
                  <span className="text-xl flex-shrink-0 mt-0.5">{t.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                      {t.tip}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {t.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Formatting do/don't */}
        <section className="mb-10" id="do-dont">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Cold Email Formatting — Do&apos;s &amp; Don&apos;ts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Do */}
            <div className="rounded-xl overflow-hidden border border-green-200 dark:border-green-500/30">
              <div className="px-4 py-2 bg-green-100 dark:bg-green-500/20 border-b border-green-200 dark:border-green-500/30">
                <p className="text-xs font-bold text-green-700 dark:text-green-300">✅ Do</p>
              </div>
              <div className="p-4 space-y-2 bg-green-50/50 dark:bg-green-500/5">
                {[
                  "Bold one key phrase per email",
                  "Use bullet lists for 3–5 short points",
                  "Left-align all body text",
                  "Keep font size consistent throughout",
                  "Send a test email to verify rendering",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-green-500 text-xs flex-shrink-0 mt-0.5">✓</span>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* Don't */}
            <div className="rounded-xl overflow-hidden border border-red-200 dark:border-red-500/30">
              <div className="px-4 py-2 bg-red-100 dark:bg-red-500/20 border-b border-red-200 dark:border-red-500/30">
                <p className="text-xs font-bold text-red-600 dark:text-red-400">❌ Don&apos;t</p>
              </div>
              <div className="p-4 space-y-2 bg-red-50/50 dark:bg-red-500/5">
                {[
                  "Mix multiple font families in one email",
                  "Use coloured text (triggers spam filters)",
                  "Underline text that isn't a link",
                  "Bold entire paragraphs",
                  "Use large font sizes for body text",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-red-500 text-xs flex-shrink-0 mt-0.5">✗</span>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Prev / Next — only Send Test Email (← left) is valid; no right side */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between mb-8">
          <Link
            href="/docs/campaign-setup/send-test-email"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Send Test Email
          </Link>
          {/* Next page not yet available */}
          <span />
        </div>

        {/* Feedback */}
        <div className="flex items-center justify-between">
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

      {/* TOC Sidebar */}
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