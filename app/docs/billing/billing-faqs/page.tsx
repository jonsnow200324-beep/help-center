"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type FAQ = {
  id: string;
  icon: string;
  question: string;
  answer: React.ReactNode;
  category: string;
};

type FAQCategory = {
  id: string;
  icon: string;
  label: string;
  color: string;
  border: string;
  bg: string;
  style: string;
};

type RelatedLink = { label: string; href: string };

// ─── Data ─────────────────────────────────────────────────────────────────────

const faqCategories: FAQCategory[] = [
  {
    id: "payment",
    icon: "💳",
    label: "Payment Methods",
    color: "emerald",
    border: "border-emerald-200 dark:border-emerald-500/30",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    style: "text-emerald-700 dark:text-emerald-300",
  },
  {
    id: "plans",
    icon: "📦",
    label: "Plans & Billing",
    color: "blue",
    border: "border-blue-200 dark:border-blue-500/30",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    style: "text-blue-700 dark:text-blue-300",
  },
  {
    id: "account",
    icon: "⚙️",
    label: "Account & Data",
    color: "violet",
    border: "border-violet-200 dark:border-violet-500/30",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    style: "text-violet-700 dark:text-violet-300",
  },
  {
    id: "calling",
    icon: "📞",
    label: "Calling Credits",
    color: "amber",
    border: "border-amber-200 dark:border-amber-500/30",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    style: "text-amber-700 dark:text-amber-300",
  },
];

// ─── Reusable sub-components used inside FAQ answers ─────────────────────────

