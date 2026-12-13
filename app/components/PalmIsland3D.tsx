"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { whatsappHref } from "../service-data";

const FRONDS = "ABCDEFGHIJKLMNOP".split("");

type FrondInfo = { title: string; copy: string; href?: string; cta?: string };

function frondInfo(letter: string): FrondInfo {
  if (letter === "F") return { title: "Frond F", copy: "Nakheel's Frond F release. Beach Collection villas start from AED 29.34M and Coral Collection villas from AED 47.9M on Nakheel's price list, with 20% down and completion estimated for January 2030.", href: "/palm-jebel-ali-frond-f", cta: "Explore Frond F" };
  if (letter === "M" || letter === "N") return { title: `Frond ${letter}`, copy: `Next to Palm Central Private Residences on the spine between Fronds M and N: 212 homes in three stepped buildings, from AED 2.5M (1 bedroom) to AED 31.81M (penthouse) on Nakheel's price list, with completion estimated for August 2029.`, href: "/palm-central-private-residences", cta: "Palm Central guide" };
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

      const { Sky } = await import("three/examples/jsm/objects/Sky.js");
      if (disposed) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = window.innerWidth < 760;
      const renderer = new THREE.WebGLRenderer({ antialias: !small, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = .82;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(small ? 50 : 36, 1, .5, 3000);
      camera.position.set(0, 70, 85);

      // Physically based sky, also used as the reflection environment
      const sky = new Sky();
      sky.scale.setScalar(2000);
      const skyU = sky.material.uniforms;
      skyU.turbidity.value = 6; skyU.rayleigh.value = 1.6; skyU.mieCoefficient.value = .004; skyU.mieDirectionalG.value = .82;
      const sunDir = new THREE.Vector3();
      const placeSun = (elevation: number, azimuth: number) => {
        sunDir.setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - elevation), THREE.MathUtils.degToRad(azimuth));
        skyU.sunPosition.value.copy(sunDir);
      };
      placeSun(24, 215);
      scene.add(sky);
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new THREE.Scene();
      const envSky = new Sky();
      envSky.scale.setScalar(1000);
      Object.keys(skyU).forEach(key => { (envSky.material.uniforms as Record<string, { value: unknown }>)[key].value = (skyU as Record<string, { value: unknown }>)[key].value; });
      envScene.add(envSky);
      const envRT = pmrem.fromScene(envScene);
      scene.environment = envRT.texture;
      scene.fog = new THREE.FogExp2("#c9dde3", small ? .0042 : .0034);

      const hemi = new THREE.HemisphereLight("#eaf4ff", "#c9a978", .55);
      scene.add(hemi);
      const sun = new THREE.DirectionalLight("#ffe2b8", 3.1);
      sun.position.copy(sunDir).multiplyScalar(120);
      sun.castShadow = true;
      sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
      sun.shadow.bias = -.0004;
      sun.shadow.normalBias = .03;
      Object.assign(sun.shadow.camera, { left: -55, right: 55, top: 55, bottom: -55, near: 10, far: 260 });
      scene.add(sun);

      // Canvas textures (no downloads): tiling sand, a sea-depth map and a wave normal map
      const canvasTex = (size: number, draw: (ctx: CanvasRenderingContext2D, size: number) => void, srgb = true) => {
        const c = document.createElement("canvas");
        c.width = c.height = size;
        draw(c.getContext("2d")!, size);
        const tex = new THREE.CanvasTexture(c);
        if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        return tex;
      };
      const sandTex = canvasTex(256, (ctx, n) => {
        ctx.fillStyle = "#e6d2a8"; ctx.fillRect(0, 0, n, n);
        for (let i = 0; i < 9000; i++) {
          const v = Math.random();
          ctx.fillStyle = v < .5 ? `rgba(255,248,230,${Math.random() * .35})` : `rgba(150,118,70,${Math.random() * .22})`;
          ctx.fillRect(Math.random() * n, Math.random() * n, 1 + Math.random() * 1.5, 1 + Math.random() * 1.5);
        }
      });
      sandTex.wrapS = sandTex.wrapT = THREE.RepeatWrapping;
      sandTex.repeat.set(3, 3);

      const WORLD = 700, ISLAND_Z = 6;
      const frondGeom = FRONDS.map((_, index) => {
        const left = index < 8;
        const level = left ? index : 15 - index;
        const absAngle = 96 - level * (84 / 7);
        const angle = (left ? -absAngle : absAngle) * Math.PI / 180;
        const length = 25 - level * 1.3;
        const rootZ = 22 - level * (24 / 7) - 8;
        const dir = new THREE.Vector3(Math.sin(angle), 0, -Math.cos(angle));
        const root = new THREE.Vector3(Math.sin(angle) * 2, 0, rootZ);
        return { angle, length, rootZ, dir, root, side: new THREE.Vector3(dir.z, 0, -dir.x) };
      });
      const crescentPts = Array.from({ length: 120 }, (_, i) => {
        const a = (-128 + 256 * (i / 119)) * Math.PI / 180;
        return new THREE.Vector3(Math.sin(a) * 40, .3, 2 - Math.cos(a) * 40);
      });
      const depthTex = canvasTex(2048, (ctx, n) => {
        const k = n / WORLD;
        const P = (x: number, z: number) => [(x + WORLD / 2) * k, (z + ISLAND_Z + WORLD / 2) * k] as const;
        const g = ctx.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n * .7);
        g.addColorStop(0, "#0f5f73"); g.addColorStop(.35, "#0b4a60"); g.addColorStop(1, "#08344a");
        ctx.fillStyle = g; ctx.fillRect(0, 0, n, n);
        const footprint = (width: number) => {
          ctx.beginPath();
          ctx.lineWidth = width * k; ctx.lineCap = "round"; ctx.lineJoin = "round";
          let [x0, y0] = P(0, -4); let [x1, y1] = P(0, 42);
          ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
          frondGeom.forEach(f => {
            [x0, y0] = P(f.root.x, f.root.z);
            const tip = f.root.clone().addScaledVector(f.dir, f.length);
            [x1, y1] = P(tip.x, tip.z);
            ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
          });
          crescentPts.forEach((pt, i) => { const [x, y] = P(pt.x, pt.z); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
          [x0, y0] = P(-200, 80); [x1, y1] = P(200, 80);
          ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
          ctx.stroke();
        };
        // Soft halos of shallow water: wide and dark first, narrow and bright last
        const layers: [number, number, string][] = [[16, 40, "#137a8a"], [9, 22, "#1f9ca4"], [5.5, 12, "#3dbcb9"], [4, 5, "#7fd8cc"], [3.6, 2, "#c4ece0"]];
        layers.forEach(([width, blur, color]) => {
          ctx.save(); ctx.strokeStyle = color; ctx.shadowColor = color; ctx.shadowBlur = blur * k * 2.2; ctx.globalAlpha = .8;
          footprint(width); ctx.restore();
        });
      });
      const waveNormals = (() => {
        const n = 256, data = new Uint8Array(n * n * 4);
        const waves = Array.from({ length: 14 }, () => ({ kx: Math.round((Math.random() - .5) * 18), ky: Math.round((Math.random() - .5) * 18), a: .4 + Math.random(), ph: Math.random() * Math.PI * 2 }));
        for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
          let dx = 0, dy = 0;
          for (const w of waves) {
            const c = Math.cos((w.kx * x + w.ky * y) / n * Math.PI * 2 + w.ph) * w.a;
            dx += c * w.kx; dy += c * w.ky;
          }
          const v = new THREE.Vector3(-dx * .02, -dy * .02, 1).normalize();
          const i = (y * n + x) * 4;
          data[i] = (v.x * .5 + .5) * 255; data[i + 1] = (v.y * .5 + .5) * 255; data[i + 2] = (v.z * .5 + .5) * 255; data[i + 3] = 255;
        }
        const tex = new THREE.DataTexture(data, n, n);
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(70, 70);
        tex.needsUpdate = true;
        return tex;
      })();

      const waterMat = new THREE.MeshPhysicalMaterial({ color: "#ffffff", map: depthTex, normalMap: waveNormals, normalScale: new THREE.Vector2(.35, .35), roughness: .07, metalness: 0, clearcoat: .6, clearcoatRoughness: .1, envMapIntensity: .9 });
      const water = new THREE.Mesh(new THREE.PlaneGeometry(WORLD, WORLD).rotateX(-Math.PI / 2), waterMat);
      water.receiveShadow = true;
      scene.add(water);

      const sand = new THREE.MeshStandardMaterial({ color: "#f6dfb4", map: sandTex, roughness: .95 });
      const extrude = (shape: InstanceType<typeof THREE.Shape>, depth: number) => {
        const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: .35, bevelThickness: .25, bevelSegments: 3, curveSegments: 10 });
        geo.rotateX(-Math.PI / 2);
        return geo;
      };
      const roundedBar = (w: number, l: number) => {
        const s = new THREE.Shape();
        const r = w / 2;
        s.moveTo(-r, 0); s.lineTo(-r, l - r); s.absarc(0, l - r, r, Math.PI, 0, true); s.lineTo(r, 0); s.lineTo(-r, 0);
        return s;
      };
      const flat = (w: number, l: number, color: string, rough = .9) => {
        const geo = new THREE.PlaneGeometry(w, l).rotateX(-Math.PI / 2);
        geo.translate(0, 0, -l / 2);
        return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: rough }));
      };
      const TOP = .62;

      const island = new THREE.Group();
      island.position.z = ISLAND_Z;
      scene.add(island);

      // Trunk (spine towards the mainland, +z) with boulevard, park strip and Palm Central
      const trunk = new THREE.Mesh(extrude(roundedBar(4.6, 46), .37), sand);
      trunk.rotation.y = Math.PI;
      trunk.position.set(0, 0, -4);
      trunk.castShadow = trunk.receiveShadow = true;
      island.add(trunk);
      const park = flat(3.2, 44, "#6f9150");
      park.position.set(0, TOP + .01, -2.5); park.rotation.y = Math.PI; park.receiveShadow = true;
      island.add(park);
      const boulevard = flat(.5, 44, "#7d7b76", .7);
      boulevard.position.set(0, TOP + .02, -2.5); boulevard.rotation.y = Math.PI; boulevard.receiveShadow = true;
      island.add(boulevard);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(1.4, .3, 34), new THREE.MeshStandardMaterial({ color: "#f1ece3", roughness: .6 }));
      bridge.position.set(0, .45, 58);
      bridge.castShadow = true;
      island.add(bridge);
      const mainland = new THREE.Mesh(new THREE.BoxGeometry(WORLD, 1.2, 140), sand);
      mainland.position.set(0, .1, 150 + ISLAND_Z);
      mainland.receiveShadow = true;
      scene.add(mainland);

      const facade = new THREE.MeshStandardMaterial({ color: "#f3eee6", roughness: .55, emissive: "#ffc874", emissiveIntensity: 0 });
      const glass = new THREE.MeshStandardMaterial({ color: "#2e4b57", roughness: .08, metalness: .6, envMapIntensity: 1.4, emissive: "#ffb85c", emissiveIntensity: 0 });
      // Palm Central: three stepped buildings on the spine between Fronds M and N
      [[-1.2, 9.2], [1.2, 10.6], [-1.1, 12.4]].forEach(([x, z]) => {
        for (let level = 0; level < 5; level++) {
          const w = 1.9 - level * .22, d = 1.3 - level * .12;
          const slab = new THREE.Mesh(new THREE.BoxGeometry(w, .34, d), facade);
          slab.position.set(x, TOP + .17 + level * .36, z + level * .07);
          slab.castShadow = slab.receiveShadow = true;
          const band = new THREE.Mesh(new THREE.BoxGeometry(w * .96, .18, d + .02), glass);
          band.position.copy(slab.position);
          island.add(slab, band);
        }
      });

      // Fronds: sand body, garden plots, central road, villas with pools, palm trees
      const frondMeshes: InstanceType<typeof THREE.Mesh>[] = [];
      const tips: InstanceType<typeof THREE.Vector3>[] = [];
      const perFrond = small ? 9 : 14;
      const total = FRONDS.length * perFrond * 2;
      const villaBody = new THREE.InstancedMesh(new THREE.BoxGeometry(.78, .42, .62), facade, total);
      const villaTop = new THREE.InstancedMesh(new THREE.BoxGeometry(.52, .26, .44), facade, total);
      const villaGlass = new THREE.InstancedMesh(new THREE.BoxGeometry(.8, .14, .5), glass, total);
      const pools = new THREE.InstancedMesh(new THREE.BoxGeometry(.42, .03, .2), new THREE.MeshStandardMaterial({ color: "#3fc6d6", roughness: .05, emissive: "#1aa6c0", emissiveIntensity: .15 }), total);
      const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(.03, .045, .7, 5), new THREE.MeshStandardMaterial({ color: "#8a6a48", roughness: .9 }), total);
      const crowns = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.28, 0), new THREE.MeshStandardMaterial({ color: "#3e6b35", roughness: .85, flatShading: true }), total);
      [villaBody, villaTop, villaGlass, trunks, crowns].forEach(m => { m.castShadow = true; m.receiveShadow = true; });
      const dummy = new THREE.Object3D();
      let vi = 0;
      const put = (mesh: InstanceType<typeof THREE.InstancedMesh>, p: InstanceType<typeof THREE.Vector3>, y: number, rot: number, scale = 1) => {
        dummy.position.set(p.x, y, p.z); dummy.rotation.set(0, rot, 0); dummy.scale.setScalar(scale); dummy.updateMatrix();
        mesh.setMatrixAt(vi, dummy.matrix);
      };
      frondGeom.forEach((f, index) => {
        const frond = new THREE.Mesh(extrude(roundedBar(3.4, f.length), .37), sand.clone());
        frond.position.set(f.root.x, 0, f.root.z);
        frond.rotation.y = -f.angle;
        frond.castShadow = frond.receiveShadow = true;
        frond.userData.index = index;
        island.add(frond);
        frondMeshes.push(frond);
        const garden = flat(2.5, f.length - 1.8, "#7b9a58");
        const road = flat(.34, f.length - 1.6, "#85827b", .7);
        [garden, road].forEach((m, i) => { m.position.set(f.root.x, TOP + .01 + i * .01, f.root.z); m.rotation.y = -f.angle; m.receiveShadow = true; island.add(m); });
        tips.push(f.root.clone().addScaledVector(f.dir, f.length + 1.5).setY(2.2).add(island.position));
        for (let k = 0; k < perFrond; k++) {
          const along = 2.6 + (f.length - 4.2) * (k / (perFrond - 1));
          for (const s of [-1, 1]) {
            const base = f.root.clone().addScaledVector(f.dir, along);
            const rot = -f.angle + (s > 0 ? 0 : Math.PI);
            const scale = .9 + ((k * 7 + index * 3) % 5) * .05;
            put(villaBody, base.clone().addScaledVector(f.side, s * .78), TOP + .21 * scale, rot, scale);
            put(villaGlass, base.clone().addScaledVector(f.side, s * .78), TOP + .2 * scale, rot, scale);
            put(villaTop, base.clone().addScaledVector(f.side, s * .7), TOP + .55 * scale, rot, scale);
            put(pools, base.clone().addScaledVector(f.side, s * 1.28), TOP + .02, -f.angle);
            const palm = base.clone().addScaledVector(f.dir, .55).addScaledVector(f.side, s * 1.42);
            put(trunks, palm, TOP + .35, 0);
            dummy.position.set(palm.x, TOP + .72, palm.z); dummy.rotation.set(0, k + s, 0); dummy.scale.set(1, .45, 1); dummy.updateMatrix();
            crowns.setMatrixAt(vi, dummy.matrix);
            vi++;
          }
        }
      });
      island.add(villaBody, villaTop, villaGlass, pools, trunks, crowns);

      // Crescent breakwater with resort hotels
      const crescent = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(crescentPts), 240, 1.4, 10, false), sand);
      crescent.scale.y = .42;
      crescent.castShadow = crescent.receiveShadow = true;
      island.add(crescent);
      for (let i = 10; i < 110; i += 9) {
        const pt = crescentPts[i];
        const hotel = new THREE.Mesh(new THREE.BoxGeometry(2.2, .9 + (i % 3) * .35, .9), facade);
        hotel.position.set(pt.x, .9, pt.z);
        hotel.lookAt(0, .9, 2);
        hotel.castShadow = true;
        island.add(hotel);
      }

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.enablePan = false;
      controls.minDistance = 30;
      controls.maxDistance = 170;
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
      const home = () => flyTo(new THREE.Vector3(small ? 0 : -26, small ? 78 : 46, small ? 92 : 74), new THREE.Vector3(0, 0, 4));
      let activeIndex = -1;
      const highlight = new THREE.Color("#f0c27a"), plain = new THREE.Color("#f6dfb4");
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
      const sunDay = new THREE.Color("#ffe2b8"), sunNight = new THREE.Color("#8fa6d6");
      const fogDay = new THREE.Color("#c9dde3"), fogNight = new THREE.Color("#0b1a26");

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
        if (!reduced) { waveNormals.offset.x = t * .006; waveNormals.offset.y = t * .004; }
        nightMix += (nightTarget - nightMix) * .05;
        placeSun(24 - 30 * nightMix, 215);
        sun.position.copy(sunDir).multiplyScalar(120);
        sun.intensity = 3.1 * (1 - nightMix) + .25;
        sun.color.lerpColors(sunDay, sunNight, nightMix);
        hemi.intensity = .55 - .35 * nightMix;
        scene.environmentIntensity = 1 - .85 * nightMix;
        renderer.toneMappingExposure = .82 - .3 * nightMix;
        (scene.fog as InstanceType<typeof THREE.FogExp2>).color.lerpColors(fogDay, fogNight, nightMix);
        facade.emissiveIntensity = .35 * nightMix;
        glass.emissiveIntensity = 4 * nightMix;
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
        envRT.dispose(); pmrem.dispose(); sandTex.dispose(); depthTex.dispose(); waveNormals.dispose();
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
