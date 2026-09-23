"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import DeveloperStock from "./components/DeveloperStock";
import LuxuryHighlights from "./components/LuxuryHighlights";
import WhyDubai from "./components/WhyDubai";
import { trackWhatsappForm } from "./components/GoogleAnalytics";
import { Arrow, FloatingWhatsapp, SiteFooter, SiteHeader } from "./components/SiteChrome";
import { serviceNav, WHATSAPP } from "./service-data";

const collections = [
  {
    label: "Waterfront icons",
    title: "Life at the water's edge",
    places: "Palm Jumeirah · Palm Jebel Ali · Sur La Mer",
    image: "waterfront",
  },
  {
    label: "Private estates",
    title: "Space, privacy, permanence",
    places: "Emirates Hills · Dubai Hills Estate · The Acres",
    image: "estates",
  },
  {
    label: "Future addresses",
    title: "Enter before the city arrives",
    places: "The Oasis · The Heights · Sobha Sanctuary",
    image: "future",
  },
];

type Community = {
  name: string;
  developer: string;
  category: "Waterfront" | "Private estates" | "New communities" | "Investment";
  description: string;
};

const communities: Community[] = [
  { name: "Palm Jumeirah", developer: "Nakheel", category: "Waterfront", description: "Iconic beachfront villas and rare residences on Dubai's most recognised island." },
  { name: "Palm Jebel Ali", developer: "Nakheel", category: "Waterfront", description: "A new global waterfront destination with exceptional beachfront villa collections." },
  { name: "Sur La Mer", developer: "Meraas", category: "Waterfront", description: "Mediterranean-inspired 3–5 bedroom townhouses on the Jumeirah 1 shoreline." },
  { name: "Emirates Hills", developer: "Emaar", category: "Private estates", description: "Legacy golf-front mansions and individual plots in an established private enclave." },
  { name: "Dubai Hills Estate", developer: "Emaar", category: "Private estates", description: "Family villas, parkland and championship golf in the green heart of Dubai." },
  { name: "The Acres", developer: "Meraas", category: "New communities", description: "Nature-led standalone villas shaped around gardens, lakes and outdoor living." },
  { name: "The Oasis", developer: "Emaar", category: "New communities", description: "Waterfront villas, branded residences and grand mansions surrounded by greenery." },
  { name: "The Heights", developer: "Emaar", category: "New communities", description: "A country-club and wellness destination of villas and townhouses near Dubai South." },
  { name: "Sobha Sanctuary", developer: "Sobha Realty", category: "New communities", description: "A wellness-led master community bringing villas, residences and nature together." },
  { name: "Sobha Elwood", developer: "Sobha Realty", category: "New communities", description: "Forest-inspired 4–6 bedroom villas within a low-density green landscape." },
  { name: "Expo Valley Villas", developer: "Expo City Dubai", category: "New communities", description: "Sustainable, connected villa living within Dubai's future-focused urban district." },
  { name: "Binghatti Hills", developer: "Binghatti", category: "Investment", description: "A design-led residential landmark with resort-style amenities in Dubai Science Park." },
];

const categories = ["All", "Waterfront", "Private estates", "New communities", "Investment"] as const;

const privateOpportunities = [
  ["01", "Off-market villas", "Owner-direct and discreet opportunities shared only with qualified buyers."],
  ["02", "Priority launch access", "Early registration, allocation support and first-look access to selected releases."],
  ["03", "Special opportunities", "Developer incentives, motivated resales and payment-plan advantages when available."],
];

