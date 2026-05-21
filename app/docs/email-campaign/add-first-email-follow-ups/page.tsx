import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function AddFirstEmailFollowUpsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/email-campaign" className="hover:text-blue-500 dark:hover:text-blue-400">Email Campaign</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Add First Email & Follow-Ups</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Add First Email & Follow-Ups
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to add your first email and set up follow-up sequences in 360airo campaigns. Step-by-step guide for email automation.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Updated March 2026
        </div>
        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Add First Email */}
        <section className="mb-10" id="first-email">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Add Your First Email
          </h2>
          <div className="space-y-4">
            {[
              { step: "01", icon: "🎯", title: "Choose Campaign Type",      desc: "Choose the type of campaign you want to create, then select 'Create campaign manually'." },
              { step: "02", icon: "📋", title: "Navigate to Content Step",  desc: "You'll be taken to a 5-step campaign setup. The first step is the Content step, where you can write your opening email." },
              { step: "03", icon: "✨", title: "Personalize Your Email",    desc: "Make your email more personal by adding merge tags (like the recipient's name or company), emojis, or personalized images. This helps improve open and reply rates." },
              { step: "04", icon: "💾", title: "Save the Step",             desc: "Once you're done, click 'Save Step' to save your first email." },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-6 rounded-xl transition-all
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
                  <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">{s.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Add Follow-Ups */}
        <section className="mb-10" id="follow-ups">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Add Follow-Ups
          </h2>
          <div className="space-y-4">
            {[
              { step: "01", icon: "➕", title: "Click 'Add New Step'",        desc: "After you've added your first email, click on 'Add new step' to create a follow-up email." },
              { step: "02", icon: "⏱️", title: "Set Days to Wait",            desc: "In the 'Days to wait from the previous task' section, enter how many days you want to wait before this follow-up is sent. Then click Next." },
              { step: "03", icon: "🔄", title: "Add Multiple Follow-Ups",    desc: "You can add multiple follow-ups, each with its own content and timing. This helps keep your message at the top of your recipient's inbox." },
              { step: "04", icon: "💾", title: "Save Each Step",              desc: "Once you're done with each follow-up, click 'Save Step'." },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-6 rounded-xl transition-all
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
                  <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">{s.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Important Note */}
        <section className="mb-10" id="note">
          <div className="p-5 rounded-xl
            border border-blue-300 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              📘 <strong>Important Note:</strong> If a prospect responds to your 360airo campaign, further follow-ups scheduled for that particular prospect in that campaign will be <strong>automatically stopped</strong>.
            </p>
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
          <Link href="/docs/email-campaign/create-share-email-templates"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Create & Share Email Templates
          </Link>
          <Link href="/docs/email-campaign/integrate-sender-email"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Integrate Sender Email <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      {/* TOC */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto
        border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-widest mb-4
          text-slate-400 dark:text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {[
            { href: "#first-email", label: "Add Your First Email" },
            { href: "#follow-ups",  label: "Add Follow-Ups" },
            { href: "#note",        label: "Important Note" },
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