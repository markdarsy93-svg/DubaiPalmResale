"use client";

import { useMemo, useState } from "react";
import { whatsappHref } from "../service-data";

// A tappable plot plan for one frond, drawn from the DLD unit register:
// every villa with its unit number, type, built-up area, plot and layout.

export type FrondUnit = { n: string; beds: number; bua: number; buaM: number; plot: number; plotM: number; type: string; col: "beach" | "coral"; inferred?: boolean };
type Props = { frond: string; units: FrondUnit[]; source: string };

// Layout images we hold from Nakheel's broker packs, by villa type name
const layouts: Record<string, { src: string; note?: string }> = {
  "Blue Horizon": { src: "/pja/floor-blue-horizon.jpg", note: "Nakheel's current Blue Horizon plan." },
  "Indigo Ocean": { src: "/pja/floor-indigo-ocean.jpg", note: "Nakheel's current Indigo Ocean plan." },
  "Redwood": { src: "/frond-f-floor-redwood.jpg", note: "Nakheel's Redwood plan from the Frond F release; this frond's version is close but sizes differ slightly." },
  "Red Aurora": { src: "/frond-f-floor-red-aurora.jpg", note: "Nakheel's Red Aurora plan from the Frond F release; this frond's version is close but sizes differ slightly." },
  "Porcelain Roses": { src: "/frond-f-floor-porcelain-roses.jpg", note: "Nakheel's Porcelain Roses plan from the Frond F release; this frond's version is close but sizes differ slightly." },
};

const beachShades = ["#0c3249", "#1d4f6b", "#316a82", "#457895", "#5a8fab", "#74b4cd", "#9ccfdf", "#c5e7ed"];
const coralShades = ["#6e2c28", "#8a3a33", "#ac5046", "#c45c4c", "#d36454", "#ea765f", "#f59275", "#eeaa88"];

const fmt = (v: number) => v.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
const fmt0 = (v: number) => Math.round(v).toLocaleString("en-US");

// Plot positions along a gently curved frond: even numbers on the upper row, odd on the lower
function placeUnits(units: FrondUnit[]) {
  const W = 1200, beachW = 14.2, coralW = 30, gap = 18, left = 40;
  const top = units.filter(u => +u.n % 2 === 0), bottom = units.filter(u => +u.n % 2 === 1);
  const width = (row: FrondUnit[]) => row.reduce((s, u) => s + (u.col === "beach" ? beachW : coralW), 0) + gap;
  const span = Math.max(width(top), width(bottom));
  const curve = (x: number) => 230 - 70 * Math.sin(Math.PI * (x - left) / (W - left * 2) * .9);
  const slope = (x: number) => -70 * Math.PI * .9 / (W - left * 2) * Math.cos(Math.PI * (x - left) / (W - left * 2) * .9);
  const out: { u: FrondUnit; x: number; y: number; w: number; h: number; a: number }[] = [];
  for (const [row, side] of [[top, -1], [bottom, 1]] as const) {
    let x = left + (span - width(row)) / 2;
    let coralStarted = false;
    for (const u of row) {
      if (u.col === "coral" && !coralStarted) { x += gap; coralStarted = true; }
      const w = u.col === "beach" ? beachW : coralW, h = u.col === "beach" ? 50 : 66;
      const cx = x + w / 2, a = Math.atan(slope(cx)) * 180 / Math.PI;
      const off = side * (h / 2 + 9);
      const nx = -Math.sin(a * Math.PI / 180), ny = Math.cos(a * Math.PI / 180);
      out.push({ u, x: cx + nx * off, y: curve(cx) + ny * off, w: w - 1.6, h, a });
      x += w;
    }
  }
  return { out, curve, end: left + span };
}

