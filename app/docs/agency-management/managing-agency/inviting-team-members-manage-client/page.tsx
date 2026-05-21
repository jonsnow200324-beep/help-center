import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type SetupStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  path?: string[];
  noteType?: "info" | "warning" | "success";
  note?: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const setupSteps: SetupStep[] = [
  {
    num: 1,
    icon: "⚙️",
    title: "Go to Settings → Agency Settings",
    desc: "Log in to your 360airo agency account and navigate to Settings in the left sidebar. Then click on Agency Settings to open the agency management panel.",
    path: ["360airo Dashboard", "Settings", "Agency Settings"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 2,
    icon: "👥",
    title: "Go to User Management",
    desc: "Inside Agency Settings, click on User Management. Here you will see a list of all the client accounts you have added to your 360airo agency.",
    path: ["Agency Settings", "User Management"],
    noteType: "info" as const,
    note: "All client accounts you have created under your 360airo agency will be listed here — each with its own Manage option for team and access control.",
  },
  {
    num: 3,
    icon: "🛠️",
    title: "Click Manage for the Client",
    desc: "For each client listed in your agency account, you will see a Manage option. Click the Manage button for the specific client whose team you want to configure.",
    path: ["User Management", "Select Client", "Manage"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 4,
    icon: "✉️",
    title: "Invite Your Team Member or Client",
    desc: "After clicking Manage, you will see the option to invite team members or your client directly to manage that specific client's 360airo account. Click Invite to open the invitation form.",
    path: ["Client Management Panel", "Invite"],
    noteType: "info" as const,
    note: "You can invite either an internal team member from your agency — to manage the client's campaigns on your behalf — or the client themselves, so they can log in and monitor their own campaign progress.",
  },
  {
    num: 5,
    icon: "📝",
    title: "Enter Details, Assign Role, and Send Invite",
    desc: "Fill in the invitee's email address, first name, and last name. Then assign them a specific role — Owner, Admin, or Member — which determines what they can access within that client's account. Once complete, send the invitation.",
    path: ["Email Address", "First Name", "Last Name", "Assign Role", "Send Invite ✓"],
    noteType: "success" as const,
    note: "Once invited, your team member or client will receive an email to their email address. They will need to sign up to 360airo from the link in the invitation email — they must use the same email address the invitation was sent to.",
  },
];

const inviteTypes = [
  {
    icon: "🧑‍💼",
    label: "Invite a Team Member",
    desc: "Assign an internal agency team member to manage this client's campaigns — they will have access scoped specifically to this client's account based on the role you assign.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    icon: "🤝",
    label: "Invite the Client",
    desc: "Invite your client directly so they can log in to 360airo and monitor the progress of their own campaigns at any time — without contacting you for updates.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    style: "text-green-700 dark:text-green-300",
  },
];

const inviteFields = [
  {
    icon: "📧",
    label: "Email Address",
    desc: "The email address of your team member or client — they must sign up and log in to 360airo using this exact address.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
  },
  {
    icon: "👤",
    label: "First Name",
    desc: "The first name of the invitee — used to personalise their 360airo account and team display.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
  },
  {
    icon: "👤",
    label: "Last Name",
    desc: "The last name of the invitee — used alongside first name for account identification.",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
  },
  {
    icon: "🔐",
    label: "Role",
    desc: "Assign Owner, Admin, or Member — controls what the invitee can access and manage within this specific client's 360airo account.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Adding a New Client to Your Agency Account", href: "/docs/agency/adding-client" },
  { label: "Switching Between Teams",                    href: "/docs/agency/switching-teams" },
  { label: "Roles & Permissions",                        href: "/docs/team/roles-permissions" },
  { label: "Managing Agency",                            href: "/docs/agency/managing-agency" },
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
    <div className="flex flex-wrap items-center gap-1.5 mt-2">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code className={`text-xs font-mono px-2 py-0.5 rounded ${
            i === arr.length - 1
              ? "bg-green-200 dark:bg-green-500/30 text-green-800 dark:text-green-200 font-bold"
              : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
          }`}>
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

// ─── Page Component ────────────────────────────────────────────────────────────

export default function InvitingTeamMembersPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/agency" className="hover:text-blue-500 dark:hover:text-blue-400">Agency</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Inviting Team Members</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-violet-100 to-blue-200
            dark:from-violet-900/40 dark:to-blue-800/40 text-2xl">
            👥
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Inviting Team Members to Manage a Client's Campaign
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Assign team members or clients to specific client accounts in your
          360airo agency. Set roles and permissions per client — so the right
          people have the right access to manage individual cold email campaigns.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview */}
        <section className="mb-10" id="overview">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Overview
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            If you manage multiple clients in 360airo and have multiple team
            members responsible for different clients, you can assign each team
            member to their specific client accounts. You can also invite clients
            directly so they can log in and check campaign progress themselves —
            without needing to contact you.
          </p>

          {/* 2-type grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {inviteTypes.map((t) => (
              <div key={t.label}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl
                  border text-center ${t.border} ${t.bg}`}>
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 ${t.badge}`}>
                  {t.icon}
                </span>
                <p className={`text-xs font-bold ${t.style}`}>{t.label}</p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {t.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40 mb-5">
            {[
              { icon: "⚙️", label: "Agency Settings",  style: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600" },
              { icon: "👥", label: "User Management",  style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "🛠️", label: "Manage Client",    style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "✉️", label: "Invite",           style: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
              { icon: "✅", label: "Access Granted",   style: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30" },
            ].map((node, i, arr) => (
              <div key={node.label} className="flex items-center gap-2">
                <div className={`flex flex-col items-center gap-1 px-3 py-2
                  rounded-xl border ${node.style}`}>
                  <span className="text-xl">{node.icon}</span>
                  <span className="text-xs font-bold text-center leading-tight">
                    {node.label}
                  </span>
                </div>
                {i < arr.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>

          <NoteBlock
            noteType="info"
            note="Each client in your 360airo agency account is a separate isolated workspace. Team members and clients you invite to one client account cannot access other client accounts — permissions are fully scoped per client."
          />
        </section>

        {/* Setup Steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Invite a Team Member to a Client's Account
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these 5 steps to assign a team member or client to a specific
            client workspace in your 360airo agency account.
          </p>

          <div className="space-y-4">
            {setupSteps.map((step, i) => (
              <div key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">

                {/* Step header */}
                <div className={`flex items-center gap-4 px-5 py-4
                  border-b border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0 ? "bg-slate-100 dark:bg-slate-800/60" : "bg-white dark:bg-slate-800/40"}`}>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold
                    bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300">
                    {step.num}
                  </div>
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-lg flex-shrink-0">{step.icon}</span>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {step.title}
                    </p>
                  </div>
                </div>

                {/* Step body */}
                <div className={`px-5 py-4 space-y-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                  {step.path && <PathBadges path={step.path} />}
                  {step.noteType && step.note && (
                    <NoteBlock note={step.note} noteType={step.noteType} />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Completion banner */}
          <div className="mt-5 flex items-center gap-3 p-4 rounded-xl
            border border-green-200 dark:border-green-500/30
            bg-green-50 dark:bg-green-500/10">
            <span className="text-xl flex-shrink-0">🎉</span>
            <div>
              <p className="text-sm font-bold text-green-700 dark:text-green-300 mb-0.5">
                Invitation sent!
              </p>
              <p className="text-xs leading-relaxed text-green-600 dark:text-green-400">
                Your team member or client will receive an email invitation from
                360airo. They must sign up using the link in the invitation email
                — using the exact email address the invitation was sent to.
              </p>
            </div>
          </div>
        </section>

        {/* Important note */}
        <section className="mb-10" id="important">
          <div className="flex items-start gap-3 p-5 rounded-xl
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-2xl flex-shrink-0">⚠️</span>
            <div>
              <p className="text-sm font-bold text-amber-700 dark:text-amber-300 mb-1">
                Important — Sign Up via Invitation Link
              </p>
              <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
                Invitees must sign up to 360airo using the link in their invitation
                email — and must use the <strong>exact email address</strong> the
                invitation was sent to. Signing up independently with a different
                email address will not grant them access to the client account.
              </p>
            </div>
          </div>
        </section>

        {/* Invitation form fields */}
        <section className="mb-10" id="fields">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Invitation Form Fields
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">📝</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Required fields when inviting to a client account
              </p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700/40">
              {inviteFields.map((field, i) => (
                <div key={field.label}
                  className={`flex items-start gap-4 px-5 py-3
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 mt-0.5 ${field.badge}`}>
                    {field.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        {field.label}
                      </p>
                      <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold
                        bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400
                        border border-red-200 dark:border-red-500/30">
                        Required
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {field.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Roles CTA */}
          <div className="mt-3">
            <Link
              href="/docs/team/roles-permissions"
              className="group flex items-center justify-between p-4 rounded-xl
                transition-all border border-violet-200 dark:border-violet-500/30
                bg-violet-50 dark:bg-violet-500/10 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg flex items-center justify-center text-xl
                  bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300">
                  🔐
                </span>
                <div>
                  <p className="text-sm font-bold text-violet-700 dark:text-violet-300 mb-0.5">
                    Roles & Permissions
                  </p>
                  <p className="text-xs text-violet-600 dark:text-violet-400">
                    Learn more about roles and how permissions control access to
                    different aspects of a client's 360airo account
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 flex-shrink-0 transition-transform
                group-hover:translate-x-0.5 text-violet-400 dark:text-violet-500" />
            </Link>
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
            href="/docs/agency/adding-client"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Adding a New Client
          </Link>
          <Link
            href="/docs/agency/switching-teams"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Switching Between Teams <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",  label: "👥 Overview" },
            { href: "#steps",     label: "⚙️ Invite Steps (5)" },
            { href: "#important", label: "⚠️ Important Note" },
            { href: "#fields",    label: "📝 Form Fields" },
            { href: "#related",   label: "Related Articles" },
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

        {/* Invite types */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Who to Invite
          </p>
          <div className="space-y-1.5">
            {inviteTypes.map((t) => (
              <a key={t.label} href="#overview"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${t.border} ${t.bg}`}>
                <span className="text-base flex-shrink-0">{t.icon}</span>
                <span className={`text-xs font-bold ${t.style}`}>{t.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* 5 steps quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            5 Invite Steps
          </p>
          <div className="space-y-1.5">
            {setupSteps.map((step) => (
              <a key={step.num} href="#steps"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-violet-600 dark:hover:text-violet-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300">
                  {step.num}
                </span>
                <span className="line-clamp-1">{step.icon} {step.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Required fields quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Required Fields
          </p>
          <div className="space-y-1.5">
            {["📧 Email Address", "👤 First Name", "👤 Last Name", "🔐 Role"].map((f) => (
              <a key={f} href="#fields"
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm
                  border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40
                  hover:border-violet-400/30 dark:hover:border-violet-500/30">
                <span className="text-xs text-slate-600 dark:text-slate-400">{f}</span>
                <span className="ml-auto text-xs font-semibold
                  text-red-500 dark:text-red-400">
                  Required
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Invitees must sign up via the invitation email link — using
              the exact email address the invite was sent to.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">🔒</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Access is scoped per client — an invite to one client account
              does not grant access to any other client workspace.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">🔐</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Read the Roles & Permissions guide to understand what each
              role can access within a client's 360airo account.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}