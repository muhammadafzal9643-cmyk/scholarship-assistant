import { isLevel, type DegreeLevel } from "@/lib/format";

export const PAGE_SIZE = 10;

export type SearchFilters = {
  q?: string;
  level?: DegreeLevel;
  field?: string;
  country?: string;
  funded: boolean;
  openOnly: boolean;
  withinDays?: number;
  page: number;
};

type ParamSource = Record<string, string | string[] | undefined>;

function one(value: string | string[] | undefined): string | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  const trimmed = raw?.trim();
  return trimmed ? trimmed : undefined;
}

export function parseFilters(source: ParamSource, mode: "page" | "api"): SearchFilters {
  const submitted = one(source.form) === "1";
  const open = one(source.open) === "1";
  const within = Number(one(source.within));
  const page = Number(one(source.page));
  const level = one(source.level);

  return {
    q: one(source.q),
    level: isLevel(level) ? level : undefined,
    field: one(source.field),
    country: one(source.country),
    funded: one(source.funded) === "1",
    openOnly: mode === "api" ? open : submitted ? open : true,
    withinDays: [30, 90, 180].includes(within) ? within : undefined,
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

export function filtersFromRequest(url: URL): SearchFilters {
  return parseFilters(Object.fromEntries(url.searchParams.entries()), "api");
}

export function filtersToQuery(
  filters: SearchFilters,
  overrides: Partial<SearchFilters> & { form?: boolean } = {},
): string {
  const next = { ...filters, ...overrides };
  const params = new URLSearchParams();
  params.set("form", "1");
  if (next.q) params.set("q", next.q);
  if (next.level) params.set("level", next.level);
  if (next.field) params.set("field", next.field);
  if (next.country) params.set("country", next.country);
  if (next.funded) params.set("funded", "1");
  if (next.openOnly) params.set("open", "1");
  if (next.withinDays) params.set("within", String(next.withinDays));
  if (next.page > 1) params.set("page", String(next.page));
  return params.toString();
}
