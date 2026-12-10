"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { whatsappHref } from "../service-data";
import available from "../data/available-homes.json";

type Home = { key: string; title: string; type: string; beds: number | null; price: number | null; status: string; size: string; op: string | null; href: string; external: boolean };
const aed = (value: number) => `AED ${value.toLocaleString("en-US")}`;
function homesIn(name: string): Home[] {
  const confirmed = available.homes.filter(home => home.community === name).map(home => ({ key: home.id, title: home.title, type: home.type, beds: home.beds, price: home.price, status: home.status, size: [home.bua, home.plot].filter(Boolean).join(" · "), op: home.op, href: `https://findyourproperty.ae/property/${home.id}/`, external: true  }));
  return confirmed.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
}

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
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Card | null>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);
  const homes = open ? homesIn(open.name) : [];
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { element.classList.add("isIn"); observer.disconnect(); } }), { threshold: .2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section className="communityCards section" id="communities" ref={root}>
    <header className="shell ccHead"><p className="eyebrow">The communities I work in</p><h2>Pick a community.<br /><em>See what&apos;s behind it.</em></h2><p>Six places I know street by street. Tap one to see villas, prices and what buyers ask first.</p></header>
    <div className="ccRail shell">{cards.map((card, index) => <button type="button" className={`ccCard ${card.image ? "" : "ccNoPhoto"}`} onClick={() => setOpen(card)} key={card.name} style={{ "--i": index } as CSSProperties} aria-haspopup="dialog">
      {card.image ? <img src={card.image} alt={`${card.name} villa`} loading="lazy" width="720" height="960" /> : <span className="ccMono" aria-hidden="true">{card.name.split(" ").map(word => word[0]).join("")}</span>}
      <span className="ccShade" />
      <span className="ccTop"><b>{String(index + 1).padStart(2, "0")}</b>{card.developer}</span>
      <span className="ccBody"><strong>{card.name}</strong><em>{card.hook}</em><span className="ccGo">{homesIn(card.name).length ? `${homesIn(card.name).length} available` : "Ask what's available"} <i aria-hidden="true">→</i></span></span>
      {card.credit && <span className="ccCredit">{card.credit}</span>}
    </button>)}</div>
    <dialog className="ccDialog" ref={dialog} onClose={() => setOpen(null)} onClick={event => { if (event.target === event.currentTarget) setOpen(null); }} aria-label={open ? `${open.name} availability` : "Availability"}>
      {open && <div className="ccSheet">
        <div className={`ccSheetHead ${open.image ? "" : "ccNoPhoto"}`}>{open.image ? <img src={open.image} alt="" /> : <span className="ccMono" aria-hidden="true">{open.name.split(" ").map(word => word[0]).join("")}</span>}<span className="ccShade" /><div><p>{open.developer}</p><h3>{open.name}</h3><em>{open.hook}</em></div><button type="button" className="ccClose" onClick={() => setOpen(null)} aria-label="Close">×</button></div>
        <div className="ccSheetBody">
          <p className="ccCount">{homes.length ? <><b>{homes.length}</b> {homes.length === 1 ? "home" : "homes"} available now, confirmed with the owners</> : <>No confirmed listing here this week. Many owners sell quietly, so ask me and I&apos;ll check who is ready to move.</>}</p>
          {homes.length > 0 && <ul className="ccList">{homes.map(home => <li key={home.key} className="ccRow"><a href={home.href} {...(home.external ? { target: "_blank", rel: "noopener" } : {})}><span className="ccListMain"><b>{home.title}</b><small>{[home.type, home.beds ? `${home.beds} beds` : "", home.size].filter(Boolean).join(" · ")}</small>{home.op && <small className="ccOp">Original price {home.op}</small>}</span><span className="ccListPrice">{home.price ? aed(home.price) : "Price on request"}<small>{home.status}</small></span></a><a className="waCta ccRowWa" href={whatsappHref(`Hi Mark, please send me details on the ${home.title} in ${open.name}${home.price ? `, ${aed(home.price)}` : ""}.`)} aria-label={`WhatsApp Mark about ${home.title}`}>WhatsApp</a></li>)}</ul>}
          <div className="ccSheetActions"><a className="button gold" href={whatsappHref(`Hello Mark, what is available in ${open.name}?`)}>Ask Mark about {open.name}</a><a className="ccSell" href={whatsappHref(`Hello Mark, I own a villa in ${open.name} and would like a free valuation.`)}>Own here? Free valuation →</a><Link className="ccSell" href={open.href}>Community guide →</Link></div>
          <p className="ccFine">Prices are owner asking prices, checked {available.checked.split("-").reverse().join("/")}. No unit numbers are shown.</p>
        </div>
      </div>}
    </dialog>
    <p className="shell ccNote">Selling in one of these? <a href={whatsappHref("Hello Mark, I own a villa and would like a free valuation.")}>Get a free valuation from recent DLD sales →</a></p>
  </section>;
}
