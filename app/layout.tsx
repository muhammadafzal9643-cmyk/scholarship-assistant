import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { getLocale } from "@/lib/locale";
import { dir, getDictionary } from "@/lib/i18n";
import Header from "@/app/_components/header";
import ThemeInit from "@/app/_components/theme-init";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ScholarPath — Global Scholarship & Career Assistant",
  description:
    "Find, evaluate and save M.Phil, MS, PhD and Post-Doc opportunities worldwide.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const htmlDir = dir(locale);

  return (
    <html lang={locale} dir={htmlDir} className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-zinc-50 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <ThemeInit />
        <Header locale={locale} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">{children}</main>
        <footer className="border-t border-zinc-200 py-6 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          {t.appName} — {t.tagline}
        </footer>
      </body>
    </html>
  );
}
