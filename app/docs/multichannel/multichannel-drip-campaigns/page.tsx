import Link from "next/link";
import { ChevronRight } from "lucide-react";

const automaticSteps = [
  { icon: "📧", title: "Auto Email",                    desc: "Send email automatically to the prospect." },
  { icon: "👁️", title: "Visit Profile (LinkedIn)",      desc: "Automatically view the prospect's LinkedIn profile." },
  { icon: "🤝", title: "Send Invitation (LinkedIn)",    desc: "Send a LinkedIn connection request automatically." },
  { icon: "💬", title: "Direct Message (LinkedIn)",     desc: "Send a LinkedIn direct message automatically." },
  { icon: "📨", title: "Send InMail (LinkedIn)",        desc: "Send an InMail message (for premium LinkedIn users)." },
  { icon: "🔀", title: "Move to Another Campaign",      desc: "Automatically shift prospects to a different campaign." },
];

const manualSteps = [
  { icon: "✉️", title: "Email Task",                    desc: "Send an email manually via the task manager." },
  { icon: "📞", title: "Call",                          desc: "Create a call task for manual phone outreach." },
  { icon: "👁️", title: "Visit Profile (LinkedIn)",      desc: "View the LinkedIn profile through task manager." },
  { icon: "🤝", title: "Send Invitation (LinkedIn)",    desc: "Send a connection request by executing the task." },
  { icon: "💬", title: "Direct Message (LinkedIn)",     desc: "Send a personalized message in semi-automated way via extension." },
  { icon: "📨", title: "Send InMail (LinkedIn)",        desc: "Send InMail manually through the task manager." },
  { icon: "📝", title: "Manual Task",                   desc: "Create a custom task according to your specific needs." },
  { icon: "💚", title: "Send Message (WhatsApp)",       desc: "Send a WhatsApp message as a manual outreach step." },
];

const dripConditions = [
  { num: "01", condition: "Email Opened",             yes: "Send a follow-up email or call them.",                     no: "Try reaching out via LinkedIn or call them." },
  { num: "02", condition: "Has LinkedIn URL",          yes: "Send a personalized connection request or message.",       no: "Mark the prospect to 'Move to phone outreach'." },
  { num: "03", condition: "LinkedIn Message Failed",   yes: "Try calling or WhatsApp.",                                 no: "Adjust workflow and try other channels." },
  { num: "04", condition: "Invalid Email",             yes: "Switch to LinkedIn or phone outreach.",                    no: "Continue with your email sequence." },
  { num: "05", condition: "Has Valid Phone Number",    yes: "Call them up!",                                            no: "Stick to emails or LinkedIn." },
  { num: "06", condition: "Call Not Answered",         yes: "Schedule a retry or try LinkedIn/WhatsApp.",              no: "Based on disposition, continue campaign." },
  { num: "07", condition: "Prospect Replied",          yes: "Analyze reply — hot lead? Adjust workflow accordingly.",  no: "Nudge them on LinkedIn or call." },
  { num: "08", condition: "Prospect Interested",       yes: "Add them to hot leads and follow up like a pro!",         no: "Continue nurturing sequence." },
  { num: "09", condition: "Prospect Disinterested",    yes: "Respect their choice and stop outreach.",                  no: "Schedule a clarity call if needed." },
];

const scenarios = [
  { icon: "📬", title: "Follow-Up Based on Email Opens",  desc: "Yes: Call them or schedule a follow-up task. No: Try LinkedIn outreach instead." },
  { icon: "💼", title: "Using LinkedIn for Multichannel", desc: "Yes: Send a personalized connection request. No: Schedule a calling task." },
  { icon: "🔁", title: "Re-Engaging on Email Opens",      desc: "Yes: Follow up with a meeting link or extra resources. No: Use alternate channels." },
  { icon: "⚠️", title: "Handling Bounced Emails",         desc: "Yes: Switch to LinkedIn or calls. No: Keep the email campaign rolling." },
  { icon: "💬", title: "When Prospects Reply",            desc: "Yes: Mark as hot lead if interested. No: Nudge them on LinkedIn or call." },
];

