"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useState } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const allSpamWords: string[] = [
  "#1", "$$$", "100%", "100% free", "100% satisfied", "4u", "50% off",
  "Accept credit cards", "Acceptance", "Access", "Accordingly", "Act Now",
  "Act Now!", "Action", "Ad", "Additional Income", "Addresses",
  "Addresses on cd", "Affordable", "All Natural", "All New", "Amazed",
  "Amazing", "Amazing stuff", "Apply now", "Apply online", "As seen on",
  "Auto email removal", "Avoid", "Avoid Bankruptcy", "Bargain", "Be Amazed",
  "Be your own boss", "Being a member", "Beneficiary", "Best Price",
  "Beverage", "Big Bucks", "Billing", "Billing Address", "Billion",
  "Billion Dollars", "Bonus", "Boss", "Brand New Pager", "Bulk Email",
  "Buy", "Buy Direct", "Buying judgements", "Cable Converter", "Call",
  "Call free", "Call now", "Calling creditors", "Cancel", "Cancel at any time",
  "Cannot be combined with any other offer", "Can't live without",
  "Card accepted", "Cards accepted", "Cash", "Cash bonus", "Cashcashcash",
  "Casino", "Celebrity", "Cell phone cancer scam", "Cents on the dollar",
  "Certified", "Chance", "Cheap", "Check", "Check or money order",
  "Claims not to be selling anything", "Claims to be legal", "Clearance",
  "Click", "Click Below", "Click Here", "Click to remove", "Collect",
  "Collect child support", "Compare", "Compare rates",
  "Compete for your business", "Confidentiality on all orders",
  "Congratulations", "Consolidate debt and credit", "Consolidate your debt",
  "Copy accurately", "Copy dvds", "Cost", "Costs", "Credit",
  "Credit bureaus", "Credit card offers", "Cures", "Cures baldness",
  "Deal", "Dear email", "Dear friend", "Dear somebody", "Debt",
  "Diagnostics", "Dig up dirt on friends", "Direct email",
  "Direct marketing", "Discount", "Do it today", "Don't delete",
  "Don't hesitate", "Dormant", "Double your", "Double your cash",
  "Double your income", "Drastically reduced", "Earn", "Earn $",
  "Earn Cash", "Earn extra cash", "Earn per week", "Easy terms",
  "Eliminate bad credit", "Eliminate debt", "Email harvest",
  "Email marketing", "Exclusive deal", "Expect to earn", "Expire",
  "Explode your business", "Extra", "Extra cash", "Extra income",
  "Fantastic", "Fantastic deal", "Fast Viagra delivery", "Fast cash",
  "Financial freedom", "Financially independent", "For free",
  "For instant access", "For just $xxx", "For just $yyy", "For only",
  "For you", "Form", "Free", "Free access", "Free and free",
  "Free cell phone", "Free consultation", "Free dvd", "Free gift",
  "Free grant money", "Free hosting", "Free info", "Free installation",
  "Free instant", "Free investment", "Free leads", "Free membership",
  "Free money", "Free offer", "Free preview", "Free priority mail",
  "Free quote", "Free sample", "Free trial", "Free website", "Freedom",
  "Friend", "Full refund", "Get", "Get it now", "Get out of debt",
  "Get paid", "Get started now", "Gift certificate", "Give it away",
  "Giving away", "Giving it away", "Great", "Great offer", "Guarantee",
  "Guaranteed", "Have you been turned down?", "Hello", "Here", "Hidden",
  "Hidden assets", "Hidden charges", "Home", "Home based",
  "Home based business", "Home employment", "Homebased business",
  "Human growth hormone", "If only it were that easy",
  "Important information", "Important information regarding",
  "In accordance with laws", "Income", "Income from home",
  "Increase sales", "Increase traffic", "Increase your sales",
  "Incredible deal", "Info you requested", "Information you requested",
  "Instant", "Insurance", "Internet market", "Internet marketing",
  "Investment", "Investment decision", "It's effective", "Join millions",
  "Join millions of Americans", "Junk", "Laser printer", "Leave", "Legal",
  "Life", "Life insurance", "Lifetime", "Limited", "Limited time",
  "Limited time offer", "Limited time only", "Loan", "Loans",
  "Long distance phone number", "Lose", "Lose weight", "Lose weight spam",
  "Lower interest rate", "Lower monthly payment", "Lower monthly payments",
  "Lower your mortgage rate", "Lowest insurance rates",
  "Lowest interest rate", "Lowest price", "Luxury", "Luxury car",
  "Mail in order form", "Make $", "Make money", "Manipulative",
  "Marketing", "Marketing solutions", "Mass email", "Medicine", "Medium",
  "Meet singles", "Member", "Member stuff", "Message contains",
  "Message contains disclaimer", "Million", "Million dollars", "Miracle",
  "Mlm", "Money", "Money back", "Money making", "Month trial offer",
  "More internet traffic", "Mortgage", "Mortgage rates",
  "Multi level marketing", "Multilevel marketing", "Name", "Name Brand",
  "Never", "New customers only", "New domain extensions", "Nigerian",
  "No age restrictions", "No catch", "No claim forms", "No cost",
  "No credit check", "No disappointment", "No experience", "No fees",
  "No gimmick", "No gimmicks", "No hidden", "No hidden costs",
  "No interest", "No interests", "No inventory", "No investment",
  "No medical exams", "No middleman", "No obligation",
  "No purchase necessary", "No questions asked", "No selling",
  "No strings attached", "Not junk", "Not spam", "Now", "Now only",
  "Obligation", "Off shore", "Offer", "Offer expires", "Offers",
  "Offshore", "Once in a lifetime", "Once in lifetime",
  "One hundred percent free", "One hundred percent guaranteed", "One time",
  "One time mailing", "One-time", "Online biz opportunity", "Online degree",
  "Online marketing", "Online pharmacy", "Only", "Only $", "Open",
  "Opportunity", "Opt-in", "Order", "Order now", "Order shipped by",
  "Order status", "Order today", "Orders shipped by",
  "Orders shipped by shopper", "Outstanding values", "Passwords",
  "Pennies a day", "Per day", "Per week", "Performance", "Phone",
  "Please", "Please read", "Potential earnings", "Pre-approved",
  "Presently", "Price", "Prices", "Print form signature",
  "Print out and fax", "Priority mail", "Prize", "Prizes", "Problem",
  "Produced and sent out", "Profits", "Promise", "Promise you", "Purchase",
  "Pure Profit", "Pure profits", "Quote", "Rates", "Real thing",
  "Refinance", "Refinance home", "Refund", "Regarding", "Removal",
  "Removal instructions", "Remove", "Removes wrinkles", "Request",
  "Requires initial investment", "Reserves the right", "Reverses",
  "Reverses aging", "Risk free", "Risk-free", "Rolex", "Safeguard notice",
  "Sale", "Sales", "Sample", "Satisfaction", "Satisfaction guaranteed",
  "Save", "Save $", "Save big money", "Save money", "Save up to",
  "Score", "Score with babes", "Search engine listings", "Search engines",
  "Section 301", "See for yourself", "Sent in compliance", "Serious",
  "Serious cash", "Serious only", "Shopper", "Shopping spree",
  "Sign up free today", "Social security number", "Solution", "Spam",
  "Special promotion", "Stainless Steel", "Stock alert",
  "Stock disclaimer statement", "Stock pick", "Stop", "Stop snoring",
  "Strong buy", "Stuff on sale", "Subject to cash", "Subject to credit",
  "Subscribe", "Success", "Supplies", "Supplies are limited",
  "Tack action now", "Take action", "Talks about hidden charges", "Teen",
  "Tells you it's an ad", "Terms", "Terms and conditions",
  "The best rates", "The email asks for a credit card", "The following form",
  "They make a claim or claims that they're in accordance with spam law",
  "They try to keep your money no refund", "They're just giving it away",
  "This isn't junk", "This isn't spam", "This won't last", "Thousands",
  "Time limited", "Traffic", "Trial", "Trial unlimited", "U.S. dollars",
  "Undisclosed recipient", "University diplomas", "Unlimited",
  "Unlimited trial", "Unsecured credit", "Unsecured debt", "Unsolicited",
  "Urgent", "Vacation", "Vacation offers", "Valium", "Viagra", "Vicodin",
  "Visit our website", "Warranty", "We hate spam", "We honor all",
  "Web traffic", "Weekend getaway", "Weight", "Weight loss",
  "What are you waiting for?", "What's keeping you?",
  "While supplies last", "While you sleep", "Who really wins?",
  "Why pay more?", "Wife", "Will not believe your eyes", "Win", "Winner",
  "Winning", "Won", "Work at home", "Work from home", "Xanax",
  "You are a winner!", "You have been selected!", "Your income",
  "You're a winner!",
];

