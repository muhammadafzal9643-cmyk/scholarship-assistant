export const LEVELS = ["mphil", "ms", "phd", "postdoc"] as const;

export type DegreeLevel = (typeof LEVELS)[number];

const LEVEL_LABELS: Record<DegreeLevel, string> = {
  mphil: "M.Phil",
  ms: "MS",
  phd: "PhD",
  postdoc: "Post-doc",
};

export function isLevel(value: string | undefined): value is DegreeLevel {
  return LEVELS.includes(value as DegreeLevel);
}

export function levelLabel(level: DegreeLevel): string {
  return LEVEL_LABELS[level];
}

export function formatDate(value: Date | string | null): string {
  if (!value) return "No deadline stored";
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatMoney(amount: number | null, currency: string | null): string {
  if (amount == null) return "Amount not stored";
  try {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: currency ?? "USD",
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${amount} ${currency ?? ""}`.trim();
  }
}

export function deadlineState(value: Date | string | null): "none" | "open" | "soon" | "closed" {
  if (!value) return "none";
  const date = typeof value === "string" ? new Date(value) : value;
  const today = new Date();
  const utcToday = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  const utcDeadline = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  const days = Math.round((utcDeadline - utcToday) / 86_400_000);
  if (days < 0) return "closed";
  if (days <= 30) return "soon";
  return "open";
}
