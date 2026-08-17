import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { LocalizedHome } from "../components/LocalizedHome";
import { homeCopy } from "../localized-home-data";
import { isLocale, languageAlternates, localeDetails, type Locale } from "../i18n";
import { SITE_NAME } from "../seo";

type LocalizedLocale = Exclude<Locale, "en">;

const localizedLocales: LocalizedLocale[] = ["ar", "fr", "ru", "zh", "tr"];

export function generateStaticParams() {
  return localizedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (locale === "en") return { alternates: { canonical: "/", languages: languageAlternates() } };

  const copy = homeCopy[locale];
  const title = `${copy.hero.title} ${copy.hero.emphasis}`;
  return {
    title,
    description: copy.hero.lede,
    alternates: { canonical: `/${locale}`, languages: languageAlternates() },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description: copy.hero.lede,
      url: `/${locale}`,
      siteName: SITE_NAME,
      type: "website",
      locale: localeDetails[locale].og,
      alternateLocale: localizedLocales.filter((item) => item !== locale).map((item) => localeDetails[item].og),
      images: [{ url: "/hero-dubai-villa.png", alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description: copy.hero.lede,
      images: ["/hero-dubai-villa.png"],
    },
  };
}

export default async function LocaleHomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (locale === "en") redirect("/");
  return <LocalizedHome locale={locale} />;
}
