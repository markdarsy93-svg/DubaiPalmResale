"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { whatsappHref } from "../service-data";

const FRONDS = "ABCDEFGHIJKLMNOP".split("");

type FrondInfo = { title: string; copy: string; href?: string; cta?: string };

function frondInfo(letter: string): FrondInfo {
  if (letter === "F") return { title: "Frond F", copy: "Nakheel's Frond F release: Beach and Coral Collection villas, with floor plans, payment terms and the latest price list from Mark.", href: "/palm-jebel-ali-frond-f", cta: "Explore Frond F" };
  if (letter === "E") return { title: "Frond E", copy: "Beachfront villas on the inner fronds. Ask Mark for current resale and assignment options, with the amount paid and remaining instalments.", href: "/palm-jebel-ali-villas-for-sale", cta: "Palm Jebel Ali villas" };
  return { title: `Frond ${letter}`, copy: `Resale and assignment villas on Frond ${letter}. Mark compares position, plot, amount paid and handover stage before you decide.`, href: "/palm-jebel-ali-resale", cta: "Resale guide" };
}

type Labels = { x: number; y: number; visible: boolean }[];

export default function PalmIsland3D() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvasHost = useRef<HTMLDivElement>(null);
  const api = useRef<{ focus: (index: number) => void; setNight: (night: boolean) => void; reset: () => void } | null>(null);
  const [labels, setLabels] = useState<Labels>([]);
  const [active, setActive] = useState<number | null>(null);
  const [night, setNight] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "fallback">("idle");

  useEffect(() => {
    const host = canvasHost.current;
    const section = wrap.current;
    if (!host || !section) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    const start = async () => {
      setStatus("loading");
      const probe = document.createElement("canvas");
      if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) { setStatus("fallback"); return; }
      const THREE = await import("three");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
      if (disposed) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = window.innerWidth < 760;
      const renderer = new THREE.WebGLRenderer({ antialias: !small, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.shadowMap.enabled = !small;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const dayBg = new THREE.Color("#bcd9e0"), nightBg = new THREE.Color("#07141c");
      scene.background = dayBg.clone();
      scene.fog = new THREE.Fog(dayBg.clone(), 60, 150);

      const camera = new THREE.PerspectiveCamera(small ? 50 : 38, 1, .1, 400);
      camera.position.set(0, 70, 85);

      const hemi = new THREE.HemisphereLight("#fff6e6", "#21505a", 1.4);
      scene.add(hemi);
      const sun = new THREE.DirectionalLight("#fff1d6", 2.4);
      sun.position.set(-30, 45, 25);
      sun.castShadow = !small;
      sun.shadow.mapSize.set(1024, 1024);
      Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 140 });
      scene.add(sun);

      // Water: animated vertex waves
      const waterGeo = new THREE.PlaneGeometry(320, 320, small ? 60 : 110, small ? 60 : 110);
      waterGeo.rotateX(-Math.PI / 2);
      const waterMat = new THREE.MeshStandardMaterial({ color: "#1b6f7d", roughness: .18, metalness: .35, transparent: true, opacity: .96 });
      const water = new THREE.Mesh(waterGeo, waterMat);
      water.receiveShadow = true;
      scene.add(water);
      const base = Float32Array.from(waterGeo.attributes.position.array as Float32Array);
      const shallow = new THREE.Mesh(new THREE.CircleGeometry(44, 96).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#5fc2c2", transparent: true, opacity: .35, roughness: .3 }));
      shallow.position.set(0, .42, 6);
      scene.add(shallow);

      const sand = new THREE.MeshStandardMaterial({ color: "#e9d6ad", roughness: .92 });
      const extrude = (shape: InstanceType<typeof THREE.Shape>, depth: number) => {
        const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: .25, bevelThickness: .25, bevelSegments: 2, curveSegments: 8 });
        geo.rotateX(-Math.PI / 2);
        return geo;
      };
      const roundedBar = (w: number, l: number) => {
        const s = new THREE.Shape();
        const r = w / 2;
        s.moveTo(-r, 0); s.lineTo(-r, l - r); s.absarc(0, l - r, r, Math.PI, 0, true); s.lineTo(r, 0); s.lineTo(-r, 0);
        return s;
      };

      const island = new THREE.Group();
      island.position.z = 6;
      scene.add(island);

      // Trunk (towards the mainland, +z) and spine
      const trunk = new THREE.Mesh(extrude(roundedBar(4.2, 46), .8), sand);
      trunk.rotation.y = Math.PI;
      trunk.position.set(0, 0, -10);
      trunk.castShadow = trunk.receiveShadow = true;
      island.add(trunk);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(1.2, .3, 26), new THREE.MeshStandardMaterial({ color: "#f4efe6" }));
      bridge.position.set(0, .4, 44);
      island.add(bridge);
      const mainland = new THREE.Mesh(new THREE.BoxGeometry(320, 1, 60), sand);
      mainland.position.set(0, .2, 86);
      mainland.receiveShadow = true;
      scene.add(mainland);

      // Fronds fan out from the spine
      const frondMeshes: InstanceType<typeof THREE.Mesh>[] = [];
      const tips: InstanceType<typeof THREE.Vector3>[] = [];
      const villaGeo = new THREE.BoxGeometry(.9, .7, .9);
      const villaMat = new THREE.MeshStandardMaterial({ color: "#fbf8f2", roughness: .5, emissive: "#ffcf7a", emissiveIntensity: 0 });
      const perFrond = small ? 8 : 12;
      const villas = new THREE.InstancedMesh(villaGeo, villaMat, FRONDS.length * perFrond * 2);
      villas.castShadow = !small;
      const treeGeo = new THREE.ConeGeometry(.35, 1.1, 6);
      const trees = new THREE.InstancedMesh(treeGeo, new THREE.MeshStandardMaterial({ color: "#3f7d4e", roughness: .8 }), FRONDS.length * perFrond);
      const dummy = new THREE.Object3D();
      let vi = 0, ti = 0;
      FRONDS.forEach((_, index) => {
        // A-H on the left from the bottom up, I-P on the right from the top down
        const left = index < 8;
        const level = left ? index : 15 - index;
        const absAngle = 96 - level * (84 / 7);
        const angle = (left ? -absAngle : absAngle) * Math.PI / 180;
        const length = 25 - level * 1.3;
        const rootZ = 22 - level * (24 / 7);
        const frond = new THREE.Mesh(extrude(roundedBar(2, length), .7), sand.clone());
        frond.position.set(0, 0, rootZ - 8);
        frond.position.x = Math.sin(angle) * 2;
        frond.rotation.y = -angle;
        frond.castShadow = frond.receiveShadow = true;
        frond.userData.index = index;
        island.add(frond);
        frondMeshes.push(frond);
        const dir = new THREE.Vector3(Math.sin(angle), 0, -Math.cos(angle));
        const side = new THREE.Vector3(dir.z, 0, -dir.x);
        const root = new THREE.Vector3(Math.sin(angle) * 2, 0, rootZ - 8);
        tips.push(root.clone().addScaledVector(dir, length + 1.5).setY(2.2).add(island.position));
        for (let k = 0; k < perFrond; k++) {
          const along = 3.5 + (length - 5) * (k / (perFrond - 1));
          for (const s of [-1, 1]) {
            const p = root.clone().addScaledVector(dir, along).addScaledVector(side, s * 1.45);
            dummy.position.set(p.x, 1.1, p.z);
            dummy.rotation.set(0, -angle, 0);
            dummy.updateMatrix();
            villas.setMatrixAt(vi++, dummy.matrix);
          }
          const tp = root.clone().addScaledVector(dir, along + .8);
          dummy.position.set(tp.x, 1.4, tp.z);
          dummy.updateMatrix();
          trees.setMatrixAt(ti++, dummy.matrix);
        }
      });
      island.add(villas, trees);

      // Crescent breakwater
      const arcPoints = Array.from({ length: 90 }, (_, i) => {
        const a = (-128 + 256 * (i / 89)) * Math.PI / 180;
        return new THREE.Vector3(Math.sin(a) * 40, .3, 2 - Math.cos(a) * 40);
      });
      const crescent = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arcPoints), 180, 1.1, 8, false), sand);
      crescent.scale.y = .45;
      crescent.castShadow = true;
      island.add(crescent);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.enablePan = false;
      controls.minDistance = 30;
      controls.maxDistance = 140;
      controls.maxPolarAngle = Math.PI * .44;
      controls.autoRotate = !reduced;
      controls.autoRotateSpeed = .35;
      controls.target.set(0, 0, 0);

      // Camera fly-to
      let flight: { from: InstanceType<typeof THREE.Vector3>; to: InstanceType<typeof THREE.Vector3>; tFrom: InstanceType<typeof THREE.Vector3>; tTo: InstanceType<typeof THREE.Vector3>; start: number; dur: number } | null = null;
      const flyTo = (pos: InstanceType<typeof THREE.Vector3>, target: InstanceType<typeof THREE.Vector3>, dur = 1400) => {
        if (reduced) { camera.position.copy(pos); controls.target.copy(target); return; }
        flight = { from: camera.position.clone(), to: pos, tFrom: controls.target.clone(), tTo: target, start: performance.now(), dur };
      };
      const home = () => flyTo(new THREE.Vector3(0, 62, 78), new THREE.Vector3(0, 0, 0));
      let activeIndex = -1;
      const highlight = new THREE.Color("#c79a55"), plain = new THREE.Color("#e9d6ad");
      api.current = {
        focus(index) {
          activeIndex = index;
          frondMeshes.forEach((m, i) => (m.material as InstanceType<typeof THREE.MeshStandardMaterial>).color.copy(i === index ? highlight : plain));
          controls.autoRotate = false;
          const tip = tips[index];
          const target = tip.clone().multiplyScalar(.7).setY(0);
          const out = tip.clone().setY(0).normalize();
          flyTo(target.clone().addScaledVector(out, 30).add(new THREE.Vector3(0, 34, 0)), target);
        },
        reset() {
          activeIndex = -1;
          frondMeshes.forEach(m => (m.material as InstanceType<typeof THREE.MeshStandardMaterial>).color.copy(plain));
          controls.autoRotate = !reduced;
          home();
        },
        setNight(isNight) { nightTarget = isNight ? 1 : 0; },
      };

      // Day / night
      let nightTarget = 0, nightMix = 0;
      const sunDay = new THREE.Color("#fff1d6"), sunNight = new THREE.Color("#7f9cc9");

      // Click on a frond
      const ray = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      let downAt = { x: 0, y: 0 };
      const onDown = (e: PointerEvent) => { downAt = { x: e.clientX, y: e.clientY }; };
      const onUp = (e: PointerEvent) => {
        if (Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 6) return;
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
        ray.setFromCamera(pointer, camera);
        const hit = ray.intersectObjects(frondMeshes, false)[0];
        if (hit) { setActive(hit.object.userData.index); api.current?.focus(hit.object.userData.index); }
      };
      renderer.domElement.addEventListener("pointerdown", onDown);
      renderer.domElement.addEventListener("pointerup", onUp);

      const resize = () => {
        const w = host.clientWidth, h = host.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(host);
      resize();

      // Intro fly-in
      if (!reduced) { camera.position.set(-40, 120, 150); home(); }
      else home();

      let visible = true;
      const io = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; }, { threshold: 0 });
      io.observe(section);

      const projected = new THREE.Vector3();
      let raf = 0, lastLabels = 0;
      const clock = new THREE.Clock();
      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        if (!visible || document.hidden) return;
        const t = clock.getElapsedTime();
        if (flight) {
          const k = Math.min(1, (now - flight.start) / flight.dur);
          const e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
          camera.position.lerpVectors(flight.from, flight.to, e);
          controls.target.lerpVectors(flight.tFrom, flight.tTo, e);
          if (k >= 1) flight = null;
        }
        if (!reduced) {
          const pos = waterGeo.attributes.position.array as Float32Array;
          for (let i = 0; i < pos.length; i += 3) {
            const x = base[i], z = base[i + 2];
            pos[i + 1] = Math.sin(x * .12 + t * .9) * .18 + Math.cos(z * .1 + t * .7) * .18;
          }
          waterGeo.attributes.position.needsUpdate = true;
          waterGeo.computeVertexNormals();
        }
        nightMix += (nightTarget - nightMix) * .06;
        (scene.background as InstanceType<typeof THREE.Color>).lerpColors(dayBg, nightBg, nightMix);
        (scene.fog as InstanceType<typeof THREE.Fog>).color.copy(scene.background as InstanceType<typeof THREE.Color>);
        sun.intensity = 2.4 - 1.9 * nightMix;
        sun.color.lerpColors(sunDay, sunNight, nightMix);
        hemi.intensity = 1.4 - .95 * nightMix;
        villaMat.emissiveIntensity = 1.4 * nightMix;
        waterMat.color.setStyle(nightMix > .5 ? "#0d3442" : "#1b6f7d");
        controls.update();
        renderer.render(scene, camera);
        if (now - lastLabels > 60) {
          lastLabels = now;
          const w = host.clientWidth, h = host.clientHeight;
          setLabels(tips.map(tip => {
            projected.copy(tip).project(camera);
            return { x: (projected.x * .5 + .5) * w, y: (-projected.y * .5 + .5) * h, visible: projected.z < 1 && Math.abs(projected.x) < 1.05 && Math.abs(projected.y) < 1.05 };
          }));
        }
        void activeIndex;
      };
      raf = requestAnimationFrame(tick);
      setStatus("ready");

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect(); ro.disconnect(); controls.dispose();
        renderer.domElement.removeEventListener("pointerdown", onDown);
        renderer.domElement.removeEventListener("pointerup", onUp);
        scene.traverse(object => {
          const mesh = object as InstanceType<typeof THREE.Mesh>;
          mesh.geometry?.dispose?.();
          const material = mesh.material as InstanceType<typeof THREE.Material> | InstanceType<typeof THREE.Material>[] | undefined;
          (Array.isArray(material) ? material : material ? [material] : []).forEach(m => m.dispose());
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // Load only when the section is close to the viewport
    const lazy = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { lazy.disconnect(); start().catch(() => setStatus("fallback")); }
    }, { rootMargin: "400px" });
    lazy.observe(section);
    return () => { disposed = true; lazy.disconnect(); cleanup?.(); };
  }, []);

  function choose(index: number) { setActive(index); api.current?.focus(index); }
  function back() { setActive(null); api.current?.reset(); }
  function toggleNight() { setNight(value => { api.current?.setNight(!value); return !value; }); }

  const info = active === null ? null : frondInfo(FRONDS[active]);

  return <section className="pi3 section" id="palm-3d" ref={wrap} aria-labelledby="pi3-title">
    <header className="sectionHead shell"><div><p className="eyebrow light">Palm Jebel Ali · live 3D model</p><h2 id="pi3-title">Fly over<br /><em>Palm Jebel Ali.</em></h2></div><p>Drag to orbit, pinch or scroll to zoom, and tap any frond to fly to it. Switch to night to see the island lit up.</p></header>
    <div className="pi3Stage">
      <div className="pi3Canvas" ref={canvasHost} />
      {status !== "ready" && <div className="pi3Poster" aria-hidden={status !== "fallback"}>
        <img src="/frond-f-masterplan.jpg" alt={status === "fallback" ? "Palm Jebel Ali master plan" : ""} loading="lazy" />
        <span>{status === "fallback" ? "3D view isn't supported on this device." : "Loading the 3D island…"}</span>
      </div>}
      {status === "ready" && <div className="pi3Labels">{labels.map((label, index) => label.visible && <button
        key={FRONDS[index]}
        className={`pi3Label ${active === index ? "isActive" : ""}`}
        style={{ transform: `translate(${label.x}px, ${label.y}px)` }}
        onClick={() => choose(index)}
        aria-label={`Fly to Frond ${FRONDS[index]}`}
        aria-pressed={active === index}
      >{FRONDS[index]}</button>)}</div>}
      <div className="pi3Toolbar">
        <button onClick={toggleNight} aria-pressed={night}>{night ? "Day" : "Night"}</button>
        <button onClick={back}>Whole island</button>
      </div>
      {info && <article className="pi3Card" aria-live="polite">
        <button className="pi3Close" onClick={back} aria-label="Close">×</button>
        <p className="eyebrow light">Palm Jebel Ali</p>
        <h3>{info.title}</h3>
        <p>{info.copy}</p>
        <div className="pi3Actions">
          {info.href && <Link className="button gold" href={info.href}>{info.cta}</Link>}
          <a className="textLink" href={whatsappHref(`Hello Mark, please send me current villas on Palm Jebel Ali ${info.title}.`)}>Ask Mark on WhatsApp</a>
        </div>
      </article>}
    </div>
    <div className="pi3Fronds shell" role="group" aria-label="Choose a frond">{FRONDS.map((letter, index) => <button key={letter} onClick={() => choose(index)} aria-pressed={active === index}>{letter}</button>)}</div>
    <p className="shell pi3Note">Stylised 3D model for orientation, not to scale. Developer master plan and availability confirmed by Mark at enquiry.</p>
  </section>;
}
