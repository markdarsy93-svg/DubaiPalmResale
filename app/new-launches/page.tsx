import type { Metadata } from "next";
import DeveloperStock from "../components/DeveloperStock";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import { emirates } from "../inventory-data";
import { isCollectionType } from "../listing-curation";

export const metadata: Metadata = {
  title: "Nakheel Developer Stock",
  description: "Nakheel developer stock: current villa and townhouse releases across Palm Jebel Ali, Palm Jumeirah and Nakheel communities, with price, plot and payment terms on request.",
  alternates: { canonical: "/new-launches" },
};

export default async function NewLaunches({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  const initialEmirate = typeof query.emirate === "string" && emirates.includes(query.emirate) ? query.emirate : "";
  const initialType = typeof query.type === "string" && isCollectionType(query.type) ? query.type : "";
  return <main className="portfolioPage"><div className="launchPageHeader"><SiteHeader /><div className="shell launchPageIntro"><p className="eyebrow">Mark Darsy / Nakheel developer stock</p><h1>The <em>portfolio.</em></h1><p>Nakheel villas and townhouses released by the developer, from Palm Jebel Ali to Jebel Ali Village. Current releases are shared privately on request, with price, plot, payment plan and handover confirmed at the time of enquiry.</p></div></div><DeveloperStock key={`${initialEmirate}-${initialType}`} initialEmirate={initialEmirate} initialType={initialType} /><SiteFooter /></main>;
}
