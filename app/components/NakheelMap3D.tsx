"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { whatsappHref } from "../service-data";

type Place = {
  id: string;
  name: string;
  kind: string;
  x: number;
  y: number;
  summary: string;
  facts: string[];
  href: string;
  cta: string;
};

// Schematic positions on a 1000 x 700 plane (sea top-left, coast running south-west to north-east).
const places: Place[] = [
  { id: "pja", name: "Palm Jebel Ali", kind: "Island · new launch", x: 230, y: 300, summary: "Nakheel's new island. Beach and Coral Collection villas across sixteen fronds, with resale and assignment opportunities before handover.", facts: ["Beach & Coral Collections", "Resale & assignments", "Off-plan payment plans"], href: "/palm-jebel-ali-villas-for-sale", cta: "Palm Jebel Ali villas" },
  { id: "pj", name: "Palm Jumeirah", kind: "Island · established", x: 655, y: 150, summary: "Dubai's most recognised address. Frond villas with private beach, signature villas and rare upgraded homes.", facts: ["Frond & signature villas", "Ready to move in", "Private beach plots"], href: "/buy?community=Palm%20Jumeirah", cta: "Palm Jumeirah homes" },
  { id: "ji", name: "Jumeirah Islands", kind: "Lakes · gated clusters", x: 640, y: 375, summary: "Island clusters of villas set around lakes, where lake position and upgrades drive value.", facts: ["Lake-facing villas", "Gated clusters", "Mature landscaping"], href: "/buy?community=Jumeirah%20Islands", cta: "Jumeirah Islands homes" },
  { id: "jp", name: "Jumeirah Park", kind: "Family · large plots", x: 585, y: 440, summary: "Large-plot family villas in gated clusters between Jumeirah Islands and JLT.", facts: ["Large plots", "3 to 5 bedrooms", "Parks in every district"], href: "/dubai-villa-communities", cta: "Compare communities" },
  { id: "jav", name: "Jebel Ali Village", kind: "Family · redeveloped", x: 345, y: 470, summary: "A redeveloped villa community off Sheikh Zayed Road, compared unit by unit.", facts: ["New-build villas", "Close to Expo Road", "Family community"], href: "/dubai-villa-communities", cta: "Compare communities" },
  { id: "af", name: "Al Furjan", kind: "Family · near the Metro", x: 530, y: 560, summary: "Family townhouses and villas in a mature community next to the Metro.", facts: ["Townhouses & villas", "Metro access", "Mature community"], href: "/dubai-villa-communities", cta: "Compare communities" },
  { id: "taf", name: "Tilal Al Furjan", kind: "Family · newer villas", x: 410, y: 640, summary: "Newer villas next to Al Furjan, where plot and handover stage need direct comparison.", facts: ["Newer villas", "Plot comparisons", "Handover stage matters"], href: "/dubai-villa-communities", cta: "Compare communities" },
];

function Palm({ cx, cy, size, rotate, fronds }: { cx: number; cy: number; size: number; rotate: number; fronds: number }) {
  const leaves = Array.from({ length: fronds }, (_, index) => {
    const spread = 150;
    const angle = -spread / 2 + (spread / (fronds - 1)) * index;
    return <rect key={index} x={-size * .03} y={-size * .62} width={size * .06} height={size * .5} rx={size * .03} transform={`rotate(${angle})`} />;
  });
  return <g className="nm3Palm" transform={`translate(${cx} ${cy}) rotate(${rotate})`}>
    <rect className="nm3Trunk" x={-size * .045} y={-size * .2} width={size * .09} height={size * .62} rx={size * .02} />
    <g className="nm3Fronds">{leaves}</g>
    <path className="nm3Crescent" d={`M ${-size * .78} ${-size * .02} A ${size * .82} ${size * .82} 0 1 1 ${size * .78} ${-size * .02}`} fill="none" strokeWidth={size * .05} strokeLinecap="round" />
  </g>;
}

