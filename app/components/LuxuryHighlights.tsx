import CurrencyEstimate from "./CurrencyEstimate";
import Link from "next/link";
import { inventory, luxuryFeatured, money, layoutLabel, checkedDate } from "../inventory-data";
import { handoverLabel } from "../property-details";

import DepthImage from "./DepthImage";

export default function LuxuryHighlights() {
  return <section className="luxuryHighlights section" id="super-luxury" aria-labelledby="luxury-title">
    <header className="sectionHead shell"><div><p className="eyebrow">The super-luxury collection / 01</p><h2 id="luxury-title">The exceptional<br /><em>few.</em></h2></div><div className="luxuryIntroduction"><p>Island settings, landmark addresses and exceptional scale. Three standout homes from our developer collection.</p><Link className="textLink" href="/new-launches">View the portfolio </Link></div></header>
    <div className="luxuryHighlightsGrid shell">{luxuryFeatured.map((unit, index) => {
      const project = inventory.projects[unit.projectId];
      return <article className={`luxuryHighlight luxuryHighlight${index}`} key={unit.id}>
        <Link className="luxuryHighlightImage" href={`/properties/${unit.id}`} tabIndex={-1} aria-hidden="true"><DepthImage src={project.image} /><span>{index === 0 ? "Island living" : index === 1 ? "Palm Jumeirah" : "Abu Dhabi collection"}</span></Link>
        <div className="luxuryHighlightBody"><p className="eyebrow">{project.emirate} / {project.district}</p><h3><Link href={`/properties/${unit.id}`}>{project.name}</Link></h3><p className="luxuryHighlightSpecs">{layoutLabel(unit)} <span>·</span> {unit.size.toLocaleString("en-US", { maximumFractionDigits: 0 })} ft² <span>·</span> {handoverLabel(project.completion)}</p><div className="luxuryHighlightBottom"><p>{money(unit.price)}<CurrencyEstimate aed={unit.price}/></p><Link href={`/properties/${unit.id}`} className="textLink" aria-label={`Discover ${project.name}`}>Explore</Link></div></div>
      </article>;
    })}</div>
    <p className="luxuryFootnote shell">Developer stock · Checked {checkedDate}. Availability and price subject to confirmation. Images show the project.</p>
  </section>;
}
