import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const steps = [
  {
    step: "01",
    icon: "📂",
    title: "Navigate to Your Campaign",
    items: [
      "Go to the Campaigns section in your 360airo dashboard.",
      "Open the campaign you want to edit.",
      "Navigate to the Content step and click Edit on the email step you want to modify.",
    ],
  },
  {
    step: "02",
    icon: "✍️",
    title: "Add Spintax to Your Email Content",
    items: [
      "Write your email copy and insert Spintax blocks wherever you want variation.",
      "Use the format: {%spin%}Option1|Option2|Option3{%endspin%} to define alternatives.",
      "Apply Spintax to subject lines, introductions, value propositions, CTAs — the more places you use it, the more unique each email feels.",
    ],
  },
  {
    step: "03",
    icon: "👁️",
    title: "Preview Spintax Variations",
    items: [
      "Click the Preview step in the campaign editor to review possible email variations.",
      "Cycle through generated versions to ensure all variations read naturally.",
      "Check that no variation sounds robotic or out of context.",
    ],
  },
  {
    step: "04",
    icon: "🚀",
    title: "Launch Your Campaign",
    items: [
      "Save your email template with the Spintax blocks in place.",
      "Start your campaign from the campaign dashboard.",
      "360airo automatically generates a unique variation for each prospect as emails are sent.",
    ],
  },
];

const examples = [
  {
    label: "Subject Line",
    icon: "📧",
    code: `{%spin%}Hey|Hi|Hello{%endspin%} {{First_Name}}, {%spin%}I have|We have{%endspin%} an exciting opportunity for you!`,
    color: "border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10",
    labelColor: "text-blue-700 dark:text-blue-300",
    codeColor: "bg-blue-100 dark:bg-blue-500/20 text-blue-800 dark:text-blue-200",
  },
  {
    label: "Introduction",
    icon: "👋",
    code: `{%spin%}Hi|Hello{%endspin%} {{First_Name}}, {%spin%}I noticed you|We noticed{%endspin%} are interested in {{Subject}}. {%spin%}Our solution|Our product{%endspin%} can help you {{benefit}}.`,
    color: "border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10",
    labelColor: "text-green-700 dark:text-green-300",
    codeColor: "bg-green-100 dark:bg-green-500/20 text-green-800 dark:text-green-200",
  },
  {
    label: "CTA",
    icon: "📣",
    code: `{%spin%}Let's schedule a call to discuss further|Get in touch if you have any questions|Reply to this email with your availability{%endspin%}`,
    color: "border-purple-200 dark:border-purple-500/30 bg-purple-50 dark:bg-purple-500/10",
    labelColor: "text-purple-700 dark:text-purple-300",
    codeColor: "bg-purple-100 dark:bg-purple-500/20 text-purple-800 dark:text-purple-200",
  },
];

const faqs = [
  {
    q: "How does Spintax improve my cold email deliverability?",
    a: "Spintax creates unique email variations for each prospect, reducing the likelihood of your emails being flagged as spam and helping them consistently reach the inbox.",
  },
  {
    q: "Can I use Spintax in all parts of my cold email?",
    a: "Yes. Apply Spintax to subject lines, introductions, value propositions, CTAs, or any other section to produce diverse, personalised content across your campaign.",
  },
  {
    q: "How many variations should I include in a Spintax block?",
    a: "Use 2–5 variations per Spintax block to balance diversity and manageability. Ensure every option sounds natural and contextually relevant.",
  },
  {
    q: "Does Spintax work with personalisation fields like {{First_Name}}?",
    a: "Yes. Combine Spintax with any personalisation variable — for example: {%spin%}Hey|Hi{%endspin%} {{First_Name}} — for fully tailored cold emails.",
  },
  {
    q: "How do I stop Spintax emails from sounding robotic?",
    a: "Write each variation in a conversational tone, avoid repeating the same phrases across blocks, and always preview the output before launching your campaign.",
  },
  {
    q: "Can I add Spintax to an active campaign?",
    a: "Yes. Pause the campaign first, edit the email to include Spintax, save the changes, preview the output, and then resume the campaign.",
  },
  {
    q: "What happens if I enter incorrect Spintax syntax?",
    a: "Incorrect syntax may cause raw code (e.g. {%spin%}) to appear in your sent emails, or the campaign editor may refuse to save. Always preview and test before sending.",
  },
];

