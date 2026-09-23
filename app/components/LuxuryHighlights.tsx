import Link from "next/link";
import { inventory, luxuryFeatured, money, layoutLabel, checkedDate } from "../inventory-data";
import { handoverLabel } from "../property-details";
import { Arrow } from "./SiteChrome";

export default function LuxuryHighlights() {
  return <section className="luxuryHighlights section" id="super-luxury" aria-labelledby="luxury-title">
    <header className="sectionHead shell"><div><p className="eyebrow">The private selection / 01</p><h2 id="luxury-title">Super luxury.<br /><em>Extraordinary by nature.</em></h2></div><div className="luxuryIntroduction"><p>Island settings, landmark addresses and exceptional scale. Three standout homes from our developer collection.</p><Link className="textLink" href="/new-launches">Explore the collection <Arrow /></Link></div></header>
    <div className="luxuryHighlightsGrid shell">{luxuryFeatured.map((unit, index) => {
      const project = inventory.projects[unit.projectId];
      return <article className={`luxuryHighlight luxuryHighlight${index}`} key={unit.id}>
        <Link className="luxuryHighlightImage" href={`/properties/${unit.id}`} tabIndex={-1} aria-hidden="true"><img src={project.image} alt="" width="900" height="700" loading="lazy" /><span>{index === 0 ? "Island living" : index === 1 ? "Palm Jumeirah" : "Abu Dhabi collection"}</span></Link>
        <div className="luxuryHighlightBody"><p className="eyebrow">{project.emirate} / {project.district}</p><h3><Link href={`/properties/${unit.id}`}>{project.name}</Link></h3><p className="luxuryHighlightSpecs">{layoutLabel(unit)} <span>·</span> {unit.size.toLocaleString("en-US")} ft² <span>·</span> {handoverLabel(project.completion)}</p><div className="luxuryHighlightBottom"><p>{money(unit.price)}</p><Link href={`/properties/${unit.id}`} aria-label={`Discover ${project.name}`}><Arrow /></Link></div></div>
      </article>;
    })}</div>
    <p className="luxuryFootnote shell">Developer stock · Checked {checkedDate}. Availability and price subject to confirmation. Images show the project.</p>
  </section>;
}
