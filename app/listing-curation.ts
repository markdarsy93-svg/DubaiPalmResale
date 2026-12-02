export const MINIMUM_PRICE_GAP = 1_000_000;
export const MINIMUM_SALE_PRICE = 9_000_000;
export const isListedSalePrice = (price: number) => Number.isFinite(price) && price >= MINIMUM_SALE_PRICE;
export const priorityCommunities = ["Palm Jebel Ali", "Palm Jumeirah", "Jumeirah Islands", "Jumeirah Park", "Jebel Ali Village", "Al Furjan"];
export type SaleFilters={community:string;type:string;beds:string;budget:string;status:string;sort:string};
export function selectLuxuryListings<T extends {id:string;price:number;community:string;type:string;bedrooms:number;status:string;images?:readonly unknown[]}>(rows:readonly T[],filters:SaleFilters){
  const matching=rows.filter(h=>h.price>=15_000_000&&(!filters.community||h.community===filters.community)&&(!filters.type||h.type===filters.type)&&(!filters.beds||h.bedrooms>=Number(filters.beds))&&(!filters.budget||h.price<=Number(filters.budget))&&(!filters.status||h.status===filters.status));
  const communityRank=(community:string)=>{const index=priorityCommunities.indexOf(community);return index<0?priorityCommunities.length:index;};
  const priority=(a:T,b:T)=>communityRank(a.community)-communityRank(b.community)||Number(Boolean(b.images?.length))-Number(Boolean(a.images?.length))||b.price-a.price;
  const selected=curateListings(matching,[...matching].sort(priority).map(h=>h.id));
  return selected.sort((a,b)=>filters.sort==="low"?a.price-b.price:filters.sort==="high"?b.price-a.price:priority(a,b));
}
export const propertyTypes = ["Villa", "Townhouse", "Penthouse"] as const;
export const isCollectionType = (type: string) => propertyTypes.some(value => value === type);
export const isListedDeveloper = (developer: string) => !/reportage|heart\s+of\s+europe/i.test(developer);
export function isListedProject(project: { name: string; developer: string; district: string }) {
  const worldIslands = /\bworld\s+islands?\b/i.test(project.district);
  return isListedDeveloper(project.developer) && (!worldIslands || /^amali island$/i.test(project.name.trim()));
}

/** Keep source prices intact; select distinct price points before applying display sorting. */
export function curateListings<T extends { id: string; price: number }>(
  units: readonly T[],
  preferredIds: readonly string[] = [],
  reserved: readonly { id: string; price: number }[] = [],
): T[] {
  const selected: T[] = [];
  const candidates = [...units].sort((a, b) => a.price - b.price || a.id.localeCompare(b.id));
  const preferred = preferredIds.flatMap(id => candidates.find(unit => unit.id === id) || []);
  for (const unit of [...preferred, ...candidates]) {
    if ([...reserved, ...selected].every(other => other.id !== unit.id && Math.abs(other.price - unit.price) >= MINIMUM_PRICE_GAP)) selected.push(unit);
  }
  return selected.sort((a, b) => a.price - b.price || a.id.localeCompare(b.id));
}
