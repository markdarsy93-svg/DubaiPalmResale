import type { DeveloperMedia } from "../developer-media";

export default function DeveloperMediaGallery({media,poster}: {media: DeveloperMedia;poster:string}) {
  return <section className="propertyDocumentSection developerMediaSection shell" id="developer-media">
    <header><div><p className="eyebrow">The architecture / {media.developer}</p><h2>A home,<br/><em>in every dimension.</em></h2></div><p>Explore the developer’s exterior animation for this home. Final finishes and inclusions require confirmation.</p></header>
    <figure className="developerFilm"><video src={media.video} controls playsInline preload="none" poster={poster} aria-label="Aldar villa exterior animation"/><figcaption>Exterior architectural animation · Aldar</figcaption></figure>
    <p className="developerMediaCredit">Media source: The World of Aldar · Checked {media.checkedAt}. These are developer visualisations, not photographs of a completed home. Stock prices and availability retain the listing’s inventory date.</p>
  </section>;
}
