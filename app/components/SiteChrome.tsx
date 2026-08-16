import Link from "next/link";
import { ServiceSlug, serviceNav, WHATSAPP, whatsappHref } from "../service-data";

export const Arrow = () => <span aria-hidden="true">↗</span>;

const visibleServices = serviceNav.slice(0, 2);

export function SiteHeader({ current }: { current?: ServiceSlug }) {
  return <nav className="nav shell" aria-label="Primary navigation">
    <Link className="brand" href="/" aria-label="Mark and Alice home">
      <b>M<span>&amp;</span>A</b>
      <i>MARK &amp; ALICE<small>PRIVATE PROPERTY ADVISORY</small></i>
    </Link>
    <div className="links serviceLinks">
      {visibleServices.map((service)=><Link className={current === service.slug ? "active" : ""} href={`/${service.slug}`} key={service.slug}>{service.label}</Link>)}
      <Link href="/#addresses">Communities</Link>
      <Link href="/#about">About</Link>
    </div>
    <details className="mobileMenu">
      <summary>Menu</summary>
      <div>
        {visibleServices.map((service)=><Link href={`/${service.slug}`} key={service.slug}>{service.label}<Arrow /></Link>)}
        <Link href="/#addresses">Communities<Arrow /></Link>
        <Link href="/#about">About<Arrow /></Link>
      </div>
    </details>
    <Link className="navCta" href="/#contact">Private consultation <Arrow /></Link>
  </nav>;
}

export function SiteFooter() {
  return <footer className="footer shell">
    <Link className="brand" href="/">
      <b>M<span>&amp;</span>A</b>
      <i>MARK &amp; ALICE<small>PRIVATE PROPERTY ADVISORY</small></i>
    </Link>
    <p>Dubai, United Arab Emirates</p>
    <div>
      {visibleServices.map((service)=><Link href={`/${service.slug}`} key={service.slug}>{service.label}</Link>)}
      <a href="https://www.instagram.com/markdarsy_therealtor/" target="_blank" rel="noreferrer">Instagram</a>
      <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>
    </div>
    <span>© 2026 Mark &amp; Alice</span>
  </footer>;
}

export function FloatingWhatsapp({ message = "Hello Mark & Alice, I would like to discuss Dubai property opportunities." }: { message?: string }) {
  return <a className="floatingCta" href={whatsappHref(message)} target="_blank" rel="noreferrer" aria-label="Contact Mark and Alice on WhatsApp"><span>WhatsApp</span><Arrow /></a>;
}
