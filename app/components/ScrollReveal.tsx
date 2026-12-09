"use client";

import { useEffect } from "react";

/* Fades section headings, cards and loops in as they scroll into view. Content stays visible without JavaScript. */
const TARGETS = ".luxuryHome .sectionHead, .luxuryHome .collectionCard, .luxuryHome .lifeStrip figure, .luxuryHome .processGrid article, .luxuryHome .serviceHubGrid > a, .luxuryHome .intro > div, .luxuryHome .aboutCopy";

export default function ScrollReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    els.forEach((el, i) => { el.classList.add("srv"); el.style.setProperty("--srv-d", `${(i % 4) * 90}ms`); });
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("srvIn"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
