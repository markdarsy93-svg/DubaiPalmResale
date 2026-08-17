"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const isWhatsappLink = (href: string) =>
  href.includes("wa.me/") || href.includes("whatsapp.com/");

function sendLeadEvent(method: "whatsapp_link" | "whatsapp_form", details: Record<string, string>) {
  window.gtag?.("event", "generate_lead", {
    method,
    page_location: window.location.href,
    page_path: window.location.pathname,
    ...details,
  });
}

export function trackWhatsappForm(interest: string) {
  if (typeof window === "undefined") return;
  sendLeadEvent("whatsapp_form", { service: interest || "Dubai property" });
}

export function GoogleAnalyticsEvents() {
  useEffect(() => {
    const trackWhatsappLink = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const anchor = target?.closest("a");

      if (!anchor || !isWhatsappLink(anchor.href)) return;

      const linkText = anchor.textContent?.replace(/\s+/g, " ").trim() || "WhatsApp";
      sendLeadEvent("whatsapp_link", { link_text: linkText.slice(0, 100) });
    };

    document.addEventListener("click", trackWhatsappLink, true);
    return () => document.removeEventListener("click", trackWhatsappLink, true);
  }, []);

  return null;
}
