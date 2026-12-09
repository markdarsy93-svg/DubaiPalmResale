"use client";

import { useMemo, useRef, useState } from "react";
import { whatsappHref } from "../service-data";

// A tappable plot plan for one frond, drawn from the DLD unit register:
// every villa with its unit number, type, built-up area, plot and layout.

export type FrondUnit = { n: string; beds: number; bua: number; buaM: number; plot: number; plotM: number; type: string; col: "beach" | "coral"; inferred?: boolean };


// Layout images we hold from Nakheel's broker packs, by villa type name
const layouts: Record<string, { src: string; note?: string }> = {
  "Blue Horizon": { src: "/pja/floor-blue-horizon-fronds-m-p.jpg" },
  "Indigo Ocean": { src: "/pja/floor-indigo-ocean-fronds-m-p.jpg" },
  "Acquamarina": { src: "/pja/floor-acquamarina.jpg" },
  "Azure Blue": { src: "/pja/floor-azure-blue.jpg" },
  "Coral Living": { src: "/pja/floor-coral-living.jpg" },
  "Cranberry Sky": { src: "/pja/floor-cranberry-sky.jpg" },
  "Hibiscus": { src: "/pja/floor-hibiscus.jpg" },
  "Mediterranean": { src: "/pja/floor-mediterranean.jpg" },
  "Porcelain Roses": { src: "/pja/floor-porcelain-roses.jpg" },
  "Provence": { src: "/pja/floor-provence.jpg" },
  "Red Aurora": { src: "/pja/floor-red-aurora.jpg" },
  "Redwood": { src: "/pja/floor-redwood.jpg" },
  "Ruby Sunset": { src: "/pja/floor-ruby-sunset.jpg" },
  "Sapphire": { src: "/pja/floor-sapphire.jpg" },
  "Terracotta": { src: "/pja/floor-terracotta.jpg" },
  "Tropical Mist": { src: "/pja/floor-tropical-mist.jpg" },
};

const beachShades = ["#0c3249", "#1d4f6b", "#316a82", "#457895", "#5a8fab", "#74b4cd", "#9ccfdf", "#c5e7ed"];
const coralShades = ["#6e2c28", "#8a3a33", "#ac5046", "#c45c4c", "#d36454", "#ea765f", "#f59275", "#eeaa88"];

const fmt = (v: number) => v.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
// keep labels readable: turn any upside-down angle round by 180 degrees
const upright = (deg: number) => { const d = ((deg % 360) + 540) % 360 - 180; return d > 90 ? d - 180 : d < -90 ? d + 180 : d; };
const fmt0 = (v: number) => Math.round(v).toLocaleString("en-US");

export type FrondPlot = { n: string; x: number; y: number; a: number; w: number; h: number };
type Plan = { img: string; w: number; h: number; plots: FrondPlot[] };

