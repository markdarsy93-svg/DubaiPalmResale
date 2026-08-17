import type { Metadata } from "next";
import { languageAlternates, localeDetails, locales } from "./i18n";
import { serviceConfigs, type ServiceSlug } from "./service-data";

export const SITE_URL = "https://dubaipalmresale.com";
export const SITE_NAME = "Mark & Alice";

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  keywords: string[];
}): Metadata {
  const socialTitle = `${title} | ${SITE_NAME}`;
  const possibleSlug = path.replace(/^\//, "") as ServiceSlug;
  const page = possibleSlug in serviceConfigs ? possibleSlug : undefined;

  return {
    title,
    description,
    keywords,
    alternates: { canonical: path, languages: page ? languageAlternates(page) : languageAlternates() },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_AE",
      alternateLocale: locales.filter((locale) => locale !== "en").map((locale) => localeDetails[locale].og),
      images: [{ url: "/hero-dubai-villa.png", alt: "Luxury villa in Dubai" }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/hero-dubai-villa.png"],
    },
  };
}