const relatedLinks = [
  { label: "Reply Rate Cheat Sheet",           href: "/docs/campaigns/reply-rate-cheat-sheet" },
  { label: "Avoid Spam Cheat Sheet",           href: "/docs/campaigns/avoid-spam-cheat-sheet" },
  { label: "Best Practices for Cold Emailing", href: "/docs/campaigns/cold-email-best-practices" },
  { label: "Open Rate Cheat Sheet",            href: "/docs/campaigns/open-rate-cheat-sheet" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CommonSpamTriggerWordsPage() {
  const [search, setSearch] = useState("");

  const filtered =
    search.trim().length > 0
      ? allSpamWords.filter((w) =>
          w.toLowerCase().includes(search.toLowerCase())
        )
      : allSpamWords;

  return (
    <div className="flex bg-white dark:bg-slate-900 min-h-screen">
      <article className="flex-1 px-8 md:px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-8 flex-wrap">
          <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/docs" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Docs</Link>
          <span>/</span>
          <Link href="/docs/campaigns" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Campaigns</Link>
          <span>/</span>
          <span className="text-slate-400 dark:text-slate-500">Common Spam-Trigger Words</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-red-100 to-orange-200 dark:from-red-900/40 dark:to-orange-800/40 text-2xl">
            🚨
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Common Spam-Trigger Words
          </h1>
        </div>

        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400 mb-2">
          Avoid spam filters and improve your 360airo campaign deliverability by steering clear of
          these flagged words and phrases in your email subject lines and body copy.
        </p>

        <div className="flex items-center gap-3 mb-8 flex-wrap">
          <span className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Updated April 2026
          </span>
          <span className="px-2.5 py-1 rounded-full border border-red-200 dark:border-red-500/30
            bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-300 text-xs font-bold">
            🚨 {allSpamWords.length}+ flagged words
          </span>
        </div>

        <hr className="mb-10 border-slate-200 dark:border-slate-700" />

        {/* Intro note */}
        <div className="flex items-start gap-2 p-3 rounded-lg border mb-8
          border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10">
          <span className="text-sm flex-shrink-0">⚠️</span>
          <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
            To help you craft the perfect email, we have listed down common words and phrases that
            get your emails caught by spam filters. You should try to avoid using these in your
            email&apos;s subject line and body copy.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none">
            🔍
          </span>
          <input
            type="text"
            placeholder={`Search ${allSpamWords.length}+ trigger words...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-10 py-2.5 text-sm rounded-xl
              border border-slate-300 dark:border-slate-600
              bg-white dark:bg-slate-800/60
              text-slate-700 dark:text-slate-300
              placeholder-slate-400 dark:placeholder-slate-500
              focus:outline-none focus:ring-2 focus:ring-red-400 dark:focus:ring-red-500
              transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2
                text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
            >
              ✕
            </button>
          )}
        </div>

        {/* Word list */}
        <section className="mb-10" id="word-list">
          {search.trim().length > 0 && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              {filtered.length} result{filtered.length !== 1 ? "s" : ""} for{" "}
              <span className="font-bold text-red-600 dark:text-red-400">&ldquo;{search}&rdquo;</span>
            </p>
          )}

          {filtered.length === 0 ? (
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No trigger words found matching{" "}
                <span className="font-bold text-slate-700 dark:text-slate-300">&ldquo;{search}&rdquo;</span>
                {" "}— this word is likely safe to use.
              </p>
            </div>
          ) : (
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700/60
              bg-slate-50 dark:bg-slate-800/40">
              <div className="columns-2 sm:columns-3 md:columns-4 gap-x-4">
                {filtered.map((word) => (
                  <p
                    key={word}
                    className="text-sm text-slate-700 dark:text-slate-300 py-0.5 break-inside-avoid
                      border-b border-slate-100 dark:border-slate-700/50 last:border-0"
                  >
                    {word}
                  </p>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Safe alternatives */}
        <section className="mb-10" id="safe-alternatives">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
            Safe Alternatives
          </h2>
          <div className="rounded-xl overflow-hidden border border-emerald-200 dark:border-emerald-500/30">
            <div className="flex items-center gap-3 px-5 py-3
              border-b border-emerald-200 dark:border-emerald-500/30
              bg-emerald-50 dark:bg-emerald-500/10">
              <span className="text-lg">✅</span>
              <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                Replace these with safer alternatives
              </p>
            </div>
            <div className="divide-y divide-emerald-100 dark:divide-emerald-500/20">
              {[
                { avoid: "Free",                  use: "Complimentary / No-cost" },
                { avoid: "Guaranteed",            use: "Backed by / Supported by" },
                { avoid: "Click Here",            use: "See how it works / Learn more" },
                { avoid: "Act Now",               use: "When you're ready / If it makes sense" },
                { avoid: "Make money",            use: "Improve revenue / Drive growth" },
                { avoid: "Limited time",          use: "Available until [date]" },
                { avoid: "Amazing / Incredible",  use: "Effective / Proven / Practical" },
                { avoid: "You're a winner!",      use: "You've been selected / You qualify" },
                { avoid: "Not spam",              use: "(Never needed — earn trust through content)" },
                { avoid: "Urgent",                use: "Heads up / Quick note" },
              ].map((row, i) => (
                <div
                  key={row.avoid}
                  className={`grid grid-cols-2 gap-4 px-5 py-3 text-xs font-mono
                    ${i % 2 === 0 ? "bg-white dark:bg-slate-800/30" : "bg-emerald-50/50 dark:bg-emerald-500/5"}`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-red-500 font-bold flex-shrink-0">✕</span>
                    <span className="text-red-600 dark:text-red-400">{row.avoid}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold flex-shrink-0">→</span>
                    <span className="text-emerald-700 dark:text-emerald-300">{row.use}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related */}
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
                  hover:border-red-400/30 dark:hover:border-red-500/30
                  hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300
                  group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                  {link.label}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 text-slate-400
                  group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors" />
              </Link>
            ))}
          </div>
        </section>

        {/* Feedback */}
        <div className="pt-8 mb-8 flex items-center justify-between
          border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-400">Did this page help you?</p>
          <div className="flex gap-3">
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400
              hover:border-green-500 hover:text-green-600 dark:hover:text-green-400">
              👍 Yes
            </button>
            <button className="px-4 py-1.5 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400
              hover:border-red-500 hover:text-red-600 dark:hover:text-red-400">
              👎 No
            </button>
          </div>
        </div>

        {/* Prev / Next */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <Link
            href="/docs/campaigns/reply-rate-cheat-sheet"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            ← Reply Rate Cheat Sheet
          </Link>
          <Link
            href="/docs/campaigns/avoid-spam-cheat-sheet"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all
              border border-slate-300 dark:border-slate-700
              text-slate-600 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-white
              hover:border-slate-400 dark:hover:border-slate-500"
          >
            Avoid Spam Cheat Sheet <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </article>
    </div>
  );
}