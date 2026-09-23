import Link from "next/link";
import { inventory, money, layoutLabel, type StockUnit } from "../inventory-data";
import { floorDrawings, handoverLabel, paymentSummary, propertyDetails } from "../property-details";
import { Arrow } from "./SiteChrome";

export default function PropertyCard({ unit }: { unit: StockUnit }) {
  const project = inventory.projects[unit.projectId];
  const details = propertyDetails.projects[unit.projectId];
  const drawings = floorDrawings(unit);
  return <article className="stockCard">
    <Link className="stockPhoto" href={`/properties/${unit.id}`} tabIndex={-1} aria-hidden="true"><img src={project.image} alt="" width="720" height="480" loading="lazy" /><span>Developer stock</span></Link>
    <div className="stockBody">
      <p className="stockLocation">{project.emirate}<span> / {project.district}</span></p>
      <h3><Link href={`/properties/${unit.id}`}>{project.name}</Link></h3>
      <p className="stockReference">{unit.type} · {project.developer}</p>
      <div className="stockSpecs"><span>{layoutLabel(unit)}</span><span>{unit.size.toLocaleString("en-US")} ft²</span></div>
      <p className="stockPrice">{money(unit.price)}</p>
      <dl className="stockExtra">
        <div><dt>Expected handover</dt><dd>{handoverLabel(details?.completion || project.completion)}</dd></div>
        <div><dt>Payment plan</dt><dd><Link href={`/properties/${unit.id}#payment-plan`}>{paymentSummary(details?.paymentPlans)}</Link></dd></div>
        <div><dt>Floor plan</dt><dd><Link href={`/properties/${unit.id}#floor-plan`}>{drawings.length ? "View floor plan" : "Request floor plan"} <Arrow /></Link></dd></div>
      </dl>
      <Link className="textLink" href={`/properties/${unit.id}`}>Discover this property <Arrow /></Link>
    </div>
  </article>;
}
