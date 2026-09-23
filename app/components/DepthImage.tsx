"use client";

import { useEffect, useRef, type PointerEvent } from "react";

export default function DepthImage({ src, alt = "", className = "" }: { src: string; alt?: string; className?: string }) {
  const surface = useRef<HTMLDivElement>(null);
  const pending = useRef(0);
  useEffect(() => () => cancelAnimationFrame(pending.current), []);
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - .5;
    const y = (event.clientY - box.top) / box.height - .5;
    cancelAnimationFrame(pending.current);
    pending.current = requestAnimationFrame(() => {
      if (surface.current) surface.current.style.transform = `perspective(1100px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg) scale(1.025)`;
    });
  }
  function reset() { cancelAnimationFrame(pending.current); if (surface.current) surface.current.style.transform = ""; }
  return <div className={`depthImage ${className}`} onPointerMove={move} onPointerLeave={reset}><div ref={surface}><img src={src} alt={alt} width="1000" height="700" loading="lazy" /></div></div>;
}
