import data from "./data/rental-inventory.json";
export type Rental = {
  id:string; purpose:"rent"; currency:"AED"; period:"year";
  title:string; community:string; emirate:string; type:"Villa"|"Townhouse"|"Penthouse";
  bedrooms:number; bathrooms:string; annualRent:number; areaSqft:number; areaLabel:string; plotSqft?:number;
  furnishing:"Unfurnished"; cheques:number; checkedAt:string; description:string; features:string[]; images:{src:string;alt:string}[];
};
export const rentals=data as Rental[];
export const annualPrice=(value:number)=>`AED ${value.toLocaleString("en-US")} / year`;
export const rentalEnquiry=(r:Rental)=>`/contact?text=${encodeURIComponent(`Hello Mark & Alice, please confirm the unfurnished ${r.bedrooms}-bedroom ${r.type.toLowerCase()} at ${r.title}, ${r.community}, advertised at ${annualPrice(r.annualRent)}. Please confirm current availability, photographs, viewing arrangements and tenancy terms.`)}`;