export default function NakheelMap3D() {
  const [active, setActive] = useState<Place>(places[0]);
  const [rotation, setRotation] = useState(-18);
  const [tilted, setTilted] = useState(true);
  const [reduced, setReduced] = useState(true);
  const drag = useRef<{ x: number; start: number } | null>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  function down(event: React.PointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("button")) return;
    drag.current = { x: event.clientX, start: rotation };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function moveDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    setRotation(Math.max(-75, Math.min(45, drag.current.start + (event.clientX - drag.current.x) * .25)));
  }
  function up() { drag.current = null; }

  const stageStyle = { "--nm3-rot": `${rotation}deg`, "--nm3-tilt": tilted ? "54deg" : "0deg" } as CSSProperties;

  return <section className="nm3 section" id="nakheel-3d" aria-labelledby="nm3-title">
    <header className="sectionHead shell"><div><p className="eyebrow light">Interactive map · Nakheel communities</p><h2 id="nm3-title">Explore Nakheel<br /><em>in three dimensions.</em></h2></div><p>Drag to turn the coastline, then tap a community to compare it. From Palm Jebel Ali to Jumeirah Islands, every address Mark covers is on one map.</p></header>
    <div className="nm3Layout shell">
      <div className={`nm3Viewport ${reduced ? "" : "nm3Animated"}`} style={stageStyle} onPointerDown={down} onPointerMove={moveDrag} onPointerUp={up} onPointerCancel={up}>
        <div className="nm3Plane">
          <svg className="nm3Land" viewBox="0 0 1000 700" aria-hidden="true">
            <defs>
              <linearGradient id="nm3Sea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0d3b46" /><stop offset="1" stopColor="#14535c" /></linearGradient>
              <linearGradient id="nm3Sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9c39a" /><stop offset="1" stopColor="#b99b69" /></linearGradient>
            </defs>
            <rect width="1000" height="700" fill="url(#nm3Sea)" />
            <path className="nm3Coast" d="M0 470 C 180 430 300 395 430 352 C 560 309 700 262 820 214 C 900 182 960 160 1000 150 L1000 700 L0 700 Z" fill="url(#nm3Sand)" />
            <path className="nm3Road" d="M60 640 C 260 575 520 492 1000 330" />
            <path className="nm3Road nm3RoadThin" d="M300 700 C 380 560 470 470 560 300" />
            <Palm cx={230} cy={300} size={150} rotate={-20} fronds={16} />
            <Palm cx={655} cy={150} size={120} rotate={-22} fronds={17} />
            <g className="nm3Lakes">{[[628, 372], [655, 388], [640, 352], [612, 392]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="11" />)}</g>
            <text x="70" y="120" className="nm3SeaLabel">ARABIAN GULF</text>
            <text x="760" y="560" className="nm3SeaLabel nm3LandLabel">DUBAI</text>
          </svg>
          {places.map(place => <button
            key={place.id}
            className={`nm3Pin ${active.id === place.id ? "isActive" : ""}`}
            style={{ left: `${place.x / 10}%`, top: `${place.y / 7}%` }}
            onClick={() => setActive(place)}
            aria-pressed={active.id === place.id}
            aria-label={`${place.name}, ${place.kind}`}
          ><span className="nm3Stand"><b>{place.name}</b><i aria-hidden="true" /></span></button>)}
        </div>
        <div className="nm3Controls">
          <button onClick={() => setRotation(value => Math.max(-75, value - 15))} aria-label="Turn map left">↺</button>
          <button onClick={() => setTilted(value => !value)} aria-pressed={tilted}>{tilted ? "3D" : "2D"}</button>
          <button onClick={() => setRotation(value => Math.min(45, value + 15))} aria-label="Turn map right">↻</button>
        </div>
      </div>
      <article className="nm3Card" aria-live="polite">
        <p className="eyebrow light">{active.kind}</p>
        <h3>{active.name}</h3>
        <p>{active.summary}</p>
        <ul>{active.facts.map(fact => <li key={fact}>{fact}</li>)}</ul>
        <div className="nm3Actions">
          <Link className="button gold" href={active.href}>{active.cta}</Link>
          <a className="textLink" href={whatsappHref(`Hello Mark, please send me the best current opportunities in ${active.name}.`)}>Ask Mark on WhatsApp</a>
        </div>
        <div className="nm3List" role="group" aria-label="Choose a community">{places.map(place => <button key={place.id} onClick={() => setActive(place)} aria-pressed={active.id === place.id}>{place.name}</button>)}</div>
      </article>
    </div>
    <p className="shell nm3Note">Schematic map for orientation only, not to scale.</p>
  </section>;
}
