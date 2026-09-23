export const MINIMUM_PRICE_GAP = 1_000_000;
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
  reserved: readonly T[] = [],
): T[] {
  const selected: T[] = [];
  const candidates = [...units].sort((a, b) => a.price - b.price || a.id.localeCompare(b.id));
  const preferred = preferredIds.flatMap(id => candidates.find(unit => unit.id === id) || []);
  for (const unit of [...preferred, ...candidates]) {
    if ([...reserved, ...selected].every(other => other.id !== unit.id && Math.abs(other.price - unit.price) >= MINIMUM_PRICE_GAP)) selected.push(unit);
  }
  return selected.sort((a, b) => a.price - b.price || a.id.localeCompare(b.id));
}
