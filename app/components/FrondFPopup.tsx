"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "../i18n";
import { WHATSAPP } from "../service-data";
import { Arrow } from "./SiteChrome";

const popupCopy: Record<Locale, {
  eyebrow: string;
  title: string;
  copy: string;
  explore: string;
  availability: string;
  close: string;
  reopen: string;
}> = {
  en: {
    eyebrow: "Palm Jebel Ali · Frond F",
    title: "The final frond launch.",
    copy: "A final release of 44 beachfront villas: 22 Beach and 22 Coral residences.",
    explore: "Explore the final release",
    availability: "Request availability",
    close: "Close final launch announcement",
    reopen: "Frond F · Final launch",
  },
  ar: {
    eyebrow: "نخلة جبل علي · السعفة F",
    title: "الإطلاق الأخير للسعف.",
    copy: "إصدار أخير يضم 44 فيلا شاطئية: 22 فيلا Beach و22 فيلا Coral.",
    explore: "اكتشف الإصدار الأخير",
    availability: "اطلب التوفر الحالي",
    close: "إغلاق إعلان الإطلاق الأخير",
    reopen: "السعفة F · الإطلاق الأخير",
  },
  fr: {
    eyebrow: "Palm Jebel Ali · Fronde F",
    title: "Le lancement final des frondes.",
    copy: "Une dernière collection de 44 villas en bord de mer : 22 Beach et 22 Coral.",
    explore: "Découvrir la collection finale",
    availability: "Demander les disponibilités",
    close: "Fermer l'annonce du lancement final",
    reopen: "Fronde F · Lancement final",
  },
  ru: {
    eyebrow: "Palm Jebel Ali · Ветвь F",
    title: "Финальный запуск на ветвях.",
    copy: "Финальная коллекция из 44 вилл у воды: 22 Beach и 22 Coral.",
    explore: "Смотреть финальную коллекцию",
    availability: "Запросить наличие",
    close: "Закрыть объявление",
    reopen: "Ветвь F · Финальный запуск",
  },
  zh: {
    eyebrow: "Palm Jebel Ali · F 号棕榈叶",
    title: "棕榈叶别墅最终发布。",
    copy: "最后一批共 44 套海滨别墅：22 套 Beach 与 22 套 Coral。",
    explore: "查看最终发布",
    availability: "咨询实时房源",
    close: "关闭最终发布公告",
    reopen: "F 号棕榈叶 · 最终发布",
  },
  tr: {
    eyebrow: "Palm Jebel Ali · F Kolu",
    title: "Son kol lansmanı.",
    copy: "Denize sıfır 44 villalık son koleksiyon: 22 Beach ve 22 Coral.",
    explore: "Son koleksiyonu keşfedin",
    availability: "Güncel müsaitliği sorun",
    close: "Son lansman duyurusunu kapat",
    reopen: "F Kolu · Son lansman",
  },
};

const availabilityMessage = "Hello Mark, please send me the current availability and best options for the final Palm Jebel Ali Frond F launch.";

export function FrondFPopup({ locale = "en" }: { locale?: Locale }) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const copy = popupCopy[locale];

  useEffect(() => {
    const dismissed = window.sessionStorage.getItem("frond-f-final-launch-dismissed") === "yes";
    const timer = window.setTimeout(() => {
      setReady(true);
      if (!dismissed) setOpen(true);
    }, 12000);

    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", escape);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", escape);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prior; };
  }, [open]);

  function dismiss() {
    window.sessionStorage.setItem("frond-f-final-launch-dismissed", "yes");
    setOpen(false);
    setReady(true);
  }

  return <>
    {open && <div className="launchPopupBackdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) dismiss();
    }}>
      <section className="launchPopup" role="dialog" aria-modal="true" aria-labelledby="frond-popup-title" dir={locale === "ar" ? "rtl" : "ltr"}>
        <button className="launchPopupClose" type="button" onClick={dismiss} aria-label={copy.close}>×</button>
        <div className="launchPopupImage" aria-hidden="true" />
        <div className="launchPopupCopy">
          <p className="eyebrow">{copy.eyebrow}</p>
          <div className="launchPopupFlag">Final frond release</div>
          <h2 id="frond-popup-title">{copy.title}</h2>
          <p>{copy.copy}</p>
          <div className="launchPopupStats">
            <span><b>44</b> villas</span>
            <span><b>AED 29.34M</b> from</span>
            <span><b>20%</b> down payment</span>
          </div>
          <div className="launchPopupActions">
            <Link className="button launchPrimary" href="/palm-jebel-ali-frond-f" onClick={dismiss}>{copy.explore} <Arrow /></Link>
            <a className="textLink" href={`${WHATSAPP}?text=${encodeURIComponent(availabilityMessage)}`} target="_blank" rel="noreferrer">{copy.availability} <Arrow /></a>
          </div>
          <small>Prices, availability and specifications are subject to confirmation.</small>
        </div>
      </section>
    </div>}
    {ready && !open && <button className="launchRibbon" type="button" onClick={() => setOpen(true)}>{copy.reopen}<Arrow /></button>}
  </>;
}
