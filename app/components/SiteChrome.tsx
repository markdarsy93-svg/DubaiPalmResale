import Link from "next/link";
import { localeDetails, locales, localizedPath, type Locale } from "../i18n";
import { serviceNavFor } from "../localized-service-data";
import { ServiceSlug, WHATSAPP, whatsappHref } from "../service-data";
import MobileNavigation from "./MobileNavigation";

const chromeUi: Record<Locale, { menu: string; launch: string; communities: string; about: string; consultation: string; location: string; home: string; contact: string }> = {
  en: { menu: "Menu", launch: "Developer stock", communities: "Communities", about: "About", consultation: "Private consultation", location: "Dubai, United Arab Emirates", home: "Mark Darsy home", contact: "Contact Mark Darsy" },
  ar: { menu: "القائمة", launch: "مشاريع جديدة", communities: "المجمعات", about: "من نحن", consultation: "استشارة خاصة", location: "دبي، الإمارات العربية المتحدة", home: "الصفحة الرئيسية لمارك دارسي", contact: "تواصل مع مارك دارسي" },
  fr: { menu: "Menu", launch: "Nouveaux projets", communities: "Communautés", about: "À propos", consultation: "Consultation privée", location: "Dubaï, Émirats arabes unis", home: "Accueil Mark Darsy", contact: "Contacter Mark Darsy" },
  ru: { menu: "Меню", launch: "Новые проекты", communities: "Районы", about: "О нас", consultation: "Частная консультация", location: "Дубай, ОАЭ", home: "Главная Mark Darsy", contact: "Связаться с Марком Дарси" },
  zh: { menu: "菜单", launch: "新项目", communities: "社区", about: "关于我们", consultation: "私人咨询", location: "阿联酋迪拜", home: "Mark Darsy 首页", contact: "联系 Mark Darsy" },
  tr: { menu: "Menü", launch: "Yeni projeler", communities: "Bölgeler", about: "Hakkımızda", consultation: "Özel danışmanlık", location: "Dubai, Birleşik Arap Emirlikleri", home: "Mark Darsy ana sayfa", contact: "Mark Darsy ile iletişim" },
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
  const primaryLinks = [...visibleServices.slice(0, 2).map(service => ({ href: localizedPath(locale, service.slug), label: service.label })), { href: "/new-launches", label: ui.launch }, { href: "/dubai-villa-communities", label: "Villa Intelligence" }, { href: `${home}#about`, label: ui.about }, { href: "/contact", label: "Contact" }];
  return <div className="siteHeaderSlot"><nav className="nav shell" aria-label={ui.menu}>
    <Link className="brand" href={home} aria-label={ui.home}>
      <b>MD</b>
      <i>MARK DARSY<small>NAKHEEL SPECIALIST · BRN 52456</small></i>
    </Link>
    <div className="links serviceLinks">
      {primaryLinks.map(link => <Link href={link.href} key={link.href}>{link.label}</Link>)}
    </div>
    <LanguageSwitcher locale={locale} current={current} />
    <MobileNavigation menuLabel={ui.menu} closeLabel={{ en: "Close", ar: "إغلاق", fr: "Fermer", ru: "Закрыть", zh: "关闭", tr: "Kapat" }[locale]} links={primaryLinks} />
    <a className="navCta" href={WHATSAPP}>WhatsApp</a>
  </nav></div>;
}

export function SiteFooter({ locale = "en" }: { locale?: Locale }) {
  const visibleServices = serviceNavFor(locale);
  const ui = chromeUi[locale];
  return <footer className="footer shell">
    <Link className="brand" href={localizedPath(locale)}>
      <b>MD</b>
      <i>MARK DARSY<small>NAKHEEL SPECIALIST · BRN 52456</small></i>
    </Link>
    <p>{ui.location}</p>
    <div>
      {visibleServices.slice(0, 3).map((service)=><Link href={localizedPath(locale, service.slug)} key={service.slug}>{service.label}</Link>)}
      <Link href="/palm-jebel-ali-villas-for-sale">Palm Jebel Ali villas for sale</Link>
      <Link href="/palm-jebel-ali-frond-f">Frond F</Link>
      <Link href="/new-launches">Nakheel developer stock</Link>
      <Link href="/dubai-villa-communities">Nakheel villa communities</Link>
      <Link href="/advisors/mark-darsy">Mark Darsy</Link>
      <Link href="/app">Mark Darsy app</Link>
      <Link href="/palm-jebel-ali-resale">Palm Jebel Ali resale</Link>
      <a href={WHATSAPP}>Contact</a>
    </div>
    <Link href="/privacy">Privacy</Link><p className="siteDisclaimer">Mark Darsy (BRN 52456) is an independent RERA-registered broker. This site is not owned, run or endorsed by Nakheel; Nakheel is a trademark of its owner, used only to describe the communities covered. Advertised market opportunities and developer stock. Prices and availability may change. Confirm the property, area basis, payment terms and sale documentation before proceeding. Developer imagery is illustrative; dated source reviews appear with each collection.</p><span>© 2026 Mark Darsy</span>
  </footer>;
}

export function FloatingWhatsapp({ message = "Hello Mark, I would like to discuss Dubai property opportunities.", locale = "en" }: { message?: string; locale?: Locale }) {
  return <a className="floatingCta" href={whatsappHref(message)} aria-label={chromeUi[locale].contact}><span>WhatsApp · Mark Darsy</span></a>;
}
