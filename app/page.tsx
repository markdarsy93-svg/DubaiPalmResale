"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { villaCommunityCount } from "./villa-community-data";
import LuxurySales from "./components/LuxurySales";
import WhyDubai from "./components/WhyDubai";
import CinematicHero from "./components/CinematicHero";
import EnquiryForm from "./components/EnquiryForm";
import PalmFocus from "./components/PalmFocus";
import NakheelMap3D from "./components/NakheelMap3D";
import BrandFilm from "./components/BrandFilm";
import CommunityCards from "./components/CommunityCards";
import StockBento from "./components/StockBento";
import PalmExplorer from "./components/PalmExplorer";
import PalmMasterplan from "./components/PalmMasterplan";
import DldTransactions from "./components/DldTransactions";
import SectionLoop from "./components/SectionLoop";
import ScrollReveal from "./components/ScrollReveal";
import { SiteFooter } from "./components/SiteChrome";
import { serviceNav, WHATSAPP } from "./service-data";

const collections = [
  {
    label: "Waterfront icons",
    title: "Life at the water's edge",
    places: "Palm Jumeirah · Palm Jebel Ali",
    image: "waterfront",
  },
  {
    label: "Island & lake villas",
    title: "Space, privacy, permanence",
    places: "Jumeirah Islands · Jumeirah Park",
    image: "estates",
  },
  {
    label: "Family communities",
    title: "Room to grow",
    places: "Jebel Ali Village · Al Furjan · Tilal Al Furjan",
    image: "future",
  },
];

type Community = {
  name: string;
  developer: string;
  category: "Waterfront" | "Island & lake" | "Family communities";
  description: string;
};

const communities: Community[] = [
  { name: "Palm Jumeirah", developer: "Nakheel", category: "Waterfront", description: "Iconic beachfront villas and rare residences on Dubai's most recognised island." },
  { name: "Palm Jebel Ali", developer: "Nakheel", category: "Waterfront", description: "Nakheel's new island, with Beach and Coral Collection villas on twelve fronds." },
  { name: "Bay Villas Dubai Islands", developer: "Nakheel", category: "Waterfront", description: "Nakheel's newer island villas and townhouses off the Deira coast." },
  { name: "Jumeirah Islands", developer: "Nakheel", category: "Island & lake", description: "Gated island clusters of villas around lakes, where lake position and upgrades drive value." },
  { name: "Jumeirah Park", developer: "Nakheel", category: "Island & lake", description: "Large-plot family villas in gated clusters between Jumeirah Islands and JLT." },
  { name: "Jebel Ali Village", developer: "Nakheel", category: "Family communities", description: "A redeveloped villa community off Sheikh Zayed Road, compared unit by unit." },
  { name: "Al Furjan", developer: "Nakheel", category: "Family communities", description: "Family townhouses and villas in a mature community near the Metro." },
  { name: "Tilal Al Furjan", developer: "Nakheel", category: "Family communities", description: "Newer villas next to Al Furjan, where plot and handover stage need direct comparison." },
  { name: "Murooj Al Furjan", developer: "Nakheel", category: "Family communities", description: "A newer Nakheel neighbourhood within the Al Furjan area, with villas and townhouses." },
  { name: "Jumeirah Village Circle", developer: "Nakheel", category: "Family communities", description: "Nakheel-built villa and townhouse districts where district, plot and upgrades drive value." },
  { name: "Jumeirah Village Triangle", developer: "Nakheel", category: "Family communities", description: "Gated Nakheel villa clusters with private gardens, compared by cluster and plot." },
  { name: "Veneto Villas", developer: "Nakheel", category: "Family communities", description: "Nakheel villas and townhouses in the Dubai Waterfront area near Jebel Ali." },
  { name: "Nad Al Sheba Villas", developer: "Nakheel", category: "Family communities", description: "Nakheel family villas in Nad Al Sheba, close to Meydan and Al Khail Road." },
  { name: "Warsan Village", developer: "Nakheel", category: "Family communities", description: "Nakheel townhouses near International City, compared by row position and condition." },
  { name: "Asora Bay", developer: "Meraas", category: "Waterfront", description: "Meraas villas on Jumeirah Bay Island." },
  { name: "Sur La Mer", developer: "Meraas", category: "Waterfront", description: "Meraas townhouses beside the La Mer beach." },
  { name: "Nad Al Sheba Gardens", developer: "Meraas", category: "Family communities", description: "Meraas family villas and townhouses near Meydan, in several phases." },
  { name: "The Acres", developer: "Meraas", category: "Family communities", description: "Meraas family villas in Dubailand." },
  { name: "The Acres Estates", developer: "Meraas", category: "Family communities", description: "The larger estate villas at The Acres." },
  { name: "Cherrywoods", developer: "Meraas", category: "Family communities", description: "Meraas townhouses on Al Qudra Road." },
  { name: "Villanova", developer: "Dubai Properties", category: "Family communities", description: "Dubai Properties villas and townhouses in Dubailand, including La Tilia." },
  { name: "Serena", developer: "Dubai Properties", category: "Family communities", description: "Dubai Properties townhouses and villas in Dubailand." },
  { name: "Mudon", developer: "Dubai Properties", category: "Family communities", description: "A mature Dubai Properties family community." },
  { name: "The Villa", developer: "Dubai Properties", category: "Family communities", description: "Large-plot Dubai Properties villas in Dubailand." },
  { name: "Shorooq Mirdif", developer: "Dubai Properties", category: "Family communities", description: "Established Dubai Properties villas in Mirdif." },
  { name: "District One", developer: "Meydan", category: "Island & lake", description: "Large villas beside the Crystal Lagoon in MBR City." },
  { name: "District One West", developer: "Meydan", category: "Island & lake", description: "The newer District One villa release in MBR City." },
  { name: "Opal Gardens", developer: "Meydan", category: "Family communities", description: "Newer Meydan villas and townhouses near Meydan." },
];

