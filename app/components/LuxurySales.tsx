"use client";
import CurrencyEstimate from "./CurrencyEstimate";

import { useState } from "react";
import Link from "next/link";
import { saleCommunities, selectLuxurySales, salePrice, saleWhatsapp, type SaleFilters } from "../luxury-sales";

import DepthImage from "./DepthImage";

export default function LuxurySales({compact=false,initialCommunity=""}:{compact?:boolean;initialCommunity?:string}){
  const initial:SaleFilters={community:initialCommunity,type:"",beds:"",budget:"",status:"",sort:"priority"};
  const [filters,setFilters]=useState(initial);
  const homes=selectLuxurySales(filters);
  const visible=compact?homes.slice(0,6):homes;
  const change=(key:keyof SaleFilters,value:string)=>setFilters(previous=>({...previous,[key]:value}));
  return <section className="signatureSales section" id="luxury-homes" aria-labelledby="signature-title">
    <header className="sectionHead shell"><div><p className="eyebrow">The Dubai selection / AED 15 million &amp; above</p><h2 id="signature-title">Extraordinary homes.<br/><em>Exceptional addresses.</em></h2></div><div className="signatureIntro"><p>Advertised resale opportunities: beachfront villas, golf-side estates and considered coastal homes. Palm Jumeirah and Palm Jebel Ali lead our selection, alongside Dubai’s established luxury communities.</p>{compact&&<Link className="textLink" href="/buy">Explore every residence </Link>}</div></header>
    <div className="signatureTabs shell" role="group" aria-label="Filter luxury homes by community">{["",...saleCommunities].map(c=><button key={c} aria-pressed={filters.community===c} onClick={()=>change("community",c)}>{c||"All addresses"}</button>)}</div>
    <div className="signatureFilters shell">
      <label>Residence<select value={filters.type} onChange={e=>change("type",e.target.value)}><option value="">All home types</option><option>Villa</option><option>Townhouse</option><option>Penthouse</option></select></label>
      <label>Bedrooms<select value={filters.beds} onChange={e=>change("beds",e.target.value)}><option value="">Any bedrooms</option>{[3,4,5,6,7].map(n=><option key={n} value={n}>{n}+ bedrooms</option>)}</select></label>
      <label>Maximum price<select value={filters.budget} onChange={e=>change("budget",e.target.value)}><option value="">No upper limit</option>{[20,30,50,75,100,200].map(n=><option key={n} value={n*1_000_000}>AED {n} million</option>)}</select></label>
      <label>Completion<select value={filters.status} onChange={e=>change("status",e.target.value)}><option value="">All stages</option><option>Ready</option><option>Off-plan</option><option>To confirm</option></select></label>
      <label>Order<select value={filters.sort} onChange={e=>change("sort",e.target.value)}><option value="priority">Our selection</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
    </div>
    <div className="signatureResults shell"><p aria-live="polite">{homes.length} selected {homes.length===1?"residence":"residences"}{compact&&homes.length>visible.length?` · Showing ${visible.length}`:""}</p><button onClick={()=>setFilters({...initial,community:""})}>Reset filters</button></div>
    <div className="signatureGrid shell">{visible.map(home=><article className={`signatureCard ${home.images.length?"hasPhoto":"withoutPhoto"}`} key={home.id} data-sale-price={home.price}>
      {home.images[0]&&<Link className="signaturePhoto" href={`/homes/${home.id}`} tabIndex={-1} aria-hidden="true"><DepthImage src={home.images[0].src}/><span>{home.images[0].caption}</span></Link>}
      <div className="signatureCardBody"><div className="signatureCardTop"><p className="eyebrow">{home.community}</p><span>{home.status} · Unfurnished</span></div><h3><Link href={`/homes/${home.id}`}>{home.title}</Link></h3><p className="signatureAddress">{home.address}</p><p className="signatureSpecs">{home.bedrooms} bedrooms <span>·</span> {home.type} <span>·</span> {home.areaSqft.toLocaleString("en-US")} ft²</p><p className="signatureAreaNote">{home.areaLabel}</p><p className="signatureDescription">{home.description}</p>{!home.images.length&&<p className="signaturePhotoNote">Market opportunity · Photography on request</p>}<div className="signatureCardBottom"><p>{salePrice(home.price)}<CurrencyEstimate aed={home.price}/></p><span className="signatureCtas"><a className="waCta" href={saleWhatsapp(home)} aria-label={`WhatsApp Mark about ${home.title}`}>WhatsApp</a><Link className="textLink" href={`/homes/${home.id}`} aria-label={`Explore ${home.title}`}>Explore </Link></span></div></div>
    </article>)}</div>
    {!homes.length&&<div className="signatureEmpty shell"><h3>A more personal search.</h3><p>No current selection matches these filters. Broaden your search or share your brief for this address.</p><Link className="textLink" href={`/contact?text=${encodeURIComponent(`I am looking for a luxury property in ${filters.community||"Dubai"}, priced at AED 15 million or above.`)}`}>Speak to Mark Darsy </Link></div>}
    <p className="signatureFootnote shell">Advertised asking prices · Unfurnished resale selection · Details checked 24 September 2026. Area types are stated as advertised. Photographs and architectural visualisations are identified individually.</p>
  </section>;
}
