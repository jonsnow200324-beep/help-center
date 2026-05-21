import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const syntaxElements = [
  {
    icon: "{ }",
    label: "Curly Braces — Spin Tags",
    desc: "The opening and closing spin tags define the start and end of a Spintax block. Everything inside the tags represents the set of alternatives 360airo can choose from when generating a unique email variation.",
    code: `{%spin%} ... {%endspin%}`,
    color: "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10",
    textColor: "text-blue-700 dark:text-blue-300",
    codeColor: "bg-blue-100 dark:bg-blue-500/20 text-blue-800 dark:text-blue-200",
  },
  {
    icon: "|",
    label: "Vertical Bar — Alternative Separator",
    desc: "The vertical bar (pipe) separates each alternative phrase or word inside a Spintax block. 360airo randomly selects one option per block for each email sent — producing a unique variation for every prospect.",
    code: `{%spin%}Hello|Hi|Dear{%endspin%}`,
    color: "border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10",
    textColor: "text-green-700 dark:text-green-300",
    codeColor: "bg-green-100 dark:bg-green-500/20 text-green-800 dark:text-green-200",
  },
];

const examples = [
  {
    icon: "👋",
    label: "Greeting with Personalisation",
    code: `{%spin%}Hello|Hi|Dear{%endspin%}`,
    explanation: "This Spintax generates a dynamic salutation for each email. Alternatives include \"Hello\", \"Hi\", or \"Dear\". Combine it with a personalisation variable like {{First_Name}} for a fully personalised greeting — and if the first name is unavailable, a fallback like \"there\" can be used so the email still reads naturally.",
    color: "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10",
    labelColor: "text-blue-700 dark:text-blue-300",
    codeColor: "bg-blue-100 dark:bg-blue-500/20 text-blue-800 dark:text-blue-200",
  },
  {
    icon: "💡",
    label: "Value Proposition",
    code: `We have an exciting opportunity for you! {%spin%}Check it out|Take a look|Explore{%endspin%}`,
    explanation: "This Spintax creates variations for the call-to-action phrase used to invite the recipient to learn more. Each prospect sees a different phrasing — \"Check it out\", \"Take a look\", or \"Explore\" — keeping the email feeling fresh rather than templated.",
    color: "border-purple-200 dark:border-purple-500/30 bg-purple-50 dark:bg-purple-500/10",
    labelColor: "text-purple-700 dark:text-purple-300",
    codeColor: "bg-purple-100 dark:bg-purple-500/20 text-purple-800 dark:text-purple-200",
  },
  {
    icon: "📈",
    label: "Customised Benefits",
    code: `Our solution can help you {%spin%}increase revenue|boost productivity|streamline operations{%endspin%}.`,
    explanation: "This Spintax provides different outcomes or benefits of using your product. Each time it is spun, one alternative benefit is randomly selected — letting you address different pain points across your prospect list without writing separate campaigns.",
    color: "border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10",
    labelColor: "text-green-700 dark:text-green-300",
    codeColor: "bg-green-100 dark:bg-green-500/20 text-green-800 dark:text-green-200",
  },
  {
    icon: "🗣️",
    label: "Request for Feedback or Input",
    code: `We would love to hear your {%spin%}thoughts|feedback|opinions{%endspin%} on this.`,
    explanation: "This Spintax adds a personalised touch by inviting the recipient to share their input, using naturally varied alternatives for the same concept. It avoids the robotic feeling of a repeated phrase while keeping the intent consistent.",
    color: "border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10",
    labelColor: "text-amber-700 dark:text-amber-300",
    codeColor: "bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-200",
  },
  {
    icon: "🤝",
    label: "Closing Statement",
    code: `Thank you for your time. {%spin%}Looking forward to connecting|Hope to hear from you soon|Excited to discuss further{%endspin%}.`,
    explanation: "This Spintax provides alternative closing lines to express gratitude and anticipation. Each prospect receives a slightly different sign-off — preventing your emails from feeling copy-pasted when prospects compare notes.",
    color: "border-teal-200 dark:border-teal-500/30 bg-teal-50 dark:bg-teal-500/10",
    labelColor: "text-teal-700 dark:text-teal-300",
    codeColor: "bg-teal-100 dark:bg-teal-500/20 text-teal-800 dark:text-teal-200",
  },
];



// ─── Component ───────────────────────────────────────────────────────────────

