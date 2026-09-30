import CurrencyEstimate from "./CurrencyEstimate";
import Link from "next/link";
import { luxurySales, salePrice } from "../luxury-sales";
export default function PalmFocus() {
  const homes = luxurySales.filter(home => home.community === "Palm Jebel Ali");
  return <section className="palmFocus section shell" id="palm-selection">
    <header className="sectionHead"><div><p className="eyebrow">Our specialist address</p><h2>Palm Jebel Ali.<br/><em>A considered entry.</em></h2></div><p>Compare the asking price, amount paid and remaining instalments before deciding on an assignment. Explore the Frond F collection and selected resale opportunities.</p></header>
    <div className="palmFocusGrid"><Link href="/palm-jebel-ali-frond-f" className="palmFocusImage"><img src="/frond-f-beach.jpg" width="1200" height="800" alt="Palm Jebel Ali Beach villa — developer visualisation" loading="lazy"/><span>Frond F / Developer visualisation</span><div><h3>The beachfront collection.</h3><p>Villa designs, floor plans &amp; payment schedule</p></div></Link><div className="palmFocusList"><p className="eyebrow">Selected resale opportunities</p>{homes.map(home => <Link key={home.id} href={`/homes/${home.id}`}><span>{home.bedrooms} bedrooms · Off-plan resale</span><h3>{home.title}</h3><b>{salePrice(home.price)}</b><CurrencyEstimate aed={home.price}/><small>View property details</small></Link>)}<p className="formNote">Market asking prices · Source review 24 September 2026</p><Link className="textLink" href="/buy?community=Palm%20Jebel%20Ali">Explore Palm Jebel Ali resales</Link></div></div>
    <div className="palmOwnerLinks"><Link href="/contact?intent=price-list">Request the latest Frond F price list</Link><Link href="/sell#private-brief">Sell your Palm Jebel Ali villa</Link></div>
  </section>;
}