function PathCrumbs({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 mt-1">
      {steps.map((seg, i) => (
        <span key={seg} className="flex items-center gap-1.5">
          <code
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              i === steps.length - 1
                ? "bg-green-200 dark:bg-green-500/30 text-green-800 dark:text-green-200 font-bold"
                : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
            }`}
          >
            {seg}
          </code>
          {i < steps.length - 1 && (
            <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 flex-shrink-0" />
          )}
        </span>
      ))}
    </div>
  );
}

function NoteBlock({
  type,
  children,
}: {
  type: "info" | "warning" | "success";
  children: React.ReactNode;
}) {
  const styles = {
    info:    { border: "border-blue-200 dark:border-blue-500/30",    bg: "bg-blue-50 dark:bg-blue-500/10",    text: "text-blue-700 dark:text-blue-300",    icon: "💡" },
    warning: { border: "border-amber-200 dark:border-amber-500/30",  bg: "bg-amber-50 dark:bg-amber-500/10",  text: "text-amber-700 dark:text-amber-300",  icon: "⚠️" },
    success: { border: "border-green-200 dark:border-green-500/30",  bg: "bg-green-50 dark:bg-green-500/10",  text: "text-green-700 dark:text-green-300",  icon: "✅" },
  };
  const s = styles[type];
  return (
    <div className={`flex items-start gap-2 p-2.5 rounded-lg border ${s.border} ${s.bg}`}>
      <span className="text-xs flex-shrink-0">{s.icon}</span>
      <p className={`text-xs leading-relaxed ${s.text}`}>{children}</p>
    </div>
  );
}

// ─── FAQ answers (defined after helpers so JSX compiles correctly) ────────────

const faqs: FAQ[] = [
  // ── Payment Methods ───────────────────────────────────────────────────────
  {
    id: "payment-methods",
    icon: "💳",
    category: "payment",
    question: "What payment methods does 360airo accept?",
    answer: (
      <div className="space-y-2">
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          360airo accepts payments via credit cards and PayPal. For enterprise
          plans, wire transfers may also be available.
        </p>
        <div className="flex flex-wrap gap-2 mt-2">
          {[
            { icon: "💳", label: "Credit Card" },
            { icon: "🅿️", label: "PayPal" },
            { icon: "🏦", label: "Wire Transfer (Enterprise)" },
          ].map((m) => (
            <span
              key={m.label}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium
                border border-emerald-200 dark:border-emerald-500/30
                bg-emerald-50 dark:bg-emerald-500/10
                text-emerald-700 dark:text-emerald-300"
            >
              {m.icon} {m.label}
            </span>
          ))}
        </div>
        <Link
          href="/pricing"
          className="inline-flex items-center gap-1 text-xs text-emerald-600
            dark:text-emerald-400 underline underline-offset-2 mt-1
            hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
        >
          View all 360airo plans &amp; pricing →
        </Link>
      </div>
    ),
  },
  {
    id: "billing-cycle",
    icon: "🗓️",
    category: "payment",
    question: "Does 360airo offer monthly and annual billing options?",
    answer: (
      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Yes — you can choose between monthly and annual billing. Annual plans
        come with additional discounts. You can review your current billing
        cycle and switch on the Billing page inside your 360airo account.
      </p>
    ),
  },
  {
    id: "vat-gst",
    icon: "🧾",
    category: "payment",
    question: "Do you charge VAT / GST or any other taxes?",
    answer: (
      <div className="space-y-2">
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Yes — applicable taxes such as VAT or 18% GST will be added if your
          payment is in INR. The final amount inclusive of taxes is shown at
          checkout before you confirm payment.
        </p>
        <NoteBlock type="warning">
          Taxes are subject to your country&apos;s tax rules. Indian customers
          pay 18% GST on top of their subscription amount.
        </NoteBlock>
      </div>
    ),
  },
  {
    id: "setup-fee",
    icon: "🔧",
    category: "payment",
    question: "Is there a setup fee for 360airo?",
    answer: (
      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        No — there are no additional setup fees. The pricing includes full
        access to the platform and all features included in your chosen plan.
        You only pay your plan subscription cost.
      </p>
    ),
  },

  // ── Plans & Billing ───────────────────────────────────────────────────────
  {
    id: "upgrade-downgrade",
    icon: "🔄",
    category: "plans",
    question: "Can I upgrade or downgrade my plan anytime?",
    answer: (
      <div className="space-y-2">
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Yes — you can upgrade or downgrade your plan at any time from your
          billing settings. Changes will reflect in your next billing cycle.
        </p>
        <PathCrumbs steps={["⋯ Menu", "Billing", "Subscription"]} />
      </div>
    ),
  },
  {
    id: "free-trial",
    icon: "🎁",
    category: "plans",
    question: "Is there a free trial available?",
    answer: (
      <div className="space-y-2">
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Yes — 360airo offers a 14-day free trial with access to most features.
          No credit card is required to sign up and get started.
        </p>
        <Link
          href="/register"
          className="inline-flex items-center gap-1 text-xs text-blue-600
            dark:text-blue-400 underline underline-offset-2
            hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          Start your 14-day free trial →
        </Link>
      </div>
    ),
  },
  {
    id: "annual-switch",
    icon: "📅",
    category: "plans",
    question: "Can I switch from a monthly to an annual plan?",
    answer: (
      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Yes — you can switch to an annual plan at any time. The billing will be
        adjusted based on the remaining days in your current monthly plan,
        so you are only charged for what you have not yet used.
      </p>
    ),
  },
  {
    id: "bulk-discount",
    icon: "🏷️",
    category: "plans",
    question: "Do I get a discount for bulk purchases or long-term commitments?",
    answer: (
      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Yes — 360airo offers discounts for annual plans and bulk purchases.
        For enterprise-level discounts or custom arrangements, contact the
        360airo support team directly.
      </p>
    ),
  },
  {
    id: "custom-plan",
    icon: "🤝",
    category: "plans",
    question: "Can I request a custom plan for my team?",
    answer: (
      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Yes — 360airo offers custom plans for teams with specific needs such
        as higher sending limits, dedicated infrastructure, or custom contract
        terms. Contact the 360airo sales team to discuss a tailored solution.
      </p>
    ),
  },
  {
    id: "extra-email-domains",
    icon: "📬",
    category: "plans",
    question: "Can I add extra email accounts or domains to my plan?",
    answer: (
      <div className="space-y-2">
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Yes — you can purchase additional email accounts and domains
          separately from your plan subscription. Pricing is per unit:
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            { icon: "🌐", label: "Domain", price: "$4 / month per domain",  badge: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30" },
            { icon: "📧", label: "Email",  price: "$3 / month per email",   badge: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30" },
          ].map((item) => (
            <div
              key={item.label}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${item.badge}`}
            >
              <span className="text-base">{item.icon}</span>
              <div>
                <p className="text-xs font-bold leading-none">{item.label}</p>
                <p className="text-xs opacity-80 mt-0.5">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "sending-limits",
    icon: "📊",
    category: "plans",
    question: "What happens if I exceed my plan's sending limits?",
    answer: (
      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        If you exceed your sending limit, you will need to upgrade your plan
        or wait until your next billing cycle for your quota to reset. 360airo
        will notify you when you are approaching your limit so you can act
        before sending is interrupted.
      </p>
    ),
  },
  {
    id: "email-domain-price",
    icon: "💡",
    category: "plans",
    question: "Does the price include email accounts and domain setup?",
    answer: (
      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        No — the subscription price includes access to 360airo platform
        features. Email accounts and domain setup are purchased separately
        as add-ons. Contact the 360airo support team or check the add-ons
        section for the latest pricing.
      </p>
    ),
  },

  // ── Account & Data ────────────────────────────────────────────────────────
  {
    id: "payment-fail",
    icon: "❌",
    category: "account",
    question: "What happens if my payment fails?",
    answer: (
      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        If a payment fails, 360airo will notify you immediately via email.
        You will have a grace period to update your payment details before
        your account is restricted or paused. Update your payment method from
        Settings → Billing to restore full account access.
      </p>
    ),
  },
  {
    id: "auto-renew",
    icon: "🔁",
    category: "account",
    question: "Will my subscription renew automatically?",
    answer: (
      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Yes — all 360airo subscriptions are set to auto-renew by default
        unless you cancel before the renewal date. You will receive a reminder
        email before your renewal date so you can review or cancel if needed.
      </p>
    ),
  },
  {
    id: "pause",
    icon: "⏸️",
    category: "account",
    question: "Can I pause my subscription?",
    answer: (
      <div className="space-y-2">
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          No — 360airo does not currently offer an option to pause
          subscriptions. If you need a break, you can cancel your
          subscription and reactivate it later when you are ready.
        </p>
        <NoteBlock type="warning">
          Your data is retained for 90 days after cancellation — you can
          reactivate and resume exactly where you left off.
        </NoteBlock>
      </div>
    ),
  },
  {
    id: "refund",
    icon: "💸",
    category: "account",
    question: "What is 360airo's refund policy?",
    answer: (
      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        360airo follows a no-refund policy for monthly plans. For annual
        plans, refunds may be considered on a case-by-case basis. If you
        believe you are eligible for a refund, reach out to the 360airo
        support team with your request.
      </p>
    ),
  },
  {
    id: "invoice",
    icon: "🧾",
    category: "account",
    question: "Can I get an invoice for my payment?",
    answer: (
      <div className="space-y-2">
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Yes — invoices are automatically generated for every payment and
          can be downloaded directly from the Billing section in your
          360airo dashboard.
        </p>
        <PathCrumbs steps={["⋯ Menu", "Billing", "Subscription", "Scroll down → Invoices"]} />
      </div>
    ),
  },
  {
    id: "cancel",
    icon: "🚫",
    category: "account",
    question: "What happens if I cancel my subscription?",
    answer: (
      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        If you cancel, you will continue to have full access to your plan
        features until the end of your current billing cycle. After that,
        your account will be paused. Your data is retained for 90 days
        after cancellation — export your data before cancelling to ensure
        nothing is lost.
      </p>
    ),
  },
  {
    id: "data-retention",
    icon: "💾",
    category: "account",
    question: "Will I lose my data if I cancel my subscription?",
    answer: (
      <div className="space-y-2">
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Your data will be retained for 90 days after cancellation. We
          strongly recommend exporting your data before cancelling to
          ensure you have a local copy of all campaigns, prospects, and
          sequences.
        </p>
        <NoteBlock type="success">
          Data is retained for 90 days — reactivate within this window
          to restore your full account without any data loss.
        </NoteBlock>
      </div>
    ),
  },
  {
    id: "update-billing",
    icon: "✏️",
    category: "account",
    question: "How do I update my billing details?",
    answer: (
      <div className="space-y-2">
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          You can update your payment method and billing details directly
          from the Billing section in your 360airo account at any time.
        </p>
        <PathCrumbs steps={["⋯ Menu", "Billing", "Subscription"]} />
      </div>
    ),
  },

  // ── Calling Credits ───────────────────────────────────────────────────────
  {
    id: "buy-calling",
    icon: "📞",
    category: "calling",
    question: "How do I buy calling credits? Are they included in the subscription?",
    answer: (
      <div className="space-y-2">
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Calling credits are not included in the standard subscription —
          they are purchased separately. If you are on a Sales Engagement
          plan, you can top up call credits by navigating to:
        </p>
        <PathCrumbs steps={["Billing", "Top Up Calling Credits"]} />
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Credits are deducted based on your actual usage — there is no
          automatic monthly deduction. Credits are only consumed when you
          make calls.
        </p>
      </div>
    ),
  },
  {
    id: "calling-usage",
    icon: "⏱️",
    category: "calling",
    question: "How are calling credits utilised?",
    answer: (
      <div className="space-y-2">
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Call credits are consumed based on your actual usage and do not
          expire or reset monthly with your subscription. Your balance rolls
          over until it is fully exhausted — there is no monthly deduction
          unless you make calls.
        </p>
        <div className="rounded-lg overflow-hidden border border-amber-200 dark:border-amber-500/30">
          <div className="px-4 py-2.5 border-b border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <p className="text-xs font-bold text-amber-700 dark:text-amber-300">
              📞 Example — $50 calling credit balance
            </p>
          </div>
          <div className="px-4 py-3 bg-white dark:bg-slate-800/30 space-y-1">
            {[
              { label: "UK / USA rate",     value: "$0.040 per minute" },
              { label: "$50 credit gives",  value: "≈ 1,250 minutes of talk time" },
              { label: "Credit expiry",     value: "None — rolls over until exhausted" },
              { label: "Monthly deduction", value: "None — only deducted when calls are made" },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between">
                <p className="text-xs text-slate-500 dark:text-slate-400">{row.label}</p>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{row.value}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-slate-400 dark:text-slate-500">
          Note: Call rates vary by country. Check the 360airo billing panel
          for the full per-country rate list.
        </p>
      </div>
    ),
  },
];

const relatedLinks: RelatedLink[] = [
  { label: "Change Subscription Plan", href: "/docs/billing/change-subscription-plan" },
  { label: "Referral Program",         href: "/docs/referral-program/referral-program" },
  { label: "Edit Role Permissions",    href: "/docs/agency-management/agency-team-permissions/edit-role-permissions" },
  { label: "Managing Agency",          href: "/docs/agency-management/managing-agency" },
];

// ─── FAQ Accordion Item ────────────────────────────────────────────────────────

function FAQItem({ faq, categoryMeta }: { faq: FAQ; categoryMeta: FAQCategory }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`rounded-xl overflow-hidden border transition-all
        ${open ? categoryMeta.border : "border-slate-200 dark:border-slate-700/60"}`}
    >
      <button
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center gap-3 px-5 py-4 text-left transition-colors
          ${open
            ? categoryMeta.bg
            : "bg-white dark:bg-slate-800/30 hover:bg-slate-50 dark:hover:bg-slate-800/50"
          }`}
      >
        <span
          className={`w-8 h-8 rounded-lg flex items-center justify-center text-lg flex-shrink-0
            ${open
              ? `bg-white dark:bg-slate-800/40 ${categoryMeta.style}`
              : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
            }`}
        >
          {faq.icon}
        </span>
        <p
          className={`flex-1 text-sm font-semibold leading-snug
            ${open ? categoryMeta.style : "text-slate-700 dark:text-slate-300"}`}
        >
          {faq.question}
        </p>
        <ChevronRight
          className={`w-4 h-4 flex-shrink-0 transition-transform duration-200
            ${open ? `rotate-90 ${categoryMeta.style}` : "text-slate-400 dark:text-slate-600"}`}
        />
      </button>
      {open && (
        <div className="px-5 py-4 bg-white dark:bg-slate-800/20
          border-t border-slate-100 dark:border-slate-700/40">
          {faq.answer}
        </div>
      )}
    </div>
  );
}

// ─── Page Component ────────────────────────────────────────────────────────────

export default function BillingFAQsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredFAQs =
    activeCategory === "all"
      ? faqs
      : faqs.filter((f) => f.category === activeCategory);

  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav aria-label="breadcrumb"
          className="flex items-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/docs/billing/change-subscription-plan"
            className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
            Billing
          </Link>
          <span>/</span>
          <span className="text-slate-500 dark:text-slate-400">Billing FAQs</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-100 to-violet-200
            dark:from-emerald-900/40 dark:to-violet-800/40 text-2xl">
            ❓
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Billing FAQs
          </h1>
        </div>

        <p className="text-base leading-relaxed mb-2 text-slate-600 dark:text-slate-400">
          Get answers to the most common billing questions for 360airo —
          covering payment methods, plan changes, invoices, calling credits,
          and account data policies.
        </p>

        <div className="flex items-center gap-4 mb-8 text-xs text-slate-400 dark:text-slate-500 flex-wrap">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Updated April 2026
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10
            text-emerald-700 dark:text-emerald-300 font-medium">
            <span>❓</span>
            <span>{faqs.length} questions answered</span>
          </div>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Category filter tabs */}
        <section className="mb-8" id="categories">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveCategory("all")}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs
                font-semibold transition-all border
                ${activeCategory === "all"
                  ? "bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 border-slate-800 dark:border-slate-200"
                  : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600"
                }`}
            >
              🗂️ All ({faqs.length})
            </button>
            {faqCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs
                  font-semibold transition-all border
                  ${activeCategory === cat.id
                    ? `${cat.border} ${cat.bg} ${cat.style}`
                    : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600"
                  }`}
              >
                {cat.icon} {cat.label} ({faqs.filter((f) => f.category === cat.id).length})
              </button>
            ))}
          </div>
        </section>

        {/* FAQ accordion list */}
        <section className="mb-10" id="faqs">
          <div className="space-y-3">
            {filteredFAQs.map((faq) => {
              const meta = faqCategories.find((c) => c.id === faq.category)!;
              return <FAQItem key={faq.id} faq={faq} categoryMeta={meta} />;
            })}
          </div>
        </section>

        {/* Still have questions CTA */}
        <section className="mb-10" id="support">
          <div className="flex items-center gap-4 p-5 rounded-xl
            border border-blue-200 dark:border-blue-500/30
            bg-blue-50 dark:bg-blue-500/10">
            <span className="text-3xl flex-shrink-0">💬</span>
            <div className="flex-1">
              <p className="text-sm font-bold text-blue-700 dark:text-blue-300 mb-1">
                Still have questions?
              </p>
              <p className="text-xs leading-relaxed text-blue-600 dark:text-blue-400 mb-3">
                Our 360airo support team is here to help with any billing
                questions not covered above — reach out anytime.
              </p>
              <a
                href="mailto:support@360airo.com"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs
                  font-bold transition-all
                  bg-blue-600 dark:bg-blue-500 text-white
                  hover:bg-blue-700 dark:hover:bg-blue-600"
              >
                Contact Support →
              </a>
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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/docs/billing/change-subscription-plan"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Change Subscription Plan
          </Link>
          <Link
            href="/docs/referral-program/referral-program"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Referral Program <ChevronRight className="w-4 h-4" />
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
            { href: "#categories", label: "🗂️ Categories" },
            { href: "#faqs",       label: "❓ All FAQs" },
            { href: "#support",    label: "💬 Contact Support" },
            { href: "#related",    label: "Related Articles" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs block py-0.5 transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Category pills */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            FAQ Categories
          </p>
          <div className="space-y-1.5">
            {faqCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg border
                  transition-all hover:shadow-sm text-left ${cat.border} ${cat.bg}`}
              >
                <span className="text-base flex-shrink-0">{cat.icon}</span>
                <span className={`text-xs font-bold ${cat.style}`}>{cat.label}</span>
                <span className={`ml-auto text-xs font-bold opacity-70 ${cat.style}`}>
                  {faqs.filter((f) => f.category === cat.id).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Quick access */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3
            text-slate-400 dark:text-slate-500">
            Quick Access
          </p>
          <div className="space-y-1.5">
            {[
              { icon: "🎁", label: "Free Trial" },
              { icon: "💸", label: "Refund Policy" },
              { icon: "💾", label: "Data Retention" },
              { icon: "📞", label: "Calling Credits" },
              { icon: "🧾", label: "Invoices" },
              { icon: "🧾", label: "GST / Tax" },
            ].map((item) => (
              <a
                key={item.label}
                href="#faqs"
                className="flex items-center gap-2 py-1 text-xs transition-colors
                  text-slate-500 dark:text-slate-400
                  hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700 space-y-3">
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-emerald-200 dark:border-emerald-500/30
            bg-emerald-50 dark:bg-emerald-500/10">
            <span className="text-sm flex-shrink-0">🎁</span>
            <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              14-day free trial available — no credit card required to
              get started with 360airo.
            </p>
          </div>
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-violet-200 dark:border-violet-500/30
            bg-violet-50 dark:bg-violet-500/10">
            <span className="text-sm flex-shrink-0">💾</span>
            <p className="text-xs leading-relaxed text-violet-700 dark:text-violet-300">
              Data retained for 90 days after cancellation — export
              before cancelling to avoid any data loss.
            </p>
          </div>
          <div className="flex items-start gap-2 p-3 rounded-lg
            border border-amber-200 dark:border-amber-500/30
            bg-amber-50 dark:bg-amber-500/10">
            <span className="text-sm flex-shrink-0">📞</span>
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              Calling credits never expire — balance rolls over until
              fully exhausted, no monthly resets.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}