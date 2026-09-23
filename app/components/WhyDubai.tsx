import { Arrow } from "./SiteChrome";

const reasons = [
  { number: "01", title: "Connected to the world", text: "A base for an international life. Dubai International connected 291 destinations across 110 countries at the end of 2025.", link: "https://media.dubaiairports.ae/dxb-sets-global-benchmark-as-record-traffic-become-the-norm/", source: "Dubai Airports" },
  { number: "02", title: "Life by the water", text: "From the Jumeirah shoreline to island neighbourhoods, the coast is part of daily life. Find the setting that suits your pace.", link: "https://www.visitdubai.com/en/things-to-do/beaches-in-dubai", source: "Explore Dubai’s coastline" },
  { number: "03", title: "A place to put down roots", text: "Compare schools by curriculum, location and inspection reports, then choose a community around your family’s priorities.", link: "https://web.khda.gov.ae/en/Education-Directory/schools", source: "KHDA school directory" },
  { number: "04", title: "A city beyond the skyline", text: "Art, restaurants, heritage districts and an evolving cultural calendar bring a different experience to every weekend.", link: "https://www.visitdubai.com/en", source: "Dubai’s official city guide" },
];

export default function WhyDubai() {
  return <section className="whyDubai section" id="why-dubai" aria-labelledby="why-dubai-title">
    <div className="whyDubaiIntro shell"><p className="eyebrow light">A place for your next chapter</p><h2 id="why-dubai-title">Why <em>Dubai.</em></h2><p>A global outlook.<br />An exceptional everyday life.</p><a className="button ghost" href="#contact">Find your Dubai address <Arrow /></a></div>
    <div className="whyDubaiReasons shell">{reasons.map(reason => <article key={reason.number}><span>{reason.number}</span><h3>{reason.title}</h3><p>{reason.text}</p><a href={reason.link} target="_blank" rel="noreferrer">{reason.source} <Arrow /></a></article>)}</div>
  </section>;
}
