import type { Metadata } from "next";
import LaunchCollection from "../components/LaunchCollection";
import { SiteHeader, SiteFooter, FloatingWhatsapp } from "../components/SiteChrome";

export const metadata: Metadata = {
  title: "UAE New Launches | Dubai, Abu Dhabi & Ras Al Khaimah",
  description: "Explore Wadeem Gardens by Modon, Manchester City Yas Residences by Ohana, Bayn by ORA and selected UAE villa, townhouse and apartment releases with Mark & Alice.",
  alternates: { canonical: "/new-launches" },
};

export default function NewLaunches() {
  return <main><div className="launchPageHeader"><SiteHeader /><div className="shell launchPageIntro"><p className="eyebrow light">Mark &amp; Alice · Private Property Advisory</p><h1>The next chapter<br />of <em>UAE living.</em></h1><p>From Dubai’s waterfront to Abu Dhabi’s island communities. A considered view of new homes and upcoming releases.</p></div></div><LaunchCollection /><SiteFooter /><FloatingWhatsapp message="Hello Mark & Alice, I would like to discuss the latest UAE property launches." /></main>;
}
