import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type MappingType = {
  id: string;
  num: number;
  icon: string;
  label: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const connectionEntries = [
  {
    icon: "⚙️",
    title: "Via Settings",
    desc: "Access the Pipedrive integration any time from your 360airo account settings.",
    path: ["Settings", "Team Settings", "Integrations", "Pipedrive"],
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    accentText: "text-violet-700 dark:text-violet-300",
  },
  {
    icon: "🚀",
    title: "During Campaign Creation",
    desc: "At Step 2 (Add Prospects) of the campaign creation flow, sync prospects from Pipedrive and complete the integration directly from within the campaign builder.",
    path: ["Create Campaign", "Step 2: Add Prospects", "Sync from CRM", "Pipedrive"],
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    border: "border-purple-200 dark:border-purple-500/30",
    bg: "bg-purple-50 dark:bg-purple-500/10",
    accentText: "text-purple-700 dark:text-purple-300",
  },
];

const mappingTypes: MappingType[] = [
  {
    id: "user-mapping",
    num: 1,
    icon: "👥",
    label: "User Mapping",
    desc: "Map Pipedrive Owners to 360airo User Accounts — ensures consistent prospect ownership across both platforms.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    accentText: "text-blue-700 dark:text-blue-300",
  },
  {
    id: "contact-mapping",
    num: 2,
    icon: "📋",
    label: "Contact Mapping",
    desc: "Map Pipedrive Persons/Contacts to 360airo Prospects — includes Settings, Status Mapping, and Field Mapping sub-steps.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    accentText: "text-violet-700 dark:text-violet-300",
  },
];

const contactMappingSubSteps = [
  {
    id: "settings",
    code: "I",
    icon: "⚙️",
    title: "Settings",
    desc: 'Enable "Allow 360airo to work with contacts from Pipedrive" to activate the integration for contact syncing. Optionally enable "Sync activities to Pipedrive" and/or "Sync 360airo prospects to Pipedrive Contacts" for bi-directional data flow.',
    noteType: "info" as const,
    note: "Syncing activities back to Pipedrive is optional — many teams prefer to manually upload activity data. Enable only what fits your workflow.",
    subItems: undefined,
  },
  {
    id: "status-mapping",
    code: "II",
    icon: "🏷️",
    title: "Status Mapping (A + B)",
    desc: "Two types of status mapping are available:",
    noteType: "info" as const,
    note: "Reply Sentiment Status Mapping requires the 'Sync 360airo reply sentiment to Pipedrive Persons' checkbox to be enabled before mapping sentiments.",
    subItems: [
      {
        label: "A) Lead Status Mapping",
        desc: "Map 360airo prospect categories to Pipedrive lead statuses. Pipedrive status options are automatically populated in the dropdown — select the matching 360airo activity or prospect category for each Pipedrive status and click Save.",
      },
      {
        label: "B) Reply Sentiment Status Mapping",
        desc: "Update Pipedrive Person/Contact statuses automatically based on email reply sentiments from 360airo. Enable 'Sync 360airo reply sentiment to Pipedrive Persons' then map each 360airo reply sentiment (Positive, Objection, Referral, Do Not Contact, Other) to the corresponding Pipedrive Contact status.",
      },
    ],
  },
  {
    id: "field-mapping",
    code: "III",
    icon: "🗺️",
    title: "Field Mapping",
    desc: "Map Pipedrive Contact fields to 360airo Prospect fields. Pipedrive contact fields are automatically displayed in the dropdown — select the matching 360airo field for each Pipedrive column to ensure field data syncs accurately between both platforms.",
    noteType: "success" as const,
    note: "If 360airo does not have a specific field column available in Pipedrive, you can create a custom field in 360airo to capture that data.",
    subItems: undefined,
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Zoho CRM Integration",    href: "/docs/integrations/zoho" },
  { label: "Zapier Integration",       href: "/docs/integrations/zapier" },
  { label: "HubSpot Integration",      href: "/docs/integrations/hubspot" },
  { label: "Steps for Using Webhooks", href: "/docs/integrations/webhooks" },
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

function PathBadges({
  path,
  accentLast = "bg-violet-200 dark:bg-violet-500/30 text-violet-800 dark:text-violet-200",
}: {
  path: string[];
  accentLast?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 mt-2">
      {path.map((seg, i, arr) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              i === arr.length - 1
                ? `${accentLast} font-bold`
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

export default function PipedriveIntegrationPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/integrations" className="hover:text-blue-500 dark:hover:text-blue-400">Integrations</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Pipedrive Integration</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-violet-100 to-purple-200
            dark:from-violet-900/40 dark:to-purple-800/40 text-2xl">
            📊
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Pipedrive Integration
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Connect Pipedrive CRM to 360airo for bi-directional prospect syncing. Automate
          workflows, sync email activities, and update lead statuses in Pipedrive based on
          real-time activity in your 360airo cold email campaigns.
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
            What Does the Pipedrive Integration Do?
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            The 360airo Pipedrive integration creates a native, bi-directional sync between
            your Pipedrive CRM and 360airo cold email campaigns. You can sync Persons and
            Contacts from Pipedrive directly into 360airo campaigns, push email activity
            back to Pipedrive records, and automatically update Pipedrive contact statuses
            based on prospect behaviour in 360airo — all without manual exports or imports.
          </p>

          {/* Capability tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {[
              { icon: "🔄", stat: "Bi-directional",  label: "Contacts sync both ways",            badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300", border: "border-violet-200 dark:border-violet-500/30", bg: "bg-violet-50 dark:bg-violet-500/10" },
              { icon: "📧", stat: "Activity sync",    label: "Email events pushed to Pipedrive",   badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300", border: "border-purple-200 dark:border-purple-500/30", bg: "bg-purple-50 dark:bg-purple-500/10" },
              { icon: "🏷️", stat: "2 mapping types",  label: "User and Contact mapping",           badge: "bg-fuchsia-100 dark:bg-fuchsia-500/20 text-fuchsia-700 dark:text-fuchsia-300", border: "border-fuchsia-200 dark:border-fuchsia-500/30", bg: "bg-fuchsia-50 dark:bg-fuchsia-500/10" },
            ].map((item) => (
              <div key={item.stat}
                className={`flex items-center gap-3 p-4 rounded-xl border ${item.border} ${item.bg}`}>
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 ${item.badge}`}>
                  {item.icon}
                </span>
                <div>
                  <p className={`text-sm font-bold ${
                    item.badge.split(" ").filter(c =>
                      c.startsWith("text-") || c.startsWith("dark:text-")
                    ).join(" ")
                  }`}>{item.stat}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
                </div>
              </div>
            ))}
          </div>

          <NoteBlock
            note="360airo is a powerful email and follow-up automation platform focused on deliverability. With the native Pipedrive integration, your team can connect and sync conversations to your CRM seamlessly — saving time and improving outreach efficiency."
            noteType="info"
          />
        </section>

        {/* Where to find */}
        <section className="mb-10" id="where">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Where to Find the Pipedrive Integration
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            There are two entry points to access the Pipedrive integration in 360airo.
          </p>
          <div className="space-y-3">
            {connectionEntries.map((entry) => (
              <div key={entry.title}
                className={`rounded-xl overflow-hidden border ${entry.border}`}>
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${entry.border} ${entry.bg}`}>
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${entry.badge}`}>
                    {entry.icon}
                  </span>
                  <p className={`text-sm font-bold ${entry.accentText}`}>{entry.title}</p>
                </div>
                <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-2">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {entry.desc}
                  </p>
                  <PathBadges path={entry.path} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How to connect */}
        <section className="mb-10" id="connect">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            How to Connect 360airo to Pipedrive
          </h2>

          {/* Navigation path */}
          <div className="flex items-start gap-3 p-4 rounded-xl mb-6
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-lg flex-shrink-0">🗂️</span>
            <div>
              <p className="text-xs font-bold text-violet-700 dark:text-violet-300 mb-1.5">
                Navigation path
              </p>
              <PathBadges
                path={["Settings", "Team Settings", "Integrations", "Pipedrive", "Connect Pipedrive ✓"]}
              />
            </div>
          </div>

          <div className="space-y-4">
            {[
              {
                num: 1,
                icon: "🔑",
                title: "Connect your Pipedrive account",
                desc: "Click Connect Pipedrive and enter your Pipedrive credentials to begin the integration. This establishes the initial connection between your Pipedrive CRM and 360airo.",
                noteType: "info" as const,
                note: "You must have sufficient Pipedrive admin permissions to authorise third-party integrations from your Pipedrive account.",
              },
              {
                num: 2,
                icon: "✅",
                title: "Authorise permissions on Pipedrive",
                desc: "Pipedrive will display a permissions screen listing the access 360airo requires — such as reading and writing persons, deals, and email activity. Review the permissions and click Authorise to complete the connection.",
                noteType: "success" as const,
                note: "Once authorised, 360airo will appear in your Pipedrive Marketplace Apps. You can revoke access from Pipedrive at any time.",
              },
            ].map((step, i) => (
              <div key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
                <div className={`flex items-start gap-4 px-5 py-4
                  border-b border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0 ? "bg-slate-100 dark:bg-slate-800/60" : "bg-white dark:bg-slate-800/40"}`}>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold mt-0.5
                    bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300">
                    {step.num}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{step.icon}</span>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {step.title}
                    </p>
                  </div>
                </div>
                <div className={`px-5 py-4 space-y-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                  <NoteBlock note={step.note} noteType={step.noteType} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Deduplication */}
        <section className="mb-10" id="deduplication">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Deduplication — Do Not Contact List
          </h2>
          <div className="rounded-xl overflow-hidden border border-red-200 dark:border-red-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-red-200 dark:border-red-500/30
              bg-red-50 dark:bg-red-500/10">
              <span className="text-xl">🚫</span>
              <p className="text-sm font-bold text-red-700 dark:text-red-300">
                Import Pipedrive lists into the 360airo Do Not Contact list
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Use the Deduplication feature to add specific Contact or Person lists from
                Pipedrive directly to the 360airo Do Not Contact list. This ensures that
                opted-out contacts, existing customers, or excluded prospects in your
                Pipedrive CRM are never accidentally enrolled in a 360airo outreach campaign.
              </p>
              <div className="space-y-2">
                {[
                  { icon: "🔄", text: "Syncs automatically — contacts added to your Pipedrive DNC list are blocked in 360airo" },
                  { icon: "🛡️", text: "Prevents opted-out or unsubscribed Pipedrive persons from receiving 360airo emails" },
                  { icon: "✅", text: "Helps maintain compliance with CAN-SPAM, GDPR, and other email regulations" },
                ].map((item) => (
                  <div key={item.text}
                    className="flex items-start gap-3 text-xs leading-relaxed
                      text-slate-600 dark:text-slate-400">
                    <span className="flex-shrink-0 text-base -mt-0.5">{item.icon}</span>
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* User & Object Mapping */}
        <section className="mb-10" id="mapping">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            User & Object Mapping
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Pipedrive provides two types of mapping in 360airo — User Mapping and Contact
            Mapping. Complete both to ensure data syncs correctly between the two platforms.
          </p>

          {/* 2-column type overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {mappingTypes.map((m) => (
              <div key={m.id} className={`p-4 rounded-xl border ${m.border} ${m.bg}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${m.badge}`}>
                    {m.icon}
                  </span>
                  <span className={`text-xs font-mono font-bold
                    bg-white dark:bg-slate-800/60 px-1.5 py-0.5 rounded
                    border ${m.border} ${m.accentText}`}>
                    {m.num}
                  </span>
                </div>
                <p className={`text-xs font-bold mb-1 ${m.accentText}`}>{m.label}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>

          {/* 1) User Mapping */}
          <div className="rounded-xl overflow-hidden border border-blue-200 dark:border-blue-500/30 mb-4">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-500/10">
              <span className="flex-shrink-0 px-2 py-0.5 rounded font-mono text-xs font-bold
                bg-blue-200 dark:bg-blue-500/30 text-blue-800 dark:text-blue-200">
                1
              </span>
              <span className="text-xl">👥</span>
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300">
                User Mapping
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Map Pipedrive Owners to 360airo User Accounts to ensure prospect ownership
                is consistent across both platforms.
              </p>
              <div className="space-y-2">
                {[
                  { icon: "1️⃣", text: "Go to the User Mapping section of the Pipedrive integration settings" },
                  { icon: "2️⃣", text: "Select the Pipedrive Owner from the dropdown — all Pipedrive owners are automatically populated" },
                  { icon: "3️⃣", text: "Map each Pipedrive Owner to the corresponding 360airo User Account" },
                  { icon: "4️⃣", text: "Click Save to confirm the mapping" },
                ].map((item) => (
                  <div key={item.text}
                    className="flex items-start gap-3 text-xs leading-relaxed
                      text-slate-600 dark:text-slate-400">
                    <span className="flex-shrink-0 text-base -mt-0.5">{item.icon}</span>
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2) Contact Mapping */}
          <div className="rounded-xl overflow-hidden border border-violet-200 dark:border-violet-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-violet-200 dark:border-violet-500/30
              bg-violet-50 dark:bg-violet-500/10">
              <span className="flex-shrink-0 px-2 py-0.5 rounded font-mono text-xs font-bold
                bg-violet-200 dark:bg-violet-500/30 text-violet-800 dark:text-violet-200">
                2
              </span>
              <span className="text-xl">📋</span>
              <p className="text-sm font-bold text-violet-700 dark:text-violet-300">
                Contact Mapping — 3 Sub-Steps
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-4">
              {contactMappingSubSteps.map((sub, i) => (
                <div key={sub.id}
                  className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
                  <div className={`flex items-center gap-3 px-4 py-3
                    border-b border-slate-200 dark:border-slate-700/60
                    ${i % 2 === 0 ? "bg-slate-100 dark:bg-slate-800/60" : "bg-white dark:bg-slate-800/40"}`}>
                    <span className="flex-shrink-0 px-1.5 py-0.5 rounded font-mono text-xs font-bold
                      bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300">
                      {sub.code}
                    </span>
                    <span className="text-lg">{sub.icon}</span>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {sub.title}
                    </p>
                  </div>
                  <div className={`px-4 py-4 space-y-3
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {sub.desc}
                    </p>
                    {sub.subItems && (
                      <div className="space-y-3">
                        {sub.subItems.map((item) => (
                          <div key={item.label}
                            className="pl-3 border-l-2 border-violet-200 dark:border-violet-500/30 space-y-1">
                            <p className="text-xs font-bold text-violet-700 dark:text-violet-300">
                              {item.label}
                            </p>
                            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                              {item.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                    <NoteBlock note={sub.note} noteType={sub.noteType} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Functionality Sync */}
        <section className="mb-10" id="sync">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Types of Functionality
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Once all mapping is complete, you can run Functionality Sync to push Pipedrive
            contact lists directly into 360airo campaigns.
          </p>
          <div className="rounded-xl overflow-hidden border border-teal-200 dark:border-teal-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-teal-200 dark:border-teal-500/30
              bg-teal-50 dark:bg-teal-500/10">
              <span className="text-xl">🔄</span>
              <p className="text-sm font-bold text-teal-700 dark:text-teal-300">
                Functionality Sync
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Sync a filtered bucket or contact list from Pipedrive (e.g., website
                sign-ups, trial users, event attendees) directly to a 360airo campaign.
                Select your Pipedrive contact filter and the target 360airo campaign name
                to begin the sync. A single filtered list can be mapped to multiple 360airo
                campaigns, but a single 360airo campaign cannot have two Pipedrive lists
                mapped to it simultaneously.
              </p>

              {/* Access path */}
              <div className="flex items-start gap-3 p-3 rounded-lg
                border border-teal-200 dark:border-teal-500/30
                bg-teal-50 dark:bg-teal-500/10">
                <span className="text-sm flex-shrink-0">📌</span>
                <div>
                  <p className="text-xs font-bold text-teal-700 dark:text-teal-300 mb-1.5">
                    Access path
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {["Settings", "Integrations", "Pipedrive Settings", "Sync from Pipedrive"].map((seg, i, arr) => (
                      <span key={seg} className="flex items-center gap-1.5">
                        <code className={`text-xs font-mono px-2 py-0.5 rounded ${
                          i === arr.length - 1
                            ? "bg-teal-200 dark:bg-teal-500/30 text-teal-800 dark:text-teal-200 font-bold"
                            : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                        }`}>{seg}</code>
                        {i < arr.length - 1 && (
                          <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <NoteBlock
                note="Functionality sync is only available after both User Mapping and Contact Mapping are fully completed."
                noteType="warning"
              />
            </div>
          </div>
        </section>

        {/* Delete / disconnect / reconnect */}
        <section className="mb-10" id="manage">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Delete, Disconnect, or Reconnect Pipedrive
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">🔧</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Managing your Pipedrive connection
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-4">

              {/* Access path */}
              <div>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  Access path for all management actions:
                </p>
                <PathBadges
                  path={["Settings", "Integrations", "Pipedrive Settings", "Connection Tab"]}
                />
              </div>

              {/* Action cards */}
              <div className="space-y-3">
                {[
                  {
                    icon: "🗑️",
                    action: "Delete Connection",
                    desc: "To permanently remove the Pipedrive integration from your 360airo account, click Delete under the Connection tab. This will stop all syncing between 360airo and Pipedrive.",
                    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
                    border: "border-red-200 dark:border-red-500/30",
                    bg: "bg-red-50 dark:bg-red-500/10",
                    accentText: "text-red-700 dark:text-red-300",
                  },
                  {
                    icon: "🔄",
                    action: "Reconnect Pipedrive",
                    desc: "If your Pipedrive connection was previously deleted or expired, click Reconnect under the Connection tab to re-establish the integration using your Pipedrive credentials.",
                    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                    border: "border-teal-200 dark:border-teal-500/30",
                    bg: "bg-teal-50 dark:bg-teal-500/10",
                    accentText: "text-teal-700 dark:text-teal-300",
                  },
                ].map((item) => (
                  <div key={item.action}
                    className={`rounded-xl overflow-hidden border ${item.border}`}>
                    <div className={`flex items-center gap-3 px-4 py-3
                      border-b ${item.border} ${item.bg}`}>
                      <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                        text-lg flex-shrink-0 ${item.badge}`}>
                        {item.icon}
                      </span>
                      <p className={`text-xs font-bold ${item.accentText}`}>{item.action}</p>
                    </div>
                    <div className="px-4 py-3 bg-white dark:bg-slate-800/40">
                      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <NoteBlock
                note="Deleting the Pipedrive connection will not delete any prospects or data already synced to 360airo — it only stops future syncing between the two platforms."
                noteType="warning"
              />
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
                icon: "🟢",
                title: "Zoho CRM Integration",
                desc: "Connect Zoho CRM to 360airo for bi-directional prospect syncing, activity logging, and automated lead status updates",
                href: "/docs/integrations/zoho",
                badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
                border: "border-green-200 dark:border-green-500/30",
                bg: "bg-green-50 dark:bg-green-500/10",
                chevron: "text-green-400 dark:text-green-500",
              },
              {
                icon: "⚡",
                title: "Zapier Integration",
                desc: "Connect 360airo to 5,000+ apps via Zapier — automate lead transfers, notifications, and campaign triggers without any code",
                href: "/docs/integrations/zapier",
                badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
                border: "border-orange-200 dark:border-orange-500/30",
                bg: "bg-orange-50 dark:bg-orange-500/10",
                chevron: "text-orange-400 dark:text-orange-500",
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
            href="/docs/integrations/zoho"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Zoho CRM Integration
          </Link>
          <Link
            href="/docs/integrations/zapier"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Zapier Integration <ChevronRight className="w-4 h-4" />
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
            { href: "#overview",      label: "📊 What Does It Do?" },
            { href: "#where",         label: "📍 Where to Find It (2)" },
            { href: "#connect",       label: "🔑 Connect to Pipedrive (2 steps)" },
            { href: "#deduplication", label: "🚫 Do Not Contact List" },
            { href: "#mapping",       label: "🗺️ User & Object Mapping (2)" },
            { href: "#sync",          label: "🔄 Functionality Sync" },
            { href: "#manage",        label: "🔧 Delete / Reconnect" },
            { href: "#learn",         label: "📖 Learn About" },
            { href: "#related",       label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-violet-600 dark:hover:text-violet-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mapping types quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Mapping Types
          </p>
          <div className="space-y-1.5">
            {mappingTypes.map((m) => (
              <a key={m.id} href="#mapping"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg
                  transition-colors border ${m.border} ${m.bg} hover:shadow-sm`}>
                <span className={`w-6 h-6 rounded-md flex items-center justify-center
                  text-base flex-shrink-0 ${m.badge}`}>
                  {m.icon}
                </span>
                <span className={`text-xs font-medium ${m.accentText}`}>
                  {m.num}) {m.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Contact mapping sub-steps */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Contact Mapping
          </p>
          <div className="space-y-1.5">
            {contactMappingSubSteps.map((sub) => (
              <a key={sub.id} href="#mapping"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-violet-600 dark:hover:text-violet-400">
                <span className="flex-shrink-0 px-1.5 py-0.5 rounded font-mono text-xs font-bold
                  bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300">
                  {sub.code}
                </span>
                <span className="flex-shrink-0">{sub.icon}</span>
                <span className="line-clamp-1 leading-snug">{sub.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Manage quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Manage Connection
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "🗑️", label: "Delete Connection",   colour: "text-red-600 dark:text-red-400" },
              { icon: "🔄", label: "Reconnect Pipedrive",  colour: "text-teal-600 dark:text-teal-400" },
            ].map((item) => (
              <a key={item.label} href="#manage"
                className={`flex items-center gap-2 py-1 text-xs ${item.colour} hover:opacity-80`}>
                <span className="text-base flex-shrink-0">{item.icon}</span>
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Key note */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Complete both User and Contact Mapping before running Functionality Sync.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}