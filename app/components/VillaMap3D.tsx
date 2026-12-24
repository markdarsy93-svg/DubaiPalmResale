"use client";

import { useEffect } from "react";

declare global { interface Window { map3dScan?: () => void } }

/* 3D map of Dubai's villa communities. The viewer and its data are static files in public/map3d (source: markdarsy repo, tools/map3d). */
export default function VillaMap3D() {
  useEffect(() => {
    if (window.map3dScan) { window.map3dScan(); return; }
    if (document.getElementById("map3d-loader")) return;
    const script = document.createElement("script");
    script.id = "map3d-loader";
    script.type = "module";
    script.src = "/map3d/load.js?v=1";
    document.head.append(script);
  }, []);

  return <section className="vm3 section" id="nakheel-3d" aria-labelledby="vm3-title">
    <header className="sectionHead shell"><div><p className="eyebrow">Dubai in 3D</p><h2 id="vm3-title">See where every<br /><em>villa community sits.</em></h2></div><p>Turn the map through 360°, tap a community to fly in, or open Palm Jebel Ali and explore it frond by frond.</p></header>
    <div className="vm3Frame" data-map3d="/map3d/config.json?v=1"><img src="/map3d/poster-dubai.webp" width={1600} height={900} alt="3D map of Dubai villa communities from Palm Jebel Ali to Nad Al Sheba" loading="lazy" /></div>
  </section>;
}