const setupSteps = [
  { step: "01", icon: "🚀", title: "Create a New Campaign",       desc: "Click on the 'Create Campaign' button. Select 'Drip Campaign' and click Create." },
  { step: "02", icon: "👥", title: "Add Prospects",               desc: "On the first setup step, add prospects to your campaign via CSV upload, manual entry, or integrations. Then skip to the content section to add your first workflow." },
  { step: "03", icon: "➕", title: "Add Your First Step",         desc: "Add your first drip workflow step — choose from Automatic or Manual steps including Email, Call, LinkedIn, WhatsApp, and more." },
  { step: "04", icon: "🔀", title: "Select a Drip Condition",     desc: "Select the second stage in the workflow according to a drip condition, or set up a task for other channels as required." },
  { step: "05", icon: "🌿", title: "Design Yes / No Branches",    desc: "Every condition has two options: Yes or No. Based on this, decide what happens next. For example: if prospect opens email (Yes) → follow up with a call. If not opened (No) → try LinkedIn." },
  { step: "06", icon: "🔄", title: "Repeat for Additional Steps", desc: "Continue adding steps and conditions to further refine your campaign. Each new step can branch the workflow based on further actions or conditions." },
];

const benefits = [
  { icon: "🎯", title: "Personal Touch",       desc: "Make every message feel like it was written just for them." },
  { icon: "⏱️", title: "Time Saver",           desc: "Automate your steps and focus on the big wins." },
  { icon: "🎨", title: "Creative Freedom",     desc: "Design workflows that feel less robotic and more you." },
  { icon: "🔀", title: "Mix Up Channels",      desc: "Email, LinkedIn, phone calls — find what works best." },
  { icon: "⚡", title: "Triggered Follow-Ups", desc: "Personalized follow-ups based on actions like email clicks and replies." },
];

