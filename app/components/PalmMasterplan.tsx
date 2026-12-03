"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import plan from "../data/pja-masterplan.json";
import frondO from "../data/frond-o-units.json";
import frondOPlan from "../data/frond-o-plots.json";
import FrondUnitsPlan, { type FrondUnit } from "./FrondUnitsPlan";
import { beachVillas, coralVillas, type FrondVilla } from "../frond-f-data";
import { whatsappHref } from "../service-data";

// Nakheel's Palm Jebel Ali Villa Collection master plan, made tappable:
// choose a frond, then a villa by its unit number, then open its layout.

type Unit = { id: string; x: number; y: number; a: number; c: "beach" | "coral" };
type Frond = { frond: string; label: number[]; units: Unit[] };

const fronds = plan.fronds as Frond[];
const RATIO = 1190.55 / 841.89;

const types: Record<"beach" | "coral", Record<string, { name: string; beds: number }>> = {
  beach: { I: { name: "Cyan Sky", beds: 6 }, L: { name: "Cobalt", beds: 6 }, M: { name: "Baia Luna", beds: 5 }, P: { name: "Wave Crest", beds: 5 }, Q: { name: "Ocean Whisper", beds: 6 }, R: { name: "Bluejay", beds: 6 } },
  coral: { I: { name: "Coral Dune", beds: 6 }, R: { name: "Amber Reef", beds: 7 }, M: { name: "Sunset Mirage", beds: 6 }, C: { name: "Red Aurora", beds: 7 }, G: { name: "Redwood", beds: 7 }, D: { name: "Porcelain Roses", beds: 7 } },
};
const swatch: Record<string, string> = {
  "beach-I": "#0c3249", "beach-L": "#316a82", "beach-M": "#457895", "beach-P": "#639ab5", "beach-Q": "#74b4cd", "beach-R": "#c5e7ed",
  "coral-I": "#6e2c28", "coral-R": "#ac5046", "coral-M": "#d36454", "coral-C": "#ea765f", "coral-G": "#f59275", "coral-D": "#eeaa88",
};

function typeOf(u: Unit) {
  const t = types[u.c][u.id[0]];
  const villa: FrondVilla | undefined = [...beachVillas, ...coralVillas].find(v => v.name === t?.name);
  return { ...t, villa };
}

function bounds(f: Frond) {
  const xs = f.units.map(u => u.x), ys = f.units.map(u => u.y);
  return { x0: Math.min(...xs) - 2, x1: Math.max(...xs) + 2, y0: Math.min(...ys) - 3, y1: Math.max(...ys) + 3 };
}

// Frame for the overview: every villa plus the frond labels
const ALL = (() => {
  const xs = fronds.flatMap(f => [...f.units.map(u => u.x), f.label[0]]), ys = fronds.flatMap(f => [...f.units.map(u => u.y), f.label[1]]);
  return { x0: Math.min(...xs) - 4, x1: Math.max(...xs) + 6, y0: Math.min(...ys) - 6, y1: Math.max(...ys) + 5 };
})();

