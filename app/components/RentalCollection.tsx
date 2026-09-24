"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {rentals,annualPrice} from "../rental-data";
import {selectRentals} from "../rental-filter";
import {Arrow} from "./SiteChrome";
export default function RentalCollection(){
  const[type,setType]=useState("");const[community,setCommunity]=useState("");const[budget,setBudget]=useState("");const[sort,setSort]=useState("price-asc");
  const visible=useMemo(()=>selectRentals(rentals,type,community,budget?Number(budget):Infinity,sort),[type,community,budget,sort]);
  const reset=()=>{setType("");setCommunity("");setBudget("");setSort("price-asc");};
  return <section className="rentalCollection shell" id="rental-collection" aria-labelledby="rental-heading">
    <header className="rentalSectionHead"><div><p className="eyebrow">The rental collection</p><h2 id="rental-heading">Space to make<br/><em>your own.</em></h2></div><p>Unfurnished villas, townhouses and penthouses. Distinct addresses, considered spaces, and annual rents from AED 700,000.</p></header>
    <div className="rentalFilters">
      <label>Property type<select value={type} onChange={e=>setType(e.target.value)}><option value="">All home types</option>{["Villa","Townhouse","Penthouse"].map(t=><option key={t}>{t}</option>)}</select></label>
      <label>Community<select value={community} onChange={e=>setCommunity(e.target.value)}><option value="">All communities</option>{[...new Set(rentals.map(r=>r.community))].sort().map(c=><option key={c}>{c}</option>)}</select></label>
      <label>Annual rent<select value={budget} onChange={e=>setBudget(e.target.value)}><option value="">All asking rents</option><option value="800000">Up to AED 800,000</option><option value="1000000">Up to AED 1,000,000</option><option value="1250000">Up to AED 1,250,000</option></select></label>
      <label>Sort by<select value={sort} onChange={e=>setSort(e.target.value)}><option value="price-asc">Rent: low to high</option><option value="price-desc">Rent: high to low</option><option value="size-desc">Listed size: largest first</option></select></label>
    </div>
    <div className="rentalResults"><p role="status">{visible.length} {visible.length===1?"home":"homes"} · Unfurnished · Dubai</p><button onClick={reset}>Reset filters</button></div>
    <div className="rentalList">{visible.map((r,index)=><article key={r.id} className="rentalRow"><span className="rentalIndex" aria-hidden="true">{String(index+1).padStart(2,"0")}</span><div className="rentalIdentity"><p className="eyebrow">{r.community} / {r.type}</p><h3><Link href={`/rent/${r.id}`}>{r.title}</Link></h3><p>{r.bedrooms} bedrooms <span>·</span> {r.areaSqft.toLocaleString("en-US")} ft² <span>·</span> Unfurnished</p><small>{r.areaLabel}</small></div><div className="rentalAsking"><p>{annualPrice(r.annualRent)}</p><span>{r.cheques} {r.cheques===1?"cheque":"cheques"} advertised</span><Link className="textLink" href={`/rent/${r.id}`}>View residence <Arrow/></Link></div></article>)}</div>
    {visible.length===0&&<div className="rentalEmpty"><h3>No homes match these filters.</h3><p>Adjust your selection to explore the collection.</p><button className="button dark" onClick={reset}>Show all rental homes <Arrow/></button></div>}
    <p className="rentalNote">Advertised terms checked 24 September 2026. Availability, rent, area and tenancy terms require confirmation before a viewing or commitment. Annual rent excludes deposits and any applicable fees.</p>
  </section>;
}
