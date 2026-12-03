import Link from "next/link";
import LuxurySales from "../components/LuxurySales";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import { PropertyBrief } from "../components/PropertyBrief";
import { createPageMetadata } from "../seo";
import { saleCommunities } from "../luxury-sales";

export const metadata = createPageMetadata({
  title: "Nakheel Villas for Sale",
  description: "Nakheel villas for sale in Palm Jumeirah, Palm Jebel Ali and Jumeirah Islands, with Mark Darsy, Nakheel Specialist (BRN 52456).",
  path: "/buy",
  keywords: ["buy property in Dubai", "Dubai villas for sale", "Palm Jumeirah property", "Palm Jebel Ali villas", "Dubai off-plan villas"],
});

export default async function BuyPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
  const query=await searchParams;const community=typeof query.community==="string"&&saleCommunities.includes(query.community)?query.community:"";
  return <main className="portfolioPage"><div className="launchPageHeader"><SiteHeader current="buy"/><div className="shell launchPageIntro signatureBuyIntro"><p className="eyebrow">Mark Darsy / Nakheel villas</p><h1>An address.<br/><em>A way of life.</em></h1><p>A focused collection of villas and exceptional homes, led by the Palm. Explore current market opportunities from AED 15 million, or discover developer stock from AED 9 million.</p><Link className="textLink" href="/new-launches">Explore the developer collection </Link></div></div><LuxurySales initialCommunity={community}/><PropertyBrief intent="buy"/><SiteFooter/></main>;
}
