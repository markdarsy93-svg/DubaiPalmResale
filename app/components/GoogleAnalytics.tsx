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

function sendContactEvent(method: "whatsapp_link" | "whatsapp_form", details: Record<string, string>) {
  // Starting a WhatsApp conversation does not confirm a sent or received enquiry.
  window.gtag?.("event", method === "whatsapp_form" ? "whatsapp_brief_prepared" : "whatsapp_contact_started", {
    method,
    page_location: window.location.origin + window.location.pathname,
    page_path: window.location.pathname,
    ...details,
  });
}

export function trackWhatsappForm(interest: string) {
  if (typeof window === "undefined") return;
  const service = ["buy", "sell", "Buy", "Sell", "Rent", "Mortgage", "Property management", "Snagging"].includes(interest) ? interest.toLowerCase() : "property_enquiry";
  sendContactEvent("whatsapp_form", { service });
}

export function GoogleAnalyticsEvents() {
  useEffect(() => {
    const trackWhatsappLink = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const anchor = target?.closest("a");

      if (!anchor || !isWhatsappLink(anchor.href)) return;

      const linkText = anchor.textContent?.replace(/\s+/g, " ").trim() || "WhatsApp";
      sendContactEvent("whatsapp_link", { link_text: linkText.slice(0, 100) });
    };

    document.addEventListener("click", trackWhatsappLink, true);
    return () => document.removeEventListener("click", trackWhatsappLink, true);
  }, []);

  return null;
}
