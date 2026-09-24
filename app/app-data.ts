import { luxurySales } from "./luxury-sales";
import { collectionUnits, inventory } from "./inventory-data";
import { rentals } from "./rental-data";
import { floorDrawings, handoverLabel, paymentSummary, propertyDetails } from "./property-details";
import type { AppProperty } from "./app-model";

// A public projection of the website catalogue: no source URLs, broker names or unit numbers.
export const appProperties: AppProperty[] = [
  ...luxurySales.map(home => ({
    id: `buy:${home.id}`, collection: "buy" as const, title: home.title, community: home.community,
    emirate: "Dubai", type: home.type, bedrooms: home.bedrooms, price: home.price, size: home.areaSqft,
    areaLabel: home.areaLabel, status: `${home.status} · Unfurnished`, image: home.images[0]?.src || "", imageLabel: home.images[0]?.caption || "",
    href: `/homes/${home.id}`, checkedAt: home.checkedAt,
  })),
  ...collectionUnits.map(unit => {
    const project = inventory.projects[unit.projectId];
    const details = propertyDetails.projects[unit.projectId];
    return {
      id: `developer:${unit.id}`, collection: "developer" as const, title: project.name,
      community: project.district, emirate: project.emirate, developer: project.developer,
      type: unit.type, bedrooms: unit.bedrooms, price: unit.price, size: unit.size, areaLabel: "Listed property area",
      status: handoverLabel(details?.completion || project.completion), image: project.image,
      imageLabel: "Project imagery · May be an architectural illustration", href: `/properties/${unit.id}`,
      checkedAt: inventory.checkedAt, payment: paymentSummary(details?.paymentPlans), floorPlan: floorDrawings(unit).length > 0,
    };
  }),
  ...rentals.filter(home => home.furnishing === "Unfurnished").map(home => ({
    id: `rent:${home.id}`, collection: "rent" as const, title: home.title, community: home.community,
    emirate: home.emirate, type: home.type, bedrooms: home.bedrooms, price: home.annualRent, size: home.areaSqft,
    areaLabel: home.areaLabel, status: "Unfurnished", image: home.images[0]?.src || "", imageLabel: home.images[0]?.alt || "",
    href: `/rent/${home.id}`, checkedAt: home.checkedAt,
  })),
];
