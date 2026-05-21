import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type FormatItem = {
  label: string;
  examples: string[];
};

type LogicItem = {
  icon: string;
  label: string;
  desc: string;
};

type LinkItem = {
  label: string;
  href: string;
};

type ExtraFormats = { type: "formats"; items: FormatItem[] };
type ExtraLogic   = { type: "logic";   items: LogicItem[]  };
type ExtraLinks   = { type: "links";   items: LinkItem[]   };
type Extra        = ExtraFormats | ExtraLogic | ExtraLinks;

type FAQ = {
  q: string;
  a: string;
  extra?: Extra;
};

type FAQGroup = {
  id: string;
  icon: string;
  title: string;
  badge: string;
  borderColor: string;
  headerBg: string;
  faqs: FAQ[];
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const faqGroups: FAQGroup[] = [
  {
    id: "plans-pricing",
    icon: "💳",
    title: "Plans & Pricing",
    badge: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    borderColor: "border-green-200 dark:border-green-500/30",
    headerBg: "bg-green-50 dark:bg-green-500/10",
    faqs: [
      {
        q: "Is calling available on the Sales Engagement plan?",
        a: "Yes. Calling is included in the 360airo Sales Engagement plan. However, making calls and acquiring a phone number may incur additional costs. Specific call rates apply and vary by country.",
      },
      {
        q: "How much does a calling number cost?",
        a: "The cost varies based on the country and number type (local or international). To see exact pricing, go to Settings → Phone Numbers → Add Phone Number and select your preferred country from the dropdown. You can also contact 360airo support for a pricing breakdown.",
      },
      {
        q: "Are there additional charges for call minutes?",
        a: "Yes. In addition to the cost of purchasing a calling number, you need to add credits to your 360airo account to make calls. The exact per-minute charge varies by destination country.",
      },
      {
        q: "Is there a trial period for calling numbers?",
        a: "Calling features are not available during the 14-day free trial. You will need to be on a Sales Engagement plan to access calling. Contact the 360airo support team to discuss options.",
      },
    ],
  },
  {
    id: "numbers",
    icon: "📞",
    title: "Phone Numbers",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    borderColor: "border-blue-200 dark:border-blue-500/30",
    headerBg: "bg-blue-50 dark:bg-blue-500/10",
    faqs: [
      {
        q: "How can I buy a calling number in 360airo?",
        a: "Log in to your 360airo account and go to Settings → Team Settings → Calling Phone Number → Add Phone Number. Select your country, complete the purchase, and the number will be added to your account immediately.",
      },
      {
        q: "What types of calling numbers are available?",
        a: "360airo offers local numbers (tied to a specific city or region) and international numbers (for calling across countries). Availability depends on the country you select.",
      },
      {
        q: "Can I buy a number from any country?",
        a: "Most countries' phone numbers are available for purchase. However, some countries require additional documentation such as a physical address or proof of business presence. Note: Numbers from Saudi Arabia, UAE, and some Asian countries are currently unavailable due to government restrictions. Contact support for the latest availability.",
      },
      {
        q: "Can I choose a specific country or area code?",
        a: "Yes. When purchasing a calling number, you can specify a preferred area code. Subject to availability, 360airo will assign a number matching your requested code. Some regions may have limited options due to regulations or demand.",
      },
      {
        q: "Can one user have multiple calling numbers?",
        a: "No. Each user can have only one calling number assigned at a time. If your team needs multiple numbers, each number must be assigned to a different team member.",
      },
      {
        q: "Can I transfer my existing number to 360airo?",
        a: "No. Number porting is not currently supported. You will need to purchase a new number directly through 360airo.",
      },
      {
        q: "What happens if I no longer need my calling number? Can I cancel it?",
        a: "Yes. You can cancel your calling number at any time from Settings → Phone Numbers, or by contacting 360airo support. Please note that fees paid for the number are non-refundable. Once cancelled, the number cannot be recovered.",
      },
      {
        q: "How do I change or replace my calling number?",
        a: "Delete the existing number from Settings → Phone Numbers, then purchase a new number. Once the new number is active, it will be assigned to your account and ready to use.",
      },
      {
        q: "Are there any restrictions on using a calling number?",
        a: "Yes. Some countries have specific VoIP regulations, and certain restrictions may apply — including limits on SMS messaging or international calls. Check the rules for your selected country before purchasing.",
      },
      {
        q: "Can I make international calls with my 360airo number?",
        a: "Yes. International calls are supported, but additional per-minute charges apply depending on the destination country. Check your credit balance before starting international calling campaigns.",
      },
    ],
  },
  {
    id: "team",
    icon: "👥",
    title: "Team & Assignment",
    badge: "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300",
    borderColor: "border-purple-200 dark:border-purple-500/30",
    headerBg: "bg-purple-50 dark:bg-purple-500/10",
    faqs: [
      {
        q: "How do I assign a calling number to a team member?",
        a: "First, invite the team member to your 360airo account. Once they join, they can purchase a calling number from their own account. Your 360airo call credits will be used for the purchase and for making calls. Path: Settings → Team Settings → Add Phone Number.",
      },
    ],
  },
  {
    id: "features",
    icon: "⚙️",
    title: "Features & Functionality",
    badge: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    borderColor: "border-indigo-200 dark:border-indigo-500/30",
    headerBg: "bg-indigo-50 dark:bg-indigo-500/10",
    faqs: [
      {
        q: "Can I record my calls using 360airo?",
        a: "Yes. 360airo offers call recording. You can enable recording from the Chrome Extension settings (Hamburger Menu → Enable Devices → Enable Recording). Recordings are available in the prospect's Activity Timeline and in Task History.",
      },
      {
        q: "Can I use 360airo for conference calls or group calling?",
        a: "Yes. 360airo supports team collaborative calling features including Barge-in (join a live call), Whisper (coach your rep privately during a call), and Listen (silently monitor a live call). These features are accessible from Settings → Team Settings → User Management.",
      },
      {
        q: "Can I add custom call sentiments?",
        a: "No. Call sentiments in 360airo are predefined and cannot be customised. The available sentiments cover the standard range of call outcomes across B2B sales campaigns.",
      },
    ],
  },
  {
    id: "credits-tracking",
    icon: "📊",
    title: "Credits & Call Tracking",
    badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    borderColor: "border-amber-200 dark:border-amber-500/30",
    headerBg: "bg-amber-50 dark:bg-amber-500/10",
    faqs: [
      {
        q: "What happens if I exhaust my calling credits?",
        a: "If your call credits run out, outgoing calls will be paused until more credits are added. Ask your account admin to top up credits from the Billing page to resume calling.",
      },
      {
        q: "How do I track call history and recordings?",
        a: "Go to Settings → Team Settings → Call Credit Logs to view your credit usage history. In the Reports section, you can view Total Calls, Calls Dialled, Calls Connected, call sentiments, and recordings (if recording is enabled). You can filter by date, team member, or call status.",
      },
    ],
  },
  {
    id: "formatting",
    icon: "🔢",
    title: "Phone Number Formatting",
    badge: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300",
    borderColor: "border-teal-200 dark:border-teal-500/30",
    headerBg: "bg-teal-50 dark:bg-teal-500/10",
    faqs: [
      {
        q: "What is the correct format for entering a phone number?",
        a: "Phone numbers should include separators for proper recognition. Accepted formats include: 123-456-7890, (123) 456-7890, and 123.456.7890. Avoid entering numbers without separators (e.g. 1234567890) as this may cause formatting issues.",
        extra: {
          type: "formats",
          items: [
            { label: "✅ Accepted", examples: ["123-456-7890", "(123) 456-7890", "123.456.7890"] },
            { label: "❌ Avoid",    examples: ["1234567890"] },
          ],
        },
      },
      {
        q: "How does 360airo use the country code before every number?",
        a: "If a prospect's phone number includes a country code, 360airo calls that number directly. If no country code is present, 360airo checks the prospect's country or timezone fields. If neither is available, 360airo uses your account's location to determine the country code automatically.",
        extra: {
          type: "logic",
          items: [
            {
              icon: "1️⃣",
              label: "Number has country code",
              desc: "Calls number as-is. Example: +1 (XXX) XXX-XXXX",
            },
            {
              icon: "2️⃣",
              label: "No code — country/timezone set",
              desc: "Uses country or timezone field to determine country code",
            },
            {
              icon: "3️⃣",
              label: "No code, no country/timezone",
              desc: "Uses account creation location. Example: New York account → +1 added automatically",
            },
          ],
        },
      },
      {
        q: "How do I know the prospect's local time while calling?",
        a: "If you have added a Time Zone field to the prospect's record, 360airo will display their local time during the call. Use ISO 3166 standard for country names and the Olson/TZ database format for time zones to ensure accuracy.",
        extra: {
          type: "links",
          items: [
            {
              label: "ISO 3166 Country Codes",
              href: "https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes",
            },
            {
              label: "TZ Database Time Zones (Olson)",
              href: "https://en.wikipedia.org/wiki/List_of_tz_database_time_zones",
            },
          ],
        },
      },
    ],
  },
];

const totalFaqs = faqGroups.reduce((acc, g) => acc + g.faqs.length, 0);

const relatedLinks: RelatedLink[] = [
  { label: "Call Disposition Agent",        href: "/docs/calling/call-dispositions" },
  { label: "Manage Multichannel Tasks",      href: "/docs/tasks/manage-multichannel-tasks" },
  { label: "Call Recording",                href: "/docs/calling/call-recording" },
  { label: "Other Calling Functionalities", href: "/docs/calling/other-calling-functionalities" },
  { label: "Making Calls Through 360airo",  href: "/docs/calling/making-calls" },
];

// ─── Sub-components ────────────────────────────────────────────────────────────

function ExtraFormatsBlock({ items }: { items: FormatItem[] }) {
  return (
    <div className="ml-8 grid grid-cols-1 sm:grid-cols-2 gap-2">
      {items.map((item) => {
        const isAccepted = item.label.includes("✅");
        return (
          <div
            key={item.label}
            className={`p-3 rounded-lg border ${
              isAccepted
                ? "border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10"
                : "border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10"
            }`}
          >
            <p
              className={`text-xs font-bold mb-1.5 ${
                isAccepted
                  ? "text-green-700 dark:text-green-300"
                  : "text-red-700 dark:text-red-300"
              }`}
            >
              {item.label}
            </p>
            {item.examples.map((ex) => (
              <code
                key={ex}
                className={`block text-xs font-mono px-2 py-0.5 rounded mb-1 ${
                  isAccepted
                    ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300"
                    : "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300"
                }`}
              >
                {ex}
              </code>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function ExtraLogicBlock({ items }: { items: LogicItem[] }) {
  return (
    <div className="ml-8 space-y-2">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex items-start gap-3 p-3 rounded-lg
            border border-teal-200 dark:border-teal-500/30
            bg-teal-50 dark:bg-teal-500/10"
        >
          <span className="text-base flex-shrink-0">{item.icon}</span>
          <div>
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-300 mb-0.5">
              {item.label}
            </p>
            <p className="text-xs text-teal-700 dark:text-teal-300">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function ExtraLinksBlock({ items }: { items: LinkItem[] }) {
  return (
    <div className="ml-8 flex flex-wrap gap-2">
      {items.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg
            border border-teal-200 dark:border-teal-500/30
            bg-teal-50 dark:bg-teal-500/10
            text-teal-700 dark:text-teal-300
            hover:bg-teal-100 dark:hover:bg-teal-500/20 transition-colors"
        >
          {item.label}
          <ChevronRight className="w-3 h-3" />
        </Link>
      ))}
    </div>
  );
}

function FAQExtra({ extra }: { extra: Extra }) {
  if (extra.type === "formats") return <ExtraFormatsBlock items={extra.items} />;
  if (extra.type === "logic")   return <ExtraLogicBlock   items={extra.items} />;
  if (extra.type === "links")   return <ExtraLinksBlock   items={extra.items} />;
  return null;
}

function groupColorClass(id: string): string {
  const map: Record<string, string> = {
    "plans-pricing":    "text-green-700 dark:text-green-300",
    "numbers":          "text-blue-700 dark:text-blue-300",
    "team":             "text-purple-700 dark:text-purple-300",
    "features":         "text-indigo-700 dark:text-indigo-300",
    "credits-tracking": "text-amber-700 dark:text-amber-300",
    "formatting":       "text-teal-700 dark:text-teal-300",
  };
  return map[id] ?? "text-slate-700 dark:text-slate-300";
}

// ─── Page component ────────────────────────────────────────────────────────────

export default function CallingFAQsPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/calling" className="hover:text-blue-500 dark:hover:text-blue-400">Calling</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Calling FAQs</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-slate-100 to-blue-200
            dark:from-slate-800/60 dark:to-blue-900/40 text-2xl">
            ❓
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            360airo Calling FAQs
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Answers to the most common questions about calling in 360airo — covering plans, phone
          numbers, team setup, features, credits, and number formatting.
        </p>
        <div className="flex items-center gap-2 text-xs mb-8 text-slate-400 dark:text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Updated April 2026
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Overview stat tiles */}
        <section className="mb-8" id="overview">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
            {faqGroups.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className={`group p-3 rounded-xl text-center border ${g.borderColor} ${g.headerBg}
                  transition-all hover:shadow-sm cursor-pointer`}
              >
                <span className="text-xl block mb-1">{g.icon}</span>
                <p className={`text-lg font-bold mb-0.5 ${groupColorClass(g.id)}`}>
                  {g.faqs.length}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">{g.title}</p>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl
            border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40">
            <span className="text-xl">❓</span>
            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
              {totalFaqs} questions answered across {faqGroups.length} categories
            </p>
          </div>
        </section>

        {/* FAQ Groups */}
        {faqGroups.map((group) => (
          <section key={group.id} className="mb-10" id={group.id}>
            <div
              className={`flex items-center gap-3 px-5 py-3 rounded-xl mb-4
                border ${group.borderColor} ${group.headerBg}`}
            >
              <span className="text-xl">{group.icon}</span>
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex-1">
                {group.title}
              </h2>
              <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${group.badge}`}>
                {group.faqs.length} {group.faqs.length === 1 ? "question" : "questions"}
              </span>
            </div>

            <div className="space-y-3">
              {group.faqs.map((faq, i) => (
                <div
                  key={i}
                  className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60"
                >
                  {/* Question row */}
                  <div className="flex items-start gap-3 px-5 py-4
                    bg-slate-100 dark:bg-slate-800/60
                    border-b border-slate-200 dark:border-slate-700/60">
                    <span
                      className={`flex-shrink-0 mt-0.5 w-5 h-5 rounded-full
                        flex items-center justify-center text-xs font-bold ${group.badge}`}
                    >
                      Q
                    </span>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{faq.q}</p>
                  </div>

                  {/* Answer row */}
                  <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/20 space-y-3">
                    <div className="flex items-start gap-3">
                      <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full
                        flex items-center justify-center text-xs font-bold
                        bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400">
                        A
                      </span>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {faq.a}
                      </p>
                    </div>
                    {faq.extra && <FAQExtra extra={faq.extra} />}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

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
            href="/docs/calling/call-dispositions"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Call Disposition Agent
          </Link>
          <Link
            href="/docs/tasks/manage-multichannel-tasks"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Manage Multichannel Tasks <ChevronRight className="w-4 h-4" />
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
            { href: "#overview", label: "Overview" },
            ...faqGroups.map((g) => ({
              href: `#${g.id}`,
              label: `${g.icon} ${g.title} (${g.faqs.length})`,
            })),
            { href: "#related", label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Category quick-jump */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Jump to Category
          </p>
          <div className="space-y-1.5">
            {faqGroups.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="flex items-center justify-between py-1.5 px-2 rounded-lg transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-blue-600 dark:hover:text-blue-400
                  hover:bg-blue-50 dark:hover:bg-blue-500/10"
              >
                <span className="flex items-center gap-1.5 text-xs">
                  <span>{g.icon}</span>
                  <span>{g.title}</span>
                </span>
                <span className={`text-xs font-mono font-bold px-1.5 py-0.5 rounded ${g.badge}`}>
                  {g.faqs.length}
                </span>
              </a>
            ))}
          </div>

          {/* Total */}
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between px-2 py-1.5 rounded-lg
              bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Total</span>
              <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400">
                {totalFaqs} FAQs
              </span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}