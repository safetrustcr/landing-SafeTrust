// Tiny i18n layer: English at "/", Spanish at "/es/".
// Astro components call `useTranslations(Astro.currentLocale)`;
// React islands receive the strings they need as a prop.
import en from "./en";
import es from "./es";
import { appCopy, sourceCodeLabels } from "./app";

export const languages = {
  en: { label: "English", short: "EN", path: "/" },
  es: { label: "Español", short: "ES", path: "/es/" },
} as const;

export type Lang = keyof typeof languages;
export type Dictionary = typeof en;

export const defaultLang: Lang = "en";

const dictionaries: Record<Lang, Dictionary> = { en, es };

export function getLang(locale: string | undefined): Lang {
  return locale && locale in languages ? (locale as Lang) : defaultLang;
}

export function useTranslations(locale: string | undefined) {
  const lang = getLang(locale);
  const dictionary = dictionaries[lang];
  return {
    ...dictionary,
    app: appCopy[lang],
    footer: {
      ...dictionary.footer,
      links: { ...dictionary.footer.links, sourceCode: sourceCodeLabels[lang] },
    },
  };
}
