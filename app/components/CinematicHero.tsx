"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { SiteHeader } from "./SiteChrome";
import { whatsappHref } from "../service-data";

export const palmFilm = "https://www.nakheel.com/videos/nakheelcorporatelibraries/default-video-library/palm-jebel-ali.mp4?sfvrsn=a35b6dcb_6";

export default function CinematicHero() {
  const stage = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const update = () => {
      setReduced(preference.matches);
      if (preference.matches || connection?.saveData) setEnabled(false);
    };
    update();
    preference.addEventListener("change", update);
    return () => { preference.removeEventListener("change", update); cancelAnimationFrame(frame.current); };
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element || !enabled) return;
    let visible = true;
    const sync = () => {
      if (visible && !document.hidden) element.play().catch(() => setPlaying(false));
      else element.pause();
    };
    const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }, { threshold: .1 });
    if (stage.current) observer.observe(stage.current);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); element.pause(); };
  }, [enabled]);

  function move(event: React.PointerEvent<HTMLElement>) {
    if (reduced || !enabled || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      stage.current?.style.setProperty("--scene-x", `${x * 16}px`);
      stage.current?.style.setProperty("--scene-y", `${y * 12}px`);
      stage.current?.style.setProperty("--scene-rotate", `${x * 3}deg`);
    });
  }
  function reset() {
    cancelAnimationFrame(frame.current);
    stage.current?.style.setProperty("--scene-x", "0px");
    stage.current?.style.setProperty("--scene-y", "0px");
    stage.current?.style.setProperty("--scene-rotate", "0deg");
  }
  return <section className="cinematicHero" id="home" ref={stage} onPointerMove={move} onPointerLeave={reset} style={{ "--scene-x": "0px", "--scene-y": "0px", "--scene-rotate": "0deg" } as CSSProperties}>
    <div className={`cinematicBackdrop ${loaded ? "isPlaying" : ""}`} aria-hidden="true">
      <img src="/frond-f-hero.jpg" alt="" width="1920" height="1080" fetchPriority="high" />
      {enabled && <video ref={video} src={palmFilm} muted loop playsInline preload="none" onPlaying={() => { setLoaded(true); setPlaying(true); }} onPause={() => setPlaying(false)} onError={() => { setLoaded(false); setEnabled(false); }} />}
    </div>
    <div className="cinematicVeil" />
    <SiteHeader />
    <div className="cinematicTitle shell">
      <p className="eyebrow">Nakheel Specialist · Dubai villas · BRN 52456</p>
      <h1 className="nameReveal" key={replay} onClick={() => setReplay(value => value + 1)} aria-label="Mark Darsy">
        <span className="nrGuides" aria-hidden="true"><i className="nrH nrTop" /><i className="nrH nrMid" /><i className="nrH nrBase" /><i className="nrV nrV1" /><i className="nrV nrV2" /><i className="nrV nrV3" /></span>
        <svg className="nrMark" viewBox="0 0 100 100" aria-hidden="true"><circle className="nrRing" cx="50" cy="50" r="46" /><text x="50" y="63" textAnchor="middle">MD</text></svg>
        <span className="nrWord" aria-hidden="true">{"MARK".split("").map((letter, index) => <span className="nrL" style={{ "--d": `${.9 + index * .09}s` } as CSSProperties} key={`m${index}`}>{letter}</span>)}<span className="nrGap" />{"DARSY".split("").map((letter, index) => <span className="nrL nrCopper" style={{ "--d": `${1.3 + index * .09}s` } as CSSProperties} key={`d${index}`}>{letter}</span>)}<span className="nrDot">.</span></span>
      </h1>
      <div className="cinematicIntro nrIntro">
        <p className="nrWho">I&apos;m Mark Darsy, a villa specialist focused on Nakheel communities. I help owners sell or lease at the right price, and help buyers find the right villa on the Palms, Nad Al Sheba Gardens and beyond.</p>
        <details className="nrExpect">
          <summary>What you can expect <span aria-hidden="true">+</span></summary>
          <ul>
            <li><b>Free valuation</b> based on recent DLD-registered sales, not guesswork.</li>
            <li><b>Free premium listing</b> when you sell with me.</li>
            <li><b>Resale, assignments and leasing</b>, handled from first call to transfer.</li>
            <li><b>Furnishing and maintenance</b> help after the keys change hands.</li>
          </ul>
          <Link className="nrMore" href="/advisors/mark-darsy">Read more about me <span aria-hidden="true">→</span></Link>
        </details>
        <div className="nrActions"><a className="heroWhatsapp" href={whatsappHref("Hello Mark, I would like to discuss a Nakheel villa.")}>Speak with Mark on WhatsApp</a><a className="button gold" href="#communities">Explore communities </a></div>
      </div>
    </div>
    <Link className="floatingResidence" href="/palm-jebel-ali-frond-f"><img src="/frond-f-beach.jpg" alt="Frond F Beach collection — developer visualisation" width="720" height="405" /><span>Palm Jebel Ali / Developer visualisation</span><b>Discover Frond F</b></Link>
    <div className="cinematicBottom shell"><a href="#palm-selection">Scroll to discover </a><a href="#property-films">Watch the films <span aria-hidden="true">▷</span></a><button onClick={() => { reset(); setEnabled(value => !value); }} aria-pressed={enabled}>{enabled ? "Pause motion" : "Play motion"}<span aria-hidden="true">{playing ? "Ⅱ" : "▷"}</span></button></div>
    <p className="cinematicCredit">Palm Jebel Ali · Nakheel developer visualisation</p>
  </section>;
}
