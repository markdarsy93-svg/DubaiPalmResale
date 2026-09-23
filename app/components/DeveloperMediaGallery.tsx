import type { DeveloperMedia } from "../developer-media";
import { Arrow } from "./SiteChrome";

export default function DeveloperMediaGallery({media}: {media: DeveloperMedia}) {
  return <section className="propertyDocumentSection developerMediaSection shell" id="developer-media">
    <header><div><p className="eyebrow">Inside the residence / {media.developer}</p><h2>A home,<br/><em>in every dimension.</em></h2></div><p>Explore the developer’s exterior animation and panoramic interior visualisations for this home. Furnishings shown are illustrative; final finishes and inclusions require confirmation.</p></header>
    <figure className="developerFilm"><video src={media.video} controls playsInline preload="none" poster={media.images[0].url} aria-label="Aldar villa exterior animation"/><figcaption>Exterior architectural animation · Aldar <a href={media.sourceUrl} target="_blank" rel="noreferrer">View developer source <Arrow/></a></figcaption></figure>
    <div className="developerTourLink"><div><p className="eyebrow">The World of Aldar</p><h3>Step inside. Look around.</h3><p>Explore the rooms, interior schemes and floor levels in Aldar’s interactive 3D experience.</p></div><a className="button dark" href={media.tourUrl} target="_blank" rel="noreferrer">Explore in 3D <Arrow/></a></div>
    <div className="developerPhotoGrid">{media.images.map(photo=><figure key={photo.url}><a href={photo.url} target="_blank" rel="noreferrer" aria-label={`Open ${photo.label.toLowerCase()} panorama at full size`}><img src={photo.url} alt={`${photo.label} — Aldar panoramic architectural visualisation`} width="6000" height="3000" loading="lazy"/></a><figcaption><span>{photo.label}</span><span>Panoramic visualisation / Aldar</span></figcaption></figure>)}</div>
    <p className="developerMediaCredit">Media source: <a href={media.sourceUrl} target="_blank" rel="noreferrer">The World of Aldar ↗</a> · Checked {media.checkedAt}. These are developer visualisations, not photographs of a completed home. Stock prices and availability retain the listing’s inventory date.</p>
  </section>;
}
