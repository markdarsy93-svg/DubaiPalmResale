"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { whatsappHref } from "../service-data";

// Official Nakheel renders, brought to life with a WebGL shader:
// moving water, sun glitter, depth parallax, smooth zoom and a night grade.

type Scene = { id: string; src: string; eyebrow: string; title: string; copy: string; facts: string[]; href: string; cta: string };

const scenes: Scene[] = [
  { id: "island", src: "/pja/aerial-sunset.webp", eyebrow: "Palm Jebel Ali · Nakheel", title: "The whole island", copy: "Palm Jebel Ali sits off Jebel Ali, with sixteen villa fronds inside a crescent of beach resorts, joined to Dubai by its own bridges.", facts: ["16 villa fronds", "Crescent beach resorts", "Bridges to the mainland"], href: "/palm-jebel-ali-villas-for-sale", cta: "Palm Jebel Ali villas" },
  { id: "frond-f", src: "/frond-f-beach.jpg", eyebrow: "Frond F · villa release", title: "Frond F villas", copy: "Nakheel's Frond F release of Beach and Coral Collection villas. Beach villas start from AED 29.34M and Coral villas from AED 47.9M on Nakheel's price list.", facts: ["20% down payment", "Completion est. January 2030", "5 to 7 bedrooms"], href: "/palm-jebel-ali-frond-f", cta: "Explore Frond F" },
  { id: "palm-central", src: "/pja/palm-central-beach.webp", eyebrow: "Palm Central · on the spine", title: "Palm Central", copy: "212 resort-style homes in three stepped buildings between Fronds M and N, opening onto a private beach and infinity pool.", facts: ["From AED 2.5M (1 bedroom)", "Townhouses from AED 14.18M", "Completion est. August 2029"], href: "/palm-central-private-residences", cta: "Palm Central guide" },
  { id: "marina", src: "/pja/marina.webp", eyebrow: "Island life", title: "Marina and yacht club", copy: "Marinas, beach clubs and dining along the island's waterfront, planned as part of Nakheel's master plan.", facts: ["Marina berths", "Beach clubs", "Waterfront dining"], href: "/palm-jebel-ali-villas-for-sale", cta: "Palm Jebel Ali villas" },
];

