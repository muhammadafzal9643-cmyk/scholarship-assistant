"use client";

import { useTransition } from "react";
import { setLocale } from "@/app/actions";
import { LOCALES, LOCALE_LABELS, type Locale } from "@/lib/i18n";

export default function LocaleToggle({ current }: { current: Locale }) {
  const [pending, startTransition] = useTransition();

  return (
    <div
      role="group"
      aria-label="Language"
      className={`flex items-center rounded-full border border-zinc-200 bg-white p-0.5 dark:border-zinc-700 dark:bg-zinc-900 ${
        pending ? "opacity-60" : ""
      }`}
    >
      {LOCALES.map((locale) => (
        <button
          key={locale}
          type="button"
          disabled={pending}
          onClick={() => startTransition(() => setLocale(locale))}
          aria-pressed={current === locale}
          lang={locale}
          className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            current === locale
              ? "bg-emerald-600 text-white"
              : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          }`}
        >
          {LOCALE_LABELS[locale]}
        </button>
      ))}
    </div>
  );
}
