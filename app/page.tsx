import Link from "next/link";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";
import { getSessionUser } from "@/lib/auth";
import { getDashboardStats, getFavoriteIds } from "@/lib/queries";
import { levelLabel, type DegreeLevel } from "@/lib/format";
import OpportunityCardView from "@/app/_components/opportunity-card";

export default async function DashboardPage() {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const [user, stats] = await Promise.all([getSessionUser(), getDashboardStats()]);
  const favoriteIds = await getFavoriteIds(user?.id ?? null);

  const cards = [
    { label: t.dashboard.totalOpportunities, value: stats.total },
    { label: t.dashboard.fundedOpportunities, value: stats.funded },
    { label: t.dashboard.universities, value: stats.universities },
    { label: t.dashboard.countries, value: stats.countryCount },
  ];

  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {t.dashboard.title}
        </h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">{t.dashboard.subtitle}</p>
      </section>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
          >
            <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{card.value}</p>
            <p className="mt-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">{card.label}</p>
          </div>
        ))}
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              {t.dashboard.closingSoon}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {t.dashboard.closingSoonSubtitle}
            </p>
          </div>
          <Link
            href="/search"
            className="rounded-lg border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            {t.dashboard.viewAll}
          </Link>
        </div>
        {stats.closingSoon.length === 0 ? (
          <p className="rounded-xl border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
            {t.search.noResults}
          </p>
        ) : (
          <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
            {stats.closingSoon.map((opp) => (
              <li key={opp.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 p-4">
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-500/30">
                  {levelLabel(opp.level as DegreeLevel)}
                </span>
                <span className="font-medium text-zinc-900 dark:text-zinc-100">{opp.title}</span>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">
                  {opp.universityName}
                </span>
                <span className="ms-auto text-sm font-semibold text-red-600 dark:text-red-400">
                  {opp.deadline} · {t.dashboard.daysLeft}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            {t.dashboard.recentlyAdded}
          </h2>
          <Link
            href="/search"
            className="rounded-lg border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            {t.dashboard.browseAll}
          </Link>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {stats.recent.slice(0, 4).map((opp) => (
            <OpportunityCardView
              key={opp.id}
              opportunity={opp}
              locale={locale}
              saved={favoriteIds.has(opp.id)}
              canSave={Boolean(user)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
