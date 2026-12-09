"use client";

import { useEffect, useRef } from "react";

/* Short silent loop cut from the official Nakheel Beach and Coral Collection films (DHRE broker toolkit).
   Shows its still image first and only plays while on screen; stays still for reduced motion. */
export default function SectionLoop({ name, label, className }: { name: string; label?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { v.play().catch(() => {}); } else { v.pause(); }
    }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} className={className} muted loop playsInline preload="none" poster={`/loops/${name}.webp`}
      {...(label ? { "aria-label": label } : { "aria-hidden": true, tabIndex: -1 })}>
      <source src={`/loops/${name}.mp4`} type="video/mp4" />
    </video>
  );
}
