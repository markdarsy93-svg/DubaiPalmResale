import { curateListings, priorityCommunities } from "./listing-curation";

export type AppCollection = "buy" | "developer" | "rent";
export type AppProperty = {
  id: string; collection: AppCollection; title: string; community: string; emirate: string;
  developer?: string; type: string; bedrooms: number | null; price: number; size: number;
  areaLabel: string; status: string; image: string; imageLabel: string; href: string;
  checkedAt: string; payment?: string; floorPlan?: boolean;
};
export type AppFilters = { query: string; community: string; emirate: string; type: string; beds: string; budget: string; sort: string };
export const emptyAppFilters: AppFilters = { query: "", community: "", emirate: "", type: "", beds: "", budget: "", sort: "priority" };
export const SHORTLIST_KEY = "mark-alice-shortlist-v1";

export function parseShortlist(value: string | null): string[] {
  try {
    const parsed: unknown = JSON.parse(value || "[]");
    return Array.isArray(parsed) ? [...new Set(parsed.filter((id): id is string => typeof id === "string" && /^(buy|developer|rent):[a-zA-Z0-9_-]+$/.test(id)))].slice(0, 200) : [];
  } catch { return []; }
}

export function selectAppProperties(rows: AppProperty[], collection: AppCollection, filters: AppFilters): AppProperty[] {
  const query = filters.query.trim().toLowerCase();
  const matching = rows.filter(home => home.collection === collection
    && (!query || `${home.title} ${home.community} ${home.emirate} ${home.developer || ""}`.toLowerCase().includes(query))
    && (!filters.community || home.community === filters.community)
    && (!filters.emirate || home.emirate === filters.emirate)
    && (!filters.type || home.type === filters.type)
    && (!filters.beds || (home.bedrooms !== null && home.bedrooms >= Number(filters.beds)))
    && (!filters.budget || home.price <= Number(filters.budget)));
  const priority = (home: AppProperty) => {
    const index = priorityCommunities.indexOf(home.community);
    return index < 0 ? priorityCommunities.length : index;
  };
  const preferred = [...matching].sort((a, b) => priority(a) - priority(b) || Number(Boolean(b.image)) - Number(Boolean(a.image)) || b.price - a.price);
  const selected = collection === "rent" ? matching : curateListings(matching, collection === "buy" ? preferred.map(h => h.id) : []);
  return selected.sort((a, b) => filters.sort === "high" ? b.price - a.price : filters.sort === "size" ? b.size - a.size : filters.sort === "low" || collection !== "buy" ? a.price - b.price : priority(a) - priority(b) || Number(Boolean(b.image)) - Number(Boolean(a.image)) || b.price - a.price);
}
