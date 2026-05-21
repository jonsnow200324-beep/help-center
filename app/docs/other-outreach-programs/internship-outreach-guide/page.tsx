import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ProgramBenefit = {
  icon: string;
  label: string;
  desc: string;
  border: string;
  bg: string;
  style: string;
};

type OutreachStep = {
  step: number;
  icon: string;
  label: string;
  desc: string;
  bullets?: string[];
  note?: string;
  noteType?: "info" | "warning" | "success";
  border: string;
  bg: string;
  headerBg: string;
  style: string;
};

type BestPractice = { icon: string; label: string };
type ManagementTip = { icon: string; label: string; desc: string };
type RelatedLink   = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const programBenefits: ProgramBenefit[] = [
  {
    icon: "🎯",
    label: "Personalised Outreach",
    desc: "Use 360airo's merge tags to customise every message for each recruiter or employer — personalised outreach consistently outperforms generic applications.",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "📋",
    label: "Free Email Templates",
    desc: "360airo provides free, pre-built email templates specifically designed for student job and internship outreach — ready to customise and launch immediately.",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
  {
    icon: "🌐",
    label: "Multichannel Outreach",
    desc: "Reach potential employers via email and LinkedIn simultaneously — increasing the likelihood your message is seen and responded to by hiring managers.",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
  },
  {
    icon: "📬",
    label: "Advanced Deliverability",
    desc: "360airo's built-in deliverability features ensure your outreach emails reach recruiters' inboxes — not their spam folders.",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
  },
  {
    icon: "⚙️",
    label: "Outreach Automation",
    desc: "Automate follow-up sequences, schedule reminders, and track responses — saving time and keeping your job search moving without manual effort.",
    border: "border-pink-200 dark:border-pink-500/30",
    bg: "bg-pink-50 dark:bg-pink-500/10",
    style: "text-pink-700 dark:text-pink-300",
  },
  {
    icon: "📊",
    label: "Real-Time Analytics",
    desc: "Track open rates, reply rates, and campaign performance in real time — use this data to refine your approach and improve response rates.",
    border: "border-cyan-200 dark:border-cyan-500/30",
    bg: "bg-cyan-50 dark:bg-cyan-500/10",
    style: "text-cyan-700 dark:text-cyan-300",
  },
];

const outreachSteps: OutreachStep[] = [
  {
    step: 1,
    icon: "🎯",
    label: "Determine Your Goals",
    desc: "Before starting your job outreach, clearly define what you are looking for. Knowing your goals before building any campaign ensures every email you send is targeted and relevant.",
    bullets: [
      "Decide on the type of role you are interested in — full-time, internship, part-time, or contract",
      "Identify the specific companies, industries, and locations you want to target",
      "List the key skills, experiences, and projects you want to highlight in your outreach",
    ],
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    step: 2,
    icon: "📋",
    label: "Build Your Prospect List",
    desc: "Create a structured list of companies, hiring managers, and recruiters you want to contact. Quality and relevance matter far more than list size for student outreach.",
    bullets: [
      "Source contacts from job postings, company career pages, LinkedIn, and industry directories",
      "Focus on hiring managers, team leads, and recruiters directly relevant to your target role",
      "Use 360airo's prospecting tools to find and verify recruiter contacts in your target industries",
    ],
    note: "Verify all email addresses using 360airo's built-in email validation before launching your campaign — invalid addresses damage your sender reputation and reduce deliverability for your remaining sends.",
    noteType: "warning",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    headerBg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
  {
    step: 3,
    icon: "✍️",
    label: "Create Your Outreach Messages",
    desc: "Write concise, personalised outreach messages tailored to each company and role. Generic messages that could be sent to anyone get ignored — specificity gets responses.",
    bullets: [
      "Tailor your message to the specific company, role, and team you are targeting — reference something specific about their work",
      "Keep the email under 100 words — hiring managers receive dozens of applications daily and respond better to brevity",
      "Highlight 1–2 specific skills or projects most relevant to the role and include a single, clear call to action",
    ],
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    headerBg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
  },
  {
    step: 4,
    icon: "🚀",
    label: "Use 360airo to Streamline Your Outreach",
    desc: "Set up your campaign in 360airo to send personalised, targeted messages to your prospect list and track your outreach efforts in real time.",
    bullets: [
      "Use 360airo's merge tags to automatically personalise name, company, role, and any custom fields in every email",
      "Use 360airo's free job and internship outreach email templates as a starting point — customise them for each target company",
      "Enable both email and LinkedIn outreach for maximum visibility — for LinkedIn, set the task order as: (1) View Profile → (2) Send Connection Request → (3) Send Message or InMail",
    ],
    note: "LinkedIn outreach task order matters — viewing a profile before sending a connection request mimics natural human behaviour and significantly increases acceptance rates compared to cold InMail alone.",
    noteType: "info",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
  },
  {
    step: 5,
    icon: "🔁",
    label: "Follow Up Consistently",
    desc: "Most responses to cold outreach come from follow-up emails — not the initial message. A single follow-up sent at the right time can double your reply rate.",
    bullets: [
      "If you do not receive a response within 7–10 days, send a single, brief follow-up reiterating your interest",
      "Keep follow-ups even shorter than the original — 2–3 sentences maximum, with a new angle or additional relevant detail",
      "Use 360airo's automated follow-up sequences to schedule and send follow-ups without manual tracking",
    ],
    border: "border-pink-200 dark:border-pink-500/30",
    bg: "bg-pink-50 dark:bg-pink-500/10",
    headerBg: "bg-pink-50 dark:bg-pink-500/10",
    style: "text-pink-700 dark:text-pink-300",
  },
  {
    step: 6,
    icon: "🗂️",
    label: "Stay Organised Throughout",
    desc: "A job search outreach campaign involves dozens of simultaneous conversations at different stages. Staying organised ensures no opportunity falls through the gaps.",
    bullets: [
      "Use 360airo's campaign dashboard to track which prospects have been contacted, responded, or require follow-up",
      "Keep your inbox organised with labels or folders to sort outreach replies by status — interested, not interested, follow-up required",
      "Record key details from any responses you receive — company, contact name, role, and next action — to maintain momentum",
    ],
    note: "360airo's campaign analytics show open rates, reply rates, and engagement per prospect — use this data to prioritise your most engaged contacts and focus your follow-up energy where it is most likely to convert.",
    noteType: "success",
    border: "border-cyan-200 dark:border-cyan-500/30",
    bg: "bg-cyan-50 dark:bg-cyan-500/10",
    headerBg: "bg-cyan-50 dark:bg-cyan-500/10",
    style: "text-cyan-700 dark:text-cyan-300",
  },
];

const bestPractices: BestPractice[] = [
  { icon: "✂️", label: "Keep your email short and to the point — under 100 words for cold outreach" },
  { icon: "🏷️", label: "Personalise every message with merge tags, the company name, and specific role details" },
  { icon: "📝", label: "Use a clear, concise subject line — 4–5 words, relevant, and no spam-trigger language" },
  { icon: "🌟", label: "Highlight 1–2 specific skills or projects most relevant to the role you are targeting" },
  { icon: "🎯", label: "Include one single, clear call to action — reply, schedule a call, or review your portfolio" },
  { icon: "🔍", label: "Proofread every message carefully before sending — typos significantly reduce credibility" },
];

const managementTips: ManagementTip[] = [
  {
    icon: "🧪",
    label: "Test and refine your approach",
    desc: "If your open or reply rates are lower than expected, experiment with different subject lines, email templates, and outreach angles to identify what resonates best with your target audience.",
  },
  {
    icon: "⚙️",
    label: "Use 360airo automation tools",
    desc: "360airo allows you to automate follow-up sequences, schedule reminders, and track analytics — freeing you to focus on customising messages and preparing for interviews rather than manual tracking.",
  },
  {
    icon: "📊",
    label: "Measure your results regularly",
    desc: "Use 360airo's campaign analytics to monitor open rates, reply rates, and overall campaign performance. Use this data to continuously refine your messaging, timing, and targeting approach.",
  },
  {
    icon: "🗂️",
    label: "Keep your inbox organised",
    desc: "Use labels, folders, and filters in your email client to sort outreach replies by status. A well-organised inbox ensures you never miss a response that requires follow-up or action.",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Best Time to Send Emails",        href: "/docs/campaigns/best-time-to-send-emails" },
  { label: "360airo Credits",                 href: "/docs/account/360airo-credits" },
  { label: "Human-Like Sending Cheat Sheet",  href: "/docs/campaigns/human-like-sending-best-practices" },
  { label: "New Campaign Review Guide",       href: "/docs/campaigns/new-campaign-launch-review" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function NoteBlock({
  note,
  noteType,
}: {
  note: string;
  noteType: "info" | "warning" | "success";
}) {
  const styles = {
    info:    { border: "border-blue-200 dark:border-blue-500/30",   bg: "bg-blue-50 dark:bg-blue-500/10",   text: "text-blue-700 dark:text-blue-300",   icon: "💡" },
    warning: { border: "border-amber-200 dark:border-amber-500/30", bg: "bg-amber-50 dark:bg-amber-500/10", text: "text-amber-700 dark:text-amber-300", icon: "⚠️" },
    success: { border: "border-green-200 dark:border-green-500/30", bg: "bg-green-50 dark:bg-green-500/10", text: "text-green-700 dark:text-green-300", icon: "✅" },
  };
  const s = styles[noteType];
  return (
    <div className={`flex items-start gap-2 p-3 rounded-lg border ${s.border} ${s.bg}`}>
      <span className="text-sm flex-shrink-0">{s.icon}</span>
      <p className={`text-xs leading-relaxed ${s.text}`}>{note}</p>
    </div>
  );
}

// ─── Page Component ────────────────────────────────────────────────────────────

export default function InternshipOutreachGuidePage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-500 dark:hover:text-blue-400">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Internship Outreach Guide</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-violet-100 to-pink-200
            dark:from-violet-900/40 dark:to-pink-800/40 text-2xl">
            🎓
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Internship Outreach Guide
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          360airo is a powerful outreach platform that helps students in their
          final year — or recent graduates — streamline their job and
          internship search. With 360airo, you can send personalised, targeted
          messages to potential employers, track your outreach in real time,
          and stand out from other candidates reaching the same hiring managers.
        </p>

        <div className="flex items-center gap-4 mb-8 flex-wrap">
          <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Updated April 2026
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10
            text-violet-700 dark:text-violet-300 text-xs font-bold">
            🎓 Student program · 6-step campaign guide · 6 best practices · 4 management tips
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Introduction */}
        <section className="mb-10" id="introduction">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Is the 360airo Student Outreach Program?
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            The 360airo Student Outreach Program provides final-year students
            and recent graduates with free access to 360airo's full outreach
            platform — reducing the cost barrier to professional job search
            tools and giving students the same outreach capabilities used by
            sales professionals and recruiters. The program is designed to
            help you build confidence in your job search, increase visibility
            with potential employers, and secure the internship or role that
            starts your career.
          </p>

          <NoteBlock
            noteType="info"
            note="The 360airo Student Outreach Program is available to post-graduation students and final-year students actively seeking job or internship opportunities. Free access remains active for as long as your university email address is valid. 360airo reserves the right to modify or withdraw the program at any time."
          />
        </section>

        {/* Who qualifies */}
        <section className="mb-10" id="who-qualifies">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Who Qualifies?
          </h2>

          <div className="rounded-xl overflow-hidden border
            border-violet-200 dark:border-violet-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-violet-200 dark:border-violet-500/30
              bg-violet-50 dark:bg-violet-500/10">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300">
                🎓
              </span>
              <p className="text-sm font-bold text-violet-700 dark:text-violet-300">
                Eligibility criteria for the 360airo Student Outreach Program
              </p>
            </div>
            <div className="divide-y divide-violet-100 dark:divide-violet-500/20">
              {[
                { icon: "🎓", label: "Final-year students",      desc: "Currently enrolled students in their final year of an undergraduate, postgraduate, or professional degree programme.", bg: "bg-white dark:bg-slate-800/30" },
                { icon: "👨‍💼", label: "Recent graduates",         desc: "Post-graduation students actively seeking their first job or internship opportunity after completing their degree.", bg: "bg-violet-50/50 dark:bg-violet-500/5" },
                { icon: "📧", label: "University email required", desc: "Students must sign up using a valid university or college domain email address to enrol in the free program.", bg: "bg-white dark:bg-slate-800/30" },
                { icon: "🆓", label: "Free 14-day trial first",   desc: "Students begin with 360airo's standard 14-day free trial, then contact the 360airo support team to check university eligibility for the full free program.", bg: "bg-violet-50/50 dark:bg-violet-500/5" },
              ].map((item) => (
                <div key={item.label}
                  className={`flex items-start gap-4 px-5 py-3 ${item.bg}`}>
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center
                    text-base flex-shrink-0 mt-0.5
                    bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <NoteBlock
              noteType="warning"
              note="To enrol: (1) Sign up for the 360airo 14-day free trial using your university email address. (2) After the trial ends, contact the 360airo support team to verify your university's eligibility for the free Student Outreach Program. Free access remains active while your college email address is valid."
            />
          </div>
        </section>

        {/* Program benefits */}
        <section className="mb-10" id="benefits">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Does 360airo Provide for Students?
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo gives students access to the same professional outreach
            tools used by sales teams and recruiters — completely free during
            your job search.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {programBenefits.map((benefit) => (
              <div key={benefit.label}
                className={`flex items-start gap-3 p-4 rounded-xl border
                  ${benefit.border} ${benefit.bg}`}>
                <span className="text-xl flex-shrink-0">{benefit.icon}</span>
                <div>
                  <p className={`text-xs font-bold mb-0.5 ${benefit.style}`}>
                    {benefit.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {benefit.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6-step campaign guide */}
        <section className="mb-10" id="campaign-guide">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Step-by-Step Guide to Running a Job Outreach Campaign
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these six steps to set up and run an effective job or
            internship outreach campaign using 360airo.
          </p>

          <div className="space-y-4">
            {outreachSteps.map((step) => (
              <div key={step.step} id={`step-${step.step}`}
                className={`rounded-xl overflow-hidden border ${step.border}`}>
                {/* Step header */}
                <div className={`flex items-center gap-3 px-5 py-4
                  border-b ${step.border} ${step.headerBg}`}>
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center
                    text-xl flex-shrink-0 ${step.bg}`}>
                    {step.icon}
                  </span>
                  <p className={`flex-1 text-sm font-bold ${step.style}`}>
                    Step {step.step} — {step.label}
                  </p>
                  <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center
                    justify-center text-xs font-mono font-bold
                    bg-white dark:bg-slate-800/60 text-slate-500 dark:text-slate-400
                    border border-slate-200 dark:border-slate-700">
                    {step.step}
                  </span>
                </div>
                {/* Step body */}
                <div className="px-5 py-4 bg-white dark:bg-slate-800/30 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                  {step.bullets && (
                    <div className="space-y-1">
                      {step.bullets.map((b) => (
                        <div key={b} className="flex items-start gap-2">
                          <span className={`flex-shrink-0 text-xs mt-0.5 font-bold ${step.style}`}>→</span>
                          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{b}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  {step.note && step.noteType && (
                    <NoteBlock note={step.note} noteType={step.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Best practices */}
        <section className="mb-10" id="best-practices">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Best Practices for Crafting Effective Outreach Emails
          </h2>

          <div className="rounded-xl overflow-hidden border
            border-emerald-200 dark:border-emerald-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-emerald-200 dark:border-emerald-500/30
              bg-emerald-50 dark:bg-emerald-500/10">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                ✍️
              </span>
              <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                Apply every practice below to every outreach email you send
              </p>
            </div>
            <div className="divide-y divide-emerald-100 dark:divide-emerald-500/20">
              {bestPractices.map((item, i) => (
                <div key={item.label}
                  className={`flex items-center gap-4 px-5 py-3
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-emerald-50/50 dark:bg-emerald-500/5"}`}>
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center
                    text-base flex-shrink-0
                    bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                    {item.icon}
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 flex-1">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Campaign management tips */}
        <section className="mb-10" id="management-tips">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Tips for Managing Your Job Outreach Campaign
          </h2>

          <div className="space-y-3">
            {managementTips.map((tip, i) => (
              <div key={tip.label}
                className={`flex items-start gap-4 p-4 rounded-xl border
                  border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                <span className="w-9 h-9 rounded-xl flex items-center justify-center
                  text-xl flex-shrink-0
                  bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                  {tip.icon}
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                    {tip.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {tip.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Support CTA */}
        <section className="mb-10" id="enrol">
          <div className="flex items-center gap-4 p-5 rounded-xl
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-3xl flex-shrink-0">🎓</span>
            <div className="flex-1">
              <p className="text-sm font-bold text-violet-700 dark:text-violet-300 mb-1">
                Ready to start your job search with 360airo?
              </p>
              <p className="text-xs leading-relaxed text-violet-600 dark:text-violet-400 mb-3">
                Sign up for the 360airo 14-day free trial using your
                university email address. After your trial ends, contact
                the 360airo support team to check if your university is
                eligible for the free Student Outreach Program.
              </p>
              <div className="flex gap-3 flex-wrap">
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs
                    font-bold transition-all
                    bg-violet-600 dark:bg-violet-500 text-white
                    hover:bg-violet-700 dark:hover:bg-violet-600">
                  🎓 Start Free Trial
                </Link>
                <Link
                  href="mailto:support@360airo.com"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs
                    font-bold transition-all border
                    border-violet-300 dark:border-violet-500/50
                    text-violet-700 dark:text-violet-300
                    hover:bg-violet-100 dark:hover:bg-violet-500/20">
                  📧 Contact support@360airo.com
                </Link>
              </div>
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
                  hover:border-violet-400/30 dark:hover:border-violet-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-violet-600 dark:group-hover:text-violet-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-violet-600 dark:group-hover:text-violet-400" />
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
          <Link
            href="/docs/campaigns/best-time-to-send-emails"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Best Time to Send Emails
          </Link>
          <Link
            href="/docs/account/360airo-credits"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            360airo Credits <ChevronRight className="w-4 h-4" />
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
        <ul className="space-y-1.5">
          {[
            { href: "#introduction",    label: "🎓 What Is the Program" },
            { href: "#who-qualifies",   label: "✅ Who Qualifies" },
            { href: "#benefits",        label: "🌟 6 Platform Benefits" },
            { href: "#campaign-guide",  label: "🚀 6-Step Campaign Guide" },
            { href: "#best-practices",  label: "✍️ Email Best Practices" },
            { href: "#management-tips", label: "⚙️ 4 Management Tips" },
            { href: "#enrol",           label: "🎓 Enrol Now" },
            { href: "#related",         label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-violet-600 dark:hover:text-violet-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 6-step quick-nav */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            6-Step Campaign Guide
          </p>
          <div className="space-y-1.5">
            {outreachSteps.map((s) => (
              <a key={s.step} href={`#step-${s.step}`}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${s.border} ${s.bg}`}>
                <span className="text-base flex-shrink-0">{s.icon}</span>
                <span className={`text-xs font-bold line-clamp-1 flex-1 ${s.style}`}>
                  {s.label}
                </span>
                <span className="text-xs font-mono opacity-50 flex-shrink-0">{s.step}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Enrol CTA */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">🎓</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Start the 14-day free trial with your
              university email — then contact support to enrol.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">🔁</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              Most replies come from follow-ups — send
              one follow-up 7–10 days after your first email.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">🌐</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              LinkedIn task order: View Profile → Connect → Message.
              Never cold InMail without viewing first.
            </p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <Link
            href="/signup"
            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl
              text-xs font-bold transition-all w-full
              bg-violet-600 dark:bg-violet-500 text-white
              hover:bg-violet-700 dark:hover:bg-violet-600">
            🎓 Start Free Trial
          </Link>
        </div>
      </aside>
    </div>
  );
}