export default function MultichannelDripCampaignsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs/multichannel" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Multichannel Drip</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Multichannel Drip Campaigns</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
          Multichannel Drip Campaigns
        </h1>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to create multichannel drip campaigns in 360airo. Automate email, LinkedIn, and call workflows based on prospect actions.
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
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            What are Drip Campaigns?
          </h2>
          <p className="leading-relaxed text-base mb-4 text-slate-700 dark:text-slate-300">
            Multichannel Drips in 360airo are advanced sales engagement workflows that enable seamless transitions between communication channels — such as email, LinkedIn, and calls — based on prospect actions or data availability.
          </p>
          <p className="leading-relaxed text-base mb-4 text-slate-700 dark:text-slate-300">
            A drip campaign is a way to send messages to people step by step, based on what they do. For example, if someone opens your email, you can send them another email or assign a task like connecting on LinkedIn. If they don&apos;t respond, you can try something else — like a reminder on WhatsApp or a phone call.
          </p>
          <div className="p-4 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-600/10">
            <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-200">
              💡 It&apos;s all about following up in a planned way, depending on prospects&apos; actions, to keep them interested and engaged.
            </p>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-10" id="how-it-works">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            How It Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl
              border border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-3
                bg-blue-100 dark:bg-blue-600/20">⚡</div>
              <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
                Action-Based Transitions
              </h3>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Prospects are automatically moved to the next channel or step based on actions they complete (e.g., opened an email, replied) or don&apos;t complete (e.g., no response after a set time).
              </p>
            </div>
            <div className="p-5 rounded-xl
              border border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-3
                bg-purple-100 dark:bg-purple-600/20">🔍</div>
              <h3 className="font-semibold text-sm mb-2 text-slate-900 dark:text-white">
                Data Availability Checks
              </h3>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                The system checks for critical contact information, such as a LinkedIn URL or phone number, to determine the next best channel for engagement.
              </p>
            </div>
          </div>
        </section>

        {/* Setup */}
        <section className="mb-10" id="setup">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            Step-by-Step Setup Guide
          </h2>
          <div className="space-y-4">
            {setupSteps.map((s) => (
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

        {/* Automatic Steps */}
        <section className="mb-10" id="automatic-steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">⚡ Automatic Steps</h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            These steps execute automatically without any manual intervention.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {automaticSteps.map((step) => (
              <div key={step.title} className="flex items-start gap-3 p-4 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-blue-400/30 dark:hover:border-blue-500/30
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                  bg-slate-200 dark:bg-slate-700">
                  {step.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-xs mb-1 text-slate-900 dark:text-white">{step.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Manual Steps */}
        <section className="mb-10" id="manual-steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">📝 Manual Tasks</h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            These require user action or manual intervention — a semi-automated approach.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {manualSteps.map((step) => (
              <div key={step.title} className="flex items-start gap-3 p-4 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-blue-400/30 dark:hover:border-blue-500/30
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                  bg-slate-200 dark:bg-slate-700">
                  {step.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-xs mb-1 text-slate-900 dark:text-white">{step.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Drip Conditions */}
        <section className="mb-10" id="conditions">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">Drip Conditions</h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Every condition has two paths —{" "}
            <strong className="text-green-600 dark:text-green-400">Yes</strong> (condition is met) or{" "}
            <strong className="text-red-600 dark:text-red-400">No</strong> (condition is not met) — to decide the next step in your workflow.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700
                  bg-slate-100 dark:bg-slate-800">
                  <th className="text-left px-4 py-3 font-semibold w-8 text-slate-600 dark:text-slate-300">#</th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Condition</th>
                  <th className="text-left px-4 py-3 font-semibold text-green-600 dark:text-green-400">✅ Yes</th>
                  <th className="text-left px-4 py-3 font-semibold text-red-600 dark:text-red-400">❌ No</th>
                </tr>
              </thead>
              <tbody>
                {dripConditions.map((row, i) => (
                  <tr key={row.condition} className={`border-b border-slate-200 dark:border-slate-700/50
                    ${i % 2 === 0 ? "bg-slate-50 dark:bg-slate-800/20" : ""}`}>
                    <td className="px-4 py-3 text-xs font-mono text-slate-400 dark:text-slate-600">{row.num}</td>
                    <td className="px-4 py-3 text-xs font-medium text-slate-800 dark:text-white">{row.condition}</td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{row.yes}</td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{row.no}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Real-Life Scenarios */}
        <section className="mb-10" id="scenarios">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">Real-Life Scenarios</h2>
          <div className="space-y-3">
            {scenarios.map((s, i) => (
              <div key={s.title} className="flex items-start gap-4 p-5 rounded-xl transition-all
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40
                hover:border-blue-400/30 dark:hover:border-blue-500/30
                hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-xs font-mono font-bold w-5 text-slate-400 dark:text-slate-600">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl
                    bg-slate-200 dark:bg-slate-700">
                    {s.icon}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">
                    Scenario {i + 1}: {s.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-10" id="benefits">
          <h2 className="text-xl font-semibold mb-5 text-slate-900 dark:text-white">
            Key Benefits of Customization
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {benefits.map((b) => (
              <div key={b.title} className="flex items-start gap-3 p-4 rounded-xl
                border border-slate-200 dark:border-slate-700/60
                bg-slate-50 dark:bg-slate-800/40">
                <span className="text-xl flex-shrink-0">{b.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-slate-900 dark:text-white">{b.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Important Note */}
        <section className="mb-10" id="note">
          <div className="p-5 rounded-xl
            border border-amber-300 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-200">
              📝 <strong>Note:</strong> Once a workflow is created, you can tweak the steps (i.e. edit the content of existing steps) anytime — but you <strong>cannot add new conditions mid-campaign</strong>.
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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/docs/email-campaign/insert-html-based-templates"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            ← Insert HTML Based Templates
          </Link>
          <Link href="/docs/adding-prospects"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500">
            Adding Prospects <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",        label: "What are Drip Campaigns?" },
            { href: "#how-it-works",    label: "How It Works" },
            { href: "#setup",           label: "Step-by-Step Setup" },
            { href: "#automatic-steps", label: "Automatic Steps" },
            { href: "#manual-steps",    label: "Manual Tasks" },
            { href: "#conditions",      label: "Drip Conditions" },
            { href: "#scenarios",       label: "Real-Life Scenarios" },
            { href: "#benefits",        label: "Key Benefits" },
            { href: "#note",            label: "Important Note" },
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