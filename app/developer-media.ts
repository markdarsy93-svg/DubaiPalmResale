import data from "./data/developer-media.json";

export type DeveloperMedia = {
  developer: string;
  checkedAt: string;
  sourceUrl: string;
  tourUrl: string;
  video: string;
  images: {url: string; label: string}[];
  floorPlans: {url: string; label: string}[];
};
// Media is keyed to the exact stock record; never inferred from bedroom count.
export const developerMedia = data as Record<string, DeveloperMedia>;
