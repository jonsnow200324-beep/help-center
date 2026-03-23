import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function MultichannelPage() {
  return (
    <div className="flex-1 px-12 py-10 max-w-4xl">
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
        <Link href="/" className="hover:text-blue-400">Home</Link>
        <span>/</span>
        <span className="text-slate-300">Multichannel Drip</span>
      </nav>
      <h1 className="text-3xl font-bold text-white mb-3">Multichannel Drip</h1>
      <p className="text-slate-400 mb-8 leading-relaxed">
        Run outreach across Email, LinkedIn, WhatsApp, SMS, and Calls in a single automated campaign sequence.
      </p>
      <Link
        href="/docs/multichannel/multichannel-drip-campaigns"
        className="flex items-center justify-between p-5 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:border-blue-500/30 hover:bg-slate-800 transition-all group"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-slate-700 flex items-center justify-center text-lg">📡</div>
          <div>
            <p className="text-white font-semibold text-sm group-hover:text-blue-400 transition-colors">
              Multichannel Drip Campaigns
            </p>
            <p className="text-slate-400 text-xs">Set up Email, LinkedIn, Call, WhatsApp & SMS sequences</p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 flex-shrink-0" />
      </Link>
    </div>
  );
}
