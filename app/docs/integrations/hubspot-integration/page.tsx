
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type MappingStep = {
  id: string;
  icon: string;
  label: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  accentText: string;
};

type SyncType = {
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

const connectionSteps = [
  {
    num: 1,
    icon: "🔑",
    title: "Connect your HubSpot account",
    desc: "Click Connect HubSpot and enter your HubSpot credentials to begin the integration. This establishes the initial connection between your HubSpot CRM and 360airo.",
    noteType: "info" as const,
    note: "You must be a HubSpot admin or have sufficient permissions to authorise third-party integrations.",
  },
  {
    num: 2,
    icon: "✅",
    title: "Authorise permissions on HubSpot",
    desc: "HubSpot will display a permissions screen listing the access 360airo requires — such as reading and writing contacts, deals, and email activity. Review the permissions and click Authorise to complete the connection.",
    noteType: "success" as const,
    note: "Once authorised, 360airo will appear in your HubSpot Connected Apps list. You can revoke access from HubSpot at any time.",
  },
];

const mappingSteps: MappingStep[] = [
  {
    id: "user-mapping",
    icon: "👥",
    label: "User Mapping",
    desc: "Map HubSpot Owners to 360airo User Accounts. Select the HubSpot Owner from the dropdown to link them to the corresponding 360airo user, then click Save. This ensures that prospect ownership is consistent across both platforms.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    accentText: "text-blue-700 dark:text-blue-300",
  },
  {
    id: "contact-mapping",
    icon: "📋",
    label: "Contact Mapping",
    desc: "Contact Mapping involves three sub-steps — Settings, Status Mapping, and Field Mapping — which together control how contacts, statuses, and field data are synchronised between HubSpot and 360airo.",
    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
    border: "border-orange-200 dark:border-orange-500/30",
    bg: "bg-orange-50 dark:bg-orange-500/10",
    accentText: "text-orange-700 dark:text-orange-300",
  },
];

const contactMappingSubSteps = [
  {
    id: "settings",
    code: "I",
    icon: "⚙️",
    title: "Settings",
    desc: 'Enable "Allow 360airo to work with contacts from HubSpot" to activate the integration for contact syncing. Optionally enable "Sync activities to HubSpot" and/or "Sync 360airo prospects to HubSpot Contacts" for bi-directional data flow.',
    noteType: "info" as const,
    note: "Syncing activities back to HubSpot is optional — many teams prefer to manually upload activity data to their CRM. Enable only what fits your workflow.",
  },
  {
    id: "status-mapping",
    code: "II",
    icon: "🏷️",
    title: "Status Mapping (A + B)",
    desc: "Two types of status mapping are available:",
    noteType: "info" as const,
    note: "Reply Sentiment Status Mapping requires the Sync SmartReach reply sentiment to HubSpot Contacts checkbox to be enabled first.",
    subItems: [
      {
        label: "A) Lead Status Mapping",
        desc: 'Map 360airo prospect categories to HubSpot lead statuses. HubSpot lead status options are automatically populated in the dropdown — select the matching 360airo activity or prospect category for each HubSpot status and click Save.',
      },
      {
        label: "B) Reply Sentiment Status Mapping",
        desc: 'Update HubSpot lead statuses automatically based on email reply sentiments from 360airo. Enable "Sync 360airo reply sentiment to HubSpot Contacts" then map each 360airo reply sentiment (Positive, Objection, Referral, Do Not Contact, Other) to the corresponding HubSpot lead status.',
      },
    ],
  },
  {
    id: "field-mapping",
    code: "III",
    icon: "🗺️",
    title: "Field Mapping",
    desc: "Map HubSpot Contact fields to 360airo Prospect fields. HubSpot contact fields are automatically displayed in the dropdown — select the matching 360airo field for each HubSpot column to ensure field data syncs accurately between both platforms.",
    noteType: "success" as const,
    note: "If 360airo does not have a specific field available in HubSpot, you can create a custom field in 360airo to capture that data.",
  },
];

const syncTypes: SyncType[] = [
  {
    icon: "🔄",
    label: "Functionality Sync",
    desc: "Sync a filtered bucket or contact list from HubSpot (e.g., website sign-ups, trial users, event attendees) directly to a 360airo campaign. Select your HubSpot contact filter and the target 360airo campaign name to begin the sync. A single filtered list can be mapped to multiple 360airo campaigns, but a single 360airo campaign cannot have two HubSpot lists mapped to it simultaneously.",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-500/30",
    bg: "bg-teal-50 dark:bg-teal-500/10",
    accentText: "text-teal-700 dark:text-teal-300",
  },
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
          <code
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              i === arr.length - 1
                ? "bg-orange-200 dark:bg-orange-500/30 text-orange-800 dark:text-orange-200 font-bold"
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

export default function HubSpotIntegrationPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
         
          <span className="text-slate-500 dark:text-slate-400">HubSpot Integration</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-orange-100 to-red-200
            dark:from-orange-900/40 dark:to-red-800/40 text-2xl">
            🟠
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            HubSpot Integration
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Connect HubSpot CRM to 360airo for bi-directional prospect syncing. Automate
          workflows, sync email activities, and update lead statuses in HubSpot based on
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
            What Does the HubSpot Integration Do?
          </h2>
          <p className="text-sm leading-relaxed mb-4 text-slate-500 dark:text-slate-400">
            The 360airo HubSpot integration creates a native, bi-directional sync between
            your HubSpot CRM and 360airo cold email campaigns. You can sync prospects from
            HubSpot directly into 360airo campaigns, push email activity back to HubSpot
            contact records, and automatically update HubSpot lead statuses based on
            prospect behaviour in 360airo — all without manual exports or imports.
          </p>

          {/* Capability tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {[
              { icon: "🔄", stat: "Bi-directional", label: "Prospects sync both ways",          badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300", border: "border-orange-200 dark:border-orange-500/30", bg: "bg-orange-50 dark:bg-orange-500/10" },
              { icon: "📧", stat: "Activity sync",   label: "Email events pushed to HubSpot",   badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",           border: "border-red-200 dark:border-red-500/30",     bg: "bg-red-50 dark:bg-red-500/10" },
              { icon: "🏷️", stat: "Status updates",  label: "Lead statuses updated automatically", badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300", border: "border-amber-200 dark:border-amber-500/30", bg: "bg-amber-50 dark:bg-amber-500/10" },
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
            note="360airo is a powerful email and follow-up automation platform focused on deliverability. With the native HubSpot integration, your team can connect and sync conversations to your CRM seamlessly — saving time and improving outreach efficiency."
            noteType="info"
          />
        </section>

        {/* Where to find */}
        <section className="mb-10" id="where">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Where to Find the HubSpot Integration
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            There are two entry points to access the HubSpot integration in 360airo —
            choose the one that best fits where you are in your workflow.
          </p>
          <div className="space-y-3">
            {[
              {
                icon: "⚙️",
                title: "Via Settings",
                desc: "Access the HubSpot integration any time from your 360airo account settings.",
                path: ["Settings", "Team Settings", "Integrations", "HubSpot"],
                badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
                border: "border-orange-200 dark:border-orange-500/30",
                bg: "bg-orange-50 dark:bg-orange-500/10",
                accentText: "text-orange-700 dark:text-orange-300",
              },
              {
                icon: "🚀",
                title: "During Campaign Creation",
                desc: "At Step 2 (Add Prospects) of the campaign creation flow, you can sync prospects from HubSpot and complete the integration directly from within the campaign builder.",
                path: ["Create Campaign", "Step 2: Add Prospects", "Sync from CRM", "HubSpot"],
                badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
                accentText: "text-blue-700 dark:text-blue-300",
              },
            ].map((entry) => (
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

        {/* Connection steps */}
        <section className="mb-10" id="connect">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Connect 360airo to HubSpot
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            The initial connection between 360airo and HubSpot requires just two steps.
          </p>

          {/* Navigation path */}
          <div className="flex items-start gap-3 p-4 rounded-xl mb-6
            border border-orange-200 dark:border-orange-500/30
            bg-orange-50 dark:bg-orange-500/10">
            <span className="text-lg flex-shrink-0">🗂️</span>
            <div>
              <p className="text-xs font-bold text-orange-700 dark:text-orange-300 mb-1.5">
                Navigation path
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {["Settings", "Team Settings", "Integrations", "HubSpot", "Connect HubSpot ✓"].map((seg, i, arr) => (
                  <span key={seg} className="flex items-center gap-1.5">
                    <code className={`text-xs font-mono px-2 py-0.5 rounded ${
                      i === arr.length - 1
                        ? "bg-orange-200 dark:bg-orange-500/30 text-orange-800 dark:text-orange-200 font-bold"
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

          <div className="space-y-4">
            {connectionSteps.map((step, i) => (
              <div key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
                <div className={`flex items-start gap-4 px-5 py-4
                  border-b border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0 ? "bg-slate-100 dark:bg-slate-800/60" : "bg-white dark:bg-slate-800/40"}`}>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold mt-0.5
                    bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300">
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
                Import HubSpot lists directly into the 360airo Do Not Contact list
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Use the Deduplication feature to add specific Contact or Lead lists from
                HubSpot directly to the 360airo Do Not Contact list. This ensures that
                opted-out contacts, existing customers, or competitors in your HubSpot CRM
                are never accidentally enrolled in a 360airo outreach campaign.
              </p>
              <div className="space-y-2">
                {[
                  { icon: "🔄", text: "Syncs automatically — contacts added to your HubSpot DNC list are blocked in 360airo" },
                  { icon: "🛡️", text: "Prevents opted-out or unsubscribed HubSpot contacts from receiving 360airo emails" },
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
            HubSpot provides two types of mapping in 360airo — User Mapping and Contact
            Mapping. Complete both to ensure all data syncs correctly between the two
            platforms.
          </p>

          {/* Mapping type overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {mappingSteps.map((m) => (
              <div key={m.id} className={`p-4 rounded-xl border ${m.border} ${m.bg}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-xl flex-shrink-0 ${m.badge}`}>
                    {m.icon}
                  </span>
                  <p className={`text-sm font-bold ${m.accentText}`}>{m.label}</p>
                </div>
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
                Map HubSpot Owners to 360airo User Accounts to ensure prospect ownership
                is consistent across both platforms.
              </p>
              <div className="space-y-2">
                {[
                  { icon: "1️⃣", text: "Go to the User Mapping section of the HubSpot integration settings" },
                  { icon: "2️⃣", text: "Select the HubSpot Owner from the dropdown — all HubSpot owners are automatically populated" },
                  { icon: "3️⃣", text: "Map each HubSpot Owner to the corresponding 360airo User Account" },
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
          <div className="rounded-xl overflow-hidden border border-orange-200 dark:border-orange-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-orange-200 dark:border-orange-500/30
              bg-orange-50 dark:bg-orange-500/10">
              <span className="flex-shrink-0 px-2 py-0.5 rounded font-mono text-xs font-bold
                bg-orange-200 dark:bg-orange-500/30 text-orange-800 dark:text-orange-200">
                2
              </span>
              <span className="text-xl">📋</span>
              <p className="text-sm font-bold text-orange-700 dark:text-orange-300">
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
                      bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300">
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
                            className="pl-3 border-l-2 border-orange-200 dark:border-orange-500/30 space-y-1">
                            <p className="text-xs font-bold text-orange-700 dark:text-orange-300">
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

        {/* Types of syncing */}
        <section className="mb-10" id="sync">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Types of Syncing
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Once User Mapping and Contact Mapping are complete, you can run Functionality
            Sync to push HubSpot contact lists directly into 360airo campaigns.
          </p>

          {syncTypes.map((sync) => (
            <div key={sync.label}
              className={`rounded-xl overflow-hidden border ${sync.border} mb-4`}>
              <div className={`flex items-center gap-3 px-5 py-3
                border-b ${sync.border} ${sync.bg}`}>
                <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                  text-xl flex-shrink-0 ${sync.badge}`}>
                  {sync.icon}
                </span>
                <p className={`text-sm font-bold ${sync.accentText}`}>{sync.label}</p>
              </div>
              <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-3">
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {sync.desc}
                </p>
                <div className="flex items-start gap-3 p-3 rounded-lg
                  border border-teal-200 dark:border-teal-500/30
                  bg-teal-50 dark:bg-teal-500/10">
                  <span className="text-sm flex-shrink-0">📌</span>
                  <div>
                    <p className="text-xs font-bold text-teal-700 dark:text-teal-300 mb-1">
                      Access path
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {["Settings", "Integrations", "HubSpot Settings", "Sync from HubSpot"].map((seg, i, arr) => (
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
                  note="Functionality sync is only available after the User Mapping and Contact Mapping processes above are fully completed."
                  noteType="warning"
                />
              </div>
            </div>
          ))}
        </section>

        {/* Delete / disconnect / reconnect */}
        <section className="mb-10" id="manage">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Delete, Disconnect, or Reconnect HubSpot
          </h2>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-slate-200 dark:border-slate-700/60
              bg-slate-100 dark:bg-slate-800/60">
              <span className="text-xl">🔧</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Managing your HubSpot connection
              </p>
            </div>
            <div className="px-5 py-4 bg-white dark:bg-slate-800/40 space-y-4">

              {/* Access path */}
              <div>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  Access path for all management actions:
                </p>
                <div className="flex flex-wrap items-center gap-1.5">
                  {["Settings", "Integrations", "HubSpot Settings", "Connection Tab"].map((seg, i, arr) => (
                    <span key={seg} className="flex items-center gap-1.5">
                      <code className={`text-xs font-mono px-2 py-0.5 rounded ${
                        i === arr.length - 1
                          ? "bg-orange-200 dark:bg-orange-500/30 text-orange-800 dark:text-orange-200 font-bold"
                          : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                      }`}>{seg}</code>
                      {i < arr.length - 1 && (
                        <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action cards */}
              <div className="space-y-3">
                {[
                  {
                    icon: "🗑️",
                    action: "Delete Connection",
                    desc: "To permanently remove the HubSpot integration from your 360airo account, click Delete under the Connection tab. This will stop all syncing between 360airo and HubSpot.",
                    badge: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
                    border: "border-red-200 dark:border-red-500/30",
                    bg: "bg-red-50 dark:bg-red-500/10",
                    accentText: "text-red-700 dark:text-red-300",
                  },
                  {
                    icon: "🔄",
                    action: "Reconnect HubSpot",
                    desc: "If your HubSpot connection was previously deleted or expired, click Reconnect under the Connection tab to re-establish the integration using your HubSpot credentials.",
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
                note="Deleting the HubSpot connection will not delete any prospects or data already synced to 360airo — it only stops future syncing between the two platforms."
                noteType="warning"
              />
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
        <ul className="space-y-1.5">
          {[
            { href: "#overview",       label: "🟠 What Does It Do?" },
            { href: "#where",          label: "📍 Where to Find It (2 paths)" },
            { href: "#connect",        label: "🔑 Connect to HubSpot (2 steps)" },
            { href: "#deduplication",  label: "🚫 Do Not Contact List" },
            { href: "#mapping",        label: "🗺️ User & Object Mapping" },
            { href: "#sync",           label: "🔄 Functionality Sync" },
            { href: "#manage",         label: "🔧 Delete / Reconnect" },
           
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-orange-600 dark:hover:text-orange-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mapping quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Mapping Types
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "👥", label: "1) User Mapping",    colour: "text-blue-600 dark:text-blue-400",   bg: "bg-blue-50 dark:bg-blue-500/10",   border: "border-blue-200 dark:border-blue-500/30" },
              { icon: "📋", label: "2) Contact Mapping", colour: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-500/10", border: "border-orange-200 dark:border-orange-500/30" },
            ].map((item) => (
              <a key={item.label} href="#mapping"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg
                  transition-colors border ${item.border} ${item.bg} hover:shadow-sm`}>
                <span className="text-base flex-shrink-0">{item.icon}</span>
                <span className={`text-xs font-medium ${item.colour}`}>{item.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Contact mapping sub-steps quick-ref */}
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
                  hover:text-orange-600 dark:hover:text-orange-400">
                <span className="flex-shrink-0 px-1.5 py-0.5 rounded font-mono text-xs font-bold
                  bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300">
                  {sub.code}
                </span>
                <span className="flex-shrink-0">{sub.icon}</span>
                <span className="line-clamp-1 leading-snug">{sub.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Manage actions */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Manage Connection
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "🗑️", label: "Delete Connection", colour: "text-red-600 dark:text-red-400" },
              { icon: "🔄", label: "Reconnect HubSpot",  colour: "text-teal-600 dark:text-teal-400" },
            ].map((item) => (
              <a key={item.label} href="#manage"
                className={`flex items-center gap-2 py-1 text-xs transition-colors
                  ${item.colour} hover:opacity-80`}>
                <span className="text-base flex-shrink-0">{item.icon}</span>
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Key note */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-orange-200 dark:border-orange-500/30
            bg-orange-50 dark:bg-orange-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-orange-700 dark:text-orange-300">
              Complete User Mapping and Contact Mapping before running Functionality Sync.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}