"use client";

import { createContext, useContext, useMemo } from "react";
import { translate, type Lang, type Translate } from "@/lib/lang";

const LangContext = createContext<Lang>("es");

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

/** Idioma de la página y función para elegir el texto que le toca. */
export function useLang(): { lang: Lang; t: Translate } {
  const lang = useContext(LangContext);
  return useMemo(() => ({ lang, t: translate(lang) }), [lang]);
}
