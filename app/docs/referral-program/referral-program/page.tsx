import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ReferralStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  path?: string[];
};

type RestrictionItem = {
  icon: string;
  label: string;
  desc: string;
};

type TipItem = {
  icon: string;
  label: string;
  desc: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const referralSteps: ReferralStep[] = [
  {
    num: 1,
    icon: "🔑",
    title: "Log in to your 360airo account",
    desc: "Sign in to your 360airo account to access your personal referral link and dashboard.",
    path: ["360airo Dashboard"],
  },
  {
    num: 2,
    icon: "⚙️",
    title: "Go to Settings → Your Account → Referral Program",
    desc: "Navigate to Settings in the left sidebar, click Your Account, and then select Referral Program from the account menu.",
    path: ["Settings", "Your Account", "Referral Program"],
  },
  {
    num: 3,
    icon: "📊",
    title: "Click Checkout Dashboard",
    desc: "Click the Checkout Dashboard button inside the Referral Program section to open your personal referral dashboard.",
    path: ["Referral Program", "Checkout Dashboard"],
  },
  {
    num: 4,
    icon: "🔗",
    title: "Copy and share your unique referral link",
    desc: "Your unique 360airo referral link is displayed on the dashboard. Copy it and share it with colleagues, your network, and anyone who would benefit from 360airo.",
    path: ["Referral Dashboard", "Copy Referral Link ✓"],
  },
];

const restrictions: RestrictionItem[] = [
  {
    icon: "🆕",
    label: "New customers only",
    desc: "Referrals must be new customers who have not previously signed up for 360airo.",
  },
  {
    icon: "🔗",
    label: "Must use your referral link",
    desc: "Referrals must sign up using your unique referral link to be eligible for rewards — direct sign-ups are not attributed.",
  },
  {
    icon: "📅",
    label: "60-day reward unlock",
    desc: "Your reward is credited after your referred user completes two full months (60 days) on a paid plan.",
  },
  {
    icon: "💳",
    label: "Based on subscription fees",
    desc: "Rewards are calculated as 15% of the referred customer's monthly subscription fees for up to 12 months.",
  },
];

const tips: TipItem[] = [
  {
    icon: "🤝",
    label: "Share with your network",
    desc: "Share your referral link with colleagues, acquaintances, and your professional network who would benefit from 360airo's outreach automation.",
  },
  {
    icon: "💡",
    label: "Explain the value",
    desc: "Take time to explain the key benefits and features of 360airo to potential referrals — a warm, informed introduction converts far better than a cold link share.",
  },
  {
    icon: "❤️",
    label: "Share your experience",
    desc: "Share your personal experience using 360airo — authentic stories about how it has helped your own outreach resonate most strongly with potential new users.",
  },
  {
    icon: "🔁",
    label: "Refer multiple people",
    desc: "There is no limit to the number of people you can refer. The more successful referrals you make, the more rewards you earn — keep sharing!",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Billing FAQs",             href: "/docs/billing/billing-faqs" },
  { label: "Change Subscription Plan", href: "/docs/billing/change-subscription-plan" },
  { label: "Managing Agency",          href: "/docs/agency/managing-agency" },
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

export default function ReferralProgramPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/billing" className="hover:text-blue-500 dark:hover:text-blue-400">Billing</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Referral Program</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-pink-100 to-amber-200
            dark:from-pink-900/40 dark:to-amber-800/40 text-2xl">
            🎁
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Referral Program
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Earn rewards by referring new customers to 360airo. Share your unique
          referral link and earn 15% of each referral's subscription fee for
          up to 12 months — with no limit on how many people you can refer.
        </p>

        <div className="flex items-center gap-4 mb-8 flex-wrap">
          <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Updated April 2026
          </div>
          {/* Reward highlight pill */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full
            border border-pink-200 dark:border-pink-500/30
            bg-pink-50 dark:bg-pink-500/10
            text-pink-700 dark:text-pink-300 text-xs font-bold">
            🎁 Earn 15% per referral — up to 12 months
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* How it works hero */}
        <section className="mb-10" id="how-it-works">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How the Referral Program Works
          </h2>
          <p className="text-sm leading-relaxed mb-5 text-slate-500 dark:text-slate-400">
            The 360airo referral program rewards you for bringing new customers
            to the platform. When someone subscribes to 360airo using your
            unique referral link, you earn 15% of their subscription fee every
            month for up to 12 months.
          </p>

          {/* Reward flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40 mb-5">
            {[
              { icon: "🔗", label: "Share Link",        style: "bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-500/30" },
              { icon: "✍️", label: "Referral Signs Up", style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "📅", label: "60 Days Paid",      style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
              { icon: "💰", label: "Earn 15% × 12mo",  style: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30" },
            ].map((node, i, arr) => (
              <div key={node.label} className="flex items-center gap-2">
                <div className={`flex flex-col items-center gap-1 px-3 py-2
                  rounded-xl border ${node.style}`}>
                  <span className="text-xl">{node.icon}</span>
                  <span className="text-xs font-bold text-center leading-tight max-w-[80px]">
                    {node.label}
                  </span>
                </div>
                {i < arr.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-600 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>

          {/* Reward highlight card */}
          <div className="flex items-center gap-4 p-5 rounded-xl mb-5
            border border-pink-200 dark:border-pink-500/30
            bg-gradient-to-r from-pink-50 to-amber-50
            dark:from-pink-500/10 dark:to-amber-500/10">
            <div className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center
              justify-center text-4xl
              bg-white dark:bg-slate-800/60
              border border-pink-200 dark:border-pink-500/30 shadow-sm">
              💰
            </div>
            <div>
              <p className="text-2xl font-extrabold text-pink-700 dark:text-pink-300 mb-0.5">
                15%
              </p>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                of each referral's subscription fee
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Earned every month for up to 12 months per referral — no
                limit on how many people you can refer.
              </p>
            </div>
          </div>

          <NoteBlock
            noteType="info"
            note="Your reward is credited after your referred user completes two full months (60 days) on a paid 360airo plan. For example, if your referral subscribes today, your reward will be available after 60 days."
          />
        </section>

        {/* Find referral link — 4 steps */}
        <section className="mb-10" id="find-link">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Find & Share Your Referral Link
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these 4 steps to locate your unique 360airo referral link
            and start sharing it with your network.
          </p>

          <div className="space-y-4">
            {referralSteps.map((step, i) => (
              <div key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">
                <div className={`flex items-center gap-4 px-5 py-4
                  border-b border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0 ? "bg-slate-100 dark:bg-slate-800/60" : "bg-white dark:bg-slate-800/40"}`}>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold
                    bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300">
                    {step.num}
                  </div>
                  <span className="text-lg flex-shrink-0">{step.icon}</span>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {step.title}
                  </p>
                </div>
                <div className={`px-5 py-4 space-y-3
                  ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-slate-50 dark:bg-slate-800/20"}`}>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                  {step.path && <PathBadges path={step.path} />}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <NoteBlock
              noteType="success"
              note="Your referral link is unique to your 360airo account — any sign-up through your link is automatically attributed to you in the referral dashboard."
            />
          </div>
        </section>

        {/* Track referrals */}
        <section className="mb-10" id="track">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Tracking Your Referrals
          </h2>
          <div className="rounded-xl overflow-hidden border
            border-blue-200 dark:border-blue-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-blue-200 dark:border-blue-500/30
              bg-blue-50 dark:bg-blue-500/10">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-lg
                bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                📊
              </span>
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300">
                Referral Dashboard — what you can track
              </p>
            </div>
            <div className="divide-y divide-blue-100 dark:divide-blue-500/20">
              {[
                { icon: "✅", label: "Successful referrals",  desc: "Total count of referrals who signed up using your link and converted to a paid plan", bg: "bg-white dark:bg-slate-800/30" },
                { icon: "💰", label: "Rewards earned",        desc: "Total reward amount earned across all active referrals, updated monthly", bg: "bg-blue-50/50 dark:bg-blue-500/5" },
                { icon: "🔄", label: "Referral status",       desc: "Per-referral status showing whether each referral is pending, active, or reward-unlocked", bg: "bg-white dark:bg-slate-800/30" },
                { icon: "📅", label: "Reward unlock timeline",desc: "Days remaining until the 60-day threshold is reached and your reward is credited for each referral", bg: "bg-blue-50/50 dark:bg-blue-500/5" },
              ].map((item) => (
                <div key={item.label}
                  className={`flex items-start gap-4 px-5 py-3 ${item.bg}`}>
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center
                    text-base flex-shrink-0 mt-0.5
                    bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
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
        </section>

        {/* Restrictions */}
        <section className="mb-10" id="restrictions">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Restrictions & Eligibility Rules
          </h2>
          <div className="space-y-3">
            {restrictions.map((r) => (
              <div key={r.label}
                className="flex items-start gap-4 p-4 rounded-xl
                  border border-amber-200 dark:border-amber-500/30
                  bg-amber-50 dark:bg-amber-500/10">
                <span className="w-8 h-8 rounded-lg flex items-center justify-center
                  text-lg flex-shrink-0
                  bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300">
                  {r.icon}
                </span>
                <div>
                  <p className="text-xs font-bold text-amber-700 dark:text-amber-300 mb-0.5">
                    {r.label}
                  </p>
                  <p className="text-xs leading-relaxed text-amber-600 dark:text-amber-400">
                    {r.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tips to maximise */}
        <section className="mb-10" id="tips">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            Tips to Maximise Your Referral Rewards
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            There is no limit to how many people you can refer — here is how
            to give yourself the best chance of successful conversions.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tips.map((tip) => (
              <div key={tip.label}
                className="flex items-start gap-3 p-4 rounded-xl
                  border border-slate-200 dark:border-slate-700/60
                  bg-slate-50 dark:bg-slate-800/40">
                <span className="w-9 h-9 rounded-xl flex items-center justify-center
                  text-xl flex-shrink-0
                  bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300">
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

          {/* Closing motivational banner */}
          <div className="mt-5 flex items-center gap-3 p-4 rounded-xl
            border border-pink-200 dark:border-pink-500/30
            bg-gradient-to-r from-pink-50 to-amber-50
            dark:from-pink-500/10 dark:to-amber-500/10">
            <span className="text-2xl flex-shrink-0">🎉</span>
            <div>
              <p className="text-sm font-bold text-pink-700 dark:text-pink-300 mb-0.5">
                Happy referring — enjoy your rewards!
              </p>
              <p className="text-xs leading-relaxed text-pink-600 dark:text-pink-400">
                Every successful referral earns you 15% for up to 12 months.
                The more you share 360airo, the more you earn — with absolutely
                no cap on the number of referrals.
              </p>
            </div>
          </div>
        </section>

        {/* Support CTA */}
        <section className="mb-10" id="support">
          <div className="flex items-center gap-4 p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-3xl flex-shrink-0">💬</span>
            <div className="flex-1">
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300 mb-1">
                Need help with the referral program?
              </p>
              <p className="text-xs leading-relaxed text-blue-600 dark:text-blue-400 mb-3">
                If you have any further questions or need assistance with the
                360airo referral program, feel free to reach out to our
                customer support team — we are here to help!
              </p>
              <Link
                href="/support"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs
                  font-bold transition-all
                  bg-blue-600 dark:bg-blue-500 text-white
                  hover:bg-blue-700 dark:hover:bg-blue-600">
                Contact Support →
              </Link>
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
                  hover:border-pink-400/30 dark:hover:border-pink-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-pink-600 dark:group-hover:text-pink-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-pink-600 dark:group-hover:text-pink-400" />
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
            href="/docs/billing/billing-faqs"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Billing FAQs
          </Link>
          <Link
            href="/docs"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Back to Docs Home <ChevronRight className="w-4 h-4" />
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
            { href: "#how-it-works", label: "🎁 How It Works" },
            { href: "#find-link",    label: "🔗 Find Your Link" },
            { href: "#track",        label: "📊 Track Referrals" },
            { href: "#restrictions", label: "⚠️ Restrictions" },
            { href: "#tips",         label: "💡 Tips to Maximise" },
            { href: "#support",      label: "💬 Support" },
            { href: "#related",      label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-pink-600 dark:hover:text-pink-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Reward highlight */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex flex-col items-center gap-1 p-4 rounded-xl
            border border-pink-200 dark:border-pink-500/30
            bg-gradient-to-b from-pink-50 to-amber-50
            dark:from-pink-500/10 dark:to-amber-500/10 text-center">
            <span className="text-3xl mb-1">💰</span>
            <p className="text-2xl font-extrabold text-pink-700 dark:text-pink-300">15%</p>
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 leading-snug">
              per referral per month
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-0.5">
              for up to 12 months
            </p>
          </div>
        </div>

        {/* 4 steps quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            4 Steps to Share
          </p>
          <div className="space-y-1.5">
            {referralSteps.map((step) => (
              <a key={step.num} href="#find-link"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-pink-600 dark:hover:text-pink-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300">
                  {step.num}
                </span>
                <span className="line-clamp-1">{step.icon} {step.title.split("→")[0].trim()}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Restrictions quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Key Rules
          </p>
          <div className="space-y-1.5">
            {restrictions.map((r) => (
              <a key={r.label} href="#restrictions"
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm
                  border-amber-200 dark:border-amber-500/30
                  bg-amber-50 dark:bg-amber-500/10">
                <span className="text-base flex-shrink-0">{r.icon}</span>
                <span className="text-xs font-bold text-amber-700 dark:text-amber-300
                  line-clamp-1">
                  {r.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-pink-200 dark:border-pink-500/30
            bg-pink-50 dark:bg-pink-500/10">
            <span className="text-sm flex-shrink-0">🔗</span>
            <p className="text-xs leading-relaxed text-pink-700 dark:text-pink-300">
              Referrals must sign up using your unique link — direct
              sign-ups are not attributed to you.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">♾️</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              No referral limit — refer as many people as you like and
              keep earning 15% per referral.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">📅</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              Reward unlocks after 60 days on a paid plan — track
              progress in your referral dashboard.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}