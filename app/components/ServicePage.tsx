import Link from "next/link";
import { ServiceConfig, serviceNav, whatsappHref } from "../service-data";
import { Arrow, FloatingWhatsapp, SiteFooter, SiteHeader } from "./SiteChrome";

const visibleServices = serviceNav.slice(0, 2);

export function ServicePage({ config }: { config: ServiceConfig }) {
  const related = visibleServices.filter((service)=>service.slug !== config.slug);

  return <main className="servicePage">
    <section className={`serviceHero service-${config.slug}`}>
      <div className="shade" />
      <SiteHeader current={config.slug} />
      <div className="serviceHeroBody shell">
        <div>
          <p className="eyebrow light">{config.eyebrow}</p>
          <h1>{config.title}<br /><em>{config.emphasis}</em></h1>
          <p className="lede">{config.lede}</p>
          <div className="heroActions">
            <a className="button gold" href={whatsappHref(config.whatsapp)} target="_blank" rel="noreferrer">{config.cta} <Arrow /></a>
            <a className="button ghost" href="#process">How it works <Arrow /></a>
          </div>
        </div>
        <div className="serviceStamp"><span>{config.index}</span><small>Service</small><b>/ 06</b></div>
      </div>
    </section>

    <section className="serviceIntro section shell">
      <div><p className="eyebrow">A considered approach</p><h2>{config.introTitle}</h2></div>
      <div><p>{config.introCopy}</p><a className="textLink" href={whatsappHref(config.whatsapp)} target="_blank" rel="noreferrer">Discuss your brief <Arrow /></a></div>
    </section>

    <section className="serviceBenefits shell" aria-label={`${config.eyebrow} benefits`}>
      {config.benefits.map(([number,title,copy])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}
    </section>

    <section className="serviceFocus section">
      <div className="shell focusHeader">
        <div><p className="eyebrow light">{config.focusLabel}</p><h2>{config.focusTitle}</h2></div>
        <p>{config.focusIntro}</p>
      </div>
      <div className="shell focusGrid">
        {config.focusItems.map((item,index)=><div key={item}><span>{String(index + 1).padStart(2,"0")}</span><p>{item}</p></div>)}
      </div>
    </section>

    <section className="serviceProcess section" id="process">
      <header className="sectionHead shell"><div><p className="eyebrow">The process</p><h2>Clear from first brief<br />to the next step.</h2></div><p>One point of contact, a documented route forward and no unnecessary noise.</p></header>
      <div className="processGrid shell">{config.process.map(([number,title,copy])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      {config.notice && <p className="serviceNotice shell">{config.notice}</p>}
    </section>

    {related.length > 0 && <section className="relatedServices section">
      <header className="sectionHead shell"><div><p className="eyebrow">Continue your journey</p><h2>Related services.</h2></div><p>Explore the next part of your Dubai property decision.</p></header>
      <div className="relatedGrid shell">
        {related.map((service)=><Link href={`/${service.slug}`} key={service.slug}><span>{service.label}</span><small>{service.summary}</small><Arrow /></Link>)}
      </div>
    </section>}

    <section className="serviceCta section">
      <div className="shell">
        <p className="eyebrow light">Private consultation</p>
        <h2>Tell us what<br /><em>you need.</em></h2>
        <p>Share the property, objective, budget and timing. Mark and Alice will review the brief personally and respond with a clear next step.</p>
        <a className="button gold" href={whatsappHref(config.whatsapp)} target="_blank" rel="noreferrer">{config.cta} <Arrow /></a>
      </div>
    </section>

    <SiteFooter />
    <FloatingWhatsapp message={config.whatsapp} />
  </main>;
}
