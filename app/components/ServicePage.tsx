import Link from "next/link";
import { localizedPath, localeDetails, type Locale } from "../i18n";
import { serviceNavFor, serviceUi } from "../localized-service-data";
import { ServiceConfig, whatsappHref } from "../service-data";
import { Arrow, FloatingWhatsapp, SiteFooter, SiteHeader } from "./SiteChrome";
import { PropertyBrief } from "./PropertyBrief";

export function ServicePage({ config, locale = "en" }: { config: ServiceConfig; locale?: Locale }) {
  const visibleServices = serviceNavFor(locale);
  const ui = serviceUi[locale];
  const related = visibleServices.filter((service)=>service.slug !== config.slug);
  const briefIntent = locale === "en" && (config.slug === "buy" || config.slug === "sell") ? config.slug : null;
  const enquiryHref = briefIntent ? "#private-brief" : whatsappHref(config.whatsapp);

  return <main className="servicePage localizedPage" lang={locale} dir={localeDetails[locale].dir}>
    <section className={`serviceHero service-${config.slug}`}>
      <div className="shade" />
      <SiteHeader current={config.slug} locale={locale} />
      <div className="serviceHeroBody shell">
        <div>
          <p className="eyebrow light">{config.eyebrow}</p>
          <h1>{config.title}<br /><em>{config.emphasis}</em></h1>
          <p className="lede">{config.lede}</p>
          <div className="heroActions">
            <a className="button gold" href={enquiryHref} target={briefIntent ? undefined : "_blank"} rel="noreferrer">{config.cta} <Arrow /></a>
            <a className="button ghost" href="#process">{ui.how} <Arrow /></a>
          </div>
        </div>
        <div className="serviceStamp"><span>{config.index}</span><small>{ui.service}</small><b>/ 06</b></div>
      </div>
    </section>

    <section className="serviceIntro section shell">
      <div><p className="eyebrow">{ui.approach}</p><h2>{config.introTitle}</h2></div>
      <div><p>{config.introCopy}</p><a className="textLink" href={whatsappHref(config.whatsapp)} target="_blank" rel="noreferrer">{ui.discuss} <Arrow /></a></div>
    </section>

    {locale === "en" && config.slug === "buy" && <aside className="palmSeoRoute shell" aria-label="Palm Jebel Ali buyer guide">
      <span>Palm Jebel Ali intelligence</span>
      <p>Buying on Dubai&apos;s new palm?</p>
      <Link href="/palm-jebel-ali-villas-for-sale">Compare Palm Jebel Ali villas for sale <Arrow /></Link>
    </aside>}

    {locale === "en" && config.slug === "sell" && <aside className="palmSeoRoute shell" aria-label="Palm Jebel Ali market guidance">
      <span>Palm Jebel Ali intelligence</span>
      <p>Position your villa against the buyer&apos;s full choice.</p>
      <Link href="/palm-jebel-ali-villas-for-sale">Review Palm Jebel Ali villas for sale <Arrow /></Link>
    </aside>}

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
      <header className="sectionHead shell"><div><p className="eyebrow">{ui.process}</p><h2>{ui.processTitle}</h2></div><p>{ui.processCopy}</p></header>
      <div className="processGrid shell">{config.process.map(([number,title,copy])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      {config.notice && <p className="serviceNotice shell">{config.notice}</p>}
    </section>

    {related.length > 0 && <section className="relatedServices section">
      <header className="sectionHead shell"><div><p className="eyebrow">{ui.relatedEyebrow}</p><h2>{ui.relatedTitle}</h2></div><p>{ui.relatedCopy}</p></header>
      <div className="relatedGrid shell">
        {related.map((service)=><Link href={localizedPath(locale, service.slug)} key={service.slug}><span>{service.label}</span><small>{service.summary}</small><Arrow /></Link>)}
      </div>
    </section>}

    {briefIntent && <PropertyBrief intent={briefIntent} />}

    <section className="serviceCta section">
      <div className="shell">
        <p className="eyebrow light">{ui.consultation}</p>
        <h2>{ui.tellUs}</h2>
        <p>{ui.ctaCopy}</p>
        <a className="button gold" href={enquiryHref} target={briefIntent ? undefined : "_blank"} rel="noreferrer">{config.cta} <Arrow /></a>
      </div>
    </section>

    <SiteFooter locale={locale} />
    <FloatingWhatsapp message={config.whatsapp} locale={locale} />
  </main>;
}
