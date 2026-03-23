import Link from "next/link";
import { ChevronRight } from "lucide-react";

const automaticSteps = [
  { icon: "📧", title: "Auto Email", desc: "Send email automatically to the prospect." },
  { icon: "👁️", title: "Visit Profile (LinkedIn)", desc: "Automatically view the prospect's LinkedIn profile." },
  { icon: "🤝", title: "Send Invitation (LinkedIn)", desc: "Send a LinkedIn connection request automatically." },
  { icon: "💬", title: "Direct Message (LinkedIn)", desc: "Send a LinkedIn direct message automatically." },
  { icon: "📨", title: "Send InMail (LinkedIn)", desc: "Send an InMail message (for premium LinkedIn users)." },
  { icon: "🔀", title: "Move to Another Campaign", desc: "Automatically shift prospects to a different campaign." },
];

const manualSteps = [
  { icon: "✉️", title: "Email Task", desc: "Send an email manually via the task manager." },
  { icon: "📞", title: "Call", desc: "Create a call task for manual phone outreach." },
  { icon: "👁️", title: "Visit Profile (LinkedIn)", desc: "View the LinkedIn profile through task manager." },
  { icon: "🤝", title: "Send Invitation (LinkedIn)", desc: "Send a connection request by executing the task." },
  { icon: "💬", title: "Direct Message (LinkedIn)", desc: "Send a personalized message in semi-automated way via extension." },
  { icon: "📨", title: "Send InMail (LinkedIn)", desc: "Send InMail manually through the task manager." },
  { icon: "📝", title: "Manual Task", desc: "Create a custom task according to your specific needs." },
  { icon: "💚", title: "Send Message (WhatsApp)", desc: "Send a WhatsApp message as a manual outreach step." },
];

const dripConditions = [
  { num: "01", condition: "Email Opened",             yes: "Send a follow-up email or call them.",                      no: "Try reaching out via LinkedIn or call them." },
  { num: "02", condition: "Has LinkedIn URL",          yes: "Send a personalized connection request or message.",        no: "Mark the prospect to 'Move to phone outreach'." },
  { num: "03", condition: "LinkedIn Message Failed",   yes: "Try calling or WhatsApp.",                                  no: "Adjust workflow and try other channels." },
  { num: "04", condition: "Invalid Email",             yes: "Switch to LinkedIn or phone outreach.",                     no: "Continue with your email sequence." },
  { num: "05", condition: "Has Valid Phone Number",    yes: "Call them up!",                                             no: "Stick to emails or LinkedIn." },
  { num: "06", condition: "Call Not Answered",         yes: "Schedule a retry or try LinkedIn/WhatsApp.",               no: "Based on disposition, continue campaign." },
  { num: "07", condition: "Prospect Replied",          yes: "Analyze reply — hot lead? Adjust workflow accordingly.",   no: "Nudge them on LinkedIn or call." },
  { num: "08", condition: "Prospect Interested",       yes: "Add them to hot leads and follow up like a pro!",          no: "Continue nurturing sequence." },
  { num: "09", condition: "Prospect Disinterested",    yes: "Respect their choice and stop outreach.",                  no: "Schedule a clarity call if needed." },
];

const scenarios = [
  { icon: "📬", title: "Follow-Up Based on Email Opens",   desc: "Yes: Call them or schedule a follow-up task. No: Try LinkedIn outreach instead." },
  { icon: "💼", title: "Using LinkedIn for Multichannel",   desc: "Yes: Send a personalized connection request. No: Schedule a calling task." },
  { icon: "🔁", title: "Re-Engaging on Email Opens",        desc: "Yes: Follow up with a meeting link or extra resources. No: Use alternate channels." },
  { icon: "⚠️", title: "Handling Bounced Emails",           desc: "Yes: Switch to LinkedIn or calls. No: Keep the email campaign rolling." },
  { icon: "💬", title: "When Prospects Reply",              desc: "Yes: Mark as hot lead if interested. No: Nudge them on LinkedIn or call." },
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
  { icon: "🎯", title: "Personal Touch",        desc: "Make every message feel like it was written just for them." },
  { icon: "⏱️", title: "Time Saver",            desc: "Automate your steps and focus on the big wins." },
  { icon: "🎨", title: "Creative Freedom",      desc: "Design workflows that feel less robotic and more you." },
  { icon: "🔀", title: "Mix Up Channels",       desc: "Email, LinkedIn, phone calls — find what works best." },
  { icon: "⚡", title: "Triggered Follow-Ups",  desc: "Personalized follow-ups based on actions like email clicks and replies." },
];

