import data from "./data/property-details.json";
import type { StockUnit } from "./inventory-data";
import { developerMedia } from "./developer-media";

export type PaymentPlan = {id:string;name:string;description:string;milestones:{amount:string;timing:string}[]};
export type FloorDrawing = {label:string;url:string};
export type ProjectDetails = {completion:string;paymentPlans:PaymentPlan[];unitPlanKeys:Record<string,string|null>;unitPlanCounts?:Record<string,number>;images?:string[];documents?:{label:string;url:string}[]};
export const propertyDetails=data as {projects:Record<string,ProjectDetails>;layouts:Record<string,FloorDrawing[]>};
export function floorDrawings(unit:StockUnit){const official=developerMedia[unit.id]?.floorPlans;if(official?.length)return official;const key=propertyDetails.projects[unit.projectId]?.unitPlanKeys[unit.number];return key ? propertyDetails.layouts[key]||[] : [];}
export function handoverLabel(value:string){return value ? value.replace(/Q([1-4])\/(\d{4})/,"Q$1 $2") : "On request";}
export function paymentSummary(plans:PaymentPlan[]=[]){
  if(!plans.length)return "On request";
  if(plans.length>1)return `${plans.length} payment options`;
  const deposit=plans[0].milestones.find(m=>/^(down payment|on booking|booking)$/i.test(m.timing.trim())&&/^\d+(?:\.\d+)?%$/.test(m.amount.trim()));
  return deposit ? `${deposit.amount} down payment` : "View payment schedule";
}
