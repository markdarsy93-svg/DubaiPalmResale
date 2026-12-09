"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import PropertyCard from "./PropertyCard";
import { whatsappHref } from "../service-data";
import { inventory, collectionUnits, luxuryFeatured, luxuryFeaturedIds, money, emirates, checkedDate } from "../inventory-data";
import { curateListings, propertyTypes } from "../listing-curation";
import { selectLuxurySales } from "../luxury-sales";

export default function DeveloperStock({ compact = false, initialEmirate = "", initialType = "" }: { compact?: boolean; initialEmirate?: string; initialType?: string }) {
  const [emirate, setEmirate] = useState(compact ? "Dubai" : initialEmirate);
  const [developer, setDeveloper] = useState("");
  const [type, setType] = useState(compact ? "Villa" : initialType);
  const [beds, setBeds] = useState("");
  const [budget, setBudget] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("price-asc");
  const [page, setPage] = useState(1);
  const developers = useMemo(() => Array.from(new Set(collectionUnits.filter(unit => !emirate || inventory.projects[unit.projectId].emirate === emirate).map(unit => inventory.projects[unit.projectId].developer))).sort(), [emirate]);
  const matching = useMemo(() => collectionUnits.filter(unit => {
    const project = inventory.projects[unit.projectId];
    return (!emirate || project.emirate === emirate) && (!developer || project.developer === developer) && (!type || unit.type === type)
      && (!beds || (beds === "6+" ? unit.bedrooms !== null && unit.bedrooms >= 6 : unit.bedrooms === Number(beds)))
      && (!budget || unit.price <= Number(budget))
      && (!search.trim() || `${project.name} ${project.developer} ${project.district}`.toLowerCase().includes(search.trim().toLowerCase()));
  }), [emirate, developer, type, beds, budget, search]);
  const filtered = useMemo(() => {
    const reserved = compact ? [...luxuryFeatured,...selectLuxurySales({community:"",type:"",beds:"",budget:"",status:"",sort:"priority"}).slice(0,6)] : [];
    return curateListings(matching, luxuryFeaturedIds, reserved).sort((a, b) => sort === "price-desc" ? b.price - a.price : sort === "size-desc" ? b.size - a.size : a.price - b.price);
  }, [matching, sort, compact]);
  const visible = compact ? filtered.slice(0, 4) : filtered.slice((page - 1) * 24, page * 24);
  const resetPage = (setter: (value: string) => void) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => { setter(event.target.value); setPage(1); };
  const chooseEmirate = (value: string) => { setEmirate(value); setDeveloper(""); setPage(1); };
  const changePage = (next: number) => { setPage(next); document.getElementById("developer-stock")?.scrollIntoView({ block: "start" }); };
  const collectionHref = `/new-launches?emirate=${encodeURIComponent(emirate)}&type=${encodeURIComponent(type)}#developer-stock`;

  return <section className={`stockCollection section ${compact ? "stockCompact" : ""}`} id="developer-stock">
    <header className="sectionHead shell"><div><p className="eyebrow">{compact ? "Explore the Emirates / 02" : "Direct from the developer"}</p><h2>{compact ? <>Find your place.<br /><em>Choose your Emirate.</em></> : <>A more considered<br /><em>property collection.</em></>}</h2></div><p>Nakheel villas and townhouses, from Palm Jebel Ali to Jebel Ali Village. Compare the details and make your next move with Mark.</p></header>
    {compact ? <div className="homeStockControls shell">
      <div className="emirateTabs" role="group" aria-label="Choose an Emirate">{emirates.map(value => <button key={value} aria-pressed={emirate === value} onClick={() => chooseEmirate(value)}>{value}</button>)}</div>
      <div className="propertyTypeTabs" role="group" aria-label="Choose a property type">{propertyTypes.map(value => <button key={value} aria-pressed={type === value} onClick={() => { setType(value); setPage(1); }}>{value === "Villa" ? "Villas" : value === "Townhouse" ? "Townhouses" : "Penthouses"}</button>)}</div>
    </div> : collectionUnits.length > 0 && <div className="stockFilters shell">
      <label className="stockSearch">Search the collection<input type="search" placeholder="Project, developer or community" value={search} onChange={resetPage(setSearch)} /></label>
      <label>Emirate<select value={emirate} onChange={event => chooseEmirate(event.target.value)}><option value="">All emirates</option>{emirates.map(value => <option key={value}>{value}</option>)}</select></label>
      <label>Developer<select value={developer} onChange={resetPage(setDeveloper)}><option value="">All listed developers</option>{developers.map(value => <option key={value}>{value}</option>)}</select></label>
      <label>Property type<select value={type} onChange={resetPage(setType)}><option value="">All collection types</option>{propertyTypes.map(value => <option key={value}>{value}</option>)}</select></label>
      <label>Bedrooms<select value={beds} onChange={resetPage(setBeds)}><option value="">Any bedrooms</option>{["1", "2", "3", "4", "5", "6+"].map(value => <option key={value} value={value}>{value} bedrooms</option>)}</select></label>
      <label>Maximum price<select value={budget} onChange={resetPage(setBudget)}><option value="">From AED 9 million</option>{[10000000, 15000000, 20000000, 30000000, 50000000, 100000000, 200000000].map(value => <option value={value} key={value}>{money(value)}</option>)}</select></label>
      <label>Sort by<select value={sort} onChange={resetPage(setSort)}><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="size-desc">Size: largest first</option></select></label>
    </div>}
    {collectionUnits.length > 0 && <div className="stockToolbar shell"><p role="status">{compact ? `${visible.length} selected ${type.toLowerCase()}${visible.length === 1 ? "" : "s"} in ${emirate}` : `${filtered.length.toLocaleString("en-US")} selected properties`}</p>{!compact && <button className="textLink" onClick={() => { setEmirate(""); setDeveloper(""); setType(""); setBeds(""); setBudget(""); setSearch(""); setPage(1); }}>Clear filters</button>}<span>Developer stock · Checked {checkedDate}</span></div>}
    <div className="stockGrid shell">{visible.map(unit => <PropertyCard key={unit.id} unit={unit} />)}</div>
    {!visible.length && <div className="stockEmpty shell"><p className="eyebrow">Your brief. Our next search.</p><h3>Nakheel releases, by private enquiry.</h3><p>Nakheel releases move quickly, so current developer stock is shared directly rather than listed here. Tell Mark the community, size and budget you have in mind for the latest availability.</p><a className="textLink" href={whatsappHref(`Hello Mark, please send me current Nakheel developer-stock ${type ? `${type.toLowerCase()} options` : "villas and townhouses"}.`)}>Request a private selection </a></div>}
    {!compact && filtered.length > 24 && <nav className="stockPagination shell" aria-label="Property pages"><button disabled={page === 1} onClick={() => changePage(page - 1)}>Previous</button><span>Page {page} of {Math.ceil(filtered.length / 24)}</span><button disabled={page * 24 >= filtered.length} onClick={() => changePage(page + 1)}>Next</button></nav>}
    <div className="shell stockNote"><p>Nakheel communities only. More options are available by enquiry. Availability and prices require confirmation; images show the project and may be architectural illustrations.</p>{compact && visible.length > 0 && <Link className="textLink" href={collectionHref}>Explore {emirate} </Link>}</div>
  </section>;
}
