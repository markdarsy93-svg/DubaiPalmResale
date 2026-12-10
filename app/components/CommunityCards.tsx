"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { whatsappHref } from "../service-data";

type Card = { name: string; developer: string; hook: string; href: string; image?: string; credit?: string };

const cards: Card[] = [
  { name: "Palm Jebel Ali", developer: "Nakheel", hook: "Beach or Coral, which frond holds its value best?", href: "/palm-jebel-ali-villas-for-sale", image: "/communities/pja.webp", credit: "Nakheel visualisation" },
  { name: "Palm Jumeirah", developer: "Nakheel", hook: "The original palm. Ready beachfront villas, priced by position.", href: "/buy?community=Palm%20Jumeirah", image: "/communities/palm-jumeirah.webp" },
  { name: "Nad Al Sheba Gardens", developer: "Meraas", hook: "Family villas by Meydan. The phase changes everything.", href: "/dubai-villa-communities#al-khail-mbr", image: "/communities/nas-gardens.webp", credit: "Meraas visualisation" },
  { name: "District One", developer: "Meydan", hook: "Villas beside the Crystal Lagoon. Frontage sets the price.", href: "/dubai-villa-communities#al-khail-mbr" },
  { name: "Opal Gardens", developer: "Meydan", hook: "Newer Meydan villas, compared plot by plot.", href: "/dubai-villa-communities#al-khail-mbr" },
  { name: "Jebel Ali Village", developer: "Nakheel", hook: "Rebuilt family villas off Sheikh Zayed Road.", href: "/buy?community=Jebel%20Ali%20Village" },
];

export default function CommunityCards() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { element.classList.add("isIn"); observer.disconnect(); } }), { threshold: .2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section className="communityCards section" id="communities" ref={root}>
    <header className="shell ccHead"><p className="eyebrow">The communities I work in</p><h2>Pick a community.<br /><em>See what&apos;s behind it.</em></h2><p>Six places I know street by street. Tap one to see villas, prices and what buyers ask first.</p></header>
    <div className="ccRail shell">{cards.map((card, index) => <Link className={`ccCard ${card.image ? "" : "ccNoPhoto"}`} href={card.href} key={card.name} style={{ "--i": index } as CSSProperties}>
      {card.image ? <img src={card.image} alt={`${card.name} villa`} loading="lazy" width="720" height="960" /> : <span className="ccMono" aria-hidden="true">{card.name.split(" ").map(word => word[0]).join("")}</span>}
      <span className="ccShade" />
      <span className="ccTop"><b>{String(index + 1).padStart(2, "0")}</b>{card.developer}</span>
      <span className="ccBody"><strong>{card.name}</strong><em>{card.hook}</em><span className="ccGo">Discover <i aria-hidden="true">→</i></span></span>
      {card.credit && <span className="ccCredit">{card.credit}</span>}
    </Link>)}</div>
    <p className="shell ccNote">Selling in one of these? <a href={whatsappHref("Hello Mark, I own a villa and would like a free valuation.")}>Get a free valuation from recent DLD sales →</a></p>
  </section>;
}