// Points of interest on the aerial render (image coordinates 0..1)
const spots = [
  { id: "fronds", label: "Villa fronds", x: .53, y: .615, zoom: 1.8, scene: 0, copy: "Beach and Coral villas on Fronds A to F. Open the master plan to pick a villa by its unit number and see its layout." },
  { id: "crescent", label: "Crescent resorts", x: .68, y: .745, zoom: 1.75, scene: 0, copy: "The outer crescent holds the island's hotels and beach resorts, facing the open Gulf." },
  { id: "bridge", label: "Gateway bridge", x: .27, y: .725, zoom: 1.75, scene: 0, copy: "Bridges link Palm Jebel Ali to Sheikh Zayed Road and the Jebel Ali mainland." },
];

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FRAG = `precision highp float;
uniform sampler2D uA,uB;uniform vec2 uRes,uSizeA,uSizeB,uMouse;uniform vec3 uView;uniform float uMix,uTime,uNight,uMotion;
vec2 cover(vec2 s,vec2 t){float rs=uRes.x/uRes.y,rt=t.x/t.y;vec2 u=s;if(rs>rt)u.y=.5+(s.y-.5)*rt/rs;else u.x=.5+(s.x-.5)*rs/rt;return u;}
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 look(sampler2D tex,vec2 size,vec2 s,float scale,vec2 center){
  vec2 uv=center+(cover(s,size)-.5)/scale;
  float d=smoothstep(.3,1.,uv.y);
  uv+=uMouse*(.004+.014*d)/scale*uMotion;
  vec2 px=1.5/size;
  vec3 c=texture2D(tex,uv).rgb;
  vec3 a=(texture2D(tex,uv+vec2(px.x,0.)).rgb+texture2D(tex,uv-vec2(px.x,0.)).rgb+texture2D(tex,uv+vec2(0.,px.y)).rgb+texture2D(tex,uv-vec2(0.,px.y)).rgb)*.25;
  float water=(1.-smoothstep(.012,.05,length(c-a)))*smoothstep(.42,.62,uv.y);
  vec2 w=vec2(sin(uv.y*260.+uTime*1.7+sin(uv.x*38.+uTime*.6)*2.2),cos(uv.x*190.-uTime*1.3+uv.y*30.))*.0011*water*d*uMotion;
  vec3 col=texture2D(tex,uv+w).rgb;
  float lum=dot(col,vec3(.299,.587,.114));
  float g=step(.9965,h(floor(uv*size/1.3)+floor(uTime*7.)))*water*smoothstep(.45,.9,lum)*uMotion;
  col+=g*vec3(1.,.95,.85)*1.4;
  // Blue-hour night: lifted blue tones, glowing warm lights, starry sky, moonlit water
  float land=smoothstep(.4,.47,uv.y);
  vec3 tint=vec3(.36,.44,.72);
  vec3 dark=col*tint+vec3(.02,.04,.1);
  vec3 skyN=mix(vec3(.05,.09,.22),vec3(.2,.27,.5),smoothstep(.0,.44,uv.y));
  skyN+=step(.9975,h(floor(uv*size/2.)))*(1.-smoothstep(.2,.4,uv.y))*.9*(.6+.4*sin(uTime*2.+uv.x*500.));
  dark=mix(skyN+lum*vec3(.12,.14,.22),dark,land);
  float lumA=dot(a,vec3(.299,.587,.114));
  float spark=smoothstep(.03,.16,dot(c,vec3(.299,.587,.114))-lumA);
  float warm=clamp((col.r-col.b)*2.5+.35,0.,1.);
  float glow=spark*smoothstep(.22,.5,lum)*land*(1.-water*.7);
  vec3 lights=glow*mix(vec3(1.,.95,1.05),vec3(1.9,1.35,.75),warm)*col*2.2;
  vec3 h2=texture2D(tex,uv+vec2(.0025,0.)).rgb+texture2D(tex,uv-vec2(.0025,0.)).rgb+texture2D(tex,uv+vec2(0.,.0025)).rgb+texture2D(tex,uv-vec2(0.,.0025)).rgb;
  float lumH=dot(h2*.25,vec3(.299,.587,.114));
  lights+=smoothstep(.06,.2,lumH-lumA*.9)*vec3(1.,.72,.4)*.25*land;
  lights+=water*smoothstep(.25,.6,lum)*vec3(.55,.5,.45)*.18*land*(.6+.4*sin(uTime*1.5+uv.x*300.));
  col=mix(col,dark+lights,uNight);
  return col;
}
void main(){
  vec2 s=vec2(gl_FragCoord.x/uRes.x,1.-gl_FragCoord.y/uRes.y);
  vec3 a=look(uA,uSizeA,s,uView.z,uView.xy);
  vec3 b=look(uB,uSizeB,s,1.06,vec2(.5));
  vec3 col=mix(a,b,uMix);
  float v=smoothstep(1.15,.35,length(s-.5));
  col*=mix(.72,1.,v);
  col+=(h(s*uRes+uTime)-.5)*.018;
  gl_FragColor=vec4(col,1.);
}`;

