import type { MetadataRoute } from "next";
import { locales, localizedPath } from "./i18n";
import { palmGuideSlugs } from "./palm-jebel-ali-guide-data";
import { serviceConfigs, type ServiceSlug } from "./service-data";
import { SITE_URL } from "./seo";
import { collectionUnits } from "./inventory-data";
import { rentals } from "./rental-data";
import { luxurySales } from "./luxury-sales";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-10-06T00:00:00+04:00");
  const serviceFrequency: Record<ServiceSlug, { changeFrequency: "weekly" | "monthly"; priority: number }> = {
    buy: { changeFrequency: "weekly", priority: 0.9 },
    sell: { changeFrequency: "weekly", priority: 0.9 },
    rent: { changeFrequency: "weekly", priority: 0.8 },
    mortgage: { changeFrequency: "monthly", priority: 0.7 },
    "property-management": { changeFrequency: "monthly", priority: 0.8 },
    snagging: { changeFrequency: "monthly", priority: 0.7 },
  };
  const serviceSlugs = Object.keys(serviceConfigs) as ServiceSlug[];
  const routes = [
    ...luxurySales.map(home => ({ path: `/homes/${home.id}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...rentals.map(rental => ({ path: `/rent/${rental.id}`, changeFrequency: "weekly" as const, priority: 0.7 })),
    { path: "/modon-nawayef-east", changeFrequency: "monthly" as const, priority: 0.8 },
    ...collectionUnits.map(unit => ({ path: `/properties/${unit.id}`, changeFrequency: "weekly" as const, priority: 0.7 })),
    { path: "/privacy", changeFrequency: "monthly" as const, priority: 0.2 },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/dubai-villa-communities", changeFrequency: "monthly" as const, priority: 0.95 },
    { path: "/advisors/mark-darsy", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/advisors/alice-al-raheb", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/new-launches", changeFrequency: "weekly" as const, priority: 1 },
    { path: "/palm-jebel-ali-frond-f", changeFrequency: "daily" as const, priority: 1 },
    ...palmGuideSlugs.map((slug) => ({
      path: `/${slug}`,
      changeFrequency: slug === "palm-jebel-ali-market-report-2026" ? "weekly" as const : "monthly" as const,
      priority: slug === "palm-jebel-ali-villas-for-sale" ? 1 : 0.9,
    })),
    ...locales.flatMap((locale) => [
    { path: localizedPath(locale), changeFrequency: "weekly" as const, priority: locale === "en" ? 1 : 0.9 },
    ...serviceSlugs.map((service) => ({ path: localizedPath(locale, service), ...serviceFrequency[service] })),
    ]),
  ];

  return routes.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
