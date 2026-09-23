import Link from "next/link";
import { modonEast } from "../modon-media";
import { Arrow } from "./SiteChrome";

export default function ModonSpotlight() {
  return <section className="modonSpotlight shell" aria-labelledby="modon-spotlight-heading">
    <Link className="modonSpotlightPhoto" href="/modon-nawayef-east" aria-label="Explore Nawayef East by Modon"><img src={modonEast.images[0].url} alt="Modon’s Nawayef East villa architectural visualisation" width="1600" height="900" loading="lazy"/></Link>
    <div><p className="eyebrow">Developer spotlight / Modon / Abu Dhabi</p><h2 id="modon-spotlight-heading">Life above<br/><em>the ordinary.</em></h2><p>Discover Nawayef East on Hudayriyat Island through Modon’s official film, architectural gallery and interactive island tour.</p><p className="modonEnquiryNote">Project showcase · Availability on enquiry</p><Link className="textLink" href="/modon-nawayef-east">Explore Nawayef East <Arrow/></Link></div>
  </section>;
}