export default function PalmExplorer() {
  const wrap = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const api = useRef<{ show: (scene: number) => void; zoomTo: (x: number, y: number, z: number) => void; reset: () => void; night: (on: boolean) => void; project: (x: number, y: number) => { x: number; y: number; visible: boolean } } | null>(null);
  const [scene, setScene] = useState(0);
  const [spot, setSpot] = useState<string | null>(null);
  const [night, setNight] = useState(false);
  const [card, setCard] = useState(false);
  const [ready, setReady] = useState(false);
  const [pins, setPins] = useState<{ x: number; y: number; visible: boolean }[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current, section = wrap.current;
    if (!canvas || !section) return;
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    let disposed = false, raf = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const compile = (type: number, src: string) => { const sh = gl.createShader(type)!; gl.shaderSource(sh, src); gl.compileShader(sh); return sh; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const u = { A: U("uA"), B: U("uB"), res: U("uRes"), sizeA: U("uSizeA"), sizeB: U("uSizeB"), mouse: U("uMouse"), view: U("uView"), mix: U("uMix"), time: U("uTime"), night: U("uNight"), motion: U("uMotion") };
    gl.uniform1i(u.A, 0); gl.uniform1i(u.B, 1);
    gl.uniform1f(u.motion, reduced ? 0 : 1);

    const textures: { tex: WebGLTexture; w: number; h: number }[] = [];
    const load = (src: string) => new Promise<{ tex: WebGLTexture; w: number; h: number }>((resolve, reject) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        const tex = gl.createTexture()!;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        resolve({ tex, w: img.naturalWidth, h: img.naturalHeight });
      };
      img.onerror = reject;
      img.src = src;
    });

    const narrow = () => canvas.clientWidth < 760;
    const home = () => narrow() ? { x: .53, y: .66, z: 1.35 } : { x: .5, y: .5, z: 1.06 };
    const view = home(), target = home();
    const mouse = { x: 0, y: 0 }, mouseT = { x: 0, y: 0 };
    let current = 0, next = -1, mixV = 0, nightV = 0, nightT = 0, visible = true, lastPins = 0;
    const bind = (unit: number, i: number, sizeU: WebGLUniformLocation | null) => {
      const t = textures[i];
      gl.activeTexture(unit === 0 ? gl.TEXTURE0 : gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, t.tex);
      gl.uniform2f(sizeU, t.w, t.h);
    };
    const clampView = () => {
      const half = .5 / target.z;
      target.x = Math.min(1 - half, Math.max(half, target.x));
      target.y = Math.min(1 - half, Math.max(half, target.y));
    };
    const project = (x: number, y: number) => {
      const t = textures[0];
      const W = canvas.clientWidth, H = canvas.clientHeight;
      if (!t || current !== 0 || next !== -1) return { x: 0, y: 0, visible: false };
      const rs = W / H, rt = t.w / t.h;
      let cx = .5 + (x - view.x) * view.z, cy = .5 + (y - view.y) * view.z;
      if (rs > rt) cy = .5 + (cy - .5) * rs / rt; else cx = .5 + (cx - .5) * rt / rs;
      return { x: cx * W, y: cy * H, visible: cx > .03 && cx < .97 && cy > .05 && cy < .95 };
    };
    api.current = {
      show(i) {
        if ((i === current && next === -1) || !textures[i]) return;
        next = i; mixV = 0;
        bind(1, i, u.sizeB);
        if (reduced) mixV = 1;
      },
      zoomTo(x, y, z) { target.x = x; target.y = y; target.z = z; clampView(); if (reduced) Object.assign(view, target); },
      reset() { Object.assign(target, home()); if (reduced) Object.assign(view, target); },
      night(on) { nightT = on ? 1 : 0; if (reduced) nightV = nightT; },
      project,
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.res, canvas.width, canvas.height);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouseT.x = ((e.clientX - r.left) / r.width - .5) * 2;
      mouseT.y = ((e.clientY - r.top) / r.height - .5) * 2;
      if (drag) {
        target.x = drag.vx - (e.clientX - drag.x) / r.width / view.z;
        target.y = drag.vy - (e.clientY - drag.y) / r.height / view.z;
        clampView();
      }
    };
    let drag: { x: number; y: number; vx: number; vy: number } | null = null;
    const onDown = (e: PointerEvent) => { if (current === 0 && target.z > 1.2) { drag = { x: e.clientX, y: e.clientY, vx: target.x, vy: target.y }; canvas.setPointerCapture(e.pointerId); } };
    const onUp = () => { drag = null; };
    const onLeave = () => { mouseT.x = mouseT.y = 0; };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("pointerleave", onLeave);
    const io = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; }, { rootMargin: "200px" });
    io.observe(section);

    const start = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden || !textures[0]) return;
      const k = reduced ? 1 : .065;
      view.x += (target.x - view.x) * k; view.y += (target.y - view.y) * k; view.z += (target.z - view.z) * k;
      mouse.x += (mouseT.x - mouse.x) * .05; mouse.y += (mouseT.y - mouse.y) * .05;
      nightV += (nightT - nightV) * (reduced ? 1 : .05);
      if (next !== -1) {
        mixV = Math.min(1, mixV + (reduced ? 1 : .028));
        if (mixV >= 1) { current = next; next = -1; mixV = 0; bind(0, current, u.sizeA); if (current !== 0) { target.x = target.y = .5; target.z = 1.06; Object.assign(view, target); } else { Object.assign(view, target); } }
      }
      gl.uniform3f(u.view, view.x, view.y, view.z);
      gl.uniform2f(u.mouse, mouse.x, mouse.y);
      gl.uniform1f(u.mix, mixV);
      gl.uniform1f(u.night, nightV);
      gl.uniform1f(u.time, reduced ? 0 : (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (now - lastPins > 50) { lastPins = now; setPins(spots.map(p => project(p.x, p.y))); }
    };

    load(scenes[0].src).then(first => {
      if (disposed) return;
      textures[0] = first;
      bind(0, 0, u.sizeA);
      bind(1, 0, u.sizeB);
      setReady(true);
      raf = requestAnimationFrame(tick);
      scenes.slice(1).forEach((s, i) => load(s.src).then(t => { textures[i + 1] = t; }).catch(() => undefined));
    }).catch(() => undefined);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
      textures.forEach(t => gl.deleteTexture(t.tex));
      gl.deleteProgram(prog);
    };
  }, []);

  function showScene(index: number) { setScene(index); setSpot(null); setCard(index !== 0); api.current?.reset(); api.current?.show(index); }
  function openSpot(id: string) {
    const p = spots.find(s => s.id === id)!;
    if (scene !== 0) { setScene(0); api.current?.show(0); }
    setSpot(id);
    setCard(true);
    api.current?.zoomTo(p.x, p.y, p.zoom);
  }
  function wholeIsland() { setSpot(null); setScene(0); setCard(false); api.current?.show(0); api.current?.reset(); }
  function toggleNight() { setNight(v => { api.current?.night(!v); return !v; }); }

  const active = scenes[scene];
  const activeSpot = spots.find(s => s.id === spot);

  return <section className="pxp" id="palm-3d" ref={wrap} aria-labelledby="pxp-title">
    <div className="pxpStage">
      <img className="pxpPoster" src={scenes[0].src} alt="Aerial render of Palm Jebel Ali at sunset" style={{ opacity: ready ? 0 : 1 }} />
      <canvas ref={canvasRef} className="pxpCanvas" aria-hidden="true" />
      <div className="pxpShade" />
      <header className="pxpHead">
        <p className="eyebrow light">Palm Jebel Ali · interactive</p>
        <h2 id="pxp-title">The island,<br /><em>as Nakheel built it.</em></h2>
      </header>
      {ready && scene === 0 && <div className="pxpPins">{spots.map((p, i) => pins[i]?.visible && <button
        key={p.id}
        className={`pxpPin ${spot === p.id ? "isActive" : ""}`}
        style={{ transform: `translate(${pins[i].x}px, ${pins[i].y}px)` }}
        onClick={() => openSpot(p.id)}
        aria-pressed={spot === p.id}
      ><i aria-hidden="true" /><span>{p.label}</span></button>)}</div>}
      {card && <article className="pxpCard" aria-live="polite">
        <button className="pxpClose" onClick={() => setCard(false)} aria-label="Close">×</button>
        <p className="eyebrow light">{activeSpot ? "Palm Jebel Ali" : active.eyebrow}</p>
        <h3>{activeSpot ? activeSpot.label : active.title}</h3>
        <p>{activeSpot ? activeSpot.copy : active.copy}</p>
        {!activeSpot && <ul>{active.facts.map(f => <li key={f}>{f}</li>)}</ul>}
        <div className="pxpActions">
          {spot === "fronds"
            ? <a className="button gold" href="#pja-masterplan">Choose a villa</a>
            : <Link className="button gold" href={active.href}>{active.cta}</Link>}
          <a className="textLink" href={whatsappHref(`Hello Mark, please send me current opportunities for ${activeSpot ? activeSpot.label : active.title} on Palm Jebel Ali.`)}>Ask Mark</a>
        </div>
      </article>}
      <div className="pxpBar">
        <div className="pxpScenes" role="group" aria-label="Choose a view">{scenes.map((s, i) => <button key={s.id} onClick={() => showScene(i)} aria-pressed={scene === i && !spot}>{s.title}</button>)}</div>
      </div>
      <div className="pxpTools">
        {scene === 0 && spot && <button onClick={wholeIsland}>Whole island</button>}
        <button onClick={toggleNight} aria-pressed={night}>{night ? "Sunset" : "Night"}</button>
        <a className="pxpPick" href="#pja-masterplan">Choose a villa</a>
      </div>
    </div>
    <p className="shell pxpNote">Images are Nakheel's official renders of Palm Jebel Ali. Prices are starting prices from Nakheel's price lists, confirmed by Mark at enquiry.</p>
  </section>;
}
