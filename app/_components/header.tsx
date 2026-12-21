import Link from "next/link";
import { getSessionUser } from "@/lib/auth";
import { getDictionary, type Locale } from "@/lib/i18n";
import { signOutAction } from "@/app/actions";
import ThemeToggle from "@/app/_components/theme-toggle";
import LocaleToggle from "@/app/_components/locale-toggle";

export default async function Header({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const user = await getSessionUser();

  const links = [
    { href: "/", label: t.nav.dashboard },
    { href: "/search", label: t.nav.search },
    { href: "/favorites", label: t.nav.favorites },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 font-bold text-white">
            S
          </span>
          <span className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            {t.appName}
          </span>
        </Link>

        <nav className="order-3 flex w-full gap-1 sm:order-none sm:w-auto" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-2">
          <LocaleToggle current={locale} />
          <ThemeToggle labels={t.theme} />
          {user ? (
            <form action={signOutAction}>
              <button
                type="submit"
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                {t.nav.signOut}
              </button>
            </form>
          ) : (
            <Link
              href="/sign-in"
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
            >
              {t.nav.signIn}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
