import data from "./data/luxury-sales.json";
import { whatsappHref } from "./service-data";
import { isListedSalePrice, selectLuxuryListings, priorityCommunities, type SaleFilters } from "./listing-curation";
export { priorityCommunities, type SaleFilters } from "./listing-curation";

export type LuxurySale = {
  id:string; title:string; community:string; address:string; type:"Villa"|"Townhouse"|"Penthouse";
  price:number; bedrooms:number; bathrooms:string; areaSqft:number; areaLabel:string; plotSqft?:number;
  status:"Ready"|"Off-plan"|"To confirm"; handover:string; paymentPlan:string; description:string; features:string[];
  furnishing:"Unfurnished"; checkedAt:string; images:{src:string;alt:string;caption:string}[];
};
export const luxurySales=(data as LuxurySale[]).filter(home=>isListedSalePrice(home.price)&&home.price>=15_000_000&&home.furnishing==="Unfurnished");
export const saleCommunities=[...priorityCommunities,...[...new Set(luxurySales.map(home=>home.community))].filter(c=>!priorityCommunities.includes(c)).sort()];
export const salePrice=(value:number)=>`AED ${(value / 1_000_000).toLocaleString("en-US", { maximumFractionDigits: 2 })}M`;
export const saleEnquiry=(home:LuxurySale)=>`/contact?text=${encodeURIComponent(`Hello Mark, I am interested in ${home.title}, ${home.community}, advertised at ${salePrice(home.price)}. Please confirm current availability, the asking price, photographs, layout, payment terms and viewing arrangements.`)}`;
export const saleWhatsapp=(home:LuxurySale)=>whatsappHref(`Hi Mark, please send me details on ${home.title}, ${home.community}, ${salePrice(home.price)}.`);
export function selectLuxurySales(filters:SaleFilters){
  return selectLuxuryListings(luxurySales,filters);
}
