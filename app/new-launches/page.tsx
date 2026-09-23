import type { Metadata } from "next";
import DeveloperStock from "../components/DeveloperStock";
import { SiteHeader, SiteFooter, FloatingWhatsapp } from "../components/SiteChrome";
import { emirates } from "../inventory-data";
import { isCollectionType } from "../listing-curation";

export const metadata: Metadata = {
  title: "UAE Developer Stock | Property Collection",
  description: "Discover a curated developer-stock collection of villas and townhouses, plus penthouse enquiries, with prices, sizes, available floor plans and payment terms.",
  alternates: { canonical: "/new-launches" },
};

export default async function NewLaunches({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  const initialEmirate = typeof query.emirate === "string" && emirates.includes(query.emirate) ? query.emirate : "";
  const initialType = typeof query.type === "string" && isCollectionType(query.type) ? query.type : "";
  return <main><div className="launchPageHeader"><SiteHeader /><div className="shell launchPageIntro"><p className="eyebrow light">Mark &amp; Alice · The developer collection</p><h1>Extraordinary addresses.<br /><em>Considered choices.</em></h1><p>Selected villas and townhouses across our growing UAE collection. Enquire privately for penthouses.</p><a className="textLink" href="#developer-stock">Explore the available properties ↘</a></div></div><DeveloperStock key={`${initialEmirate}-${initialType}`} initialEmirate={initialEmirate} initialType={initialType} /><SiteFooter /><FloatingWhatsapp message="Hello Mark & Alice, I would like to discuss developer-stock villas, townhouses and penthouses in the UAE." /></main>;
}
