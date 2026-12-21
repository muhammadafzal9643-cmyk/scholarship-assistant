import Link from "next/link";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";
import { getSessionUser } from "@/lib/auth";
import { getFavorites } from "@/lib/queries";
import OpportunityCardView from "@/app/_components/opportunity-card";

export default async function FavoritesPage() {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const user = await getSessionUser();
  const favorites = user ? await getFavorites(user.id) : [];

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {t.favorites.title}
        </h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">{t.favorites.subtitle}</p>
      </section>

      {!user || favorites.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 p-10 text-center dark:border-zinc-700">
          <p className="font-medium text-zinc-700 dark:text-zinc-300">
            {!user ? t.auth.signInTitle : t.favorites.empty}
          </p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {!user ? t.auth.demoHint : t.favorites.emptyHint}
          </p>
          <Link
            href="/search"
            className="mt-4 inline-block rounded-lg bg-emerald-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
          >
            {t.favorites.browse}
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {favorites.map((opp) => (
            <OpportunityCardView
              key={opp.id}
              opportunity={opp}
              locale={locale}
              saved
              canSave
            />
          ))}
        </div>
      )}
    </div>
  );
}
