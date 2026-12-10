import Link from "next/link";

const tiles = [
  { src: "/communities/stock-palm-villa.webp", label: "Palm Jumeirah", note: "Signature villa" },
  { src: "/communities/stock-pja-beach.webp", label: "Palm Jebel Ali", note: "Beach villa" },
  { src: "/communities/stock-nas-pool.webp", label: "Nad Al Sheba Gardens", note: "Garden villa" },
  { src: "/communities/stock-waterfront.webp", label: "Waterfront", note: "Evening view" },
  { src: "/communities/stock-pja-aerial.webp", label: "Palm Jebel Ali", note: "The new palm" },
  { src: "/communities/stock-pja-pool.webp", label: "Palm Jebel Ali", note: "Private pool" },
  { src: "/communities/stock-living.webp", label: "Palm Jebel Ali", note: "Living space" },
  { src: "/communities/stock-modern-villa.webp", label: "Contemporary", note: "Family villa" },
];

export default function StockBento() {
  return <section className="stockBento section" id="stock">
    <header className="shell ccHead"><p className="eyebrow">On my desk this week</p><h2>Villas worth<br /><em>a closer look.</em></h2></header>
    <div className="sbGrid shell">
      {tiles.slice(0, 4).map(tile => <Link className="sbTile" href="/buy" key={tile.src}><img src={tile.src} alt={`${tile.label} ${tile.note}`} loading="lazy" width="800" height="800" /><span><b>{tile.label}</b>{tile.note}</span></Link>)}
      <Link className="sbBrand" href="/advisors/mark-darsy"><span className="sbMark">MD</span><b>Mark Darsy</b><em>Nakheel Specialist</em><small>BRN 52456 · See all villas →</small></Link>
      {tiles.slice(4).map(tile => <Link className="sbTile" href="/buy" key={tile.src}><img src={tile.src} alt={`${tile.label} ${tile.note}`} loading="lazy" width="800" height="800" /><span><b>{tile.label}</b>{tile.note}</span></Link>)}
    </div>
    <p className="shell ccNote">Images are developer visualisations and example homes. Ask me for live availability and prices.</p>
  </section>;
}
