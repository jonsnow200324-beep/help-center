import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type FAQItem = {
  q: string;
  a: string | React.ReactNode;
};

type FAQSection = {
  id: string;
  icon: string;
  title: string;
  style: string;
  badge: string;
  border: string;
  bg: string;
  faqs: FAQItem[];
};

type CRMCard = {
  icon: string;
  name: string;
  href: string;
  badge: string;
  border: string;
  bg: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const syncableData = [
  { icon: "👤", label: "Users",                   desc: "Sync team member and user records between 360airo and your CRM" },
  { icon: "📇", label: "Contacts",                desc: "Bi-directional contact sync including email, name, and custom fields" },
  { icon: "🗺️", label: "Mapping Fields",           desc: "Map custom fields between 360airo and your CRM during setup" },
  { icon: "📊", label: "Activities with a Contact", desc: "Email opens, clicks, replies, and engagement metrics" },
  { icon: "🏷️", label: "Syncing Statuses / Labels", desc: "Prospect categories and status labels sync across both platforms" },
];

const nativeCRMs: CRMCard[] = [
  {
    icon: "🟠",
    name: "HubSpot",
    href: "/docs/integrations/hubspot",
    badge: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300",
    border: "border-orange-200 dark:border-orange-500/30",
    bg: "bg-orange-50 dark:bg-orange-500/10",
  },
  {
    icon: "☁️",
    name: "Salesforce",
    href: "/docs/integrations/salesforce",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
  },
  {
    icon: "🟢",
    name: "Pipedrive",
    href: "/docs/integrations/pipedrive",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
  },
  {
    icon: "🔵",
    name: "Zoho CRM",
    href: "/docs/integrations/zoho",
    badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    border: "border-indigo-200 dark:border-indigo-500/30",
    bg: "bg-indigo-50 dark:bg-indigo-500/10",
  },
];

const faqSections: FAQSection[] = [
  {
    id: "general",
    icon: "🔗",
    title: "General Integration",
    style: "text-blue-700 dark:text-blue-300",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    faqs: [
      {
        q: "How does 360airo sync with CRMs like HubSpot, Pipedrive, Salesforce, and Zoho?",
        a: "360airo syncs with HubSpot in two ways. Method 1: Sync active or static lists from HubSpot directly while setting up a campaign — this enables two-way syncing of email activity (opens, clicks, replies). Method 2: Upload contacts via a CSV file and enable activity sync from the HubSpot settings in 360airo, which automatically syncs email interactions with HubSpot. Learn more in the 360airo HubSpot Integration guide.",
      },
      {
        q: "How do I start an integration with 360airo?",
        a: "Go to Team Settings → Integrations, then click Connect Now next to the integration of your choice.",
      },
      {
        q: "Do I need API keys to connect 360airo to HubSpot, Salesforce, or Zoho CRM?",
        a: "No — 360airo uses OAuth for authentication. No manual API key entry is required for HubSpot, Salesforce, or Zoho CRM connections.",
      },
      {
        q: "Can I connect multiple CRM accounts to 360airo?",
        a: "No. You can only connect one CRM account to 360airo at a time.",
      },
      {
        q: "What permissions are required to connect my CRM to 360airo?",
        a: "For HubSpot, the account must have admin permissions. Other CRMs may require similar admin or API access roles. Salesforce specifically requires you to be on their Pro plan.",
      },
      {
        q: "Does 360airo sync bidirectionally with CRMs?",
        a: "Yes — 360airo offers two-way syncing of email engagement data with HubSpot. This includes opens, clicks, and replies flowing back to your HubSpot contact timeline.",
      },
    ],
  },
  {
    id: "data-sync",
    icon: "🔄",
    title: "Data & Contact Sync",
    style: "text-violet-700 dark:text-violet-300",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    faqs: [
      {
        q: "What data can I sync with my CRM?",
        a: "You can sync: Users, Contacts, Mapping Fields, Activities with a contact (opens, clicks, replies), and Syncing Statuses / Labels. 360airo provides native integrations with HubSpot, Salesforce, Pipedrive, and Zoho CRM. You can also connect any CRM via Zapier or Make.com.",
      },
      {
        q: "What data is synced between 360airo and HubSpot, Salesforce, Pipedrive, and Zoho?",
        a: "360airo syncs contacts, email engagement metrics (opens, clicks, replies), and custom mapped fields between your CRM and 360airo.",
      },
      {
        q: "How often is data synced between my CRM and 360airo?",
        a: "The sync is triggered when campaigns are launched or when you manually initiate a sync from Team Settings.",
      },
      {
        q: "Does deleting contacts in my CRM delete them in 360airo?",
        a: "No. Deleting a contact in your CRM does not delete it in 360airo. You need to delete contacts manually in both systems. Similarly, deleting contacts in 360airo does not delete them in your CRM.",
      },
      {
        q: "How long does the initial sync take?",
        a: "Syncing time depends on the size of your contact list. Large lists may take up to 10 minutes or longer.",
      },
      {
        q: "How do I handle duplicate contacts during sync?",
        a: "360airo automatically detects duplicate contacts and prevents them from being imported during a sync.",
      },
      {
        q: "Is there a limit to the number of contacts I can sync?",
        a: "CRM sync limits depend on your 360airo plan. Check your current subscription from Team Settings to verify contact sync limits.",
      },
    ],
  },
  {
    id: "campaign",
    icon: "📣",
    title: "Campaign & Contact Management",
    style: "text-green-700 dark:text-green-300",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-500/30",
    bg: "bg-green-50 dark:bg-green-500/10",
    faqs: [
      {
        q: "Can I sync static lists from HubSpot or Pipedrive?",
        a: "Yes — HubSpot supports static list syncing. For Pipedrive, ensure contacts are added to filters before syncing.",
      },
      {
        q: "Can I sync a Do Not Contact (DNC) list from my CRM to 360airo?",
        a: "Yes. You can add specific Contact or Lead lists from HubSpot to the 360airo Do Not Contact list. DNC lists can be synced in the first step when connecting the CRM.",
      },
      {
        q: "Why are all my contacts marked as Do Not Contact (DNC), and why can't I change their categories?",
        a: "During CRM integration setup, you may have selected the option to sync all contacts into 360airo's Do Not Contact list. As a result, any category change reverts back to DNC due to the integration settings. Update the integration settings first, then try re-categorising. To categorise contacts in bulk, select them and click More Actions in the top right, then change the prospect category.",
      },
      {
        q: "Why is a campaign assigned to the wrong user after syncing from HubSpot?",
        a: "When syncing, ownership of prospects may temporarily transfer to the campaign owner in 360airo before reverting back to the original HubSpot owner. HubSpot will send email notifications about this temporary ownership change.",
      },
      {
        q: "How do I map custom fields between 360airo and my CRM?",
        a: "Custom fields can be mapped during the CRM setup process under Field Mappings. You can also create new custom fields on demand during the mapping step.",
      },
      {
        q: "Can I sync 360airo's Do Not Contact (DNC) list with my CRM?",
        a: "Yes — specific lists can be marked as DNC in HubSpot or other CRMs and synced with 360airo's DNC list.",
      },
      {
        q: "What happens if I delete a contact in my CRM?",
        a: "Deleted contacts in your CRM are not automatically removed from 360airo. You need to manually delete them in 360airo as well.",
      },
      {
        q: "Why are email interactions not appearing in HubSpot?",
        a: "Check that syncing is enabled in Team Settings and verify the HubSpot connection status. If the issue persists, reconnect your HubSpot account from Settings → Integrations.",
      },
    ],
  },
  {
    id: "troubleshooting",
    icon: "🔧",
    title: "Troubleshooting",
    style: "text-amber-700 dark:text-amber-300",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    faqs: [
      {
        q: "Why are my contacts not syncing, or why is status not syncing?",
        a: "Try reconnecting your CRM from Team Settings → Integrations. Initial syncs may take time if the contact list is large. If you have recently added new contacts, they may take additional time to appear in 360airo.",
      },
      {
        q: "Why are some of my contacts not syncing to 360airo?",
        a: "Possible reasons include: contacts missing email addresses, duplicate entries being filtered out automatically, or sync limits and manual settings preventing a full sync. Check each of these in Team Settings.",
      },
      {
        q: "Why do I receive ownership change notifications from HubSpot?",
        a: "During syncs, temporary ownership of prospects may switch to the 360airo campaign owner before reverting back to the original HubSpot owner. This is expected behaviour — the notifications are sent by HubSpot automatically.",
      },
      {
        q: "My integration was working but suddenly stopped. What should I do?",
        a: "Reconnect the CRM from Team Settings → Integrations and check for any expired OAuth permissions. OAuth tokens can expire if you change your CRM account password or revoke access.",
      },
      {
        q: "What happens if I disconnect my CRM from 360airo?",
        a: "Disconnecting your CRM stops all future data syncs. Existing data that was already synced will remain in 360airo and will not be deleted.",
      },
      {
        q: "Are there any restrictions on syncing Salesforce data?",
        a: "Yes — Salesforce syncing may require custom permissions depending on your organisation's security settings. Salesforce also requires you to be on their Pro plan to connect with 360airo.",
      },
    ],
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Calendly Integration",          href: "/docs/integrations/calendly" },
  { label: "Reports",                        href: "/docs/reports" },
  { label: "Slack Integration",             href: "/docs/integrations/slack" },
  { label: "Zapier Integration",            href: "/docs/integrations/zapier" },
  { label: "Make.com Integration",          href: "/docs/integrations/make" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function FAQBlock({
  faq,
  altRow,
  sectionBorder,
  sectionBg,
  qBadge,
  qText,
}: {
  faq: FAQItem;
  altRow: boolean;
  sectionBorder: string;
  sectionBg: string;
  qBadge: string;
  qText: string;
}) {
  return (
    <div className={`rounded-xl overflow-hidden border ${sectionBorder}`}>
      {/* Question */}
      <div className={`flex items-start gap-3 px-5 py-3
        border-b ${sectionBorder} ${sectionBg}`}>
        <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center
          justify-center text-xs font-bold mt-0.5 ${qBadge}`}>
          Q
        </span>
        <p className={`text-xs font-bold leading-relaxed ${qText}`}>
          {faq.q}
        </p>
      </div>
      {/* Answer */}
      <div className={`flex items-start gap-3 px-5 py-3
        ${altRow ? "bg-slate-50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/30"}`}>
        <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
          justify-center text-xs font-bold mt-0.5
          bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
          A
        </span>
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {faq.a}
        </p>
      </div>
    </div>
  );
}

// ─── Page Component ────────────────────────────────────────────────────────────

export default function CRMFAQsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/integrations" className="hover:text-blue-500 dark:hover:text-blue-400">Integrations</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">CRM Integration FAQs</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-violet-200
            dark:from-blue-900/40 dark:to-violet-800/40 text-2xl">
            ❓
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            CRM Integration FAQs
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Common questions about integrating CRMs like HubSpot, Salesforce, Pipedrive,
          and Zoho with 360airo for cold email campaigns — covering sync behaviour,
          data mapping, troubleshooting, and campaign management.
        </p>

        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Native CRM integrations */}
        <section className="mb-10" id="crms">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Supported Native CRM Integrations
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            360airo provides native integrations with the following CRMs. You can also
            connect any CRM via Zapier or Make.com.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            {nativeCRMs.map((crm) => (
              <Link
                key={crm.name}
                href={crm.href}
                className={`group flex flex-col items-center gap-2 p-4 rounded-xl
                  transition-all border ${crm.border} ${crm.bg} hover:shadow-md`}
              >
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 ${crm.badge}`}>
                  {crm.icon}
                </span>
                <p className={`text-xs font-bold text-center transition-colors ${
                  crm.badge.split(" ").filter(c =>
                    c.startsWith("text-") || c.startsWith("dark:text-")
                  ).join(" ")
                }`}>
                  {crm.name}
                </p>
              </Link>
            ))}
          </div>

          {/* Alt connection methods */}
          <div className="flex flex-wrap gap-3">
            {[
              { icon: "⚡", label: "Via Zapier",   href: "/docs/integrations/zapier", style: "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30" },
              { icon: "🔮", label: "Via Make.com", href: "/docs/integrations/make",   style: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30" },
            ].map((item) => (
              <Link key={item.label} href={item.href}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs
                  font-semibold border transition-all hover:shadow-sm ${item.style}`}>
                <span>{item.icon}</span>
                {item.label}
                <ChevronRight className="w-3 h-3" />
              </Link>
            ))}
          </div>
        </section>

        {/* Syncable data reference */}
        <section className="mb-10" id="syncable-data">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            What Data Can I Sync?
          </h2>
          <p className="text-sm mb-4 text-slate-500 dark:text-slate-400">
            The following data types can be synced between 360airo and your connected CRM:
          </p>
          <div className="rounded-xl overflow-hidden border border-blue-200 dark:border-blue-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-500/10">
              <span className="text-xl">🔄</span>
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300">
                360airo ↔ CRM Syncable Data Types
              </p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700/40">
              {syncableData.map((item, i) => (
                <div key={item.label}
                  className={`flex items-start gap-4 px-5 py-3 text-xs
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <span className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center
                    justify-center text-lg
                    bg-blue-100 dark:bg-blue-500/20">
                    {item.icon}
                  </span>
                  <div>
                    <p className="font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                      {item.label}
                    </p>
                    <p className="leading-relaxed text-slate-500 dark:text-slate-400">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Sections */}
        {faqSections.map((section) => (
          <section key={section.id} className="mb-10" id={section.id}>
            {/* Section header */}
            <div className={`flex items-center gap-3 p-4 rounded-xl mb-4
              border ${section.border} ${section.bg}`}>
              <span className={`w-9 h-9 rounded-lg flex items-center justify-center
                text-xl flex-shrink-0 ${section.badge}`}>
                {section.icon}
              </span>
              <h2 className={`text-lg font-bold ${section.style}`}>
                {section.title}
              </h2>
              <span className={`ml-auto text-xs font-semibold px-2 py-0.5
                rounded-full border ${section.badge} ${section.border}`}>
                {section.faqs.length} questions
              </span>
            </div>

            <div className="space-y-3">
              {section.faqs.map((faq, i) => (
                <FAQBlock
                  key={faq.q}
                  faq={faq}
                  altRow={i % 2 !== 0}
                  sectionBorder={section.border}
                  sectionBg={section.bg}
                  qBadge={section.badge.replace("text-", "").replace("dark:text-", "")}
                  qText={section.style}
                />
              ))}
            </div>
          </section>
        ))}

        {/* Quick start CTA */}
        <section className="mb-10" id="quickstart">
          <div className="flex items-start gap-4 p-5 rounded-xl
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-2xl flex-shrink-0">🚀</span>
            <div>
              <p className="text-sm font-bold text-violet-700 dark:text-violet-300 mb-1">
                Ready to connect your CRM?
              </p>
              <p className="text-xs leading-relaxed text-violet-600 dark:text-violet-400 mb-3">
                Go to Team Settings → Integrations in your 360airo dashboard and click
                Connect Now next to your CRM of choice to get started.
              </p>
              <div className="flex flex-wrap gap-2">
                {nativeCRMs.map((crm) => (
                  <Link key={crm.name} href={crm.href}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                      text-xs font-semibold border transition-all hover:shadow-sm
                      ${crm.badge} ${crm.border}`}>
                    {crm.icon} {crm.name} →
                  </Link>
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
                icon: "📅",
                title: "Calendly Integration",
                desc: "Connect Calendly to 360airo — automatically stop sequences and update prospect categories when meetings are booked",
                href: "/docs/integrations/calendly",
                badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
                border: "border-teal-200 dark:border-teal-500/30",
                bg: "bg-teal-50 dark:bg-teal-500/10",
                chevron: "text-teal-400 dark:text-teal-500",
              },
              {
                icon: "📊",
                title: "Reports",
                desc: "Analyse your 360airo campaign performance with detailed reports on opens, clicks, replies, and conversion metrics",
                href: "/docs/reports",
                badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
                border: "border-blue-200 dark:border-blue-500/30",
                bg: "bg-blue-50 dark:bg-blue-500/10",
                chevron: "text-blue-400 dark:text-blue-500",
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
                  hover:border-blue-400/30 dark:hover:border-blue-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-blue-600 dark:group-hover:text-blue-400" />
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
            href="/docs/integrations/calendly"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Calendly Integration
          </Link>
          <Link
            href="/docs/reports"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Reports <ChevronRight className="w-4 h-4" />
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
            { href: "#crms",          label: "🔗 Supported CRMs" },
            { href: "#syncable-data", label: "🔄 Syncable Data (5 types)" },
            { href: "#general",       label: "🔗 General (6 Qs)" },
            { href: "#data-sync",     label: "🔄 Data & Sync (7 Qs)" },
            { href: "#campaign",      label: "📣 Campaign & Contacts (8 Qs)" },
            { href: "#troubleshooting",label: "🔧 Troubleshooting (6 Qs)" },
            { href: "#quickstart",    label: "🚀 Quick Start" },
            { href: "#learn",         label: "📖 Learn About" },
            { href: "#related",       label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Native CRMs quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Native CRMs
          </p>
          <div className="space-y-1.5">
            {nativeCRMs.map((crm) => (
              <Link key={crm.name} href={crm.href}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${crm.border} ${crm.bg}`}>
                <span className="text-base">{crm.icon}</span>
                <span className={`text-xs font-medium ${
                  crm.badge.split(" ").filter(c =>
                    c.startsWith("text-") || c.startsWith("dark:text-")
                  ).join(" ")
                }`}>{crm.name}</span>
                <ChevronRight className="w-3 h-3 ml-auto opacity-50" />
              </Link>
            ))}
          </div>
        </div>

        {/* FAQ sections quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            FAQ Sections
          </p>
          <div className="space-y-1.5">
            {faqSections.map((s) => (
              <a key={s.id} href={`#${s.id}`}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${s.border} ${s.bg}`}>
                <span className="text-base">{s.icon}</span>
                <span className={`text-xs font-medium ${s.style}`}>
                  {s.title}
                </span>
                <span className={`ml-auto text-xs font-bold px-1.5 py-0.5
                  rounded-full ${s.badge}`}>
                  {s.faqs.length}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Total FAQ count */}
        <div className="mt-6">
          <div className="flex items-center gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">❓</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              <span className="font-bold">27 total FAQs</span> across 4 sections
              covering all CRM integration topics.
            </p>
          </div>
        </div>

        {/* Quick start tip */}
        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">🚀</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              To connect a CRM, go to Team Settings → Integrations → Connect Now.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Only one CRM can be connected to 360airo at a time.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}