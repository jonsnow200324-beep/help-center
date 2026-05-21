"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { Monitor, Sun, Moon, Check } from "lucide-react";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!mounted) return null;

  const options = [
    { label: "System", value: "system", icon: <Monitor className="w-4 h-4" /> },
    { label: "Light",  value: "light",  icon: <Sun className="w-4 h-4" /> },
    { label: "Dark",   value: "dark",   icon: <Moon className="w-4 h-4" /> },
  ];

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((p) => !p)}
        className="p-2 rounded-lg transition-all
          text-slate-500 dark:text-slate-400
          hover:bg-slate-100 dark:hover:bg-slate-800"
      >
        {resolvedTheme === "dark"
          ? <Moon className="w-5 h-5" />
          : <Sun className="w-5 h-5" />}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-44 rounded-xl z-50 py-2 shadow-lg
          bg-white dark:bg-slate-900
          border border-slate-200 dark:border-slate-700">
          <p className="text-xs px-4 py-1 font-medium text-slate-400 dark:text-slate-500">
            Color Scheme
          </p>
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => { setTheme(opt.value); setOpen(false); }}
              className="w-full flex items-center justify-between px-4 py-2 text-sm transition-all
                text-slate-700 dark:text-slate-300
                hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <span className="flex items-center gap-2">
                {opt.icon}
                {opt.label}
              </span>
              {theme === opt.value && <Check className="w-4 h-4 text-blue-500" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
