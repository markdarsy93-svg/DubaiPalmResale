import Link from "next/link";
import { localeDetails, locales, localizedPath, type Locale } from "../i18n";
import { serviceNavFor } from "../localized-service-data";
import { ServiceSlug, WHATSAPP, whatsappHref } from "../service-data";

export const Arrow = () => <span aria-hidden="true">↗</span>;

const chromeUi: Record<Locale, { menu: string; launch: string; communities: string; about: string; consultation: string; location: string; home: string; contact: string }> = {
  en: { menu: "Menu", launch: "Developer stock", communities: "Communities", about: "About", consultation: "Private consultation", location: "Dubai, United Arab Emirates", home: "Mark and Alice home", contact: "Contact Mark and Alice on WhatsApp" },
  ar: { menu: "القائمة", launch: "مشاريع جديدة", communities: "المجمعات", about: "من نحن", consultation: "استشارة خاصة", location: "دبي، الإمارات العربية المتحدة", home: "الصفحة الرئيسية لمارك وأليس", contact: "تواصل مع مارك وأليس عبر واتساب" },
  fr: { menu: "Menu", launch: "Nouveaux projets", communities: "Communautés", about: "À propos", consultation: "Consultation privée", location: "Dubaï, Émirats arabes unis", home: "Accueil Mark et Alice", contact: "Contacter Mark et Alice sur WhatsApp" },
  ru: { menu: "Меню", launch: "Новые проекты", communities: "Районы", about: "О нас", consultation: "Частная консультация", location: "Дубай, ОАЭ", home: "Главная Mark & Alice", contact: "Связаться с Марком и Элис в WhatsApp" },
  zh: { menu: "菜单", launch: "新项目", communities: "社区", about: "关于我们", consultation: "私人咨询", location: "阿联酋迪拜", home: "Mark 与 Alice 首页", contact: "通过 WhatsApp 联系 Mark 与 Alice" },
  tr: { menu: "Menü", launch: "Yeni projeler", communities: "Bölgeler", about: "Hakkımızda", consultation: "Özel danışmanlık", location: "Dubai, Birleşik Arap Emirlikleri", home: "Mark ve Alice ana sayfa", contact: "Mark ve Alice ile WhatsApp üzerinden iletişim" },
};

function LanguageSwitcher({ locale, current }: { locale: Locale; current?: ServiceSlug }) {
  return <details className="languageMenu">
    <summary aria-label="Select language">{localeDetails[locale].short}</summary>
    <div>
      {locales.map((item) => <Link
        className={item === locale ? "active" : ""}
        href={localizedPath(item, current)}
        hrefLang={item}
        lang={item}
        key={item}
      >{localeDetails[item].name}</Link>)}
    </div>
  </details>;
}

export function SiteHeader({ current, locale = "en" }: { current?: ServiceSlug; locale?: Locale }) {
  const visibleServices = serviceNavFor(locale);
  const ui = chromeUi[locale];
  const home = localizedPath(locale);
  return <nav className="nav shell" aria-label={ui.menu}>
    <Link className="brand" href={home} aria-label={ui.home}>
      <b>M<span>&amp;</span>A</b>
      <i>MARK &amp; ALICE<small>PRIVATE PROPERTY ADVISORY</small></i>
    </Link>
    <div className="links serviceLinks">
      {visibleServices.slice(0, 2).map((service)=><Link className={current === service.slug ? "active" : ""} href={localizedPath(locale, service.slug)} key={service.slug}>{service.label}</Link>)}
      <Link className="launchNavLink" href="/new-launches">{ui.launch}</Link>
      <Link href={`${home}#addresses`}>{ui.communities}</Link>
      {locale === "en" && <Link href="/#why-dubai">Why Dubai</Link>}
    </div>
    <LanguageSwitcher locale={locale} current={current} />
    <details className="mobileMenu">
      <summary>{ui.menu}</summary>
      <div>
        {visibleServices.map((service)=><Link href={localizedPath(locale, service.slug)} key={service.slug}>{service.label}<Arrow /></Link>)}
        <Link href="/new-launches">{ui.launch}<Arrow /></Link>
        {locale === "en" && <Link href="/#why-dubai">Why Dubai<Arrow /></Link>}
        <Link href={`${home}#addresses`}>{ui.communities}<Arrow /></Link>
        <Link href={`${home}#about`}>{ui.about}<Arrow /></Link>
      </div>
    </details>
    <Link className="navCta" href={`${home}#contact`}>{ui.consultation} <Arrow /></Link>
  </nav>;
}

export function SiteFooter({ locale = "en" }: { locale?: Locale }) {
  const visibleServices = serviceNavFor(locale);
  const ui = chromeUi[locale];
  return <footer className="footer shell">
    <Link className="brand" href={localizedPath(locale)}>
      <b>M<span>&amp;</span>A</b>
      <i>MARK &amp; ALICE<small>PRIVATE PROPERTY ADVISORY</small></i>
    </Link>
    <p>{ui.location}</p>
    <div>
      {visibleServices.map((service)=><Link href={localizedPath(locale, service.slug)} key={service.slug}>{service.label}</Link>)}
      <Link href="/palm-jebel-ali-villas-for-sale">Palm Jebel Ali villas for sale</Link>
      <Link href="/palm-jebel-ali-frond-f">Frond F</Link>
      <Link href="/new-launches">Developer villas &amp; townhouses</Link>
      <a href="https://palmjebelali-resale.com/" target="_blank" rel="noreferrer">Palm Jebel Ali resale</a>
      <a href="https://www.instagram.com/markdarsy_therealtor/" target="_blank" rel="noreferrer">Instagram</a>
      <a href="https://www.facebook.com/61584814370427/" target="_blank" rel="noreferrer">Facebook</a>
      <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>
    </div>
    <span>© 2026 Mark &amp; Alice</span>
  </footer>;
}

export function FloatingWhatsapp({ message = "Hello Mark & Alice, I would like to discuss Dubai property opportunities.", locale = "en" }: { message?: string; locale?: Locale }) {
  return <a className="floatingCta" href={whatsappHref(message)} target="_blank" rel="noreferrer" aria-label={chromeUi[locale].contact}><span>WhatsApp</span><Arrow /></a>;
}
