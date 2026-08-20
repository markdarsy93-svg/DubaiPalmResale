"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { localeDetails, localizedPath, type Locale } from "../i18n";
import { communitiesBase, developers, homeCopy, type CategoryKey } from "../localized-home-data";
import { serviceNavFor } from "../localized-service-data";
import { WHATSAPP } from "../service-data";
import { trackWhatsappForm } from "./GoogleAnalytics";
import { FrondFPopup } from "./FrondFPopup";
import { Arrow, FloatingWhatsapp, SiteFooter, SiteHeader } from "./SiteChrome";

type LocalizedLocale = Exclude<Locale, "en">;
type CategoryFilter = "all" | CategoryKey;

const categoryOrder: CategoryFilter[] = ["all", "waterfront", "private", "new", "investment"];

function whatsappLink(message: string) {
  return `${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export function LocalizedHome({ locale }: { locale: LocalizedLocale }) {
  const copy = homeCopy[locale];
  const services = serviceNavFor(locale);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const visibleCommunities = useMemo(
    () => activeCategory === "all" ? communitiesBase : communitiesBase.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const interest = String(data.get("interest") || copy.contact.other).trim();
    const budget = String(data.get("budget") || "").trim();
    const labels = copy.contact.messageLabels;
    const message = [
      copy.contact.whatsapp,
      `${labels.name}: ${name}`,
      `${labels.phone}: ${phone || labels.notProvided}`,
      `${labels.interest}: ${interest || copy.contact.other}`,
      `${labels.budget}: ${budget || labels.notProvided}`,
    ].join("\n");

    trackWhatsappForm(interest || copy.contact.other);
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }

  return <main className="localizedPage" lang={locale} dir={localeDetails[locale].dir}>
    <section className="hero" id="home">
      <div className="shade" />
      <SiteHeader locale={locale} />

      <div className="heroBody shell">
        <p className="eyebrow light">{copy.hero.eyebrow}</p>
        <h1>{copy.hero.title}<br /><em>{copy.hero.emphasis}</em></h1>
        <p className="lede">{copy.hero.lede}</p>
        <div className="heroActions">
          <a className="button gold" href="#addresses">{copy.hero.explore} <Arrow /></a>
          <a className="button ghost" href={whatsappLink(copy.hero.whatsapp)} target="_blank" rel="noreferrer">{copy.hero.privateList} <Arrow /></a>
        </div>
      </div>

      <div className="heroRail">
        {copy.hero.rails.map(([title, places], index) => <div key={title}>
          <span>{String(index + 1).padStart(2, "0")}</span><b>{title}</b><small>{places}</small>
        </div>)}
      </div>
    </section>

    <section className="marquee" aria-label={copy.services.eyebrow}>
      <div>{[...copy.hero.marquee, copy.hero.marquee[0]].map((item, index) => <span key={`${item}-${index}`}>{item} <i>◆</i> </span>)}</div>
    </section>

    <section className="intro section shell" id="expertise">
      <div><p className="eyebrow">{copy.intro.eyebrow}</p><h2>{copy.intro.title}<br /><em>{copy.intro.emphasis}</em></h2></div>
      <div className="copy">{copy.intro.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<a className="textLink" href="#about">{copy.intro.link} <Arrow /></a></div>
    </section>

    <section className="serviceHub section" aria-labelledby="services-title">
      <header className="sectionHead shell"><div><p className="eyebrow">{copy.services.eyebrow}</p><h2 id="services-title">{copy.services.title}</h2></div><p>{copy.services.copy}</p></header>
      <div className="serviceHubGrid shell">
        {services.map((service, index) => <Link href={localizedPath(locale, service.slug)} key={service.slug}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{service.label}</h3><p>{service.summary}</p></div><Arrow /></Link>)}
      </div>
    </section>

    <section className="collections section">
      <header className="sectionHead shell"><div><p className="eyebrow">{copy.collections.eyebrow}</p><h2>{copy.collections.title}</h2></div><p>{copy.collections.copy}</p></header>
      <div className="collectionGrid shell">{copy.collections.items.map((item, index) => <article className={`collectionCard ${item.image} collection${index}`} key={item.label}>
        <div className="collectionTop"><span>{String(index + 1).padStart(2, "0")}</span><p>{item.label}</p></div>
        <div className="collectionBottom"><h3>{item.title}</h3><small>{item.places}</small><a href="#addresses" aria-label={`${copy.hero.explore}: ${item.label}`}><Arrow /></a></div>
      </article>)}</div>
    </section>

    <section className="addressBook section" id="addresses">
      <div className="addressIntro shell">
        <div><p className="eyebrow light">{copy.addresses.eyebrow}</p><h2>{copy.addresses.title}<br /><em>{copy.addresses.emphasis}</em></h2></div>
        <p>{copy.addresses.copy}</p>
      </div>
      <div className="categoryTabs shell" role="group" aria-label={copy.addresses.eyebrow}>
        {categoryOrder.map((category) => {
          const label = category === "all" ? copy.addresses.all : copy.addresses.categories[category];
          return <button key={category} className={activeCategory === category ? "active" : ""} onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category}>{label}</button>;
        })}
      </div>
      <div className="communityGrid shell" aria-live="polite">
        {visibleCommunities.map((community) => <article className="community" key={community.name}>
          <div className="communityMeta"><span>{copy.addresses.categories[community.category]}</span><small>{community.developer}</small></div>
          <h3>{community.name}</h3>
          <p>{copy.addresses.descriptions[community.category]}</p>
          <a href={whatsappLink(`${copy.contact.whatsapp}\n${copy.addresses.request}: ${community.name}`)} target="_blank" rel="noreferrer">{copy.addresses.request} <Arrow /></a>
        </article>)}
      </div>
      <p className="availability shell">{copy.addresses.availability}</p>
    </section>

    <section className="privateList section" id="private-list">
      <div className="shell privateIntro">
        <div><p className="eyebrow light">{copy.private.eyebrow}</p><h2>{copy.private.title}<br /><em>{copy.private.emphasis}</em></h2></div>
        <div><p>{copy.private.copy}</p><a className="button ghost" href={whatsappLink(copy.hero.whatsapp)} target="_blank" rel="noreferrer">{copy.private.cta} <Arrow /></a></div>
      </div>
      <div className="shell opportunityGrid">{copy.private.items.map(([title, itemCopy], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><p>{copy.private.shared}</p><h3>{title}</h3><small>{itemCopy}</small></div><a href="#contact" aria-label={`${copy.private.cta}: ${title}`}><Arrow /></a></article>)}</div>
    </section>

    <section className="advisorBios section" id="about" aria-labelledby="advisors-title">
      <header className="shell biosHeading">
        <div><p className="eyebrow">{copy.bios.eyebrow}</p><h2 id="advisors-title">{copy.bios.title}<br /><em>{copy.bios.emphasis}</em></h2></div>
        <p>{copy.bios.copy}</p>
      </header>
      <div className="shell bioGrid">
        <article className="bioCard">
          <div className="bioIdentity"><span>01 · Mark</span><b>MD</b></div>
          <h3>Mark Darsy</h3><h4>{copy.bios.markRole}</h4>
          {copy.bios.mark.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="bioProof">{copy.bios.proof.map(([number, label]) => <span key={number}><b>{number}</b>{label}</span>)}</div>
        </article>
        <article className="bioCard">
          <div className="bioIdentity"><span>02 · Alice</span><b>AA</b></div>
          <h3>Alice Al Raheb</h3><h4>{copy.bios.aliceRole}</h4>
          {copy.bios.alice.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="bioProof">{copy.bios.aliceProof.map(([number, label]) => <span key={number}><b>{number}</b>{label}</span>)}</div>
        </article>
      </div>
    </section>

    <section className="developers section">
      <div className="shell developerHead"><div><p className="eyebrow">{copy.developer.eyebrow}</p><h2>{copy.developer.title}</h2></div><p>{copy.developer.copy}</p></div>
      <div className="shell developerGrid">{developers.map((developer, index) => <div className={`devMark dev${index}`} key={developer}>{developer}</div>)}</div>
      <p className="shell developerNote">{copy.developer.note}</p>
    </section>

    <section className="process section">
      <header className="sectionHead shell"><div><p className="eyebrow">{copy.process.eyebrow}</p><h2>{copy.process.title}</h2></div><p>{copy.process.copy}</p></header>
      <div className="processGrid shell">{copy.process.items.map(([title, itemCopy], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{itemCopy}</p></article>)}</div>
    </section>

    <section className="about section" id="our-approach">
      <div className="portrait"><div><b>M<span>&amp;</span>A</b><small>{copy.about.global}</small></div></div>
      <div className="aboutCopy"><p className="eyebrow">{copy.about.eyebrow}</p><h2>{copy.about.title}</h2>{copy.about.copy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<a className="textLink" href="#contact">{copy.about.link} <Arrow /></a></div>
    </section>

    <section className="contact section" id="contact"><div className="contactGrid shell">
      <div><p className="eyebrow light">{copy.contact.eyebrow}</p><h2>{copy.contact.title}</h2><p>{copy.contact.copy}</p><a className="directContact" href={whatsappLink(copy.contact.whatsapp)} target="_blank" rel="noreferrer"><span>{copy.contact.direct}</span><b>+971 58 541 4999</b></a></div>
      <form onSubmit={submitEnquiry}>
        <label>{copy.contact.name}<input name="name" placeholder={copy.contact.namePlaceholder} required /></label>
        <label>{copy.contact.phone}<input name="phone" type="tel" placeholder="+971" /></label>
        <label>{copy.contact.interest}<select name="interest" defaultValue=""><option value="" disabled>{copy.contact.select}</option>{services.map((service) => <option key={service.slug}>{service.label}</option>)}{communitiesBase.map((item) => <option key={item.name}>{item.name}</option>)}<option>{copy.contact.other}</option></select></label>
        <label>{copy.contact.budget}<input name="budget" placeholder="AED" /></label>
        <button className="button gold" type="submit">{copy.contact.button} <Arrow /></button>
        <small>{copy.contact.privacy}</small>
      </form>
    </div></section>

    <SiteFooter locale={locale} />
    <FrondFPopup locale={locale} />
    <FloatingWhatsapp message={copy.contact.whatsapp} locale={locale} />
  </main>;
}