export default function MultichannelDripCampaignsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/multichannel" className="hover:text-blue-400">Multichannel Drip</Link>
          <span>/</span>
          <span className="text-slate-300">Multichannel Drip Campaigns</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold text-white mb-3">Multichannel Drip Campaigns</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-2">
          Learn how to create multichannel drip campaigns in 360airo. Automate email, LinkedIn, and call workflows based on prospect actions.
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated March 2026
        </div>

        <hr className="border-slate-700 mb-10" />

        {/* What are Drip Campaigns */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold text-white mb-4">What are Drip Campaigns?</h2>
          <p className="text-slate-300 leading-relaxed text-base mb-4">
            Multichannel Drips in 360airo are advanced sales engagement workflows that enable seamless transitions between communication channels — such as email, LinkedIn, and calls — based on prospect actions or data availability.
          </p>
          <p className="text-slate-300 leading-relaxed text-base mb-4">
            A drip campaign is a way to send messages to people step by step, based on what they do. For example, if someone opens your email, you can send them another email or assign a task like connecting on LinkedIn. If they don&apos;t respond, you can try something else — like a reminder on WhatsApp or a phone call.
          </p>
          <div className="p-4 rounded-xl border border-blue-500/30 bg-blue-600/10">
            <p className="text-blue-200 text-sm leading-relaxed">
              💡 It&apos;s all about following up in a planned way, depending on prospects&apos; actions, to keep them interested and engaged.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="mb-10" id="how-it-works">
          <h2 className="text-xl font-semibold text-white mb-5">How It Works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl border border-slate-700/60 bg-slate-800/40">
              <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center text-xl mb-3">⚡</div>
              <h3 className="text-white font-semibold text-sm mb-2">Action-Based Transitions</h3>
              <p className="text-slate-400 text-xs leading-relaxed">Prospects are automatically moved to the next channel or step based on actions they complete (e.g., opened an email, replied) or don&apos;t complete (e.g., no response after a set time).</p>
            </div>
            <div className="p-5 rounded-xl border border-slate-700/60 bg-slate-800/40">
              <div className="w-10 h-10 rounded-lg bg-purple-600/20 flex items-center justify-center text-xl mb-3">🔍</div>
              <h3 className="text-white font-semibold text-sm mb-2">Data Availability Checks</h3>
              <p className="text-slate-400 text-xs leading-relaxed">The system checks for critical contact information, such as a LinkedIn URL or phone number, to determine the next best channel for engagement.</p>
            </div>
          </div>
        </section>

        {/* Demo Video */}
        <section className="mb-10" id="demo">
          <h2 className="text-xl font-semibold text-white mb-4">See How It Works</h2>
          <div className="aspect-video rounded-xl border border-slate-700 bg-slate-800 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center mx-auto mb-3 cursor-pointer hover:bg-red-700 transition-colors">
                <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </div>
              <p className="text-slate-300 text-sm font-medium">360airo — Multichannel Drip Campaigns</p>
              <p className="text-slate-500 text-xs mt-1">Watch the quick setup tutorial</p>
            </div>
          </div>
        </section>

        {/* Step by step setup */}
        <section className="mb-10" id="setup">
          <h2 className="text-xl font-semibold text-white mb-6">Step-by-Step Setup Guide</h2>
          <div className="space-y-4">
            {setupSteps.map((s) => (
              <div key={s.step} className="flex items-start gap-5 p-6 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-xl">{s.icon}</div>
                  <span className="text-xs text-slate-600 font-mono font-bold">{s.step}</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-2">{s.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Automatic Steps */}
        <section className="mb-10" id="automatic-steps">
          <h2 className="text-xl font-semibold text-white mb-2">⚡ Automatic Steps</h2>
          <p className="text-slate-400 text-sm mb-5">These steps execute automatically without any manual intervention.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {automaticSteps.map((step) => (
              <div key={step.title} className="flex items-start gap-3 p-4 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all">
                <div className="w-9 h-9 rounded-lg bg-slate-700 flex items-center justify-center text-lg flex-shrink-0">{step.icon}</div>
                <div>
                  <h3 className="text-white font-semibold text-xs mb-1">{step.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Manual Steps */}
        <section className="mb-10" id="manual-steps">
          <h2 className="text-xl font-semibold text-white mb-2">📝 Manual Tasks</h2>
          <p className="text-slate-400 text-sm mb-5">These require user action or manual intervention — a semi-automated approach.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {manualSteps.map((step) => (
              <div key={step.title} className="flex items-start gap-3 p-4 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all">
                <div className="w-9 h-9 rounded-lg bg-slate-700 flex items-center justify-center text-lg flex-shrink-0">{step.icon}</div>
                <div>
                  <h3 className="text-white font-semibold text-xs mb-1">{step.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Drip Conditions Table */}
        <section className="mb-10" id="conditions">
          <h2 className="text-xl font-semibold text-white mb-2">Drip Conditions</h2>
          <p className="text-slate-400 text-sm mb-5">
            Every condition has two paths — <strong className="text-green-400">Yes</strong> (condition is met) or <strong className="text-red-400">No</strong> (condition is not met) — to decide the next step in your workflow.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-700">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800">
                  <th className="text-left px-4 py-3 text-slate-300 font-semibold w-8">#</th>
                  <th className="text-left px-4 py-3 text-slate-300 font-semibold">Condition</th>
                  <th className="text-left px-4 py-3 text-green-400 font-semibold">✅ Yes</th>
                  <th className="text-left px-4 py-3 text-red-400 font-semibold">❌ No</th>
                </tr>
              </thead>
              <tbody>
                {dripConditions.map((row, i) => (
                  <tr key={row.condition} className={`border-b border-slate-700/50 ${i % 2 === 0 ? "bg-slate-800/20" : ""}`}>
                    <td className="px-4 py-3 text-slate-600 text-xs font-mono">{row.num}</td>
                    <td className="px-4 py-3 text-white font-medium text-xs">{row.condition}</td>
                    <td className="px-4 py-3 text-slate-300 text-xs leading-relaxed">{row.yes}</td>
                    <td className="px-4 py-3 text-slate-300 text-xs leading-relaxed">{row.no}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Real-Life Scenarios */}
        <section className="mb-10" id="scenarios">
          <h2 className="text-xl font-semibold text-white mb-5">Real-Life Scenarios</h2>
          <div className="space-y-3">
            {scenarios.map((s, i) => (
              <div key={s.title} className="flex items-start gap-4 p-5 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all">
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-xs text-slate-600 font-mono font-bold w-5">{String(i + 1).padStart(2, "0")}</span>
                  <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-xl">{s.icon}</div>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">Scenario {i + 1}: {s.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Key Benefits */}
        <section className="mb-10" id="benefits">
          <h2 className="text-xl font-semibold text-white mb-5">Key Benefits of Customization</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {benefits.map((b) => (
              <div key={b.title} className="flex items-start gap-3 p-4 rounded-xl border border-slate-700/60 bg-slate-800/40">
                <span className="text-xl flex-shrink-0">{b.icon}</span>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">{b.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Important Note */}
        <section className="mb-10" id="note">
          <div className="p-5 rounded-xl border border-amber-500/30 bg-amber-500/10">
            <p className="text-amber-200 text-sm leading-relaxed">
              📝 <strong>Note:</strong> Once a workflow is created, you can tweak the steps (i.e. edit the content of existing steps) anytime — but you <strong>cannot add new conditions mid-campaign</strong>.
            </p>
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 border-t border-slate-700 flex items-center justify-between mb-8">
          <p className="text-slate-500 text-sm">Did this page help you?</p>
          <div className="flex gap-3">
            <button className="px-4 py-1.5 rounded-lg border border-slate-600 text-slate-400 hover:border-green-500 hover:text-green-400 text-sm transition-all">👍 Yes</button>
            <button className="px-4 py-1.5 rounded-lg border border-slate-600 text-slate-400 hover:border-red-500 hover:text-red-400 text-sm transition-all">👎 No</button>
          </div>
        </div>

        {/* Prev / Next */}
        <div className="flex items-center justify-between">
          <Link href="/docs/email-campaign/insert-html-based-templates" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">
            ← Insert HTML Based Templates
          </Link>
          <Link href="/docs/adding-prospects" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">
            Adding Prospects <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>

      {/* Right TOC */}
      <aside className="hidden xl:block w-64 px-6 py-10 sticky top-14 h-screen overflow-y-auto border-l border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">On this page</p>
        <ul className="space-y-2">
          {[
            { href: "#overview",         label: "What are Drip Campaigns?" },
            { href: "#how-it-works",     label: "How It Works" },
            { href: "#demo",             label: "Demo Video" },
            { href: "#setup",            label: "Step-by-Step Setup" },
            { href: "#automatic-steps",  label: "Automatic Steps" },
            { href: "#manual-steps",     label: "Manual Tasks" },
            { href: "#conditions",       label: "Drip Conditions" },
            { href: "#scenarios",        label: "Real-Life Scenarios" },
            { href: "#benefits",         label: "Key Benefits" },
            { href: "#note",             label: "Important Note" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-xs text-slate-400 hover:text-blue-400 transition-colors block py-0.5">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