export default function FrondUnitsPlan({ frond, units, plan }: { frond: string; units: FrondUnit[]; plan: Plan }) {
  const [view, setView] = useState({ x: 0, y: 0, z: 1 });
  const drag = useRef<{ x: number; y: number; vx: number; vy: number; moved: boolean } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const vw = plan.w / view.z, vh = plan.h / view.z;
  function clampView(x: number, y: number, z: number) {
    const w = plan.w / z, h = plan.h / z;
    return { x: Math.min(Math.max(0, x), plan.w - w), y: Math.min(Math.max(0, y), plan.h - h), z };
  }
  function zoomBy(f: number, cx = view.x + vw / 2, cy = view.y + vh / 2) {
    const z = Math.min(4, Math.max(1, view.z * f)), w = plan.w / z, h = plan.h / z;
    setView(clampView(cx - w / 2, cy - h / 2, z));
  }
  function focusPlot(n: string) {
    const p = plan.plots.find(q => q.n === n);
    setSel(n);
    if (p && view.z < 2) { const z = 2.4; setView(clampView(p.x - plan.w / z / 2, p.y - plan.h / z / 2, z)); }
  }
  function down(e: React.PointerEvent) { drag.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: false }; }
  function move(e: React.PointerEvent) {
    const d = drag.current, el = svgRef.current;
    if (!d || !el || view.z === 1) return;
    const k = vw / el.clientWidth, dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < 6) return;
    d.moved = true;
    setView(clampView(d.vx - dx * k, d.vy - dy * k, view.z));
  }
  function up() { setTimeout(() => { drag.current = null; }, 0); }
  const tap = (n: string) => { if (drag.current?.moved) return; focusPlot(n); };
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

  const byN = useMemo(() => Object.fromEntries(units.map(u => [u.n, u])), [units]);
  const chosen = units.find(u => u.n === sel) || null;
  const lay = chosen ? layouts[chosen.type] : null;
  const ask = chosen
    ? `Hello Mark, I'm interested in Palm Jebel Ali Frond ${frond}, villa V-${chosen.n} (${chosen.type}, ${chosen.beds} bedrooms, ${fmt0(chosen.bua)} sq ft). Please send me the price and availability.`
    : `Hello Mark, please send me the villas available on Palm Jebel Ali Frond ${frond}.`;
  const count = (t: string) => units.filter(u => u.type === t).length;

  return <div className="pmpGrid fup">
    <div className="fupMap">
      <svg ref={svgRef} viewBox={`${view.x} ${view.y} ${vw} ${vh}`} role="img" aria-label={`Nakheel aerial of Palm Jebel Ali Frond ${frond} with ${units.length} villas marked`}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up}
        onWheel={e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); zoomBy(e.deltaY < 0 ? 1.25 : .8); }}
        className={view.z > 1 ? "isZoomed" : ""}>
        <image href={plan.img} x="0" y="0" width={plan.w} height={plan.h} />
        {plan.plots.map(p => {
          const u = byN[p.n];
          if (!u) return null;
          const dim = typeFilter && typeFilter !== u.type;
          return <g key={p.n} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`} className={`fupPlot ${sel === p.n ? "isActive" : ""} ${dim ? "isDim" : ""}`}
            onClick={() => tap(p.n)} role="button" tabIndex={0} aria-label={`Villa V-${p.n}, ${u.type}`} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSel(p.n); } }}>
            <rect x={-p.w / 2} y={-p.h / 2} width={p.w} height={p.h} fill={colours[u.type]} />
            {view.z >= 1.6 && <text transform={`rotate(${upright(p.a - 90) - p.a})`} textAnchor="middle" dominantBaseline="central" className={`fupNum ${u.col}`}>{p.n}</text>}
          </g>;
        })}
        <text x={view.x + 22 / view.z * 2} y={view.y + 54 / view.z * 2} className="fupLabel" style={{ fontSize: 40 / view.z }}>FROND {frond}</text>
      </svg>
      <div className="fupZoom">
        <button onClick={() => zoomBy(1.5)} aria-label="Zoom in">+</button>
        <button onClick={() => zoomBy(1 / 1.5)} aria-label="Zoom out">−</button>
        {view.z > 1 && <button onClick={() => setView({ x: 0, y: 0, z: 1 })}>Whole frond</button>}
      </div>
      <p className="pmpHint">Tap a villa for its size and layout · + to zoom</p>
    </div>

    <aside className="pmpPanel" aria-live="polite">
      {!chosen && <>
        <p className="eyebrow">Frond {frond} · {units.length} villas</p>
        <h3>Every villa on Frond {frond}</h3>
        <p>Tap a plot, or pick a villa type to light up where it sits.</p>
        {(["beach", "coral"] as const).map(c => <div className="pmpLegend" key={c}>
          <p>{c === "beach" ? "Beach villas" : "Coral villas"}</p>
          <ul>{types[c].map(t => <li key={t}><button className={`fupType ${typeFilter === t ? "isOn" : ""}`} onClick={() => setTypeFilter(typeFilter === t ? null : t)} aria-pressed={typeFilter === t}>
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
      <p className="pmpNote">Aerial: Nakheel's official Palm Jebel Ali master plan render. Sizes from the DLD unit register for Frond {frond}. Villas are marked in unit-number order from the trunk to the tip, even numbers on one side and odd on the other, as a guide; Nakheel's plot plan is the final reference.</p>
    </aside>

    {zoom && <div className="pmpBox" role="dialog" aria-modal="true" aria-label="Villa layout" onClick={() => setZoom(null)}>
      <img src={zoom} alt="Villa floor plan" />
      <button aria-label="Close" onClick={() => setZoom(null)}>×</button>
    </div>}
  </div>;
}
