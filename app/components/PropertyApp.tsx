"use client";
import { useEffect, useMemo, useState } from "react";
import { emptyAppFilters, parseShortlist, selectAppProperties, SHORTLIST_KEY, type AppCollection, type AppFilters, type AppProperty } from "../app-model";
import AppInstall from "./AppInstall";

const collectionNames = { buy: "Buy", developer: "Developer stock", rent: "Rent" };
const money = (home: AppProperty) => `AED ${home.price.toLocaleString("en-US")}${home.collection === "rent" ? " / year" : ""}`;
const checkedDate = (value: string) => /^\d{4}-\d{2}-\d{2}/.test(value) ? new Date(`${value.slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Dubai" }) : value;

export default function PropertyApp({ properties }: { properties: AppProperty[] }) {
  const [collection, setCollection] = useState<AppCollection>("buy");
  const [filters, setFilters] = useState<AppFilters>({ ...emptyAppFilters });
  const [view, setView] = useState<"explore" | "saved" | "concierge">("explore");
  const [saved, setSaved] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [offline, setOffline] = useState(false);
  const [limit, setLimit] = useState(12);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try { setSaved(parseShortlist(localStorage.getItem(SHORTLIST_KEY))); } catch { setStorageAvailable(false); }
    setLoaded(true);
    const connectivity = () => setOffline(!navigator.onLine);
    const route = () => setView(location.hash === "#saved" ? "saved" : location.hash === "#concierge" ? "concierge" : "explore");
    const sync = (event: StorageEvent) => { if (event.key === SHORTLIST_KEY || event.key === null) setSaved(parseShortlist(event.newValue)); };
    connectivity(); route();
    window.addEventListener("online", connectivity); window.addEventListener("offline", connectivity);
    window.addEventListener("hashchange", route); window.addEventListener("storage", sync);
    return () => { window.removeEventListener("online", connectivity); window.removeEventListener("offline", connectivity); window.removeEventListener("hashchange", route); window.removeEventListener("storage", sync); };
  }, []);

  const inCollection = properties.filter(home => home.collection === collection);
  const emirates = [...new Set(inCollection.map(home => home.emirate))].sort();
  const communities = [...new Set(inCollection.filter(home => !filters.emirate || home.emirate === filters.emirate).map(home => home.community))].sort();
  const selected = useMemo(() => selectAppProperties(properties, collection, filters), [properties, collection, filters]);
  const shortlist = properties.filter(home => saved.includes(home.id));
  const unavailable = saved.filter(id => !properties.some(home => home.id === id));
  const visible = view === "saved" ? shortlist : selected.slice(0, limit);
  const updateFilter = (key: keyof AppFilters, value: string) => { setFilters(previous => ({ ...previous, [key]: value, ...(key === "emirate" ? { community: "" } : {}) })); setLimit(12); };

  function navigate(next: typeof view) {
    setView(next); setMessage("");
    history.replaceState(null, "", next === "explore" ? "/app" : `/app#${next}`);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function persist(next: string[]) {
    setSaved(next);
    try { localStorage.setItem(SHORTLIST_KEY, JSON.stringify(next)); setStorageAvailable(true); }
    catch { setStorageAvailable(false); }
  }
  function toggle(home: AppProperty) {
    if (saved.includes(home.id)) { persist(saved.filter(id => id !== home.id)); setMessage(`${home.title} removed from your saved homes.`); }
    else if (saved.length >= 200) setMessage("Your shortlist is full. Remove a home before saving another.");
    else { persist([...saved, home.id]); setMessage(`${home.title} saved.`); }
  }
  const shortlistEnquiry = `/contact?text=${encodeURIComponent(`Hello Mark & Alice, I would like a private comparison and viewing information for these homes:\n\n${shortlist.slice(0, 10).map(home => `${home.title} · ${home.community} · ${money(home)} (${collectionNames[home.collection]})\n${home.href}`).join("\n\n")}`)}`;

  return <main className="propertyApp">
    <header className="appHeader appShell"><a className="appBrand" href="/" aria-label="Mark and Alice website"><b>M<span>&amp;</span>A</b><span>MARK &amp; ALICE</span></a><AppInstall /></header>
    {offline && <div className="appConnection appShell" role="status">You’re offline. Showing the last loaded collection. Reconnect for current details and enquiries.</div>}
    <div className="appShell appContent">
      <div className="appHeading"><div><p className="eyebrow">Your private collection</p><h1>{view === "saved" ? "Saved homes." : view === "concierge" ? "At your service." : "Find your address."}</h1></div><p>{view === "explore" ? collection === "rent" ? "Unfurnished residences · From AED 700,000 / year" : collection === "developer" ? "Developer collection · From AED 9 million" : "Luxury Dubai · From AED 15 million" : view === "saved" ? "A considered shortlist, kept on this device." : "A personal conversation with Mark & Alice."}</p></div>

      {view === "explore" && <>
        <div className="appCollections" role="group" aria-label="Property collection">{(Object.keys(collectionNames) as AppCollection[]).map(value => <button key={value} aria-pressed={collection === value} onClick={() => { setCollection(value); setFilters({ ...emptyAppFilters }); setLimit(12); }}>{collectionNames[value]}</button>)}</div>
        <div className="appSearch"><label htmlFor="app-search">Search the collection</label><input id="app-search" type="search" placeholder="Community, property or developer" value={filters.query} onChange={e => updateFilter("query", e.target.value)} /></div>
        <details className="appRefine"><summary>Refine your search <span>{Object.values(filters).filter((v, i) => i > 0 && v && v !== "priority").length || "Filters"}</span></summary><div className="appFilterGrid">
          <label>Emirate<select value={filters.emirate} onChange={e => updateFilter("emirate", e.target.value)}><option value="">All emirates</option>{emirates.map(value => <option key={value}>{value}</option>)}</select></label>
          <label>Community<select value={filters.community} onChange={e => updateFilter("community", e.target.value)}><option value="">All communities</option>{communities.map(value => <option key={value}>{value}</option>)}</select></label>
          <label>Property type<select value={filters.type} onChange={e => updateFilter("type", e.target.value)}><option value="">All home types</option>{["Villa", "Townhouse", "Penthouse"].map(value => <option key={value}>{value}</option>)}</select></label>
          <label>Bedrooms<select value={filters.beds} onChange={e => updateFilter("beds", e.target.value)}><option value="">Any bedrooms</option>{[3, 4, 5, 6, 7].map(value => <option key={value} value={value}>{value}+ bedrooms</option>)}</select></label>
          <label>{collection === "rent" ? "Maximum annual rent" : "Maximum price"}<select value={filters.budget} onChange={e => updateFilter("budget", e.target.value)}><option value="">No upper limit</option>{(collection === "rent" ? [800000, 1000000, 1250000] : [10000000, 15000000, 20000000, 30000000, 50000000, 100000000, 200000000]).map(value => <option key={value} value={value}>AED {value.toLocaleString("en-US")}</option>)}</select></label>
          <label>Order<select value={filters.sort} onChange={e => updateFilter("sort", e.target.value)}><option value="priority">Our selection</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="size">Size: largest first</option></select></label>
        </div></details>
        <div className="appResults"><p aria-live="polite">{selected.length} selected {selected.length === 1 ? "home" : "homes"}</p><button onClick={() => { setFilters({ ...emptyAppFilters }); setLimit(12); }}>Reset filters</button></div>
      </>}

      {view === "saved" && <div className="appSavedIntro"><p>{loaded ? `${shortlist.length} saved ${shortlist.length === 1 ? "home" : "homes"}` : "Loading your shortlist…"}</p>{!!shortlist.length && <a href={shortlistEnquiry}>Discuss {shortlist.length > 10 ? "first 10 " : ""}saved homes</a>}</div>}
      {!storageAvailable && view !== "concierge" && <p className="appStorageNotice" role="status">Device storage is unavailable. Your shortlist is kept for this session only.</p>}
      {view === "saved" && unavailable.length > 0 && <div className="appUnavailable"><p>{unavailable.length} previously saved {unavailable.length === 1 ? "home is" : "homes are"} no longer in the published collection.</p><button onClick={() => persist(saved.filter(id => !unavailable.includes(id)))}>Remove unavailable entries</button></div>}
      <p className="appAnnouncement" role="status" aria-live="polite">{message}</p>

      {view !== "concierge" && <>
        <div className="appPropertyGrid">{visible.map((home, index) => <article className="appProperty" key={home.id}>
          {home.image && <a className="appPropertyImage" href={home.href} tabIndex={-1} aria-hidden="true"><img src={home.image} alt="" loading={index === 0 ? "eager" : "lazy"} width="720" height="460" /><span>{home.imageLabel}</span></a>}
          <div className="appPropertyBody"><div className="appPropertyTop"><p>{home.community}</p><button disabled={!loaded} aria-pressed={saved.includes(home.id)} aria-label={`${saved.includes(home.id) ? "Remove" : "Save"} ${home.title}`} onClick={() => toggle(home)}>{saved.includes(home.id) ? "Saved" : "Save"}</button></div>
            <h2><a href={home.href}>{home.title}</a></h2><p className="appPropertyPlace">{home.emirate} · {view === "saved" ? `${collectionNames[home.collection]} · ` : ""}{home.status}</p>
            <p className="appPropertySpecs">{home.bedrooms === null ? home.type : `${home.bedrooms} bedrooms · ${home.type}`} · {home.size.toLocaleString("en-US", { maximumFractionDigits: 0 })} ft²</p><p className="appAreaLabel">{home.areaLabel}</p>
            {!home.image && <p className="appPhotoNote">Photography available on enquiry</p>}
            {home.collection === "developer" && <dl className="appDeveloperFacts"><div><dt>Payment plan</dt><dd>{home.payment}</dd></div><div><dt>Floor plan</dt><dd>{home.floorPlan ? "Available in details" : "On request"}</dd></div></dl>}
            <div className="appPropertyBottom"><p>{money(home)}</p><a href={home.href}>Details</a></div>
            <small>Checked {checkedDate(home.checkedAt)} · Availability to confirm</small>
          </div>
        </article>)}</div>
        {!visible.length && (view !== "saved" || loaded) && <div className="appEmpty"><h2>{view === "saved" ? "Keep the homes you love." : "A more personal search."}</h2><p>{view === "saved" ? "Tap Save on any property to bring your favourites together here." : "No homes match these filters. Adjust your search or speak with us about your requirements."}</p><button className="appPrimary" onClick={() => { setFilters({ ...emptyAppFilters }); setLimit(12); navigate("explore"); }}>{view === "saved" ? "Explore the collection" : "Show the collection"}</button></div>}
        {view === "explore" && selected.length > limit && <button className="appLoadMore" onClick={() => setLimit(value => value + 12)}>Show more homes · {selected.length - limit} remaining</button>}
        <p className="appFootnote">{view === "saved" ? "Saved homes stay in this browser on this device. They do not sync between devices. Clearing browser data removes your shortlist." : collection === "rent" ? "Annual asking rents exclude deposits and fees. All rental homes are listed as unfurnished." : "Selected sale prices are at least AED 1 million apart. Further options are available by private enquiry."} Prices, availability and terms require confirmation.</p>
      </>}

      {view === "concierge" && <section className="appConcierge"><p className="eyebrow">Private property advisory</p><h2>Let’s find<br/><em>your next address.</em></h2><p>Tell us about your preferred community, budget and timing. We will help you compare the details and discuss viewing arrangements.</p><a className="appPrimary" href={shortlist.length ? shortlistEnquiry : "/contact"}>{shortlist.length ? "Discuss your saved homes" : "Prepare your property brief"}</a><a className="appPhone" href="tel:+971585414999">+971 58 541 4999</a><p className="appFootnote">Review and send your request through our contact form, or speak directly on WhatsApp.</p><hr/><p className="appFootnote">Browse the collection from your home screen. Your saved homes stay on this device.</p></section>}
      <footer className="appFooter"><a href="/">Visit the website</a><span>Mark &amp; Alice · Dubai</span></footer>
    </div>
    <nav className="appTabBar" aria-label="App navigation"><button aria-current={view === "explore" ? "page" : undefined} onClick={() => navigate("explore")}>Explore</button><button aria-current={view === "saved" ? "page" : undefined} onClick={() => navigate("saved")}>Saved{loaded && saved.length > 0 ? ` (${saved.length})` : ""}</button><button aria-current={view === "concierge" ? "page" : undefined} onClick={() => navigate("concierge")}>Concierge</button></nav>
  </main>;
}
