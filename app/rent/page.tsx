import Link from "next/link";
import { createPageMetadata } from "../seo";
import { SiteHeader, SiteFooter, Arrow } from "../components/SiteChrome";
import RentalCollection from "../components/RentalCollection";

export const metadata = createPageMetadata({
  title: "Unfurnished Luxury Rentals in Dubai",
  description: "Explore unfurnished villas, townhouses and penthouses for rent in Dubai from AED 700,000 per year with Mark & Alice.",
  path: "/rent",
  keywords: ["rent property in Dubai", "Dubai villas for rent", "luxury villa rental Dubai", "Dubai landlord services", "Dubai tenancy coordination"],
});

export default function RentPage() {
  return <main className="rentalPage">
    <div className="rentalTop"><SiteHeader current="rent"/><header className="rentalHero shell"><p className="eyebrow">Mark &amp; Alice / Residences to rent</p><h1>A place to live.<br/><em>A place to belong.</em></h1><div><p>From garden retreats to a penthouse above the marina. Find a home with space for your own way of life.</p><a className="button ghost" href="#rental-collection">Explore the collection <Arrow/></a></div></header><div className="rentalHeroRail shell"><span>Dubai</span><span>Unfurnished homes</span><span>Annual tenancies</span></div></div>
    <RentalCollection/>
    <section className="rentalConsult shell"><div><p className="eyebrow">A personal rental search</p><h2>Your next chapter,<br/><em>considered together.</em></h2><p>Discuss your preferred community, move-in date and annual budget. We can confirm the current terms and arrange the next step.</p></div><Link className="button dark" href="/contact?text=I%20would%20like%20help%20finding%20an%20unfurnished%20rental%20home%20in%20Dubai.">Discuss your rental brief <Arrow/></Link></section>
    <SiteFooter/>
  </main>;
}
