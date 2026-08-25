import type { Metadata } from "next";
import Link from "next/link";
import { FloatingWhatsapp, SiteFooter, SiteHeader, Arrow } from "../components/SiteChrome";
import { beachVillas, coralVillas, paymentPlan, type FrondVilla } from "../frond-f-data";
import { PALM_MODIFIED, PALM_REVIEWED } from "../palm-jebel-ali-guide-data";
import { WHATSAPP } from "../service-data";
import { SITE_NAME, SITE_URL } from "../seo";

const enquiry = `${WHATSAPP}?text=${encodeURIComponent("Hello Mark, please send me the current availability and best options for the final Palm Jebel Ali Frond F launch.")}`;
const officialSource = "https://www.nakheel.com/en/media-centre/press-releases/news-detail/2026/08/20/nakheel-unveils-limited-collection-of-44-beachfront-villas-on-palm-jebel-ali-s-frond-f";

export const metadata: Metadata = {
  title: "Palm Jebel Ali Frond F Final Launch",
  description: "Explore the final Palm Jebel Ali frond launch: 44 Beach and Coral villas on Frond F, with floor plans, prices and the January 2030 payment schedule.",
  keywords: ["Palm Jebel Ali Frond F", "Palm Jebel Ali final launch", "Palm Jebel Ali villas", "Nakheel villas", "Dubai beachfront villas"],
  alternates: { canonical: "/palm-jebel-ali-frond-f" },
  openGraph: {
    title: `Palm Jebel Ali Frond F - The Final Frond Launch | ${SITE_NAME}`,
    description: "44 beachfront villas. Two collections. One final frond release.",
    url: "/palm-jebel-ali-frond-f",
    siteName: SITE_NAME,
    type: "website",
    locale: "en_AE",
    images: [{ url: "/frond-f-hero.jpg", alt: "Palm Jebel Ali Frond F beachfront villa" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Palm Jebel Ali Frond F - The Final Frond Launch | ${SITE_NAME}`,
    description: "44 beachfront villas. Two collections. One final frond release.",
    images: ["/frond-f-hero.jpg"],
  },
};

function VillaCard({ villa, collection }: { villa: FrondVilla; collection: "Beach" | "Coral" }) {
  return <article className="frondVillaCard">
    <a className="frondFloorplan" href={villa.image} target="_blank" rel="noreferrer" aria-label={`Open ${villa.name} floor plan`}>
      <img src={villa.image} alt={`${villa.name} ${villa.bedrooms}-bedroom floor plan`} loading="lazy" />
      <span>Open floor plan <Arrow /></span>
    </a>
    <div className="frondVillaInfo">
      <div><span>{collection} collection</span><small>{villa.code}</small></div>
      <h3>{villa.name}</h3>
      <p>{villa.features}</p>
      <dl>
        <div><dt>Bedrooms</dt><dd>{villa.bedrooms}</dd></div>
        <div><dt>Built-up area</dt><dd>{villa.builtUp}</dd></div>
        <div><dt>Plot range</dt><dd>{villa.plot}</dd></div>
      </dl>
      <a href={`${enquiry}%0A%0AVilla%20design:%20${encodeURIComponent(villa.name)}`} target="_blank" rel="noreferrer">Request this design <Arrow /></a>
    </div>
  </article>;
}

export default function FrondFLaunchPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/palm-jebel-ali-frond-f#page`,
        name: "Palm Jebel Ali Frond F Final Launch",
        url: `${SITE_URL}/palm-jebel-ali-frond-f`,
        description: "Palm Jebel Ali Frond F final launch details, villa collections, starting prices and payment schedule.",
        dateModified: PALM_MODIFIED,
        inLanguage: "en-AE",
        about: { "@type": "Place", name: "Palm Jebel Ali, Dubai" },
        isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Palm Jebel Ali villas for sale", item: `${SITE_URL}/palm-jebel-ali-villas-for-sale` },
          { "@type": "ListItem", position: 3, name: "Frond F final launch", item: `${SITE_URL}/palm-jebel-ali-frond-f` },
        ],
      },
    ],
  };

  return <main className="frondLaunch">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />

    <section className="frondHero">
      <div className="frondHeroShade" />
      <SiteHeader />
      <div className="shell frondHeroBody">
        <nav className="palmBreadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/palm-jebel-ali-villas-for-sale">Palm Jebel Ali</Link><span>/</span><b>Frond F</b></nav>
        <p className="eyebrow light">Palm Jebel Ali · Frond F</p>
        <div className="frondLaunchTag"><span /> The final frond launch</div>
        <h1>One final release.<br /><em>Beyond comparison.</em></h1>
        <p>44 beachfront villas positioned towards the tip of Frond F, bringing together the Beach and Coral collections in Palm Jebel Ali&apos;s final frond launch.</p>
        <div className="heroActions">
          <a className="button frondButton" href={enquiry} target="_blank" rel="noreferrer">Request live availability <Arrow /></a>
          <a className="button ghost" href="#collections">Explore the collections <Arrow /></a>
        </div>
        <small className="reviewed">Reviewed {PALM_REVIEWED} · Official release facts cross-checked</small>
      </div>
      <div className="frondHeroNumbers shell">
        <span><b>44</b> final-release villas</span>
        <span><b>22</b> Beach villas</span>
        <span><b>22</b> Coral villas</span>
        <span><b>Jan 2030</b> estimated completion</span>
      </div>
    </section>

    <section className="frondStatement section shell">
      <div><p className="eyebrow">Why Frond F</p><h2>The final position<br />on the <em>fronds.</em></h2></div>
      <div className="frondStatementCopy">
        <p>Frond F occupies a more exclusive position towards the tip of the frond, where the opening to the water becomes wider and each villa is designed around beachfront living.</p>
        <p>This is the final launch across Palm Jebel Ali&apos;s villa fronds: 44 residences, upgraded finishing and established layouts across two distinct collections.</p>
        <a className="textLink" href={enquiry} target="_blank" rel="noreferrer">Discuss the strongest available position <Arrow /></a>
      </div>
    </section>

    <section className="frondPosition">
      <div className="frondPositionImage"><img src="/frond-f-masterplan.jpg" alt="Palm Jebel Ali masterplan and fronds" /></div>
      <div className="frondPositionCopy">
        <p className="eyebrow light">A landmark waterfront destination</p>
        <h2>Dubai&apos;s next<br /><em>great coastline.</em></h2>
        <p>Palm Jebel Ali is planned as a new global waterfront address with expansive beaches, island neighbourhoods and direct connectivity to Dubai&apos;s southern growth corridor. Nakheel&apos;s 20 August 2026 update names NAGA, SAOTA, LW Design and LOCI among the architecture and design practices shaping Frond F.</p>
        <div className="frondPositionPoints">
          <span><b>120 km</b>Planned coastline</span>
          <span><b>90 km</b>Planned beachfront</span>
          <span><b>10 designs</b>Across Beach and Coral</span>
          <span><b>44 villas</b>In the limited Frond F release</span>
        </div>
      </div>
    </section>

    <section className="frondCollections section" id="collections">
      <header className="sectionHead shell">
        <div><p className="eyebrow">Two villa collections</p><h2>Beach intimacy.<br />Coral grandeur.</h2></div>
        <p>Ten architectural expressions across 5-, 6- and 7-bedroom villas, each with individual floor plans and private beachfront positioning.</p>
      </header>
      <div className="frondCollectionIntro shell">
        <article className="beach">
          <div><span>22 villas</span><h3>The Beach Collection</h3><p>5- and 6-bedroom villas from 7,723 to 8,335 sq ft.</p><b>From AED 29.34M</b></div>
        </article>
        <article className="coral">
          <div><span>22 villas</span><h3>The Coral Collection</h3><p>6- and 7-bedroom villas from 11,519 to 12,430 sq ft.</p><b>From AED 47.90M</b></div>
        </article>
      </div>

      <div className="shell frondDesignHeading"><span>01</span><div><p className="eyebrow">Beach Collection</p><h2>Four coastal expressions.</h2></div></div>
      <div className="shell frondVillaGrid">{beachVillas.map((villa) => <VillaCard villa={villa} collection="Beach" key={villa.name} />)}</div>

      <div className="shell frondDesignHeading coralHeading"><span>02</span><div><p className="eyebrow">Coral Collection</p><h2>Six signature residences.</h2></div></div>
      <div className="shell frondVillaGrid">{coralVillas.map((villa) => <VillaCard villa={villa} collection="Coral" key={villa.name} />)}</div>
    </section>

    <section className="frondPriceBand section">
      <div className="shell">
        <header><p className="eyebrow light">Official starting prices</p><h2>A final release<br />with four entry points.</h2></header>
        <div className="frondPrices">
          <div><span>Beach · 5 bedroom</span><b>AED 30.81M</b></div>
          <div><span>Beach · 6 bedroom</span><b>AED 29.34M</b></div>
          <div><span>Coral · 6 bedroom</span><b>AED 47.90M</b></div>
          <div><span>Coral · 7 bedroom</span><b>AED 49.39M</b></div>
        </div>
        <p>Starting prices supplied for the Frond F release. Exact price, plot, orientation and availability must be confirmed against the selected villa.</p>
      </div>
    </section>

    <section className="frondPayment section shell" id="payment-plan">
      <header className="sectionHead">
        <div><p className="eyebrow">Payment plan</p><h2>20% to begin.<br /><em>30% at completion.</em></h2></div>
        <p>A staged construction-linked plan through January 2030, with 50% distributed across nine interim instalments.</p>
      </header>
      <div className="frondPaymentGrid">
        {paymentPlan.map(([percent, label, date], index) => <article className={index === paymentPlan.length - 1 ? "final" : ""} key={`${label}-${date}`}>
          <span>{String(index + 1).padStart(2, "0")}</span><b>{percent}</b><h3>{label}</h3><p>{date}</p>
        </article>)}
      </div>
      <div className="frondCompletion"><span>Estimated construction completion</span><b>January 2030</b></div>
    </section>

    <section className="frondLifestyle">
      <div className="frondLifestyleImage" />
      <div className="frondLifestyleCopy">
        <p className="eyebrow light">Private oceanfront living</p>
        <h2>Designed around<br />the water.</h2>
        <p>Expansive glazing, beach-facing living spaces, generous terraces and roof lounges are composed to keep the sea present throughout the home.</p>
        <a className="button ghost" href={enquiry} target="_blank" rel="noreferrer">Receive the complete selection <Arrow /></a>
      </div>
    </section>

    <section className="palmRelated section shell" aria-labelledby="frond-research-title">
      <header className="sectionHead"><div><p className="eyebrow">Buyer intelligence</p><h2 id="frond-research-title">Understand the villa<br /><em>before the number.</em></h2></div><p>Use the release details with a wider pricing, resale and collection comparison.</p></header>
      <div>
        <Link href="/palm-jebel-ali-villas-for-sale"><span>Buyer guide</span><h3>Palm Jebel Ali villas for sale</h3><Arrow /></Link>
        <Link href="/palm-jebel-ali-villa-prices"><span>Pricing guide</span><h3>How to read the launch and resale price</h3><Arrow /></Link>
        <Link href="/palm-jebel-ali-beach-collection"><span>Beach Collection</span><h3>Compare all four Beach designs</h3><Arrow /></Link>
        <Link href="/palm-jebel-ali-coral-collection"><span>Coral Collection</span><h3>Compare all six Coral designs</h3><Arrow /></Link>
      </div>
    </section>

    <section className="palmSourceBand">
      <div className="shell">
        <div><p className="eyebrow light">Verified project context</p><h2>Official facts.<br /><em>Private comparison.</em></h2></div>
        <div><p>Frond F project facts are cross-checked against Nakheel&apos;s 20 August 2026 announcement and the supplied developer brochure, floor plans and payment schedule. Exact price, plot, area, availability and terms must be confirmed for the selected villa.</p><a className="textLink" href={officialSource} target="_blank" rel="noreferrer">Read the official Nakheel release <Arrow /></a><small>Starting prices and schedules shown are release references and may change.</small></div>
      </div>
    </section>

    <section className="frondFinalCta section">
      <div className="shell">
        <p className="eyebrow light">Palm Jebel Ali · Final frond launch</p>
        <h2>Choose the right villa.<br /><em>Before choosing a number.</em></h2>
        <p>Request the live availability, exact plots and a direct comparison of the strongest Beach and Coral positions.</p>
        <div>
          <a className="button frondButton" href={enquiry} target="_blank" rel="noreferrer">Request current availability <Arrow /></a>
          <Link className="button ghost" href="/">Return to Mark &amp; Alice <Arrow /></Link>
        </div>
        <small>Plans, prices, availability, views, areas and specifications are indicative and may change. Images are illustrative. Pools, landscaping and certain features may not be included. The signed sale and purchase agreement and official developer documentation govern the transaction.</small>
      </div>
    </section>

    <SiteFooter />
    <FloatingWhatsapp message="Hello Mark, please send me the current availability and best options for the final Palm Jebel Ali Frond F launch." />
  </main>;
}
