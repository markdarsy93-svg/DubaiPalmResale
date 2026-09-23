import type { Metadata } from "next";
import DeveloperStock from "../components/DeveloperStock";
import { SiteHeader, SiteFooter, FloatingWhatsapp } from "../components/SiteChrome";

export const metadata: Metadata = {
  title: "UAE Developer Stock | Property Collection",
  description: "Explore Mark & Alice’s growing developer-stock property collection with individual unit references, prices, sizes, available floor plans and payment terms.",
  alternates: { canonical: "/new-launches" },
};

export default function NewLaunches() {
  return <main><div className="launchPageHeader"><SiteHeader /><div className="shell launchPageIntro"><p className="eyebrow light">Mark &amp; Alice · The developer collection</p><h1>Extraordinary addresses.<br /><em>Considered choices.</em></h1><p>A growing collection of individual developer-stock properties. Explore by emirate, developer, property type and price.</p><a className="textLink" href="#developer-stock">Explore the available properties ↘</a></div></div><DeveloperStock /><SiteFooter /><FloatingWhatsapp message="Hello Mark & Alice, I would like to discuss developer-stock properties in the UAE." /></main>;
}
