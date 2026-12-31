export type Lang = "es" | "en";

/** Texto en ambos idiomas. Un string simple se usa igual en los dos (nombres propios, tecnologías). */
export type Text = string | { es: string; en: string };

export interface Translate {
  (text: Text): string;
  (es: string, en: string): string;
}

export const tx = (es: string, en: string): Text => ({ es, en });

export const translate = (lang: Lang): Translate => (a: Text, en?: string) => {
  if (typeof a !== "string") return a[lang];
  return lang === "en" && en !== undefined ? en : a;
};
