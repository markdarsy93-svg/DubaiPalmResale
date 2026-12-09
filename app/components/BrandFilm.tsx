"use client";

import { useEffect, useRef } from "react";

// 18-second silent brand film (Nakheel toolkit footage + Mark's own Palm Jebel Ali clips).
export default function BrandFilm() {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const element = video.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) element.play().catch(() => undefined);
      else element.pause();
    }, { threshold: .35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section className="brandFilm section" id="property-films" aria-labelledby="film-title">
    <header className="sectionHead shell"><div><p className="eyebrow">The film · Palm Jebel Ali</p><h2 id="film-title">Eighteen seconds<br /><em>on the island.</em></h2></div><p>Beach and Coral Collection villas, the fronds rising today, and a villa from sunrise to night. Silent, so it plays anywhere.</p></header>
    <figure className="shell"><video ref={video} src="/loops/brand-film.mp4" poster="/loops/brand-film.webp" muted loop playsInline controls preload="none" aria-label="Palm Jebel Ali brand film by Mark Darsy, Nakheel Specialist" /></figure>
  </section>;
}
