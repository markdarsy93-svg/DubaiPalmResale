const Arrow = () => <span aria-hidden="true">↗</span>;
const services = [
  ["01", "Private Acquisition", "A discreet search across Dubai's finest villas, waterfront residences and limited releases—selected around your lifestyle and objectives."],
  ["02", "Portfolio Strategy", "Clear, data-led advice for international buyers seeking resilient assets, long-term growth and a seamless route into Dubai."],
  ["03", "Off-Market Access", "Private opportunities and carefully filtered stock through established relationships across Dubai's luxury property market."],
];
const properties = [
  ["Waterfront", "A life shaped by the water", "DAMAC Islands · Palm Jumeirah · Dubai Islands"],
  ["Villas", "Space, privacy, distinction", "Jumeirah Golf Estates · The Heights · The Oasis"],
  ["New Releases", "Be first to what matters", "Sobha Sanctuary · Cedarwood Estates · The Heights"],
];

export default function Home() {
  return <main>
    <section className="hero" id="home">
      <div className="shade" />
      <nav className="nav shell">
        <a className="brand" href="#home"><b>M<span>&amp;</span>A</b><i>MARK &amp; ALICE<small>PRIVATE PROPERTY ADVISORY</small></i></a>
        <div className="links"><a href="#expertise">Expertise</a><a href="#collections">Collections</a><a href="#about">About</a></div>
        <a className="navCta" href="#contact">Private consultation <Arrow /></a>
      </nav>
      <div className="heroBody shell">
        <p className="eyebrow light">Dubai · Private Property Advisory</p>
        <h1>Exceptional homes.<br /><em>Considered</em> advice.</h1>
        <p className="lede">A personal gateway to Dubai's most distinguished villas, waterfront residences and private investment opportunities.</p>
        <a className="button ghost" href="#collections">Explore our world <Arrow /></a>
      </div>
      <div className="heroFoot shell"><span>Based in Dubai · Advising globally</span><a href="#expertise">Discover more ↓</a></div>
    </section>

    <section className="intro section shell" id="expertise">
      <div><p className="eyebrow">A more personal standard</p><h2>Property is personal.<br />Our advice should be too.</h2></div>
      <div className="copy"><p>We advise a select group of clients looking to buy, sell and invest in Dubai's most desirable residential communities.</p><p>Every opportunity is filtered. Every conversation remains personal—from the first private briefing to completion and beyond.</p><a className="textLink" href="#about">Meet Mark &amp; Alice <Arrow /></a></div>
    </section>

    <section className="services shell">{services.map(([n,t,c])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{c}</p></article>)}</section>

    <section className="collections section" id="collections">
      <header className="sectionHead shell"><div><p className="eyebrow">Curated for you</p><h2>Discover Dubai,<br />exceptionally.</h2></div><p>Not more property. Better property.<br />A focused selection for how you want to live.</p></header>
      <div className="cards shell">{properties.map(([type,title,sub],i)=><article className={`card card${i}`} key={type}><div><p>{type}</p><h3>{title}</h3><span>{sub}</span><a href="#contact"><Arrow /></a></div></article>)}</div>
    </section>

    <section className="about section" id="about">
      <div className="portrait"><b>M<span>&amp;</span>A</b></div>
      <div className="aboutCopy"><p className="eyebrow">Mark &amp; Alice</p><h2>Local knowledge.<br />Global perspective.</h2><p>Based in Dubai and connected internationally, we bring market experience, honest guidance and highly personal service to every relationship.</p><p>Mark's eight years in real estate and specialist knowledge of Dubai's villa market are matched by one commitment: protect the client's interests and make every step feel effortless.</p><div className="proof"><div><b>8+</b><span>Years in real estate</span></div><div><b>AED 130M</b><span>Sold in one landmark year</span></div><div><b>1:1</b><span>Private client attention</span></div></div></div>
    </section>

    <section className="contact section" id="contact"><div className="contactGrid shell"><div><p className="eyebrow light">Begin a private conversation</p><h2>Your Dubai story<br />starts here.</h2><p>Tell us what you are looking for. We will personally review your brief and contact you with a considered next step.</p></div><form><label>Full name<input placeholder="Your name" required /></label><label>Email address<input type="email" placeholder="name@email.com" required /></label><label>WhatsApp / phone<input type="tel" placeholder="+971" /></label><label>I am interested in<select defaultValue=""><option value="" disabled>Select your interest</option><option>Buying a home</option><option>Investment opportunities</option><option>Selling my property</option></select></label><button className="button gold" type="submit">Request consultation <Arrow /></button><small>Discreet, personal and strictly confidential.</small></form></div></section>
    <footer className="footer shell"><a className="brand" href="#home"><b>M<span>&amp;</span>A</b><i>MARK &amp; ALICE<small>PRIVATE PROPERTY ADVISORY</small></i></a><p>Dubai, United Arab Emirates</p><div><a href="#contact">Instagram</a><a href="#contact">WhatsApp</a><a href="#contact">Contact</a></div><span>© 2026 Mark &amp; Alice</span></footer>
  </main>;
}
