import Link from "next/link";
import LuxurySales from "../components/LuxurySales";
import { SiteHeader,SiteFooter,FloatingWhatsapp,Arrow } from "../components/SiteChrome";
import { PropertyBrief } from "../components/PropertyBrief";
import { createPageMetadata } from "../seo";
import { priorityCommunities } from "../luxury-sales";

export const metadata = createPageMetadata({
  title: "Dubai Luxury Villas for Sale",
  description: "Luxury villas and coastal homes from AED 15 million in Palm Jumeirah, Palm Jebel Ali, Dubai Hills, Emirates Hills, DAMAC Hills and Sur La Mer.",
  path: "/buy",
  keywords: ["buy property in Dubai", "Dubai villas for sale", "Palm Jumeirah property", "Palm Jebel Ali villas", "Dubai off-plan villas"],
});

export default async function BuyPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
  const query=await searchParams;const community=typeof query.community==="string"&&priorityCommunities.includes(query.community)?query.community:"";
  return <main className="portfolioPage"><div className="launchPageHeader"><SiteHeader current="buy"/><div className="shell launchPageIntro signatureBuyIntro"><p className="eyebrow">Mark &amp; Alice / Luxury Dubai</p><h1>An address.<br/><em>A way of life.</em></h1><p>A focused collection of villas and exceptional homes, led by the Palm. Explore current market opportunities from AED 15 million, or discover developer stock from AED 9 million.</p><Link className="textLink" href="/new-launches">Explore the developer collection <Arrow/></Link></div></div><LuxurySales initialCommunity={community}/><PropertyBrief intent="buy"/><SiteFooter/><FloatingWhatsapp message="Hello Mark & Alice, I would like to discuss luxury villas in Dubai."/></main>;
}
