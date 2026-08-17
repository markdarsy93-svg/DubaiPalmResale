import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ServicePage } from "../../components/ServicePage";
import { isLocale, languageAlternates, localeDetails, localizedPath, type Locale } from "../../i18n";
import { serviceConfigFor } from "../../localized-service-data";
import { SITE_NAME } from "../../seo";
import { serviceConfigs, type ServiceSlug } from "../../service-data";

type LocalizedLocale = Exclude<Locale, "en">;
const localizedLocales: LocalizedLocale[] = ["ar", "fr", "ru", "zh", "tr"];
const serviceSlugs = Object.keys(serviceConfigs) as ServiceSlug[];

function isServiceSlug(value: string): value is ServiceSlug {
  return value in serviceConfigs;
}

export function generateStaticParams() {
  return localizedLocales.flatMap((locale) => serviceSlugs.map((service) => ({ locale, service })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; service: string }> }): Promise<Metadata> {
  const { locale, service } = await params;
  if (!isLocale(locale) || !isServiceSlug(service)) notFound();

  const config = serviceConfigFor(locale, service);
  const title = `${config.title} ${config.emphasis}`;
  const canonical = localizedPath(locale, service);
  return {
    title,
    description: config.lede,
    alternates: { canonical, languages: languageAlternates(service) },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description: config.lede,
      url: canonical,
      siteName: SITE_NAME,
      type: "website",
      locale: localeDetails[locale].og,
      alternateLocale: localizedLocales.filter((item) => item !== locale).map((item) => localeDetails[item].og),
      images: [{ url: "/hero-dubai-villa.png", alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description: config.lede,
      images: ["/hero-dubai-villa.png"],
    },
  };
}

export default async function LocalizedServicePage({ params }: { params: Promise<{ locale: string; service: string }> }) {
  const { locale, service } = await params;
  if (!isLocale(locale) || !isServiceSlug(service)) notFound();
  if (locale === "en") redirect(`/${service}`);
  return <ServicePage locale={locale} config={serviceConfigFor(locale, service)} />;
}
