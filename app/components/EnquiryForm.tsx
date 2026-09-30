"use client";
import { type FormEvent, useId, useRef, useState } from "react";
import { whatsappHref } from "../service-data";

export default function EnquiryForm({ intent = "enquiry", initialMessage = "", initialCommunity = "" }: { intent?: "buy" | "sell" | "price-list" | "enquiry"; initialMessage?: string; initialCommunity?: string }) {
  const id = useId();
  const requestId = useRef("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState("");
  const [whatsapp, setWhatsapp] = useState(whatsappHref(initialMessage || "Hello Mark & Alice, I would like a private property consultation."));
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const field = (key: string) => String(form.get(key) || "").trim();
    const message = [`Hello Mark & Alice, ${intent === "sell" ? "I would like a property valuation." : intent === "price-list" ? "please send me the latest Palm Jebel Ali Frond F price list." : "I would like a private consultation."}`, `Name: ${field("name")}`, `Phone: ${field("phone")}`, `Community: ${field("community")}`, `Budget / expectation: ${field("budget")}`, `Timing: ${field("timing")}`, field("message")].join("\n");
    setWhatsapp(whatsappHref(message));
    setBusy(true); setError("");
    requestId.current ||= crypto.randomUUID();
    try {
      const response = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(15000), body: JSON.stringify({ id: requestId.current, name: field("name"), phone: field("phone"), intent, community: field("community"), budget: field("budget"), timing: field("timing"), message: field("message"), website: field("website"), consent: form.get("consent") === "on", source: window.location.pathname }) });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || "We could not save your request. Please try again or use WhatsApp.");
      setReceipt(result.id);
      window.gtag?.("event", "generate_lead", { method: "website_form", service: intent, page_location: window.location.origin + window.location.pathname });
    } catch (failure) { setError(failure instanceof Error && failure.name !== "TimeoutError" ? failure.message : "The connection timed out. Please try again or use WhatsApp. Your details are still here."); }
    finally { setBusy(false); }
  }
  if (receipt) return <div className="enquiryReceipt" role="status"><p className="eyebrow">Request received</p><h3>Thank you.</h3><p>Your enquiry has been saved securely. You can also send your brief directly to Mark &amp; Alice on WhatsApp.</p><a className="button gold" href={whatsapp}>Send my brief on WhatsApp</a><p className="formNote">WhatsApp opens with your message ready. Press Send there to start the conversation.</p><small>Reference: {receipt}</small></div>;
  return <form className="enquiryForm" onSubmit={submit} aria-label={intent === "sell" ? "Request a property valuation" : "Send a property enquiry"}>
    <label htmlFor={`${id}-name`}>Full name<input id={`${id}-name`} name="name" autoComplete="name" minLength={2} maxLength={100} required /></label>
    <label htmlFor={`${id}-phone`}>WhatsApp / phone<input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" placeholder="Include country code" maxLength={40} required /></label>
    <label htmlFor={`${id}-community`}>Community<input id={`${id}-community`} name="community" defaultValue={initialCommunity} placeholder="e.g. Palm Jebel Ali, Frond F" maxLength={160} required /></label>
    <label htmlFor={`${id}-budget`}>{intent === "sell" ? "Asking expectation" : "Budget"}<input id={`${id}-budget`} name="budget" placeholder="AED amount, range or to discuss" maxLength={100} required /></label>
    <label className="briefWide" htmlFor={`${id}-timing`}>Your timing<select id={`${id}-timing`} name="timing" defaultValue="" required><option value="" disabled>Select timing</option><option>Within 1 month</option><option>1–3 months</option><option>3–6 months</option><option>Exploring options</option></select></label>
    <label className="briefWide" htmlFor={`${id}-message`}>{intent === "sell" ? "Villa details" : "Your brief"}<textarea id={`${id}-message`} name="message" rows={4} maxLength={6000} defaultValue={initialMessage} placeholder={intent === "sell" ? "Frond, villa type, bedrooms and payment position" : "Bedrooms, preferred view and any questions"} /></label>
    <label className="enquiryTrap" aria-hidden="true">Leave blank<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <label className="enquiryConsent briefWide"><input type="checkbox" name="consent" required /><span>I agree to Mark &amp; Alice contacting me about this request. <a href="/privacy">Privacy notice</a></span></label>
    <button className="button gold" type="submit" disabled={busy}>{busy ? "Sending request…" : intent === "sell" ? "Request my valuation" : intent === "price-list" ? "Request the price list" : "Send my enquiry"}</button>
    <a className="textLink" href={whatsapp}>Prefer WhatsApp?</a>
    {error && <p className="formError briefWide" role="alert">{error}</p>}
    <p className="formNote briefWide">Your request is saved when submission succeeds. For a direct conversation, use WhatsApp or call +971 58 541 4999.</p>
  </form>;
}
