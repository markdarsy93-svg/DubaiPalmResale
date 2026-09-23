"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { palmFilm } from "./CinematicHero";
import { Arrow } from "./SiteChrome";
import { developerMedia } from "../developer-media";
import { modonEast } from "../modon-media";

const films: {title:string;place:string;image:string;source:string;caption:string;video?:string;embed?:string;listing?:string;listingLabel?:string}[] = [
  { title: "An island, imagined.", place: "Palm Jebel Ali", image: "/frond-f-hero.jpg", source: "https://www.nakheel.com/en/developments/nakheel-collections/palmjebelali", caption: "The island vision / Nakheel", video:palmFilm },
  { title: "At the water’s edge.", place: "The Beach Collection", image: "/frond-f-beach.jpg", source: "https://www.youtube.com/watch?v=1tVgkIZPjrg", caption: "The Beach Collection / Nakheel", embed:"https://www.youtube-nocookie.com/embed/1tVgkIZPjrg?autoplay=1&rel=0" },
  ...["1777-athlon-zeston-v-11-01","1777-athlon-zeston-v-51-01"].map((id,index)=>({title:index===0?"Room to live.":"Space, reimagined.",place:`Athlon / ${index===0?"Five":"Six"}-bedroom villa`,image:developerMedia[id].images[index===0?0:1].url,source:developerMedia[id].sourceUrl,caption:"Villa exterior animation / Aldar",video:developerMedia[id].video,listing:`/properties/${id}`})),
  {title:"Above the ordinary.",place:"Nawayef East / Modon",image:modonEast.images[0].url,source:modonEast.source,caption:"Nawayef East project film / Modon",video:modonEast.video,listing:"/modon-nawayef-east",listingLabel:"View project, gallery & 3D tour"},
];

export default function PropertyCinema() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const film = active === null ? null : films[active];
  function open(index: number) { setActive(index); dialog.current?.showModal(); }
  function close() { dialog.current?.close(); setActive(null); }
  return <section className="propertyCinema section" id="property-films" aria-labelledby="cinema-heading">
    <header className="sectionHead shell"><div><p className="eyebrow">Architecture in motion</p><h2 id="cinema-heading">A different<br /><em>perspective.</em></h2></div><p>From Palm Jebel Ali and Athlon to Hudayriyat Island. Discover official films from Nakheel, Aldar and Modon, then explore the architecture in more detail.</p></header>
    <div className="cinemaGrid shell">{films.map((film, index) => <article key={film.title}><button className="cinemaPoster" onClick={() => open(index)} aria-label={`Watch ${film.place} film`}><img src={film.image} alt={`${film.place} — developer visualisation`} width="1000" height="700" loading="lazy" /><span className="filmPlay" aria-hidden="true">▷</span><span className="filmCaption">{film.caption}</span></button><div className="cinemaInfo"><div><p className="eyebrow">{film.place}</p><h3>{film.title}</h3></div><button className="textLink" onClick={() => open(index)}>Play film <Arrow /></button></div>{film.listing&&<Link className="cinemaListing textLink" href={film.listing}>{film.listingLabel || "View villa, photos & 3D tour"} <Arrow/></Link>}</article>)}</div>
    <div className="cinemaNote shell"><p>Developer visualisations show the project vision. Designs and specifications are subject to the developer’s final confirmation.</p><Link className="textLink" href="/palm-jebel-ali-villas-for-sale">Explore Palm Jebel Ali <Arrow /></Link></div>
    <dialog className="filmDialog" ref={dialog} onCancel={() => setActive(null)} onClose={() => setActive(null)} onClick={event => { if (event.target === event.currentTarget) close(); }} aria-label={active === null ? "Property film" : films[active].place + " film"}>
      <div className="filmDialogHeader"><p>{active !== null ? films[active].caption : "Property film"}</p><button onClick={close} aria-label="Close film">Close ×</button></div>
      {film?.video && <video key={film.video} src={film.video} poster={film.image} controls autoPlay playsInline preload="metadata" />}
      {film?.embed && <iframe key={film.embed} title={film.place+" — developer film"} src={film.embed} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />}
      {active !== null && <a className="filmSource" href={films[active].source} target="_blank" rel="noreferrer">Watch on the developer’s source <Arrow /></a>}
    </dialog>
  </section>;
}
