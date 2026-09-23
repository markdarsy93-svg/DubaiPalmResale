import snapshot from "./data/developer-inventory.json";
export type StockProject = {name:string;developer:string;district:string;emirate:string;image:string;sourceUrl:string;completion:string;ownership:string;furnishing:string};
export type StockUnit = {id:string;projectId:string;number:string;type:string;layout?:string;bedrooms:number|null;size:number;price:number;pricePerSqft:number|null;height:string;floor:string;view:string};
export const inventory = snapshot as {checkedAt:string;projects:Record<string,StockProject>;units:StockUnit[];featured:string[];coverage:{projectsReviewed:number;projectsWithUnits:number;uponRequest:string[]}};
export const money=(n:number)=>`AED ${n.toLocaleString("en-US",{maximumFractionDigits:2})}`;
export const emirates = ["Dubai", "Abu Dhabi", "Ras Al Khaimah", "Sharjah", "Ajman", "Umm Al Quwain", "Fujairah"];
export const bedroomLabel=(n:number|null)=>n===null?"Not specified":n===0?"Studio":`${n} bedroom${n===1?"":"s"}`;
export const layoutLabel=(unit:StockUnit)=>unit.bedrooms===null?(unit.layout||"Commercial space"):bedroomLabel(unit.bedrooms);
export const checkedDate=new Date(`${inventory.checkedAt.slice(0,10)}T12:00:00Z`).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"Asia/Dubai"});