const developers = [
  "EMAAR", "NAKHEEL", "MERAAS", "WASL", "BINGHATTI", "DAMAC",
  "SOBHA REALTY", "ELLINGTON", "SELECT GROUP", "ALDAR", "OMNIYAT", "DUBAI PROPERTIES",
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

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const interest = String(data.get("interest") || "Dubai property");
    const budget = String(data.get("budget") || "Not specified").trim();
    const message = [
      "Hello Mark & Alice, I would like a private Dubai property consultation.",
      `Name: ${name}`,
      `Phone: ${phone || "Not provided"}`,
      `Interest: ${interest}`,
      `Budget: ${budget || "Not specified"}`,
      "Source: dubaipalmresale.com/",
    ].join("\n");
    trackWhatsappForm(interest);
    window.location.assign(`${WHATSAPP}?text=${encodeURIComponent(message)}`);
  }

  return <main className="luxuryHome">
    <section className="hero" id="home">
      <div className="shade" />
      <SiteHeader />

      <div className="heroBody shell">
        <p className="eyebrow light">Mark &amp; Alice · Private Property Advisory</p>
        <h1>A life beyond<br /><em>the exceptional.</em></h1>
        <p className="lede">Landmark villas, waterfront townhouses and penthouse enquiries. Your private route to the Emirates&apos; most remarkable addresses.</p>
        <div className="heroActions">
          <a className="button gold" href="#super-luxury">Explore super luxury <Arrow /></a>
          <a className="button ghost" href={`${WHATSAPP}?text=${encodeURIComponent("Hello Mark & Alice, I would like to receive today's private Dubai property selection.")}`} target="_blank" rel="noreferrer">Request private list <Arrow /></a>
        </div>
      </div>

      <div className="heroRail">
        <a href="#super-luxury"><span>01</span><b>Super luxury</b><small>Our standout developer selection</small></a>
        <a href="#developer-stock"><span>02</span><b>Explore the Emirates</b><small>Dubai · Abu Dhabi · Beyond</small></a>
        <a href="#why-dubai"><span>03</span><b>Why Dubai</b><small>A city for your next chapter</small></a>
      </div>
    </section>

    <section className="marquee" aria-label="Specialist services"><div>VILLA ACQUISITION <i>◆</i> OFF-MARKET ACCESS <i>◆</i> WATERFRONT SPECIALISTS <i>◆</i> PRIVATE SALES <i>◆</i> LAUNCH ADVISORY <i>◆</i> VILLA ACQUISITION</div></section>

    <LuxuryHighlights />
    <DeveloperStock compact />
    <WhyDubai />

    <section className="intro section shell" id="expertise">
      <div><p className="eyebrow">A more considered standard</p><h2>Not more property.<br /><em>Better property.</em></h2></div>
      <div className="copy"><p>We advise buyers, investors and owners across Dubai&apos;s most desirable villa and waterfront communities.</p><p>Every option is filtered for its position, quality, value and fit—giving you clarity before you commit capital.</p><a className="textLink" href="#about">Meet Mark &amp; Alice <Arrow /></a></div>
    </section>

    <section className="collections section" id="collections">
      <header className="sectionHead shell"><div><p className="eyebrow">Signature collections</p><h2>Three ways to<br />live exceptionally.</h2></div><p>From established trophy addresses to the next generation of master communities.</p></header>
      <div className="collectionGrid shell">{collections.map((item, index)=><article className={`collectionCard ${item.image} collection${index}`} key={item.label}>
        <div className="collectionTop"><span>0{index + 1}</span><p>{item.label}</p></div>
        <div className="collectionBottom"><h3>{item.title}</h3><small>{item.places}</small><a href="#addresses" aria-label={`Explore ${item.label}`}><Arrow /></a></div>
      </article>)}</div>
    </section>

    <section className="serviceHub section" aria-labelledby="services-title">
      <header className="sectionHead shell"><div><p className="eyebrow">Property services</p><h2 id="services-title">Advice for every<br />property decision.</h2></div><p>Dedicated expertise for the moments before, during and after a Dubai property transaction.</p></header>
      <div className="serviceHubGrid shell">
        {serviceNav.map((service,index)=><Link href={`/${service.slug}`} key={service.slug}><span>{String(index + 1).padStart(2,"0")}</span><div><h3>{service.label}</h3><p>{service.summary}</p></div><Arrow /></Link>)}
      </div>
    </section>

    <section className="addressBook section" id="addresses">
      <div className="addressIntro shell">
        <div><p className="eyebrow light">The Dubai address book</p><h2>Where we<br /><em>specialise.</em></h2></div>
        <p>A focused portfolio of iconic, established and emerging addresses. Select a collection, then request the strongest current opportunities.</p>
      </div>
      <div className="categoryTabs shell" role="group" aria-label="Filter communities">
        {categories.map((category)=><button key={category} className={activeCategory === category ? "active" : ""} onClick={()=>setActiveCategory(category)} aria-pressed={activeCategory === category}>{category}</button>)}
      </div>
      <div className="communityGrid shell" aria-live="polite">
        {visibleCommunities.map((community)=><article className="community" key={community.name}>
          <div className="communityMeta"><span>{community.category}</span><small>{community.developer}</small></div>
          <h3>{community.name}</h3>
          <p>{community.description}</p>
          <a href={`${WHATSAPP}?text=${encodeURIComponent(`Hello Mark & Alice, please send me the best current opportunities in ${community.name}.`)}`} target="_blank" rel="noreferrer">Request opportunities <Arrow /></a>
        </article>)}
      </div>
      <p className="availability shell">Project descriptions are for orientation only. Availability, pricing, specifications and incentives require confirmation at the time of enquiry.</p>
    </section>

    <section className="palmRelated section shell" aria-labelledby="palm-insights-title">
      <header className="sectionHead"><div><p className="eyebrow">Palm Jebel Ali intelligence</p><h2 id="palm-insights-title">Decide with<br /><em>better evidence.</em></h2></div><p>Buyer, pricing and resale guidance for Dubai&apos;s next major waterfront villa market.</p></header>
      <div>
        <Link href="/palm-jebel-ali-villas-for-sale"><span>Buyer guide</span><h3>Palm Jebel Ali villas for sale</h3><Arrow /></Link>
        <Link href="/palm-jebel-ali-resale"><span>Resale guide</span><h3>Premiums, payments and transfer checks</h3><Arrow /></Link>
        <Link href="/palm-jebel-ali-villa-prices"><span>Pricing guide</span><h3>How to read Palm Jebel Ali villa prices</h3><Arrow /></Link>
        <Link href="/palm-jebel-ali-market-report-2026"><span>Market report · 2026</span><h3>The latest evidence and owner strategy</h3><Arrow /></Link>
      </div>
      <Link className="textLink" href="/palm-jebel-ali-frond-f">Explore the complete Frond F release <Arrow /></Link>
    </section>

    <section className="privateList section" id="private-list">
      <div className="shell privateIntro">
        <div><p className="eyebrow light">Exclusive inventory &amp; special opportunities</p><h2>Private access.<br /><em>First look.</em></h2></div>
        <div><p>The strongest opportunity is not always the most advertised. We privately match qualified clients with selected inventory, informed resale positions and time-sensitive terms.</p><a className="button ghost" href={`${WHATSAPP}?text=${encodeURIComponent("Hello Mark & Alice, please send me today's private inventory and special opportunities.")}`} target="_blank" rel="noreferrer">Request today&apos;s private list <Arrow /></a></div>
      </div>
      <div className="shell opportunityGrid">{privateOpportunities.map(([n,t,c])=><article key={n}><span>{n}</span><div><p>Shared on request</p><h3>{t}</h3><small>{c}</small></div><a href="#contact" aria-label={`Request ${t}`}><Arrow /></a></article>)}</div>
    </section>

    <section className="advisorBios section" id="about" aria-labelledby="advisors-title">
      <header className="shell biosHeading">
        <div><p className="eyebrow">Your private advisors</p><h2 id="advisors-title">Two perspectives.<br /><em>One standard.</em></h2></div>
        <p>Individual expertise, shared judgment and one clear commitment to the client&apos;s interests.</p>
      </header>
      <div className="shell bioGrid">
        <article className="bioCard">
          <div className="bioIdentity"><span>01 · Mark&apos;s bio</span><b>MD</b></div>
          <h3>Mark Darsy</h3>
          <h4>Senior Property Consultant · Dubai Villa Specialist</h4>
          <p>With more than eight years in Dubai real estate, Mark specialises in secondary and off-plan villa communities. He combines market evidence, developer relationships and hands-on negotiation experience to help buyers identify the right property and sellers position it correctly.</p>
          <p>His track record includes more than AED 200 million in Palm Jebel Ali sales, with transactions personally guided from valuation and negotiation through NOC, conveyancing and trustee-office transfer.</p>
          <div className="bioProof"><span><b>8+ years</b>Dubai real estate</span><span><b>AED 200M+</b>Palm Jebel Ali sales</span><span><b>A–Z</b>Transaction guidance</span></div>
        </article>
        <article className="bioCard">
          <div className="bioIdentity"><span>02 · Alice&apos;s bio</span><b>AA</b></div>
          <h3>Alice Al Raheb</h3>
          <h4>Dubai Property Associate Director · Private Client Advisor</h4>
          <p>With over 10 years of experience in Dubai&apos;s real estate market, Alice Al Raheb specialises in advising private clients, investors and homeowners across some of the city&apos;s most sought-after residential opportunities. She closes AED 1 billion in property transactions annually.</p>
          <p>Her approach is personal, strategic and relationship-led. By understanding each client&apos;s lifestyle, investment objectives and long-term priorities, Alice provides carefully selected opportunities tailored to their individual goals.</p>
          <p>With extensive knowledge of Dubai&apos;s luxury, off-plan and investment markets, Alice is known for making complex property decisions feel clear and considered. From the first conversation and property selection through negotiation, acquisition and completion, she provides a seamless, highly personalised service built on trust, market knowledge and long-term relationships.</p>
          <div className="bioProof"><span><b>10+ years</b>Dubai real estate</span><span><b>AED 1B</b>Annual property transactions</span><span><b>A–Z</b>Acquisition guidance</span></div>
        </article>
      </div>
    </section>

    <section className="developers section">
      <div className="shell developerHead"><div><p className="eyebrow">Developer network</p><h2>Access across the<br />UAE&apos;s leading names.</h2></div><p>We compare the market across master developers and design-led brands, then select the opportunity that best fits your brief.</p></div>
      <div className="shell developerGrid">{developers.map((developer,i)=><div className={`devMark dev${i}`} key={developer}>{developer}</div>)}</div>
      <p className="shell developerNote">Developer names and trademarks remain the property of their respective owners. Inclusion does not imply an exclusive partnership.</p>
    </section>

    <section className="process section">
      <header className="sectionHead shell"><div><p className="eyebrow">The private client process</p><h2>Clear from brief<br />to completion.</h2></div><p>A calm, evidence-led process designed to protect your time and your position.</p></header>
      <div className="processGrid shell">{process.map(([n,t,c])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{c}</p></article>)}</div>
    </section>

    <section className="about section" id="our-approach">
      <div className="portrait"><div><b>M<span>&amp;</span>A</b><small>Dubai · Advising globally</small></div></div>
      <div className="aboutCopy"><p className="eyebrow">Mark &amp; Alice</p><h2>Local knowledge.<br />Global perspective.</h2><p>Based in Dubai and connected internationally, we bring market experience, honest guidance and highly personal service to every relationship.</p><p>Mark&apos;s specialist villa-market knowledge is matched by a simple commitment from both of us: filter the noise, protect the client&apos;s interests and make every step feel clear.</p><a className="textLink" href="#contact">Begin a private conversation <Arrow /></a></div>
    </section>

    <section className="contact section" id="contact"><div className="contactGrid shell">
      <div><p className="eyebrow light">Begin a private conversation</p><h2>Your Dubai story<br />starts here.</h2><p>Share your brief and continue directly with Mark on WhatsApp. We will review your request personally and respond with a considered next step.</p><a className="directContact" href={`${WHATSAPP}?text=${encodeURIComponent("Hello Mark & Alice, I would like a private property consultation.")}`} target="_blank" rel="noreferrer"><span>Direct WhatsApp</span><b>+971 58 541 4999</b></a></div>
      <form onSubmit={submitEnquiry}>
        <label>Full name<input name="name" placeholder="Your name" required /></label>
        <label>WhatsApp / phone<input name="phone" type="tel" placeholder="+971" /></label>
        <label>I am interested in<select name="interest" defaultValue=""><option value="" disabled>Select a service or address</option>{serviceNav.map((service)=><option key={service.slug}>{service.label}</option>)}{communities.map((item)=><option key={item.name}>{item.name}</option>)}<option>Other Dubai property</option></select></label>
        <label>Budget / asking price<input name="budget" placeholder="AED" /></label>
        <button className="button gold" type="submit">Continue on WhatsApp <Arrow /></button>
        <small>WhatsApp opens with your brief. Press Send there to share it with us. Your details are used only to respond to this enquiry.</small>
      </form>
    </div></section>

    <SiteFooter />
    <FloatingWhatsapp />
  </main>;
}