export default function SpintaxFormatPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Spintax Format</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200
            dark:from-slate-800 dark:to-slate-700 text-2xl">
            🧩
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Spintax Format
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn the correct Spintax syntax in 360airo to create multiple email variations using spin tags and vertical bar separators — producing unique, personalised content for every prospect you contact.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is Spintax Format */}
        <section className="mb-10" id="what-is-spintax-format">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Understanding the Spintax Format
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            The Spintax format is a syntax used to represent alternative word choices or phrases within an email template. It allows 360airo to generate multiple variations of a sentence or paragraph — providing unique content for each prospect without requiring you to write separate emails.
          </p>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            The format consists of two core elements: <strong>spin tags</strong> that open and close a block of alternatives, and <strong>vertical bars</strong> that separate each option within a block.
          </p>
        </section>

        {/* Full format reference */}
        <section className="mb-10" id="full-format">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Full Format Reference
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Complete Spintax Syntax
              </p>
            </div>
            <div className="px-5 py-6 bg-white dark:bg-slate-900 space-y-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Structure:</p>
                <code className="block text-sm font-mono px-4 py-3 rounded-lg
                  bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 leading-relaxed">
                  {`{%spin%}Option1|Option2|Option3{%endspin%}`}
                </code>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">With personalisation variable:</p>
                <code className="block text-sm font-mono px-4 py-3 rounded-lg
                  bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 leading-relaxed">
                  {`{%spin%}Hello|Hi|Dear{%endspin%} {{First_Name}},`}
                </code>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Multiple blocks in one sentence:</p>
                <code className="block text-sm font-mono px-4 py-3 rounded-lg
                  bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 leading-relaxed">
                  {`{%spin%}Hi|Hello{%endspin%} {{First_Name}}, {%spin%}I noticed|We saw{%endspin%} that you work at {{Company}}.`}
                </code>
              </div>
            </div>
          </div>
        </section>

        {/* Two syntax elements */}
        <section className="mb-10" id="syntax-elements">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            The Two Core Syntax Elements
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {syntaxElements.map((el) => (
              <div key={el.label}
                className={`rounded-xl border overflow-hidden ${el.color}`}>
                <div className="flex items-center gap-3 px-5 py-3
                  border-b border-current/10">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center
                    font-mono font-bold text-base flex-shrink-0
                    bg-white/60 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300">
                    {el.icon}
                  </div>
                  <p className={`text-xs font-bold ${el.textColor}`}>{el.label}</p>
                </div>
                <div className="px-5 py-4 space-y-3">
                  <p className={`text-xs leading-relaxed ${el.textColor} opacity-90`}>{el.desc}</p>
                  <code className={`block text-xs font-mono px-3 py-2 rounded-lg ${el.codeColor}`}>
                    {el.code}
                  </code>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Examples */}
        <section className="mb-10" id="examples">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Spintax Format Examples
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
            Here are five practical examples of Spintax in 360airo cold email campaigns, covering every major part of an email.
          </p>
          <div className="space-y-4">
            {examples.map((ex, index) => (
              <div key={ex.label} className={`rounded-xl border overflow-hidden ${ex.color}`}>
                {/* Header */}
                <div className="flex items-center gap-3 px-5 py-3 border-b border-current/10">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                    bg-white/60 dark:bg-slate-800/60">
                    {ex.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">
                      0{index + 1}
                    </span>
                    <p className={`text-xs font-bold ${ex.labelColor}`}>{ex.label}</p>
                  </div>
                </div>
                {/* Body */}
                <div className="px-5 py-4 space-y-3">
                  <code className={`block text-xs font-mono leading-relaxed px-4 py-3 rounded-lg ${ex.codeColor}`}>
                    {ex.code}
                  </code>
                  <p className={`text-xs leading-relaxed ${ex.labelColor} opacity-90`}>{ex.explanation}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick rules */}
        <section className="mb-10" id="quick-rules">
          <div className="p-5 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <h3 className="font-semibold text-sm mb-3 text-slate-900 dark:text-white">
              🧩 Spintax Format — Quick Rules
            </h3>
            <div className="space-y-1.5">
              {[
                "Always open with {%spin%} and close with {%endspin%} — missing either tag will cause a syntax error.",
                "Separate each alternative with a single vertical bar | — no spaces around the pipe unless you want spaces in the output.",
                "Use 2–5 alternatives per block for the best balance of variety and quality.",
                "You can place multiple Spintax blocks anywhere in the same sentence or paragraph.",
                "Spintax blocks are fully compatible with 360airo personalisation variables like {{First_Name}} and {{Company}}.",
                "Always preview your email in 360airo before launching to verify all variations read correctly.",
              ].map((rule, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-1 text-slate-400 dark:text-slate-600 font-bold text-xs">✓</span>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{rule}</p>
                </div>
              ))}
            </div>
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
            { href: "#what-is-spintax-format", label: "What is the Spintax Format?" },
            { href: "#full-format",            label: "Full Format Reference" },
            { href: "#syntax-elements",        label: "Two Core Syntax Elements" },
            { href: "#examples",               label: "5 Format Examples" },
            { href: "#quick-rules",            label: "🧩 Quick Rules" },
       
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