import type { Metadata } from "next";
import DeveloperStock from "../components/DeveloperStock";
import { SiteHeader, SiteFooter, FloatingWhatsapp } from "../components/SiteChrome";

export const metadata: Metadata = {
  title: "Developer Stock | Villas & Townhouses in Dubai, Abu Dhabi & Ras Al Khaimah",
  description: "Explore individual developer-stock villas and townhouses with unit references, prices and sizes across Dubai, Abu Dhabi and Ras Al Khaimah. Curated by Mark & Alice.",
  alternates: { canonical: "/new-launches" },
};

export default function NewLaunches() {
  return <main><div className="launchPageHeader"><SiteHeader /><div className="shell launchPageIntro"><p className="eyebrow light">Mark &amp; Alice · The developer collection</p><h1>Extraordinary homes.<br /><em>Considered choices.</em></h1><p>Discover individual villas and townhouses from developer stock in Dubai, Abu Dhabi and Ras Al Khaimah.</p><a className="textLink" href="#developer-stock">Explore the available homes ↘</a></div></div><DeveloperStock /><SiteFooter /><FloatingWhatsapp message="Hello Mark & Alice, I would like to discuss developer-stock villas and townhouses." /></main>;
}
