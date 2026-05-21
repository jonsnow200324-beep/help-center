import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type BillingStep = {
  num: number;
  icon: string;
  title: string;
  desc: string;
  path?: string[];
  noteType?: "info" | "warning" | "success";
  note?: string;
};

type PlanCard = {
  icon: string;
  label: string;
  desc: string;
  badge: string;
  border: string;
  bg: string;
  style: string;
  highlight?: boolean;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const billingSteps: BillingStep[] = [
  {
    num: 1,
    icon: "⚙️",
    title: "Go to Settings → Billing",
    desc: "Navigate to Settings in the left sidebar of your 360airo account and click Billing to open your billing and subscription management page.",
    path: ["360airo Dashboard", "Settings", "Billing"],
    noteType: undefined,
    note: undefined,
  },
  {
    num: 2,
    icon: "🔄",
    title: "Click Update Subscription",
    desc: "On the Billing page, click the Update Subscription button to open the plan selection screen where you can choose to upgrade or downgrade your current plan.",
    path: ["Billing", "Update Subscription"],
    noteType: "info",
    note: "Your current active plan is highlighted on the plan selection screen — making it easy to see where you are and what options are available above or below your current tier.",
  },
  {
    num: 3,
    icon: "✅",
    title: "Select Your Plan → Click Update",
    desc: "Browse the available 360airo plans, select the plan you want to switch to, and then click the Update button to confirm and apply your new subscription immediately.",
    path: ["Plan Selection", "Select Plan", "Update ✓"],
    noteType: "success",
    note: "Your new plan takes effect immediately. If upgrading, new features and limits are unlocked right away. If downgrading, the change applies at the start of your next billing cycle.",
  },
];

const planHighlights: PlanCard[] = [
  {
    icon: "🚀",
    label: "Starter",
    desc: "Perfect for individuals and small teams just getting started with outreach automation.",
    badge: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300",
    border: "border-slate-200 dark:border-slate-600",
    bg: "bg-slate-50 dark:bg-slate-800/40",
    style: "text-slate-600 dark:text-slate-300",
  },
  {
    icon: "⚡",
    label: "Growth",
    desc: "For growing teams that need higher sending limits, more sequences, and advanced analytics.",
    badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
    highlight: true,
  },
  {
    icon: "🏢",
    label: "Agency",
    desc: "Built for agencies managing multiple client teams — full agency features, white-labelling, and priority support.",
    badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Edit Role Permissions",  href: "/docs/agency/edit-role-permissions" },
  { label: "Billing FAQs",           href: "/docs/billing/billing-faqs" },
  { label: "Managing Agency",        href: "/docs/agency/managing-agency" },
  { label: "Agency Team Permissions",href: "/docs/agency/agency-team-permissions" },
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

export default function ChangeSubscriptionPlanPage() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
          <span>/</span>
          <Link href="/docs/billing" className="hover:text-blue-500 dark:hover:text-blue-400">Billing</Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Change Subscription Plan</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-100 to-blue-200
            dark:from-emerald-900/40 dark:to-blue-800/40 text-2xl">
            💳
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Change Subscription Plan
          </h1>
        </div>
        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Upgrade or downgrade your 360airo subscription plan in just 3 simple
          steps from your billing settings — no support ticket needed, changes
          apply instantly.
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
            You can always upgrade or downgrade your 360airo subscription plan
            directly from your account — no need to contact support. The entire
            process takes 3 simple steps from your Billing settings and changes
            are applied to your account immediately.
          </p>

          {/* 3-step flow diagram */}
          <div className="flex items-center justify-center gap-2 flex-wrap
            p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
            bg-slate-50 dark:bg-slate-800/40 mb-5">
            {[
              { icon: "⚙️", label: "Settings → Billing",      style: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600" },
              { icon: "🔄", label: "Update Subscription",      style: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
              { icon: "✅", label: "Select Plan → Update",     style: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30" },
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

          {/* Upgrade vs Downgrade comparison */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {[
              {
                icon: "⬆️",
                label: "Upgrading",
                items: [
                  "New features unlock immediately",
                  "Sending limits increase right away",
                  "Prorated charge for remainder of billing cycle",
                  "No data loss or migration required",
                ],
                badge: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300",
                border: "border-emerald-200 dark:border-emerald-500/30",
                bg: "bg-emerald-50 dark:bg-emerald-500/10",
                headerBg: "bg-emerald-50 dark:bg-emerald-500/10",
                style: "text-emerald-700 dark:text-emerald-300",
                mark: "✓",
              },
              {
                icon: "⬇️",
                label: "Downgrading",
                items: [
                  "Change applies at start of next billing cycle",
                  "Current plan features remain until cycle ends",
                  "Ensure usage is within new plan limits before switch",
                  "No refund for unused days on current plan",
                ],
                badge: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
                border: "border-amber-200 dark:border-amber-500/30",
                bg: "bg-amber-50 dark:bg-amber-500/10",
                headerBg: "bg-amber-50 dark:bg-amber-500/10",
                style: "text-amber-700 dark:text-amber-300",
                mark: "⚠",
              },
            ].map((col) => (
              <div key={col.label}
                className={`rounded-xl overflow-hidden border ${col.border}`}>
                <div className={`flex items-center gap-3 px-5 py-3
                  border-b ${col.border} ${col.headerBg}`}>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                    text-lg flex-shrink-0 ${col.badge}`}>
                    {col.icon}
                  </span>
                  <p className={`text-xs font-bold ${col.style}`}>{col.label}</p>
                </div>
                <div className="px-5 py-3 space-y-1.5 bg-white dark:bg-slate-800/30">
                  {col.items.map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <span className={`flex-shrink-0 text-xs mt-0.5 font-bold ${col.style}`}>
                        {col.mark}
                      </span>
                      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <NoteBlock
            noteType="info"
            note="You can change your 360airo subscription plan at any time — there are no lock-in periods. Upgrades take effect immediately; downgrades apply at the start of your next billing cycle."
          />
        </section>

        {/* 3 steps */}
        <section className="mb-10" id="steps">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            How to Change Your Plan (3 Steps)
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Follow these 3 steps to upgrade or downgrade your 360airo
            subscription plan from your billing settings.
          </p>

          <div className="space-y-4">
            {billingSteps.map((step, i) => (
              <div key={step.num}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/60">

                {/* Step header */}
                <div className={`flex items-center gap-4 px-5 py-4
                  border-b border-slate-200 dark:border-slate-700/60
                  ${i % 2 === 0 ? "bg-slate-100 dark:bg-slate-800/60" : "bg-white dark:bg-slate-800/40"}`}>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center
                    justify-center text-sm font-mono font-bold
                    bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                    {step.num}
                  </div>
                  <span className="text-lg flex-shrink-0">{step.icon}</span>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {step.title}
                  </p>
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
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-xl flex-shrink-0">🎉</span>
            <div>
              <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300 mb-0.5">
                Subscription updated!
              </p>
              <p className="text-xs leading-relaxed text-emerald-600 dark:text-emerald-400">
                Your new 360airo plan is now active. Upgraded features and
                limits are unlocked immediately — no page refresh required.
              </p>
            </div>
          </div>
        </section>

        {/* Plan highlights */}
        <section className="mb-10" id="plans">
          <h2 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
            360airo Plans
          </h2>
          <p className="text-sm mb-5 text-slate-500 dark:text-slate-400">
            Discover your ideal outreach solution by choosing from 360airo's
            range of plans — each designed for a different stage of growth.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {planHighlights.map((plan) => (
              <div key={plan.label}
                className={`relative flex flex-col items-center gap-2 p-4 rounded-xl
                  border text-center ${plan.border} ${plan.bg}
                  ${plan.highlight ? "ring-2 ring-blue-400/40 dark:ring-blue-500/30 shadow-md" : ""}`}>
                {plan.highlight && (
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2
                    px-2 py-0.5 rounded-full text-xs font-bold
                    bg-blue-500 dark:bg-blue-600 text-white shadow-sm">
                    Popular
                  </span>
                )}
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center
                  text-2xl flex-shrink-0 mt-2 ${plan.badge}`}>
                  {plan.icon}
                </span>
                <p className={`text-xs font-bold ${plan.style}`}>{plan.label}</p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {plan.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Pricing CTA */}
          <Link
            href="/pricing"
            className="group flex items-center justify-between p-4 rounded-xl
              transition-all border border-emerald-200 dark:border-emerald-500/30
              bg-emerald-50 dark:bg-emerald-500/10 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg flex items-center justify-center text-xl
                bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                💡
              </span>
              <div>
                <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300 mb-0.5">
                  View All 360airo Plans & Pricing
                </p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400">
                  Compare features, sending limits, and pricing across all
                  360airo plans to find your ideal outreach solution
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 flex-shrink-0 transition-transform
              group-hover:translate-x-0.5 text-emerald-400 dark:text-emerald-500" />
          </Link>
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
                  hover:border-emerald-400/30 dark:hover:border-emerald-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium transition-colors
                  text-slate-700 dark:text-slate-300
                  group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
                  text-slate-400 dark:text-slate-600
                  group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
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
            href="/docs/agency/edit-role-permissions"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Edit Role Permissions
          </Link>
          <Link
            href="/docs/billing/billing-faqs"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Billing FAQs <ChevronRight className="w-4 h-4" />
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
            { href: "#overview", label: "💳 Overview" },
            { href: "#steps",    label: "⚙️ 3 Steps" },
            { href: "#plans",    label: "🚀 360airo Plans" },
            { href: "#related",  label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-emerald-600 dark:hover:text-emerald-400">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 3 steps quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            3 Steps
          </p>
          <div className="space-y-1.5">
            {billingSteps.map((step) => (
              <a key={step.num} href="#steps"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-emerald-600 dark:hover:text-emerald-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center
                  justify-center text-xs font-mono font-bold
                  bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                  {step.num}
                </span>
                <span className="line-clamp-1">{step.icon} {step.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Upgrade vs Downgrade quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Plan Change Types
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "⬆️", label: "Upgrading", sub: "Instant effect",         style: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30" },
              { icon: "⬇️", label: "Downgrading", sub: "Next billing cycle",   style: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30" },
            ].map((t) => (
              <a key={t.label} href="#overview"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${t.style}`}>
                <span className="text-base flex-shrink-0">{t.icon}</span>
                <div>
                  <p className="text-xs font-bold leading-none">{t.label}</p>
                  <p className="text-xs opacity-70 leading-tight mt-0.5">{t.sub}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Plans quick-ref */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Available Plans
          </p>
          <div className="space-y-1.5">
            {planHighlights.map((p) => (
              <a key={p.label} href="#plans"
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm ${p.border} ${p.bg}`}>
                <span className="text-base flex-shrink-0">{p.icon}</span>
                <span className={`text-xs font-bold ${p.style}`}>{p.label}</span>
                {p.highlight && (
                  <span className="ml-auto text-xs font-bold
                    bg-blue-500 dark:bg-blue-600 text-white px-1.5 py-0.5 rounded-full">
                    ⭐
                  </span>
                )}
              </a>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">⬆️</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              Upgrades unlock new features immediately — no waiting for
              the next billing cycle.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">⬇️</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Downgrading applies at the start of your next billing cycle
              — check your usage limits before confirming.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-sm flex-shrink-0">💡</span>
            <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
              No lock-in periods — you can change your 360airo plan at
              any time from Settings → Billing.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}