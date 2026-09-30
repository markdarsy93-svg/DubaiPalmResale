import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import ContactBrief from "../components/ContactBrief";
import { whatsappHref } from "../service-data";
export const metadata: Metadata = { title: "Contact Mark & Alice", description: "Discuss a Palm Jebel Ali resale, request a villa valuation or arrange your private property consultation.", alternates: { canonical: "/contact" }, robots: { index: false, follow: true } };
export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const text = typeof q.text === "string" ? q.text.slice(0, 6000) : "";
  const priceList = q.intent === "price-list";
  return <main className="rentalPage onsiteContact"><div className="rentalTop"><SiteHeader /><header className="rentalHero shell"><p className="eyebrow">Your private consultation</p><h1>{priceList ? <>Palm Jebel Ali.<br/><em>The latest price list.</em></> : <>Let’s talk about<br/><em>your next address.</em></>}</h1><p>{priceList ? "Request the latest Frond F asking prices and payment details from Mark & Alice." : "A personal conversation with Mark & Alice."}</p></header></div><section className="contactPageGrid shell"><div><p className="eyebrow">Speak directly</p><h2>Mark &amp; Alice</h2><p>Discuss your shortlist, arrange a viewing or request a confidential valuation.</p><div className="contactMethods"><a className="button gold" href={whatsappHref(text || "Hello Mark & Alice, I would like a private property consultation.")}>Contact us on WhatsApp</a><a className="contactPhone" href="tel:+971585414999">+971 58 541 4999</a></div><small>Dubai, United Arab Emirates</small></div><ContactBrief initial={text} draft={q.draft === "1"} intent={priceList ? "price-list" : undefined}/></section><SiteFooter/></main>;
}