export default function PalmMasterplan() {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1000, h: 707 });
  const [frond, setFrond] = useState<string | null>(null);
  const [unit, setUnit] = useState<string | null>(null);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [plan2, setPlan2] = useState<string | null>(null);
  const [hd, setHd] = useState(false);
  const drag = useRef<{ x: number; y: number; px: number; py: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!plan2) return;
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") setPlan2(null); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [plan2]);

  const active = fronds.find(f => f.frond === frond) || null;
  const imgH = size.w / RATIO;

  // Fit the chosen frond's villas into the frame, else show the whole plan
  const view = useMemo(() => {
    const b = active ? bounds(active) : ALL;
    const bw = (b.x1 - b.x0) / 100 * size.w, bh = (b.y1 - b.y0) / 100 * imgH;
    const s = Math.max(1, Math.min(7, Math.min(size.w * .92 / bw, size.h * .86 / bh)));
    const cx = (b.x0 + b.x1) / 200 * size.w, cy = (b.y0 + b.y1) / 200 * imgH;
    return { s, tx: size.w / 2 - cx * s, ty: size.h / 2 - cy * s };
  }, [active, size, imgH]);

  const chosen = active?.units.find(u => u.id === unit) || null;
  const info = chosen ? typeOf(chosen) : null;

  function pickFrond(f: string | null) { setFrond(f); setUnit(null); setPan({ x: 0, y: 0 }); if (f) setHd(true); }
  function pickUnit(id: string) {
    setUnit(id);
    // On phones the details sit under the plan: bring them into view
    if (window.innerWidth < 1000) requestAnimationFrame(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  }

  function down(e: React.PointerEvent) {
    if (!active) return;
    drag.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y, moved: false };
  }
  function move(e: React.PointerEvent) {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < 6) return;
    if (!d.moved) { d.moved = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); }
    setPan({ x: d.px + dx, y: d.py + dy });
  }
  function up(e: React.PointerEvent) {
    const d = drag.current;
    drag.current = null;
    dragged.current = !!d?.moved;
    if (d?.moved) (e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId);
  }
  function clickCapture(e: React.MouseEvent) {
    // swallow the click that ends a drag
    if (dragged.current) { e.stopPropagation(); e.preventDefault(); dragged.current = false; }
  }

  const beachTypes = active ? Array.from(new Set(active.units.filter(u => u.c === "beach").map(u => u.id[0]))) : [];
  const coralTypes = active ? Array.from(new Set(active.units.filter(u => u.c === "coral").map(u => u.id[0]))) : [];

  const ask = chosen && info
    ? `Hello Mark, I'm interested in Palm Jebel Ali Frond ${active!.frond}, villa ${chosen.id} (${info.name}, ${info.beds} bedrooms). Please send me the price and availability.`
    : active ? `Hello Mark, please send me the villas available on Palm Jebel Ali Frond ${active.frond}.` : "Hello Mark, please help me choose a villa on Palm Jebel Ali.";

  return <section className="pmp" id="pja-masterplan" aria-labelledby="pmp-title">
    <div className="pmpShell">
      <header className="pmpHead">
        <div>
          <p className="eyebrow">Palm Jebel Ali · Villa Collection master plan</p>
          <h2 id="pmp-title">Choose your frond,<br /><em>then your villa.</em></h2>
        </div>
        <nav className="pmpFronds" aria-label="Choose a frond">
          <button onClick={() => pickFrond(null)} aria-pressed={!frond}>All fronds</button>
          {fronds.map(f => <button key={f.frond} onClick={() => pickFrond(f.frond)} aria-pressed={frond === f.frond}>Frond {f.frond}</button>)}
          <button onClick={() => pickFrond("O")} aria-pressed={frond === "O"}>Frond O</button>
        </nav>
      </header>

      {frond === "O" && <FrondUnitsPlan frond="O" units={frondO.units as FrondUnit[]} plan={frondOPlan} />}
      {frond !== "O" && <div className="pmpGrid">
        <div
          className={`pmpMap ${active ? "isZoomed" : ""}`}
          ref={box}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onClickCapture={clickCapture}
        >
          <div
            className="pmpCanvas"
            style={{ width: size.w, height: imgH, ["--k" as string]: 1 / view.s, transform: `translate(${view.tx + pan.x}px, ${view.ty + pan.y}px) scale(${view.s})` }}
          >
            <img src={hd ? "/pja/masterplan-villas-hd.webp" : "/pja/masterplan-villas.webp"} alt="Nakheel master plan of the Palm Jebel Ali Villa Collection on Fronds A to F" draggable={false} />
            {!active && fronds.map(f => {
              const b = bounds(f);
              return <button
                key={f.frond}
                className="pmpFrondHit"
                style={{ left: `${b.x0}%`, top: `${b.y0}%`, width: `${b.x1 - b.x0}%`, height: `${b.y1 - b.y0}%` }}
                onClick={() => pickFrond(f.frond)}
                aria-label={`Open Frond ${f.frond}`}
              />;
            })}
            {!active && fronds.map(f => <button
              key={`l${f.frond}`}
              className="pmpFrondTag"
              style={{ left: `${f.label[0]}%`, top: `${f.label[1]}%`, transform: `translate(-50%, -50%) scale(${1 / view.s})` }}
              onClick={() => pickFrond(f.frond)}
            >Frond {f.frond}<small>{f.units.length} villas</small></button>)}
            {active && active.units.map(u => <button
              key={u.id + u.x}
              className={`pmpUnit ${u.c} ${unit === u.id ? "isActive" : ""}`}
              style={{ left: `${u.x}%`, top: `${u.y}%`, transform: `translate(-50%, -50%) rotate(${u.a}deg)` }}
              onClick={() => pickUnit(u.id)}
              aria-label={`Villa ${u.id}, ${types[u.c][u.id[0]]?.name}`}
              aria-pressed={unit === u.id}
            />)}
          </div>
          {active && <button className="pmpBack" onClick={() => pickFrond(null)}>All fronds</button>}
          <p className="pmpHint">{active ? "Tap a villa on the plan or in the list" : "Tap a frond to see its villas"}</p>
        </div>

        <aside className="pmpPanel" aria-live="polite" ref={panel}>
          {!active && <>
            <h3>Villa Collection</h3>
            <p>Beach villas sit on the frond's outer row, facing the water. Coral villas are the larger plots toward the frond tip. Pick a frond to see every villa with its unit number from Nakheel's plan.</p>
            <Legend kind="beach" keys={["I", "L", "M", "P", "Q", "R"]} />
            <Legend kind="coral" keys={["I", "R", "M", "C", "G", "D"]} />
          </>}

          {active && !chosen && <>
            <p className="eyebrow">Frond {active.frond}</p>
            <h3>{active.units.length} villas on Frond {active.frond}</h3>
            <UnitList title="Beach villas" units={active.units.filter(u => u.c === "beach")} onPick={pickUnit} />
            <UnitList title="Coral villas" units={active.units.filter(u => u.c === "coral")} onPick={pickUnit} />
            <Legend kind="beach" keys={beachTypes} />
            <Legend kind="coral" keys={coralTypes} />
          </>}

          {active && chosen && info && <>
            <button className="pmpLink" onClick={() => setUnit(null)}>‹ All villas on Frond {active.frond}</button>
            <p className="eyebrow">Frond {active.frond} · {chosen.c === "beach" ? "Beach" : "Coral"} Collection</p>
            <h3>Villa {chosen.id}</h3>
            <p className="pmpType"><i style={{ background: swatch[`${chosen.c}-${chosen.id[0]}`] }} />{info.name} · {info.beds} bedrooms</p>
            <dl className="pmpFacts">
              {info.villa && <div><dt>Built-up area</dt><dd>{info.villa.builtUp}</dd></div>}
              {info.villa && active.frond === "F" && <div><dt>Plot range for this type</dt><dd>{info.villa.plot}</dd></div>}
              {info.villa && <div><dt>Layout</dt><dd>{info.villa.features}</dd></div>}
            </dl>
            {info.villa
              ? <button className="pmpPlan" onClick={() => setPlan2(info.villa!.image)}>
                  <img src={info.villa.image} alt={`${info.name} floor plan`} loading="lazy" />
                  <span>Open the layout</span>
                </button>
              : <p className="pmpNoPlan">The {info.name} layout is not in Nakheel's Frond F pack. Ask Mark and he will send it.</p>}
            <a className="button gold" href={whatsappHref(ask)}>Ask Mark about {chosen.id} <span>→</span></a>
          </>}

          {active && !chosen && <a className="button gold" href={whatsappHref(ask)}>Ask Mark about Frond {active.frond} <span>→</span></a>}
          <p className="pmpNote">Unit numbers and villa types are as shown on Nakheel's Villa Collection master plan. Prices, availability and exact plot sizes are confirmed by Mark at enquiry.</p>
        </aside>
      </div>}
    </div>

    {plan2 && <div className="pmpBox" role="dialog" aria-modal="true" aria-label="Villa layout" onClick={() => setPlan2(null)}>
      <img src={plan2} alt="Villa floor plan" />
      <button aria-label="Close" onClick={() => setPlan2(null)}>×</button>
    </div>}
  </section>;
}

function Legend({ kind, keys }: { kind: "beach" | "coral"; keys: string[] }) {
  if (!keys.length) return null;
  return <div className="pmpLegend">
    <p>{kind === "beach" ? "Beach villas" : "Coral villas"}</p>
    <ul>{keys.map(k => <li key={k}><i style={{ background: swatch[`${kind}-${k}`] }} />Villa {k} · {types[kind][k].name} · {types[kind][k].beds} bed</li>)}</ul>
  </div>;
}

function UnitList({ title, units, onPick }: { title: string; units: Unit[]; onPick: (id: string) => void }) {
  if (!units.length) return null;
  return <div className="pmpUnits">
    <p>{title}</p>
    <div>{units.map(u => <button key={u.id + u.x} onClick={() => onPick(u.id)}><i style={{ background: swatch[`${u.c}-${u.id[0]}`] }} />{u.id}</button>)}</div>
  </div>;
}
