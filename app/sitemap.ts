import type { MetadataRoute } from "next";
import { locales, localizedPath } from "./i18n";
import { serviceConfigs, type ServiceSlug } from "./service-data";
import { SITE_URL } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-08-20T00:00:00+04:00");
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
    { path: "/palm-jebel-ali-frond-f", changeFrequency: "daily" as const, priority: 1 },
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
