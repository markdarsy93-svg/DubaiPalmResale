"use client";

import { type FormEvent } from "react";
import { briefLines, enquiryUrl } from "../whatsapp-enquiry";
import { trackWhatsappForm } from "./GoogleAnalytics";
import { Arrow } from "./SiteChrome";

export function PropertyBrief({ intent }: { intent: "buy" | "sell" }) {
  const seller = intent === "sell";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    trackWhatsappForm(intent);
    window.location.assign(enquiryUrl(briefLines(intent, data, window.location.pathname)));
  }

  return <section className="contact section propertyBrief" id="private-brief" aria-labelledby="brief-title">
    <div className="contactGrid shell">
      <div>
        <p className="eyebrow light">{seller ? "For property owners" : "Your buyer brief"}</p>
        <h2 id="brief-title">{seller ? "What could your property achieve?" : "Three options. Selected around you."}</h2>
        <p>{seller
          ? "Tell us about your property and plans. We will review comparable sales, competing listings and your timing before discussing a pricing strategy."
          : "Share your budget, timing and preferences. Mark & Alice will review your brief personally before selecting the most suitable properties."}</p>
        <p>{seller ? "For an off-plan resale, we will also discuss your payment position and upcoming instalments." : "Include the features that matter most: bedrooms, view, privacy, schools or move-in date."}</p>
        {seller && <aside className="ownerHandover" id="jebel-ali-village">
          <h3>Jebel Ali Village owners</h3>
          <p>Nakheel announced the start of handover on 17 August 2026. Whether you plan to move in, hold or sell, we can help you review pricing and coordinate handover support.</p>
          <a href="https://www.dubaiholding.com/en/media-hub/press-releases/nakheel-begins-handover-of-892-homes-at-jebel-ali-village" target="_blank" rel="noreferrer">Read the developer announcement</a>
        </aside>}
      </div>
      <form onSubmit={submit}>
        <label>Full name<input name="name" autoComplete="name" maxLength={100} required /></label>
        <label>WhatsApp / phone<input name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="Include country code" required /></label>
        <label>Community<input name="community" placeholder={seller ? "e.g. Jebel Ali Village" : "e.g. Dubai Hills or Palm Jebel Ali"} maxLength={120} required /></label>
        <label>{seller ? "Asking expectation" : "Budget"}<input name="budget" placeholder="AED amount or range" maxLength={80} required /></label>
        <label>Your timing<select name="timing" defaultValue="" required><option value="" disabled>Select timing</option><option>Within 1 month</option><option>1–3 months</option><option>3–6 months</option><option>Exploring options</option></select></label>
        <label>{seller ? "Property status" : "Funding"}{seller
          ? <select name="status" defaultValue="" required><option value="" disabled>Select status</option><option>Off-plan / under construction</option><option>Handover in progress</option><option>Completed and vacant</option><option>Tenanted</option><option>Owner occupied</option></select>
          : <select name="funding" defaultValue="" required><option value="" disabled>Select funding</option><option>Cash purchase</option><option>Mortgage pre-approved</option><option>Mortgage advice needed</option><option>Developer payment plan</option><option>To discuss</option></select>}
        </label>
        <label className="briefWide">{seller ? "Property details" : "Your priorities"}<textarea name="details" rows={4} maxLength={1200} placeholder={seller ? "Villa type, bedrooms, plot, condition and anything else we should know" : "Bedrooms, view, preferred locations and essential features"} /></label>
        <button className="button gold" type="submit">Continue on WhatsApp <Arrow /></button>
        <small>WhatsApp opens with your brief. Press Send there to share it with us. Your details are used only to respond to this enquiry.</small>
      </form>
    </div>
  </section>;
}
