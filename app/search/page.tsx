import Link from "next/link";
import { parseFilters, filtersToQuery } from "@/lib/filters";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";
import { getSessionUser } from "@/lib/auth";
import { searchOpportunities, getFacets, getFavoriteIds } from "@/lib/queries";
import { LEVELS, levelLabel } from "@/lib/format";
import type { DegreeLevel } from "@/lib/format";
import OpportunityCardView from "@/app/_components/opportunity-card";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const filters = parseFilters(params, "page");
  const locale = await getLocale();
  const t = getDictionary(locale);
  const [{ items, total, pages }, facets, user] = await Promise.all([
    searchOpportunities(filters),
    getFacets(),
    getSessionUser(),
  ]);
  const favoriteIds = await getFavoriteIds(user?.id ?? null);

  const clearQuery = filtersToQuery(filters, {
    q: undefined,
    level: undefined,
    field: undefined,
    country: undefined,
    funded: false,
    openOnly: true,
    page: 1,
  });

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {t.search.title}
        </h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">{t.search.subtitle}</p>
      </section>

      <form
        method="GET"
        action="/search"
        className="grid gap-3 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-3 dark:border-zinc-800 dark:bg-zinc-900"
      >
        <input type="hidden" name="form" value="1" />
        <div className="sm:col-span-2 lg:col-span-3">
          <label htmlFor="q" className="sr-only">
            {t.search.searchPlaceholder}
          </label>
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={filters.q ?? ""}
            placeholder={t.search.searchPlaceholder}
            className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder-zinc-500"
          />
        </div>

        <div>
          <label htmlFor="level" className="mb-1 block text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {t.search.level}
          </label>
          <select
            id="level"
            name="level"
            defaultValue={filters.level ?? ""}
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          >
            <option value="">{t.search.allLevels}</option>
            {LEVELS.map((level) => (
              <option key={level} value={level}>
                {levelLabel(level)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="field" className="mb-1 block text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {t.search.field}
          </label>
          <select
            id="field"
            name="field"
            defaultValue={filters.field ?? ""}
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          >
            <option value="">{t.search.allFields}</option>
            {facets.fields.map((field) => (
              <option key={field} value={field}>
                {field}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="country" className="mb-1 block text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {t.search.country}
          </label>
          <select
            id="country"
            name="country"
            defaultValue={filters.country ?? ""}
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          >
            <option value="">{t.search.allCountries}</option>
            {facets.countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:col-span-2 lg:col-span-3">
          <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              name="funded"
              value="1"
              defaultChecked={filters.funded}
              className="h-4 w-4 rounded border-zinc-300 text-emerald-600 focus:ring-emerald-500 dark:border-zinc-600 dark:bg-zinc-800"
            />
            {t.search.fundedOnly}
          </label>
          <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              name="open"
              value="1"
              defaultChecked={filters.openOnly}
              className="h-4 w-4 rounded border-zinc-300 text-emerald-600 focus:ring-emerald-500 dark:border-zinc-600 dark:bg-zinc-800"
            />
            {t.search.openOnly}
          </label>
          <div className="ms-auto flex gap-2">
            <Link
              href={`/search?${clearQuery}`}
              className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
            >
              {t.search.clearFilters}
            </Link>
            <button
              type="submit"
              className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
            >
              {t.search.applyFilters}
            </button>
          </div>
        </div>
      </form>

      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        {total} {t.search.results}
      </p>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 p-10 text-center dark:border-zinc-700">
          <p className="font-medium text-zinc-700 dark:text-zinc-300">{t.search.noResults}</p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{t.search.tryWidening}</p>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {items.map((opp) => (
            <OpportunityCardView
              key={opp.id}
              opportunity={opp}
              locale={locale}
              saved={favoriteIds.has(opp.id)}
              canSave={Boolean(user)}
            />
          ))}
        </div>
      )}

      {pages > 1 && (
        <nav className="flex items-center justify-center gap-2 pt-2" aria-label="Pagination">
          {filters.page > 1 && (
            <Link
              href={`/search?${filtersToQuery(filters, { page: filters.page - 1 })}`}
              className="rounded-lg border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              {t.search.previous}
            </Link>
          )}
          <span className="px-3 text-sm text-zinc-500 dark:text-zinc-400">
            {t.search.pageInfo.replace("{page}", String(filters.page)).replace("{pages}", String(pages))}
          </span>
          {filters.page < pages && (
            <Link
              href={`/search?${filtersToQuery(filters, { page: filters.page + 1 })}`}
              className="rounded-lg border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              {t.search.next}
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
