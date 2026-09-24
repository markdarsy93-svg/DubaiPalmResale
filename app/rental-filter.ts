import type {Rental} from "./rental-data";
export function selectRentals(rows:Rental[],type:string,community:string,maxRent:number,sort:string){
  return rows.filter(r=>(!type||r.type===type)&&(!community||r.community===community)&&r.annualRent<=maxRent)
    .sort((a,b)=>sort==="price-desc"?b.annualRent-a.annualRent:sort==="size-desc"?b.areaSqft-a.areaSqft:a.annualRent-b.annualRent);
}
