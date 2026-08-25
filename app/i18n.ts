import type { ServiceSlug } from "./service-data";

export const locales = ["en", "ar", "fr", "ru", "zh", "tr"] as const;
export type Locale = (typeof locales)[number];

export const localeDetails: Record<Locale, { name: string; short: string; dir: "ltr" | "rtl"; og: string }> = {
  en: { name: "English", short: "EN", dir: "ltr", og: "en_AE" },
  ar: { name: "العربية", short: "AR", dir: "rtl", og: "ar_AE" },
  fr: { name: "Français", short: "FR", dir: "ltr", og: "fr_FR" },
  ru: { name: "Русский", short: "RU", dir: "ltr", og: "ru_RU" },
  zh: { name: "中文", short: "中文", dir: "ltr", og: "zh_CN" },
  tr: { name: "Türkçe", short: "TR", dir: "ltr", og: "tr_TR" },
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localizedPath(locale: Locale, page?: ServiceSlug) {
  const suffix = page ? `/${page}` : "";
  return locale === "en" ? suffix || "/" : `/${locale}${suffix}`;
}

export function languageAlternates(page?: ServiceSlug) {
  const englishPath = localizedPath("en", page);
  return Object.fromEntries([
    ...locales.map((locale) => [locale, localizedPath(locale, page)]),
    ["x-default", englishPath],
  ]);
}
