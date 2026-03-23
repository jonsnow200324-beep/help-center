import Link from "next/link";

interface Props {
  icon: string;
  title: string;
  description: string;
  href: string;
  articleCount: number;
  gradient: string;
}

export default function CategoryCard({
  icon,
  title,
  description,
  href,
  articleCount,
  gradient,
}: Props) {
  return (
    <Link
      href={href}
      className="group block p-5 rounded-xl border border-slate-700/60 bg-slate-800/50 hover:border-blue-500/50 hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10"
    >
      {/* Icon */}
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-3 ${gradient}`}>
        {icon}
      </div>

      {/* Title */}
      <h3 className="font-semibold text-white text-base mb-1 group-hover:text-blue-400 transition-colors">
        {title}
      </h3>

      {/* Description */}
      <p className="text-slate-400 text-sm leading-relaxed mb-3 line-clamp-2">
        {description}
      </p>

      {/* Article Count */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">{articleCount} articles</span>
        <svg
          className="w-4 h-4 text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}
