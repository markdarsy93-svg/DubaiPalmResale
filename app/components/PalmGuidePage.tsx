import Link from "next/link";
import type { PalmGuide, PalmGuideSlug } from "../palm-jebel-ali-guide-data";
import { PALM_MODIFIED, PALM_REVIEWED, palmGuides } from "../palm-jebel-ali-guide-data";
import { WHATSAPP } from "../service-data";
import { SITE_NAME, SITE_URL } from "../seo";
import { SiteFooter, SiteHeader } from "./SiteChrome";

const officialSource = "https://www.nakheel.com/en/media-centre/press-releases/news-detail/2026/08/20/nakheel-unveils-limited-collection-of-44-beachfront-villas-on-palm-jebel-ali-s-frond-f";

const relatedOrder: PalmGuideSlug[] = [
  "palm-jebel-ali-villas-for-sale",
  "palm-jebel-ali-resale",
  "palm-jebel-ali-villa-prices",
  "palm-jebel-ali-beach-collection",
  "palm-jebel-ali-coral-collection",
  "palm-jebel-ali-vs-palm-jumeirah",
  "sell-palm-jebel-ali-villa",
  "palm-jebel-ali-market-report-2026",
  "palm-central-private-residences",
  "palm-springs-nakheel",
];

function whatsappHref(message: string) {
  return `${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export function PalmGuidePage({ guide }: { guide: PalmGuide }) {
  const path = `/${guide.slug}`;
  const parent = guide.parent ?? { href: "/palm-jebel-ali-villas-for-sale", label: "Palm Jebel Ali villas for sale" };
  const isPillar = guide.slug === "palm-jebel-ali-villas-for-sale";
  const launchRelated: PalmGuideSlug[] = ["palm-central-private-residences", "palm-springs-nakheel", "palm-jebel-ali-beach-collection", "palm-jebel-ali-coral-collection", "palm-jebel-ali-villas-for-sale"];
  const related = (guide.launch ? launchRelated : relatedOrder).filter((slug) => slug !== guide.slug).slice(0, 4).map((slug) => palmGuides[slug]);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": guide.article ? "Article" : "WebPage",
        "@id": `${SITE_URL}${path}#page`,
        url: `${SITE_URL}${path}`,
        name: `${guide.title} ${guide.emphasis}`,
        headline: guide.article ? `${guide.title} ${guide.emphasis}` : undefined,
        description: guide.description,
        dateModified: guide.reviewed ? "2026-12-13" : PALM_MODIFIED,
        datePublished: guide.article ? PALM_MODIFIED : undefined,
        inLanguage: "en-AE",
        isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
        about: { "@type": "Place", name: guide.place ?? "Palm Jebel Ali", containedInPlace: { "@type": "City", name: "Dubai" } },
        author: guide.article ? { "@type": "Person", name: "Mark Darsy", jobTitle: "Senior Property Consultant · Dubai Villa Specialist" } : undefined,
        publisher: guide.article ? { "@type": "Organization", name: SITE_NAME, url: SITE_URL } : undefined,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: parent.label, item: `${SITE_URL}${parent.href}` },
          ...(isPillar ? [] : [{ "@type": "ListItem", position: 3, name: `${guide.title} ${guide.emphasis}`, item: `${SITE_URL}${path}` }]),
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}${path}#faq`,
        mainEntity: guide.questions.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return <main className="palmGuide">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />

    <section className="palmGuideHero" style={guide.heroImage ? { backgroundImage: `url("${guide.heroImage}")` } : undefined}>
      <div className="palmGuideShade" />
      <SiteHeader />
      <div className="shell palmGuideHeroBody">
        <nav className="palmBreadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span>/</span>
          {!isPillar && <><Link href={parent.href}>{guide.parent ? parent.label : "Palm Jebel Ali"}</Link><span>/</span></>}
          <b>{guide.title.replace("Palm Jebel Ali", "Guide")}</b>
        </nav>
        <p className="eyebrow light">{guide.eyebrow}</p>
        <h1>{guide.title}<br /><em>{guide.emphasis}</em></h1>
        <p>{guide.lede}</p>
        <div className="heroActions">
          <a className="button gold" href={whatsappHref(guide.whatsapp)}>{guide.launch?.button ?? "Request a private comparison"} </a>
          <a className="button ghost" href="#guide">Read the guide </a>
        </div>
        <small className="reviewed">Reviewed {guide.reviewed ?? PALM_REVIEWED} · Dubai, UAE</small>
      </div>
      <div className="shell palmGuideStats">
        {guide.stats.map(([value, label]) => <span key={`${value}-${label}`}><b>{value}</b>{label}</span>)}
      </div>
    </section>

    <section className="section shell palmGuideSummary" id="guide">
      <div><p className="eyebrow">{guide.launch ? "At a glance" : "The answer first"}</p>{guide.launch ? <h2>What you need<br /><em>to know.</em></h2> : <h2>A clearer way to<br /><em>read the market.</em></h2>}</div>
      <div>
        {guide.summary.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {!isPillar && !guide.launch && <p className="palmPillarLink">
          Start with the complete <Link href="/palm-jebel-ali-villas-for-sale">Palm Jebel Ali villas for sale</Link> buyer guide to compare current purchase routes, plots, collections and due diligence in one place.
        </p>}
      </div>
    </section>

    <section className="palmGuideContent section">
      <div className="shell palmGuideContentGrid">
        <div className="palmGuideArticles">
          {guide.sections.map((section, index) => <article key={section.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h2>{section.title}</h2>
            {section.copy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
          </article>)}
        </div>
        <aside className="advisorLens">
          <p className="eyebrow light">Private advisor note</p>
          <h2>{guide.advisorTitle}</h2>
          <ol>{guide.advisorPoints.map((point, index) => <li key={point}><span>{String(index + 1).padStart(2, "0")}</span>{point}</li>)}</ol>
          <a className="button ghost" href={whatsappHref(guide.whatsapp)}>Ask Mark directly </a>
          <small>Mark Darsy · Senior Property Consultant<br />{guide.launch ? "Nakheel specialist" : "AED 200M+ Palm Jebel Ali sales"}</small>
        </aside>
      </div>
    </section>

    {guide.comparison && <section className="section shell palmComparison">
      <header><p className="eyebrow">Side-by-side</p><h2>Compare on the<br /><em>same basis.</em></h2></header>
      <div className="palmComparisonTable" role="table" aria-label={`${guide.title} comparison`}>
        <div className="head" role="row">{guide.comparison.headings.map((heading) => <b role="columnheader" key={heading}>{heading}</b>)}</div>
        {guide.comparison.rows.map((row) => <div role="row" key={row[0]}>{row.map((cell, index) => <span role="cell" data-label={guide.comparison?.headings[index]} key={cell} className={index === 0 ? "label" : ""}>{cell}</span>)}</div>)}
      </div>
    </section>}

    <section className="palmQuestions section shell">
      <header><p className="eyebrow">Common questions</p><h2>Before the<br /><em>next decision.</em></h2></header>
      <div>{guide.questions.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>
    </section>

    <section className="palmSourceBand">
      <div className="shell">
        <div><p className="eyebrow light">{guide.launch ? "Official developer information" : "Facts, interpretation, verification"}</p><h2>Source-led.<br /><em>{guide.launch ? "Nakheel-verified." : "Unit-specific."}</em></h2></div>
        <div>
          <p>{guide.source?.copy ?? "Official destination and Frond F facts are referenced from Nakheel’s 20 August 2026 release and supplied developer material. Market commentary is Mark Darsy’s advisory interpretation. Exact availability, price, area, schedule and transfer terms must be reconfirmed for the selected villa."}</p>
          <small>{guide.source?.label ?? "Source: Nakheel official release · 20 August 2026"}</small>
          <small>{guide.launch?.footnote ?? "*Launch figures are historical release references, not an offer or guarantee of present availability."}</small>
        </div>
      </div>
    </section>

    <section className="section shell palmRelated">
      <header className="sectionHead"><div><p className="eyebrow">{guide.launch ? "More Nakheel projects" : "Palm Jebel Ali intelligence"}</p><h2>Continue the<br /><em>research.</em></h2></div><p>{guide.launch ? "Other Nakheel launches and villa collections." : "Focused guides for the next question in your decision."}</p></header>
      <div>{related.map((item) => <Link href={`/${item.slug}`} key={item.slug}><span>{item.eyebrow}</span><h3>{item.title} {item.emphasis}</h3></Link>)}</div>
      <Link className="textLink" href="/palm-jebel-ali-frond-f">Explore the complete Frond F release </Link>
    </section>

    <section className="palmGuideCta section">
      <div className="shell">
        <p className="eyebrow light">{guide.launch?.ctaEyebrow ?? "Private Palm Jebel Ali advisory"}</p>
        <h2>{guide.ctaTitle}</h2>
        <p>{guide.ctaCopy}</p>
        <a className="button gold" href={whatsappHref(guide.whatsapp)}>Speak to Mark Darsy </a>
        <small>{guide.launch ? "Private enquiry · No obligation · Availability confirmed by Nakheel" : "Private enquiry · No obligation · Live availability confirmed individually"}</small>
      </div>
    </section>

    <SiteFooter />

  </main>;
}
