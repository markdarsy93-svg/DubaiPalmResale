"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { whatsappHref } from "../service-data";

type Place = {
  id: string;
  name: string;
  kind: string;
  x: number; // % across the satellite image
  y: number; // % down the satellite image
  zoom: number;
  summary: string;
  facts: string[];
  href: string;
  cta: string;
};

// Pin positions measured on the Sentinel-2 image (bbox lon 54.93-55.30, lat 24.93-25.16, UTM 40N).
const places: Place[] = [
  { id: "pja", name: "Palm Jebel Ali", kind: "Island · new launch", x: 15.05, y: 69.28, zoom: 1.9, summary: "Nakheel's new island. Beach and Coral Collection villas across sixteen fronds, with resale and assignment opportunities before handover.", facts: ["Beach & Coral Collections", "Resale & assignments", "Off-plan payment plans"], href: "/palm-jebel-ali-villas-for-sale", cta: "Palm Jebel Ali villas" },
  { id: "pj", name: "Palm Jumeirah", kind: "Island · established", x: 55.69, y: 19.1, zoom: 2.0, summary: "Dubai's most recognised address. Frond villas with private beach, signature villas and rare upgraded homes.", facts: ["Frond & signature villas", "Ready to move in", "Private beach plots"], href: "/buy?community=Palm%20Jumeirah", cta: "Palm Jumeirah homes" },
  { id: "ji", name: "Jumeirah Islands", kind: "Lakes · gated clusters", x: 60.97, y: 44.52, zoom: 2.3, summary: "Island clusters of villas set around lakes, where lake position and upgrades drive value.", facts: ["Lake-facing villas", "Gated clusters", "Mature landscaping"], href: "/buy?community=Jumeirah%20Islands", cta: "Jumeirah Islands homes" },
  { id: "jp", name: "Jumeirah Park", kind: "Family · large plots", x: 59.95, y: 50.71, zoom: 2.3, summary: "Large-plot family villas in gated clusters between Jumeirah Islands and JLT.", facts: ["Large plots", "3 to 5 bedrooms", "Parks in every district"], href: "/dubai-villa-communities", cta: "Compare communities" },
  { id: "jav", name: "Jebel Ali Village", kind: "Family · redeveloped", x: 50.72, y: 53.18, zoom: 2.3, summary: "A redeveloped villa community off Sheikh Zayed Road, compared unit by unit.", facts: ["New-build villas", "Close to Expo Road", "Family community"], href: "/dubai-villa-communities", cta: "Compare communities" },
  { id: "af", name: "Al Furjan", kind: "Family · near the Metro", x: 59.33, y: 59.67, zoom: 2.3, summary: "Family townhouses and villas in a mature community next to the Metro.", facts: ["Townhouses & villas", "Metro access", "Mature community"], href: "/dubai-villa-communities", cta: "Compare communities" },
  { id: "taf", name: "Tilal Al Furjan", kind: "Family · newer villas", x: 58.22, y: 64.44, zoom: 2.3, summary: "Newer villas next to Al Furjan, where plot and handover stage need direct comparison.", facts: ["Newer villas", "Plot comparisons", "Handover stage matters"], href: "/dubai-villa-communities", cta: "Compare communities" },
];

const RATIO = 2400 / 1589;

export default function NakheelMap3D() {
  const [active, setActive] = useState<Place | null>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const viewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setSize({ w: entry.contentRect.width, h: entry.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Plane covers the viewport at zoom 1; zooming centres the chosen community.
  const pw = Math.max(size.w, size.h * RATIO) || 1;
  const ph = pw / RATIO;
  const z = active ? active.zoom : 1;
  const cx = active ? active.x / 100 : .38;
  const cy = active ? active.y / 100 : .5;
  const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
  const tx = clamp(size.w / 2 - cx * pw * z, size.w - pw * z, 0);
  const ty = clamp(size.h / 2 - cy * ph * z, size.h - ph * z, 0);
  const planeStyle = { width: pw, height: ph, transform: `translate3d(${tx}px, ${ty}px, 0) scale(${z})`, "--sm-z": z } as CSSProperties;
  const shown = active ?? places[0];

  return <section className="nm3 section" id="nakheel-3d" aria-labelledby="nm3-title">
    <header className="sectionHead shell"><div><p className="eyebrow light">Satellite map · Nakheel communities</p><h2 id="nm3-title">See where every<br /><em>Nakheel villa sits.</em></h2></div><p>A real, cloud-free satellite photo of the Dubai coast, taken this season. Tap a community to fly in and compare it, from Palm Jebel Ali to Jumeirah Islands.</p></header>
    <div className="nm3Layout shell">
      <div className={`smViewport ${active ? "isZoomed" : ""}`} ref={viewport}>
        <div className="smPlane" style={planeStyle}>
          <img src="/dubai-coast-satellite.webp" alt="Satellite photo of the Dubai coast from Palm Jebel Ali to Palm Jumeirah" width={2400} height={1589} draggable={false} />
          {places.map(place => <button
            key={place.id}
            className={`smPin ${active?.id === place.id ? "isActive" : ""} ${place.id === "pja" || place.id === "pj" ? "isMajor" : ""}`}
            style={{ left: `${place.x}%`, top: `${place.y}%` }}
            onClick={() => setActive(place)}
            aria-pressed={active?.id === place.id}
            aria-label={`${place.name}, ${place.kind}`}
          ><span className="smMark"><span className="smDot" /><b>{place.name}</b></span></button>)}
        </div>
        <span className="smChip">Satellite · Dec 2026</span>
        {active && <button className="smBack" onClick={() => setActive(null)}>← Whole coast</button>}
      </div>
      <article className="nm3Card" aria-live="polite">
        <p className="eyebrow light">{shown.kind}</p>
        <h3>{shown.name}</h3>
        <p>{shown.summary}</p>
        <ul>{shown.facts.map(fact => <li key={fact}>{fact}</li>)}</ul>
        <div className="nm3Actions">
          <Link className="button gold" href={shown.href}>{shown.cta}</Link>
          <a className="textLink" href={whatsappHref(`Hello Mark, please send me the best current opportunities in ${shown.name}.`)}>Ask Mark on WhatsApp</a>
        </div>
        <div className="nm3List" role="group" aria-label="Choose a community">{places.map(place => <button key={place.id} onClick={() => setActive(place)} aria-pressed={active?.id === place.id}>{place.name}</button>)}</div>
      </article>
    </div>
    <p className="shell nm3Note">Satellite image contains modified Copernicus Sentinel-2 data (2026). Pins mark community centres and are approximate.</p>
  </section>;
}
