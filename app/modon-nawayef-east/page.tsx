import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, SiteHeader, SiteFooter, FloatingWhatsapp } from "../components/SiteChrome";
import { modonEast } from "../modon-media";
import { whatsappHref } from "../service-data";

export const metadata: Metadata = {
  title: "Modon Nawayef East | Hudayriyat Island Villas",
  description: "Explore Modon’s Nawayef East on Hudayriyat Island, Abu Dhabi: official project film, villa renderings and interactive virtual tour. Enquire with Mark & Alice.",
  alternates: { canonical: "/modon-nawayef-east" },
};
const enquiry = "Hello Mark & Alice, I am interested in Modon’s Nawayef East on Hudayriyat Island. Please confirm available villas, current prices, floor plans, payment terms and handover dates.";

export default function ModonNawayefEast() {
  return <main className="propertyPage modonPage">
    <SiteHeader/>
    <header className="modonHero">
      <img src={modonEast.images[0].url} alt="Nawayef East Mediterranean villa — Modon architectural visualisation" width="1600" height="900" fetchPriority="high"/>
      <div className="shell"><Link className="modonBack" href="/new-launches">← The property collection</Link><p className="eyebrow">Modon / Hudayriyat Island / Abu Dhabi</p><h1>Nawayef<br/><em>East.</em></h1><p className="modonHeroLine">A new perspective on island living.</p><a className="button dark" href="#modon-film">Discover the film <span aria-hidden="true">▷</span></a></div>
      <span className="modonHeroCredit">Architectural visualisation / Modon</span>
    </header>
    <section className="modonIntroduction shell section">
      <div><p className="eyebrow">The Modon collection</p><h2>An elevated<br/><em>way to live.</em></h2></div>
      <div><p>Light-filled rooms, sculpted gardens and a hillside setting on Hudayriyat Island. Nawayef East brings together villas and mansions in a coastal Abu Dhabi community.</p><p>Explore the architecture and interiors below, then speak to Mark &amp; Alice about the right home for you.</p><p className="modonEnquiryNote">Project showcase · Individual availability on enquiry</p></div>
    </section>
    <section className="modonFacts shell" aria-labelledby="modon-facts-heading">
      <div><p className="eyebrow">East Hill / Homes collection</p><h3 id="modon-facts-heading">The finer details.</h3><p>Modon’s published project guide. Current unit prices and terms require confirmation.</p></div>
      <dl><div><dt>Villas</dt><dd>4–5 bedrooms</dd></div><div><dt>Published starting price</dt><dd>AED 6.6M</dd></div><div><dt>Published area range</dt><dd>370–468 m²</dd></div><div><dt>Payment plan</dt><dd>40 / 60</dd></div><div><dt>Handover</dt><dd>Confirm on enquiry</dd></div><div><dt>Individual floor plans</dt><dd>Request your shortlist</dd></div></dl>
      <a className="textLink" href={whatsappHref(enquiry)} target="_blank" rel="noreferrer">Request current availability <Arrow/></a>
    </section>
    <section className="modonMedia shell section" id="modon-film" aria-labelledby="modon-film-heading">
      <header className="sectionHead"><div><p className="eyebrow">The official Modon film</p><h2 id="modon-film-heading">See the<br/><em>vision unfold.</em></h2></div><p>An architectural introduction to Nawayef East and its island setting.</p></header>
      <figure className="developerFilm"><video src={modonEast.video} poster={modonEast.images[0].url} controls playsInline preload="none" aria-label="Nawayef East official Modon project film"/><figcaption>Nawayef East · Official project film / Modon <a href={modonEast.source} target="_blank" rel="noreferrer">View developer source <Arrow/></a></figcaption></figure>
      <div className="developerTourLink"><div><p className="eyebrow">The World of Modon</p><h3>Explore the island in 3D.</h3><p>Open Modon’s interactive Hudayriyat experience, with the East Hill zone selected, to discover the community and its surroundings.</p></div><a className="button dark" href={modonEast.tour} target="_blank" rel="noreferrer">Explore in 3D <Arrow/></a></div>
      <div className="developerPhotoGrid modonPhotoGrid">{modonEast.images.map(photo=><figure key={photo.url}><a href={photo.url} target="_blank" rel="noreferrer" aria-label={`Open ${photo.label.toLowerCase()} at full size`}><img src={photo.url} alt={`${photo.label} — Nawayef East architectural visualisation by Modon`} width="1600" height="900" loading="lazy"/></a><figcaption><span>{photo.label}</span><span>Visualisation / Modon</span></figcaption></figure>)}</div>
      <p className="developerMediaCredit">Source: <a href={modonEast.source} target="_blank" rel="noreferrer">Modon — Nawayef East <Arrow/></a> · Checked {modonEast.checkedAt}. These are project visualisations, not photographs of completed or individually available units. Designs, finishes and inclusions are subject to the developer’s final confirmation.</p>
    </section>
    <section className="modonContact shell"><div><p className="eyebrow">Your private consultation</p><h2>A home with<br/><em>a different outlook.</em></h2><p>Let us confirm the latest villa availability, layouts, pricing and handover details for your requirements.</p></div><a className="button dark" href={whatsappHref(enquiry)} target="_blank" rel="noreferrer">Speak to Mark &amp; Alice <Arrow/></a></section>
    <SiteFooter/><FloatingWhatsapp message={enquiry}/>
  </main>;
}