const bestPractices = [
  "Keep the alternatives within each Spintax block relevant and contextually appropriate to the surrounding copy.",
  "Avoid excessive repetition of specific words or phrases across blocks — it can make the email feel templated.",
  "Proofread and test all Spintax variations to ensure correct grammar, tone, and coherence.",
  "Use Spintax to complement personalisation fields, not replace them — combining both produces the most natural results.",
  "Use 2–5 options per block. More than 5 is hard to manage and rarely adds meaningful variation.",
];


// ─── Component ───────────────────────────────────────────────────────────────

export default function SpintaxPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Spintax</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200
            dark:from-slate-800 dark:to-slate-700 text-2xl">
            🔀
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Spintax
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Spintax in 360airo lets you craft multiple variations of your cold emails automatically — personalising content for each prospect, bypassing spam filters, and boosting open rates and engagement by making every email feel unique and relevant.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* What is Spintax */}
        <section className="mb-10" id="what-is-spintax">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            How to Use Spintax for Bulk Cold Emails Effectively
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
            Spintax works by letting you define multiple alternative phrases or sentences inside a single email template. When 360airo sends your campaign, it automatically picks one option from each Spintax block per prospect — producing a unique version of the email each time without any manual effort from you.
          </p>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            This prevents spam filters from detecting identical bulk emails and makes your outreach feel personal and human to each recipient.
          </p>
        </section>

        {/* Syntax reference */}
        <section className="mb-10" id="syntax">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Spintax Syntax
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Format
              </p>
            </div>
            <div className="px-5 py-5 bg-white dark:bg-slate-900 space-y-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Basic structure:</p>
                <code className="block text-sm font-mono px-4 py-3 rounded-lg
                  bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                  {`{%spin%}Option1|Option2|Option3{%endspin%}`}
                </code>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-lg
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                  <p className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 mb-1">{`{%spin%}`}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Opens the Spintax block</p>
                </div>
                <div className="p-3 rounded-lg
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                  <p className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 mb-1">Option1|Option2</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Alternatives separated by a pipe <code className="font-mono">|</code></p>
                </div>
                <div className="p-3 rounded-lg
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                  <p className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 mb-1">{`{%endspin%}`}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Closes the Spintax block</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Examples */}
        <section className="mb-10" id="examples">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Spintax Examples
          </h2>
          <div className="space-y-4">
            {examples.map((ex) => (
              <div key={ex.label}
                className={`rounded-xl border overflow-hidden ${ex.color}`}>
                <div className="flex items-center gap-2 px-5 py-3
                  border-b border-current/10">
                  <span className="text-base">{ex.icon}</span>
                  <p className={`text-xs font-bold uppercase tracking-widest ${ex.labelColor}`}>
                    {ex.label}
                  </p>
                </div>
                <div className="px-5 py-4">
                  <code className={`block text-xs font-mono leading-relaxed px-4 py-3 rounded-lg ${ex.codeColor}`}>
                    {ex.code}
                  </code>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How to use — steps */}
        <section className="mb-10" id="how-to-use">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Step-by-Step — How to Use Spintax in 360airo
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these steps to add Spintax to any campaign in your 360airo workspace.
          </p>

          {/* Nav path */}
          <div className="p-4 rounded-xl mb-5
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Navigation path:</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {["Campaigns", "Select Campaign", "Content Step", "Edit Email Step"].map((seg, i, arr) => (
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
            {steps.map((s) => (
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

        {/* Campaign editor mockup */}
        <section className="mb-10" id="editor-mockup">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Spintax in the 360airo Campaign Editor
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
                360airo — Campaigns → Content Step → Email Editor
              </span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 space-y-4">

              {/* Subject line field */}
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-widest">
                  Subject Line
                </p>
                <div className="px-3 py-2 rounded-lg
                  border border-slate-200 dark:border-slate-700
                  bg-slate-50 dark:bg-slate-800">
                  <p className="text-xs font-mono text-slate-700 dark:text-slate-300">
                    <span className="px-1 py-0.5 rounded bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                      {`{%spin%}Hey|Hi|Hello{%endspin%}`}
                    </span>
                    {" "}
                    <span className="px-1 py-0.5 rounded bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
                      {"{{First_Name}}"}
                    </span>
                    {", "}
                    <span className="px-1 py-0.5 rounded bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                      {`{%spin%}I have|We have{%endspin%}`}
                    </span>
                    {" an exciting opportunity for you!"}
                  </p>
                </div>
              </div>

              {/* Body field */}
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-widest">
                  Email Body
                </p>
                <div className="px-3 py-3 rounded-lg
                  border border-slate-200 dark:border-slate-700
                  bg-slate-50 dark:bg-slate-800 space-y-1">
                  <p className="text-xs font-mono text-slate-700 dark:text-slate-300">
                    <span className="px-1 py-0.5 rounded bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                      {`{%spin%}Hi|Hello{%endspin%}`}
                    </span>
                    {" "}
                    <span className="px-1 py-0.5 rounded bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
                      {"{{First_Name}}"}
                    </span>
                    {","}
                  </p>
                  <p className="text-xs font-mono text-slate-700 dark:text-slate-300">
                    <span className="px-1 py-0.5 rounded bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                      {`{%spin%}I noticed you|We noticed{%endspin%}`}
                    </span>
                    {" are interested in "}
                    <span className="px-1 py-0.5 rounded bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300">
                      {"{{Subject}}"}
                    </span>
                    {"."}
                  </p>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-500 mt-2">...</p>
                </div>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-4 pt-2">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-blue-100 dark:bg-blue-500/20 flex-shrink-0" />
                  <p className="text-xs text-slate-500 dark:text-slate-400">Spintax block</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-green-100 dark:bg-green-500/20 flex-shrink-0" />
                  <p className="text-xs text-slate-500 dark:text-slate-400">Personalisation variable</p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                <button className="px-4 py-2 rounded-lg text-xs font-semibold
                  border border-slate-200 dark:border-slate-700
                  bg-slate-100 dark:bg-slate-800
                  text-slate-600 dark:text-slate-300">
                  👁️ Preview Variations
                </button>
                <button className="px-4 py-2 rounded-lg text-xs font-semibold
                  bg-blue-600 text-white">
                  Save & Continue
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Entitlement */}
        <section className="mb-10" id="entitlement">
          <div className="p-5 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <h3 className="font-semibold text-sm mb-2 text-green-700 dark:text-green-200">
              ✅ Plan Availability
            </h3>
            <p className="text-sm leading-relaxed text-green-700 dark:text-green-200">
              Spintax is available on <strong>all 360airo plans</strong>, including Starter, Pro, and Enterprise. No additional setup, add-ons, or configuration is required — it works out of the box in the campaign editor.
            </p>
          </div>
        </section>

        {/* Best Practices */}
        <section className="mb-10" id="best-practices">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Spintax Best Practices
          </h2>
          <div className="rounded-xl overflow-hidden
            border border-slate-200 dark:border-slate-700/60">
            <div className="px-5 py-3
              bg-slate-100 dark:bg-slate-800/60
              border-b border-slate-200 dark:border-slate-700/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Keep your Spintax natural and effective
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {bestPractices.map((bp, i) => (
                <div key={i} className={`flex items-start gap-3 px-5 py-3
                  ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/40"}`}>
                  <span className="flex-shrink-0 mt-0.5 text-base">
                    {["🎯", "🔄", "🔍", "🤝", "✂️"][i]}
                  </span>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{bp}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-10" id="faqs">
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
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Q: {faq.q}
                  </p>
                </div>
                <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/20">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    A: {faq.a}
                  </p>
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
            { href: "#what-is-spintax",   label: "How It Works" },
            { href: "#syntax",            label: "Spintax Syntax" },
            { href: "#examples",          label: "Examples" },
            { href: "#how-to-use",        label: "Step-by-Step Guide" },
            { href: "#editor-mockup",     label: "Campaign Editor" },
            { href: "#entitlement",       label: "✅ Plan Availability" },
            { href: "#best-practices",    label: "Best Practices" },
            { href: "#faqs",              label: "FAQs" },
           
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