const categories = ["All", "Waterfront", "Island & lake", "Family communities"] as const;

const privateOpportunities = [
  ["01", "Off-market villas", "Owner-direct and discreet opportunities shared only with qualified buyers."],
  ["02", "Priority launch access", "Early registration, allocation support and first-look access to selected releases."],
  ["03", "Special opportunities", "Developer incentives, motivated resales and payment-plan advantages when available."],
];

const process = [
  ["01", "Private brief", "We define your lifestyle, budget, timing and non-negotiables."],
  ["02", "Curated selection", "You receive a short, reasoned list—not a database of random options."],
  ["03", "Evaluate & negotiate", "We compare position, price and terms, then negotiate from evidence."],
  ["04", "Complete with confidence", "Documentation, NOC and transfer are coordinated through completion."],
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const visibleCommunities = useMemo(
    () => activeCategory === "All" ? communities : communities.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  return <main className="luxuryHome">
    <CinematicHero />
    <div className="advisoryStrip shell"><p>Private property. Personal perspective.</p><a href="#about">Meet your advisor </a><span>Nakheel villas · Palm Jebel Ali · Palm Jumeirah</span></div>
    <CommunityCards />
    <BrandFilm />
    <StockBento />

    <PalmExplorer />
    <PalmMasterplan />
    <PalmFocus />
    <NakheelMap3D />
    <DldTransactions />
    <LuxurySales compact />
    <WhyDubai />

    <section className="intro section shell" id="expertise">
      <div><p className="eyebrow">A more considered standard</p><h2>Not more property.<br /><em>Better property.</em></h2></div>
      <div className="copy"><p>We advise buyers, investors and owners in Nakheel&apos;s villa and waterfront communities, and nothing else.</p><p>Every option is filtered for its position, quality, value and fit—giving you clarity before you commit capital.</p><a className="textLink" href="#about">Meet Mark Darsy </a></div>
    </section>

    <section className="collections section" id="collections">
      <header className="sectionHead shell"><div><p className="eyebrow">Signature collections</p><h2>Three ways to<br />live exceptionally.</h2></div><p>From the Palms to Nakheel&apos;s established family communities.</p></header>
      <div className="collectionGrid shell">{collections.map((item, index)=><article className={`collectionCard ${item.image} collection${index}`} key={item.label}>
        {index === 0 && <SectionLoop className="cardLoop" name="loop-coral-villa" />}
        <div className="collectionTop"><span>0{index + 1}</span><p>{item.label}</p></div>
        <div className="collectionBottom"><h3>{item.title}</h3><small>{item.places}</small><a href="#addresses" aria-label={`Explore ${item.label}`}>Explore</a></div>
      </article>)}</div>
    </section>

    <section className="lifeStrip section" aria-labelledby="life-title">
      <header className="sectionHead shell"><div><p className="eyebrow">Palm Jebel Ali · Beach &amp; Coral Collection</p><h2 id="life-title">Life at the<br /><em>water&apos;s edge.</em></h2></div><p>Pools, terraces and sunsets on Nakheel&apos;s new island. Official developer film, silent.</p></header>
      <figure className="lifeDay shell"><SectionLoop name="loop-real-villa-24h" label="A real Palm Jebel Ali beach villa from sunrise to night, 24 hours in twelve seconds" /><figcaption>A real Palm Jebel Ali villa · 24 hours, sunrise to night</figcaption></figure>
      <div className="lifeGrid shell">
        <figure><SectionLoop name="loop-beach-pool" label="Beach Collection villa pool and garden from above" /><figcaption>Beach Collection · pool garden</figcaption></figure>
        <figure><SectionLoop name="loop-coral-pool" label="Coral Collection villa pool at sunset" /><figcaption>Coral Collection · sunset pool</figcaption></figure>
        <figure><SectionLoop name="loop-beach-terrace" label="Sunken lounge terrace opening onto the beach" /><figcaption>Beach Collection · beach terrace</figcaption></figure>
        <figure><SectionLoop name="loop-coral-firepit" label="Fire-pit terrace beside the water at dusk" /><figcaption>Coral Collection · fire-pit terrace</figcaption></figure>
      </div>
      <p className="shell lifeNote"><Link className="textLink" href="/palm-jebel-ali-beach-collection">Beach Collection resale</Link> <Link className="textLink" href="/palm-jebel-ali-coral-collection">Coral Collection resale</Link></p>
    </section>

    <section className="serviceHub section" aria-labelledby="services-title">
      <header className="sectionHead shell"><div><p className="eyebrow">Property services</p><h2 id="services-title">A complete<br /><em>perspective.</em></h2></div><p>Acquisition and sale advice, with Palm Jebel Ali resale and assignments at the centre of our practice.</p></header>
      <div className="serviceHubGrid shell">
        {serviceNav.slice(0, 2).map((service,index)=><Link href={`/${service.slug}`} key={service.slug}><span>{String(index + 1).padStart(2,"0")}</span><div><h3>{service.label}</h3><p>{service.summary}</p></div></Link>)}
      </div>
    </section>

    <section className="addressBook section" id="addresses">
      <div className="addressIntro shell">
        <div><p className="eyebrow light">The villa address book</p><h2>Where we<br /><em>specialise.</em></h2></div>
        <p>Villa and townhouse communities by Nakheel, Meraas and Dubai Properties, plus Meydan&apos;s District One and Opal Gardens. Select a collection, then request the strongest current opportunities.</p>
      </div>
      <div className="categoryTabs shell" role="group" aria-label="Filter communities">
        {categories.map((category)=><button key={category} className={activeCategory === category ? "active" : ""} onClick={()=>setActiveCategory(category)} aria-pressed={activeCategory === category}>{category}</button>)}
      </div>
      <div className="communityGrid shell" aria-live="polite">
        {visibleCommunities.map((community)=><article className="community" key={community.name}>
          <div className="communityMeta"><span>{community.category}</span><small>{community.developer}</small></div>
          <h3>{community.name}</h3>
          <p>{community.description}</p>
          <a href={`${WHATSAPP}?text=${encodeURIComponent(`Hello Mark, please send me the best current opportunities in ${community.name}.`)}`}>Request opportunities </a>
        </article>)}
      </div>
      <p className="availability shell">Project descriptions are for orientation only. Availability, pricing, specifications and incentives require confirmation at the time of enquiry.</p>
    </section>

    <section className="palmRelated section shell" aria-labelledby="villa-intelligence-title">
      <header className="sectionHead"><div><p className="eyebrow">Nakheel Villa Intelligence</p><h2 id="villa-intelligence-title">{villaCommunityCount} communities.<br /><em>Compared properly.</em></h2></div><p>Compare Nakheel&apos;s villa communities by maturity, lifestyle and buyer fit before comparing individual homes.</p></header>
      <Link className="textLink" href="/dubai-villa-communities">Open the Nakheel villa communities guide</Link>
    </section>

    <section className="palmRelated section shell" aria-labelledby="palm-insights-title">
      <header className="sectionHead"><div><p className="eyebrow">Palm Jebel Ali intelligence</p><h2 id="palm-insights-title">Decide with<br /><em>better evidence.</em></h2></div><p>Buyer, pricing and resale guidance for Dubai&apos;s next major waterfront villa market.</p></header>
      <div>
        <Link href="/palm-jebel-ali-villas-for-sale"><span>Buyer guide</span><h3>Palm Jebel Ali villas for sale</h3></Link>
        <Link href="/palm-jebel-ali-resale"><span>Resale guide</span><h3>Premiums, payments and transfer checks</h3></Link>
        <Link href="/palm-jebel-ali-villa-prices"><span>Pricing guide</span><h3>How to read Palm Jebel Ali villa prices</h3></Link>
        <Link href="/palm-jebel-ali-market-report-2026"><span>Market report · 2026</span><h3>The latest evidence and owner strategy</h3></Link>
      </div>
      <Link className="textLink" href="/palm-jebel-ali-frond-f">Explore the complete Frond F release </Link>
    </section>

    <section className="privateList section" id="private-list">
      <div className="shell privateIntro">
        <div><p className="eyebrow light">Exclusive inventory &amp; special opportunities</p><h2>Private access.<br /><em>First look.</em></h2></div>
        <div><p>The strongest opportunity is not always the most advertised. We privately match qualified clients with selected inventory, informed resale positions and time-sensitive terms.</p><a className="button ghost" href={`${WHATSAPP}?text=${encodeURIComponent("Hello Mark, please send me today's private inventory and special opportunities.")}`}>Request today&apos;s private list </a></div>
      </div>
      <div className="shell opportunityGrid">{privateOpportunities.map(([n,t,c])=><article key={n}><span>{n}</span><div><p>Shared on request</p><h3>{t}</h3><small>{c}</small></div><a href="#contact" aria-label={`Request ${t}`}>Enquire</a></article>)}</div>
    </section>

    <section className="advisorBios section" id="about" aria-labelledby="advisors-title">
      <header className="shell biosHeading">
        <div><p className="eyebrow">Your Nakheel specialist</p><h2 id="advisors-title">One specialist.<br /><em>One standard.</em></h2></div>
        <p>Independent advice and one clear commitment to the client&apos;s interests. Mark Darsy, BRN 52456.</p>
      </header>
      <div className="shell bioGrid">
        <article className="bioCard">
          <div className="bioIdentity"><span>Mark&apos;s bio</span><b>MD</b></div>
          <h3>Mark Darsy</h3>
          <h4>Nakheel Specialist · BRN 52456</h4>
          <p>With more than eight years in Dubai real estate, Mark specialises in Nakheel villa communities, resale and off-plan. He combines market evidence, developer relationships and hands-on negotiation experience to help buyers identify the right property and sellers position it correctly.</p>
          <p>His track record includes more than AED 200 million in Palm Jebel Ali sales, with transactions personally guided from valuation and negotiation through NOC, conveyancing and trustee-office transfer.</p>
          <Link className="textLink" href="/advisors/mark-darsy">View Mark&apos;s advisor profile</Link>
          <div className="bioProof"><span><b>8+ years</b>Dubai real estate</span><span><b>AED 200M+</b>Palm Jebel Ali sales</span><span><b>A–Z</b>Transaction guidance</span></div>
        </article>
      </div>
    </section>

    <p className="shell formNote">Transaction volume and experience above are advisor-reported.</p>
    <section className="process section loopBg">
      <SectionLoop className="bgv" name="loop-coral-living" />
      <header className="sectionHead shell"><div><p className="eyebrow">The private client process</p><h2>Clear from brief<br />to completion.</h2></div><p>A calm, evidence-led process designed to protect your time and your position.</p></header>
      <div className="processGrid shell">{process.map(([n,t,c])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{c}</p></article>)}</div>
    </section>

    <section className="about section" id="our-approach">
      <div className="portrait"><div><b>MD</b><small>Dubai · Nakheel Specialist</small></div></div>
      <div className="aboutCopy"><p className="eyebrow">Mark Darsy</p><h2>Local knowledge.<br />Global perspective.</h2><p>Based in Dubai and connected internationally, we bring market experience, honest guidance and highly personal service to every relationship.</p><p>One focus, Nakheel villas, and one commitment: filter the noise, protect the client&apos;s interests and make every step feel clear.</p><a className="textLink" href="#contact">Begin a private conversation </a></div>
    </section>

    <section className="contact section" id="contact"><div className="contactGrid shell">
      <div><p className="eyebrow light">Begin a private conversation</p><h2>Your Dubai story<br />starts here.</h2><p>Share your plans with Mark, or start a conversation directly on WhatsApp.</p><a className="directContact" href={`${WHATSAPP}?text=${encodeURIComponent("Hello Mark, I would like a private property consultation.")}`}><span>Private consultation</span><b>+971 58 541 4999</b></a></div>
      <EnquiryForm />
    </div></section>

    <SiteFooter />
    <ScrollReveal />

  </main>;
}
