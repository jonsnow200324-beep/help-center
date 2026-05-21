import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function MultichannelPage() {
  return (
    <div className="flex-1 px-12 py-10 max-w-4xl">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
        <Link href="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link>
        <span>/</span>
        <span className="text-slate-500 dark:text-slate-300">Multichannel Drip</span>
      </nav>

      {/* Title */}
      <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
        Multichannel Drip
      </h1>
      <p className="mb-8 leading-relaxed text-slate-600 dark:text-slate-400">
        Run outreach across Email, LinkedIn, WhatsApp, SMS, and Calls in a single automated campaign sequence.
      </p>

      {/* Card */}
      <Link
        href="/docs/multichannel/multichannel-drip-campaigns"
        className="group flex items-center justify-between p-5 rounded-xl transition-all
          border border-slate-200 dark:border-slate-700/60
          bg-slate-50 dark:bg-slate-800/40
          hover:border-blue-400/30 dark:hover:border-blue-500/30
          hover:bg-slate-100 dark:hover:bg-slate-800"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg
            bg-slate-200 dark:bg-slate-700">
            📡
          </div>
          <div>
            <p className="font-semibold text-sm transition-colors
              text-slate-900 dark:text-white
              group-hover:text-blue-600 dark:group-hover:text-blue-400">
              Multichannel Drip Campaigns
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Set up Email, LinkedIn, Call, WhatsApp & SMS sequences
            </p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 flex-shrink-0 transition-colors
          text-slate-400 dark:text-slate-500
          group-hover:text-blue-600 dark:group-hover:text-blue-400" />
      </Link>

    </div>
  );
}