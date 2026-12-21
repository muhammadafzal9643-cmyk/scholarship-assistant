"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toggleFavorite } from "@/app/actions";

export default function SaveButton({
  opportunityId,
  initialSaved,
  canSave,
  labels,
  compact = false,
}: {
  opportunityId: string;
  initialSaved: boolean;
  canSave: boolean;
  labels: { save: string; saved: string; unsave: string };
  compact?: boolean;
}) {
  const [saved, setSaved] = useState(initialSaved);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function handleToggle() {
    if (!canSave) {
      router.push("/sign-in");
      return;
    }
    startTransition(async () => {
      const result = await toggleFavorite(opportunityId);
      if (result === "saved") setSaved(true);
      if (result === "removed") setSaved(false);
      if (result === "auth") router.push("/sign-in");
    });
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={pending}
      aria-pressed={saved}
      className={`inline-flex items-center gap-1.5 rounded-lg font-medium transition-colors disabled:opacity-60 ${
        compact ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm"
      } ${
        saved
          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20 hover:bg-emerald-100 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-500/30 dark:hover:bg-emerald-900"
          : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
      }`}
    >
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        className="h-4 w-4"
        fill={saved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.5 17.5l-4.2-2.9a2 2 0 00-2.3 0l-4.2 2.9V4.8a2 2 0 012-2h6.7a2 2 0 012 2z"
        />
      </svg>
      {saved ? labels.saved : labels.save}
    </button>
  );
}
