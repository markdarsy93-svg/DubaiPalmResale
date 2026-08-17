import type { MetadataRoute } from "next";
import { SITE_URL } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-08-17T00:00:00+04:00");
  const routes = [
    ["", "weekly", 1],
    ["/buy", "weekly", 0.9],
    ["/sell", "weekly", 0.9],
    ["/rent", "weekly", 0.8],
    ["/mortgage", "monthly", 0.7],
    ["/property-management", "monthly", 0.8],
    ["/snagging", "monthly", 0.7],
  ] as const;

  return routes.map(([path, changeFrequency, priority]) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
