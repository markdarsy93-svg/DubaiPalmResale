import type { Metadata } from "next";
import DeveloperStock from "../components/DeveloperStock";
import ModonSpotlight from "../components/ModonSpotlight";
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
  return <main className="portfolioPage"><div className="launchPageHeader"><SiteHeader /><div className="shell launchPageIntro"><p className="eyebrow">Mark &amp; Alice / The developer collection</p><h1>The <em>portfolio.</em></h1><p>Distinctive villas and townhouses from AED 9 million. Exceptional addresses across our growing UAE collection. Find your next property with the filters below, or speak to us privately about penthouses.</p></div></div><DeveloperStock key={`${initialEmirate}-${initialType}`} initialEmirate={initialEmirate} initialType={initialType} /><ModonSpotlight /><SiteFooter /><FloatingWhatsapp message="Hello Mark & Alice, I would like to discuss developer-stock villas, townhouses and penthouses in the UAE." /></main>;
}
