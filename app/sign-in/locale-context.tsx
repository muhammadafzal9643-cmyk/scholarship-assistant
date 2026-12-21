"use client";

import { createContext, useContext } from "react";
import type { Dictionary } from "@/lib/i18n";

const LocaleContext = createContext<Dictionary | null>(null);

export function useLocaleContext(): Dictionary {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("LocaleContext missing");
  return value;
}

export default function LocaleProvider({
  dictionary,
  children,
}: {
  dictionary: Dictionary;
  children: React.ReactNode;
}) {
  return <LocaleContext.Provider value={dictionary}>{children}</LocaleContext.Provider>;
}
