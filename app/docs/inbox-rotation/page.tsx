import Link from "next/link";

export default function Page() {
  return (
    <div className="flex">
      <article className="flex-1 px-12 py-10 max-w-4xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
          <span>/</span>
          <span className="text-slate-300">Coming Soon</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold text-white mb-3">Coming Soon</h1>
        <p className="text-slate-400 text-base mb-8 leading-relaxed">
          This article is being written. Check back soon!
        </p>
        <hr className="border-slate-700 mb-10" />

        {/* Placeholder */}
        <div className="p-8 rounded-2xl border border-slate-700/60 bg-slate-800/30 text-center">
          <div className="text-5xl mb-4">🚧</div>
          <h3 className="text-xl font-semibold text-white mb-2">Under Construction</h3>
          <p className="text-slate-400 mb-6">
            Our team is working on this documentation. It will be available soon.
          </p>
          <Link
            href="/"
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
          >
            ← Back to Help Center
          </Link>
        </div>

      </article>
    </div>
  );
}
 
