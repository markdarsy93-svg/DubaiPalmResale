"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Arrow } from "./SiteChrome";
import { whatsappHref } from "../service-data";
import { inventory, money } from "../inventory-data";

export default function DeveloperStock({ compact = false }: { compact?: boolean }) {
  const [emirate, setEmirate] = useState("");
  const [type, setType] = useState("");
  const [beds, setBeds] = useState("");
  const [budget, setBudget] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("price-asc");
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => inventory.units.filter(unit => {
    const project = inventory.projects[unit.projectId];
    return (!emirate || project.emirate === emirate) && (!type || unit.type === type)
      && (!beds || (beds === "6+" ? unit.bedrooms >= 6 : unit.bedrooms === Number(beds)))
      && (!budget || unit.price <= Number(budget))
      && (!search.trim() || `${project.name} ${project.developer} ${project.district} ${unit.number}`.toLowerCase().includes(search.trim().toLowerCase()));
  }).sort((a,b) => sort === "price-desc" ? b.price-a.price : sort === "size-desc" ? b.size-a.size : a.price-b.price), [emirate,type,beds,budget,search,sort]);
  const visible = compact ? inventory.featured.map(id => inventory.units.find(u=>u.id===id)!).filter(Boolean) : filtered.slice((page-1)*24,page*24);
  const resetPage = (setter: (v:string)=>void) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {setter(e.target.value);setPage(1);};
  const changePage = (next: number) => {setPage(next);document.getElementById("developer-stock")?.scrollIntoView({block:"start"});};
  return <section className={`stockCollection section ${compact ? "stockCompact" : ""}`} id="developer-stock">
    <header className="sectionHead shell"><div><p className="eyebrow">Direct from the developer</p><h2>Find your next<br/><em>exceptional address.</em></h2></div><p>Individual villas and townhouses in Dubai, Abu Dhabi and Ras Al Khaimah. Explore the details of each home, then let us arrange the next step.</p></header>
    {!compact && <div className="stockFilters shell">
      <label className="stockSearch">Search the collection<input type="search" placeholder="Project, developer, community or unit" value={search} onChange={resetPage(setSearch)}/></label>
      <label>Emirate<select value={emirate} onChange={resetPage(setEmirate)}><option value="">All three emirates</option>{["Dubai","Abu Dhabi","Ras Al Khaimah"].map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Property type<select value={type} onChange={resetPage(setType)}><option value="">Villas & townhouses</option><option>Villa</option><option>Townhouse</option></select></label>
      <label>Bedrooms<select value={beds} onChange={resetPage(setBeds)}><option value="">Any bedrooms</option>{["1","2","3","4","5","6+"].map(x=><option key={x} value={x}>{x} bedrooms</option>)}</select></label>
      <label>Maximum price<select value={budget} onChange={resetPage(setBudget)}><option value="">Any price</option>{[3000000,5000000,10000000,20000000,50000000].map(x=><option value={x} key={x}>{money(x)}</option>)}</select></label>
      <label>Sort by<select value={sort} onChange={resetPage(setSort)}><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="size-desc">Size: largest first</option></select></label>
    </div>}
    <div className="stockToolbar shell"><p role="status">{compact ? `${inventory.units.length.toLocaleString("en-US")} individual homes in the collection` : `${filtered.length.toLocaleString("en-US")} matching homes`}</p>{!compact && <button className="textLink" onClick={()=>{setEmirate("");setType("");setBeds("");setBudget("");setSearch("");setPage(1);}}>Clear filters</button>}<span>Developer stock · Checked 23 September 2026</span></div>
    <div className="stockGrid shell">
      {visible.map(unit=>{const project=inventory.projects[unit.projectId];return <article className="stockCard" key={unit.id}>
        <Link className="stockPhoto" href={`/properties/${unit.id}`} tabIndex={-1} aria-hidden="true"><img src={project.image} alt="" width="720" height="480" loading="lazy"/><span>Developer stock</span></Link>
        <div className="stockBody"><p className="stockLocation">{project.emirate} <span> / {project.district}</span></p><h3><Link href={`/properties/${unit.id}`}>{project.name}</Link></h3><p className="stockReference">{unit.type} · Unit {unit.number}</p><div className="stockSpecs"><span>{unit.bedrooms} bedrooms</span><span>{unit.size.toLocaleString("en-US")} ft²</span></div><p className="stockPrice">{money(unit.price)}</p><Link className="textLink" href={`/properties/${unit.id}`}>Discover this home <Arrow/></Link></div>
      </article>})}
    </div>
    {!visible.length && <div className="stockEmpty shell"><h3>{emirate === "Ras Al Khaimah" ? "Ras Al Khaimah, by enquiry." : "A more personal search."}</h3><p>{emirate === "Ras Al Khaimah" ? "The matching Ras Al Khaimah project currently provides units on request. No individually numbered developer units were published in the source inventory on 23 September 2026." : "No listed units match these filters. Clear a filter to explore the wider collection."}</p>{emirate === "Ras Al Khaimah" && <a className="textLink" href={whatsappHref("Hello Mark & Alice, please confirm current developer-stock villas and townhouses in Ras Al Khaimah.")} target="_blank" rel="noreferrer">Discuss Ras Al Khaimah <Arrow/></a>}</div>}
    {!compact && filtered.length>24 && <nav className="stockPagination shell" aria-label="Property pages"><button disabled={page===1} onClick={()=>changePage(page-1)}>← Previous</button><span>Page {page} of {Math.ceil(filtered.length/24)}</span><button disabled={page*24>=filtered.length} onClick={()=>changePage(page+1)}>Next →</button></nav>}
    <div className="shell stockNote"><p>Availability and prices are a dated snapshot from GenieMap and require confirmation before reservation. Images show the project and may be architectural illustrations.</p>{compact && <Link className="textLink" href="/new-launches">Explore all developer stock <Arrow/></Link>}</div>
  </section>;
}
