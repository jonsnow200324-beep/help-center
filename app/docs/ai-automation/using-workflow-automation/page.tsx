import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type WorkflowStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  path?: string[];
  note?: string;
  noteType?: "info" | "warning" | "success";
};

type Concept = { icon: string; label: string; desc: string; badge: string; border: string; bg: string };
type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const concepts: Concept[] = [
  {
    icon: "⚡",
    label: "Trigger",
    desc: "An event that happens inside 360airo — such as a prospect opening an email, clicking a link, or replying to a campaign — that starts the workflow.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
  },
  {
    icon: "🎬",
    label: "Action",
    desc: "What 360airo does automatically when the trigger fires — such as adding the prospect to a new campaign, changing their status, or assigning them to a team member.",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    border: "border-purple-200 dark:border-purple-500/30",
    bg: "bg-purple-50 dark:bg-purple-500/10",
  },
];

const workflowSteps: WorkflowStep[] = [
  {
    num: 1,
    icon: "🗂️",
    title: "Go to Workflow Automation and create a new workflow",
    desc: "In your 360airo account, navigate to Settings → Workflow Automation. Click Create New Workflow to begin.",
    path: ["Settings", "Workflow Automation", "Create New Workflow"],
  },
  {
    num: 2,
    icon: "✏️",
    title: "Name your workflow",
    desc: "Add a descriptive name for the workflow so you can identify it easily later — for example, 'Email Opened → Add to Campaign 2'. Then click Continue.",
    note: "Use a clear naming convention like [Trigger] → [Action] to keep your workflows easy to manage as you create more.",
    noteType: "info",
  },
  {
    num: 3,
    icon: "🔽",
    title: "Select 360airo from the app dropdown",
    desc: "On the trigger setup screen, select 360airo from the application dropdown menu. This tells the workflow to listen for events that happen within your 360airo account.",
  },
  {
    num: 4,
    icon: "⚡",
    title: "Select the trigger event",
    desc: "From the trigger dropdown, select the event that should fire the workflow. For this example, select Email Opened. You can choose any event that matches your use case — email clicked, replied, bounced, and more.",
    note: "The trigger event you select here determines which prospects will be enrolled in this workflow. Choose carefully based on your campaign goal.",
    noteType: "info",
  },
  {
    num: 5,
    icon: "➕",
    title: "Add additional conditions (optional)",
    desc: "You can narrow the workflow further by adding extra conditions — for example, only trigger when the email opened is from a specific campaign, or only for prospects in a specific list. This step is optional.",
    note: "Conditions help you avoid over-triggering. Without conditions, the workflow will fire for every prospect who matches the base trigger event.",
    noteType: "warning",
  },
  {
    num: 6,
    icon: "🎬",
    title: "Click Add Action and select 360airo",
    desc: "Click the Add Action button to define what should happen when the trigger fires. Select 360airo again from the application dropdown to perform an action within your account.",
    path: ["Add Action", "Select 360airo"],
  },
  {
    num: 7,
    icon: "📧",
    title: "Select the action",
    desc: "From the action dropdown, select Add Prospect to a Campaign. The available actions will vary depending on your use case — other options may include changing prospect status, adding a tag, or notifying a team member.",
    note: "Actions can be chained — you can add multiple actions to a single trigger by clicking Add Action again after completing this step.",
    noteType: "info",
  },
  {
    num: 8,
    icon: "🎯",
    title: "Choose the target campaign",
    desc: "Select the campaign you want the qualifying prospects to be added to. In this example, prospects who opened an email from Campaign 1 will be automatically added to Campaign 2.",
  },
  {
    num: 9,
    icon: "🔒",
    title: "Set deduplication — ignore already active prospects",
    desc: "Enable this option to prevent prospects who are already active in another campaign from being added again. This keeps your campaign lists clean and avoids sending duplicate sequences to the same prospect.",
    note: "This setting is recommended for most workflows. Disabling it may result in prospects receiving overlapping campaign sequences.",
    noteType: "warning",
  },
  {
    num: 10,
    icon: "✅",
    title: "Save or Save and Start the workflow",
    desc: "Click Save to save the workflow without activating it yet — useful if you want to review it first. Click Save and Start to save and immediately activate the workflow so it begins firing on new trigger events.",
    note: "Workflows only apply to events that happen after the workflow is started. Existing prospects who already triggered the event before activation will not be affected.",
    noteType: "info",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "AI Response Agent",          href: "/docs/automation/ai-agents/ai-response" },
  { label: "Prospect Category",          href: "/docs/prospects/categories" },
  { label: "AI Automation Agents",       href: "/docs/automation/ai-agents" },
  { label: "Campaigns FAQ",              href: "/docs/campaigns/faq" },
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

function PathBadges({ path }: { path: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 mt-1">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              i === arr.length - 1
                ? "bg-indigo-200 dark:bg-indigo-500/30 text-indigo-800 dark:text-indigo-200 font-bold"
                : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
            }`}
          >
            {seg}
          </code>
          {i < arr.length - 1 && (
            <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
          )}
        </span>
      ))}
    </div>
  );
}

// ─── Page component ────────────────────────────────────────────────────────────

export default function WorkflowAutomationPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/automation" className="hover:text-blue-500 dark:hover:text-blue-400">Automation</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Workflow Automation</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-200
            dark:from-indigo-900/40 dark:to-purple-800/40 text-2xl">
            ⚙️
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Using Workflow Automation
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Learn how to use Workflow Automation inside 360airo to automatically trigger actions
          based on prospect behaviour — saving your team hours of manual campaign management.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* How it works */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How Workflow Automation Works
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            At its core, Workflow Automation in 360airo is built around two concepts:
            <strong className="text-slate-700 dark:text-slate-300"> triggers</strong> and
            <strong className="text-slate-700 dark:text-slate-300"> actions</strong>. An event
            that occurs inside your 360airo account acts as a trigger, which then fires a
            corresponding action — automatically, without any manual intervention.
          </p>

          {/* Trigger + Action concept cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {concepts.map((c) => (
              <div
                key={c.label}
                className={`flex items-start gap-3 p-4 rounded-xl border ${c.border} ${c.bg}`}
              >
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 ${c.badge}`}>
                  {c.icon}
                </span>
                <div>
                  <p className={`text-sm font-bold mb-1 ${
                    c.badge.split(" ").filter(cl =>
                      cl.startsWith("text-") || cl.startsWith("dark:text-")
                    ).join(" ")
                  }`}>
                    {c.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {c.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Example scenario */}
          <div className="rounded-xl overflow-hidden border border-indigo-200 dark:border-indigo-500/30">
            <div className="px-5 py-3 bg-indigo-50 dark:bg-indigo-500/10
              border-b border-indigo-200 dark:border-indigo-500/30">
              <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                🎯 Example use case
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Any prospect who <strong className="text-slate-800 dark:text-slate-200">opens
                an email from Campaign 1</strong> should automatically be{" "}
                <strong className="text-slate-800 dark:text-slate-200">added to Campaign 2</strong>.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg
                  border border-blue-200 dark:border-blue-500/30
                  bg-blue-50 dark:bg-blue-500/10">
                  <span className="text-lg">⚡</span>
                  <div>
                    <p className="text-xs font-bold text-blue-700 dark:text-blue-300">Trigger</p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">Email Opened — Campaign 1</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-indigo-400 dark:text-indigo-500 flex-shrink-0" />
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg
                  border border-purple-200 dark:border-purple-500/30
                  bg-purple-50 dark:bg-purple-500/10">
                  <span className="text-lg">🎬</span>
                  <div>
                    <p className="text-xs font-bold text-purple-700 dark:text-purple-300">Action</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400">Add to Campaign 2</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10 steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Step-by-Step: Create a Workflow Automation
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these 10 steps to set up a complete workflow automation in 360airo.
          </p>

          <div className="space-y-4">
            {workflowSteps.map((step, i) => (
              <div
                key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
              >
                {/* Step header */}
                <div
                  className={`flex items-start gap-4 px-5 py-4
                    border-b border-slate-200 dark:border-slate-700/60
                    ${i % 2 === 0
                      ? "bg-slate-100 dark:bg-slate-800/60"
                      : "bg-white dark:bg-slate-800/40"}`}
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold mt-0.5
                    bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                    {step.num}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-lg">{step.icon}</span>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                        {step.title}
                      </p>
                    </div>
                    {step.path && <PathBadges path={step.path} />}
                  </div>
                </div>
                {/* Step body */}
                <div
                  className={`px-5 py-4 space-y-3
                    ${i % 2 === 0
                      ? "bg-white dark:bg-slate-800/30"
                      : "bg-slate-50 dark:bg-slate-800/20"}`}
                >
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                  {step.note && step.noteType && (
                    <NoteBlock note={step.note} noteType={step.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Navigation path summary */}
        <section className="mb-10" id="path">
          <div className="flex items-start gap-3 p-4 rounded-xl
            border border-indigo-200 dark:border-indigo-500/30
            bg-indigo-50 dark:bg-indigo-500/10">
            <span className="text-lg flex-shrink-0">🗂️</span>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-1">
                Navigation path to create a workflow
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  "Settings",
                  "Workflow Automation",
                  "Create New Workflow",
                  "Name → Continue",
                  "Set Trigger",
                  "Add Action",
                  "Save / Save & Start",
                ].map((seg, i, arr) => (
                  <span key={seg} className="flex items-center gap-1.5">
                    <code
                      className={`text-xs font-mono px-2 py-0.5 rounded ${
                        i === arr.length - 1
                          ? "bg-indigo-200 dark:bg-indigo-500/30 text-indigo-800 dark:text-indigo-200 font-bold"
                          : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {seg}
                    </code>
                    {i < arr.length - 1 && (
                      <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Learn About */}
        <section className="mb-10" id="learn">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Learn About
          </h2>
          <div className="space-y-3">
            {[
              {
                icon: "🤖",
                title: "AI Response Agent",
                desc: "Generate AI-powered replies directly in your 360airo Shared Inbox with one click",
                href: "/docs/automation/ai-agents/ai-response",
                badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
                chevron: "text-blue-400 dark:text-blue-500",
              },
              {
                icon: "🏷️",
                title: "Prospect Category",
                desc: "Organise your prospects into categories to filter, segment, and target them more effectively across campaigns",
                href: "/docs/prospects/categories",
                badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                border: "border-teal-200 dark:border-teal-500/30",
                bg: "bg-teal-50 dark:bg-teal-500/10",
                chevron: "text-teal-400 dark:text-teal-500",
              },
            ].map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className={`group flex items-center justify-between p-4 rounded-xl
                  transition-all border ${card.border} ${card.bg} hover:shadow-md`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${card.badge}`}>
                    {card.icon}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-0.5">
                      {card.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{card.desc}</p>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform
                  group-hover:translate-x-0.5 ${card.chevron}`} />
              </Link>
            ))}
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
                  hover:border-indigo-400/30 dark:hover:border-indigo-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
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
            href="/docs/automation/ai-agents/ai-response"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← AI Response Agent
          </Link>
          <Link
            href="/docs/prospects/categories"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Prospect Category <ChevronRight className="w-4 h-4" />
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
            { href: "#overview", label: "⚙️ How It Works" },
            { href: "#steps",    label: "📋 10-Step Setup Guide" },
            { href: "#path",     label: "🗂️ Navigation Path" },
            { href: "#learn",    label: "📖 Learn About" },
            { href: "#related",  label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Trigger → Action quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Core Concepts
          </p>
          <div className="space-y-2">
            {concepts.map((c) => (
              <div
                key={c.label}
                className={`flex items-center gap-2 px-2 py-2 rounded-lg border ${c.border} ${c.bg}`}
              >
                <span className="text-lg flex-shrink-0">{c.icon}</span>
                <span className={`text-xs font-bold ${
                  c.badge.split(" ").filter(cl =>
                    cl.startsWith("text-") || cl.startsWith("dark:text-")
                  ).join(" ")
                }`}>
                  {c.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step quick-nav */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Jump to Step
          </p>
          <div className="space-y-1.5">
            {workflowSteps.map((step) => (
              <a
                key={step.num}
                href="#steps"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-bold
                  bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                  {step.num}
                </span>
                <span className="flex-shrink-0">{step.icon}</span>
                <span className="line-clamp-1 leading-snug">
                  {step.title.length > 32
                    ? step.title.slice(0, 32) + "..."
                    : step.title}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Navigation path */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Navigation Path
          </p>
          <div className="space-y-1.5">
            {["Settings", "Workflow Automation", "Create New Workflow", "Save / Save & Start"].map((seg, i, arr) => (
              <div key={seg} className="flex items-center gap-1.5">
                {i > 0 && (
                  <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                )}
                <code
                  className={`text-xs font-mono px-2 py-0.5 rounded ${
                    i === arr.length - 1
                      ? "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 font-bold"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {seg}
                </code>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}