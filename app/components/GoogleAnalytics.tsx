"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const isWhatsappLink = (href: string) =>
  ["/contact"].includes(new URL(href, window.location.origin).pathname) || new URL(href, window.location.origin).hostname === "wa.me";

function sendContactEvent(method: "onsite_contact" | "onsite_brief", details: Record<string, string>) {
  // Preparing a brief does not confirm a sent or received enquiry.
  window.gtag?.("event", method === "onsite_brief" ? "property_brief_prepared" : "property_contact_started", {
    method,
    page_location: window.location.origin + window.location.pathname,
    page_path: window.location.pathname,
    ...details,
  });
}

export function trackWhatsappForm(interest: string) {
  if (typeof window === "undefined") return;
  const service = ["buy", "sell", "Buy", "Sell", "Rent", "Mortgage", "Property management", "Snagging"].includes(interest) ? interest.toLowerCase() : "property_enquiry";
  sendContactEvent("onsite_brief", { service });
}

export function GoogleAnalyticsEvents() {
  useEffect(() => {
    const trackWhatsappLink = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const anchor = target?.closest("a");

      if (!anchor || !isWhatsappLink(anchor.href)) return;

      const linkText = anchor.textContent?.replace(/\s+/g, " ").trim() || "Contact";
      sendContactEvent("onsite_contact", { link_text: linkText.slice(0, 100) });
    };

    document.addEventListener("click", trackWhatsappLink, true);
    return () => document.removeEventListener("click", trackWhatsappLink, true);
  }, []);

  return null;
}
