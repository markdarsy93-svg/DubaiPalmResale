import data from "./data/luxury-sales.json";
import { isListedSalePrice, selectLuxuryListings, type SaleFilters } from "./listing-curation";
export { priorityCommunities, type SaleFilters } from "./listing-curation";

export type LuxurySale = {
  id:string; title:string; community:string; address:string; type:"Villa"|"Townhouse"|"Penthouse";
  price:number; bedrooms:number; bathrooms:string; areaSqft:number; areaLabel:string; plotSqft?:number;
  status:"Ready"|"Off-plan"|"To confirm"; handover:string; paymentPlan:string; description:string; features:string[];
  checkedAt:string; images:{src:string;alt:string;caption:string}[];
};
export const luxurySales=(data as LuxurySale[]).filter(home=>isListedSalePrice(home.price)&&home.price>=15_000_000);
export const salePrice=(value:number)=>`AED ${value.toLocaleString("en-US")}`;
export const saleEnquiry=(home:LuxurySale)=>`/contact?text=${encodeURIComponent(`Hello Mark & Alice, I am interested in ${home.title}, ${home.community}, advertised at ${salePrice(home.price)}. Please confirm current availability, the asking price, photographs, layout, payment terms and viewing arrangements.`)}`;
export function selectLuxurySales(filters:SaleFilters){
  return selectLuxuryListings(luxurySales,filters);
}
