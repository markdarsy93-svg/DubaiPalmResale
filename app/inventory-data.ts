import snapshot from "./data/developer-inventory.json";
export type StockProject = {name:string;developer:string;district:string;emirate:string;image:string;sourceUrl:string;completion:string;ownership:string;furnishing:string};
export type StockUnit = {id:string;projectId:string;number:string;type:string;bedrooms:number;size:number;price:number;pricePerSqft:number|null;height:string;floor:string;view:string};
export const inventory = snapshot as {checkedAt:string;projects:Record<string,StockProject>;units:StockUnit[];featured:string[];coverage:{projectsReviewed:number;projectsWithUnits:number;uponRequest:string[]}};
export const money=(n:number)=>`AED ${n.toLocaleString("en-US",{maximumFractionDigits:0})}`;
