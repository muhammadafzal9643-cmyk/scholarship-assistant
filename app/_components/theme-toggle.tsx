"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function ThemeToggle({ labels }: { labels: { light: string; dark: string } }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("scholar_theme");
    const initial =
      stored === "dark" || stored === "light"
        ? (stored as Theme)
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    setTheme(initial);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("scholar_theme", theme);
  }, [theme, mounted]);

  if (!mounted) {
    return <div className="h-9 w-[72px]" aria-hidden />;
  }

  return (
    <div
      role="group"
      aria-label="Theme"
      className="flex items-center rounded-full border border-zinc-200 bg-white p-0.5 dark:border-zinc-700 dark:bg-zinc-900"
    >
      {(["light", "dark"] as Theme[]).map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => setTheme(t)}
          aria-pressed={theme === t}
          className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            theme === t
              ? "bg-emerald-600 text-white"
              : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          }`}
        >
          {labels[t]}
        </button>
      ))}
    </div>
  );
}