export default function FrondUnitsPlan({ frond, units }: Props) {
  const [sel, setSel] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<string | null>(null);
  const [zoom, setZoom] = useState<string | null>(null);

  const { colours, types } = useMemo(() => {
    const types = { beach: [] as string[], coral: [] as string[] };
    for (const u of units) if (!types[u.col].includes(u.type)) types[u.col].push(u.type);
    const colours: Record<string, string> = {};
    types.beach.forEach((t, i) => colours[t] = beachShades[Math.round(i * (beachShades.length - 1) / Math.max(1, types.beach.length - 1))]);
    types.coral.forEach((t, i) => colours[t] = coralShades[Math.round(i * (coralShades.length - 1) / Math.max(1, types.coral.length - 1))]);
    return { colours, types };
  }, [units]);

  const { out, curve, end } = useMemo(() => placeUnits(units), [units]);
  const spine = Array.from({ length: 60 }, (_, i) => { const x = 30 + i * (end - 10) / 59; return `${i ? "L" : "M"}${x.toFixed(1)} ${curve(x).toFixed(1)}`; }).join(" ");
  const chosen = units.find(u => u.n === sel) || null;
  const lay = chosen ? layouts[chosen.type] : null;
  const ask = chosen
    ? `Hello Mark, I'm interested in Palm Jebel Ali Frond ${frond}, villa V-${chosen.n} (${chosen.type}, ${chosen.beds} bedrooms, ${fmt0(chosen.bua)} sq ft). Please send me the price and availability.`
    : `Hello Mark, please send me the villas available on Palm Jebel Ali Frond ${frond}.`;
  const count = (t: string) => units.filter(u => u.type === t).length;

  return <div className="pmpGrid fup">
    <div className="fupMap">
      <svg viewBox="0 0 1200 420" role="img" aria-label={`Plot plan of Palm Jebel Ali Frond ${frond} with ${units.length} villas`}>
        <defs>
          <linearGradient id="fupSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f4a5a" /><stop offset="1" stopColor="#0a2f3b" /></linearGradient>
        </defs>
        <rect width="1200" height="420" fill="url(#fupSea)" />
        <path d={spine} stroke="#e9dcc0" strokeWidth="190" strokeLinecap="round" fill="none" opacity=".18" />
        <path d={spine} stroke="#d9c9a3" strokeWidth="168" strokeLinecap="round" fill="none" opacity=".55" />
        <path d={spine} stroke="#5f7a4f" strokeWidth="150" strokeLinecap="round" fill="none" opacity=".55" />
        <path d={spine} stroke="#c9c2b2" strokeWidth="12" fill="none" />
        <text x="24" y="40" className="fupLabel">FROND {frond}</text>
        <text x="24" y="60" className="fupSub">Trunk side</text>
        <text x={Math.min(1176, end + 10)} y="60" textAnchor="end" className="fupSub">Frond tip</text>
        {out.map(({ u, x, y, w, h, a }) => {
          const dim = typeFilter && typeFilter !== u.type;
          return <g key={u.n} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})`} className={`fupPlot ${sel === u.n ? "isActive" : ""}`} opacity={dim ? .22 : 1}
            onClick={() => setSel(u.n)} role="button" tabIndex={0} aria-label={`Villa V-${u.n}, ${u.type}`} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSel(u.n); } }}>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={colours[u.type]} />
            <text transform="rotate(-90)" textAnchor="middle" dominantBaseline="central" className={`fupNum ${u.col}`} fill={u.col === "beach" && ["#9ccfdf", "#c5e7ed", "#74b4cd"].includes(colours[u.type]) ? "#0c2633" : "#fff"}>{u.n}</text>
          </g>;
        })}
      </svg>
      <p className="pmpHint">Tap a villa for its size and layout</p>
    </div>

    <aside className="pmpPanel" aria-live="polite">
      {!chosen && <>
        <p className="eyebrow">Frond {frond} · {units.length} villas</p>
        <h3>Every villa on Frond {frond}</h3>
        <p>Tap a plot, or pick a villa type to light up where it sits.</p>
        {(["beach", "coral"] as const).map(c => <div className="pmpLegend" key={c}>
          <p>{c === "beach" ? "Beach villas" : "Coral villas"}</p>
          <ul>{types[c].map(t => <li key={t}><button className={`fupType ${typeFilter === t ? "isOn" : ""}`} onClick={() => setTypeFilter(typeFilter === t ? null : t)}>
            <i style={{ background: colours[t] }} />{t} · {units.find(u => u.type === t)!.beds} bed · {count(t)}</button></li>)}</ul>
        </div>)}
        <a className="button gold" href={whatsappHref(ask)}>Ask Mark about Frond {frond} <span>→</span></a>
      </>}

      {chosen && <>
        <button className="pmpLink" onClick={() => setSel(null)}>‹ All villas on Frond {frond}</button>
        <p className="eyebrow">Frond {frond} · {chosen.col === "beach" ? "Beach" : "Coral"} villa</p>
        <h3>Villa V-{chosen.n}</h3>
        <p className="pmpType"><i style={{ background: colours[chosen.type] }} />{chosen.type} · {chosen.beds} bedrooms</p>
        <dl className="pmpFacts">
          <div><dt>Built-up area</dt><dd>{fmt(chosen.bua)} sq ft · {fmt(chosen.buaM)} sqm</dd></div>
          <div><dt>Plot</dt><dd>{fmt(chosen.plot)} sq ft · {fmt(chosen.plotM)} sqm</dd></div>
          <div><dt>Floors</dt><dd>Ground + 2</dd></div>
        </dl>
        {chosen.inferred && <p className="pmpNoPlan">Type matched from its built-up area; the register leaves this name blank.</p>}
        {lay
          ? <><button className="pmpPlan" onClick={() => setZoom(lay.src)}>
              <img src={lay.src} alt={`${chosen.type} floor plan`} loading="lazy" />
              <span>Open the layout</span>
            </button>{lay.note && <p className="pmpNoPlan">{lay.note}</p>}</>
          : <p className="pmpNoPlan">The {chosen.type} layout isn't in Nakheel's current broker pack. Ask Mark and he will send it.</p>}
        <a className="button gold" href={whatsappHref(ask)}>Ask Mark about V-{chosen.n} <span>→</span></a>
      </>}
      <p className="pmpNote">Sizes from the DLD unit register for Frond {frond}. Plot positions are drawn in unit-number order, even numbers on one side and odd on the other, as a guide; Nakheel's plot plan is the final reference.</p>
    </aside>

    {zoom && <div className="pmpBox" role="dialog" aria-modal="true" aria-label="Villa layout" onClick={() => setZoom(null)}>
      <img src={zoom} alt="Villa floor plan" />
      <button aria-label="Close" onClick={() => setZoom(null)}>×</button>
    </div>}
  </div>;
}
