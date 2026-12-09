import data from "../data/dld-transactions.json";
import { whatsappHref } from "../service-data";

type Community = (typeof data.communities)[number];

const aed = (value: number) => value >= 1_000_000
  ? `AED ${(value / 1_000_000).toFixed(value >= 10_000_000 ? 1 : 2).replace(/\.?0+$/, "")}M`
  : `AED ${Math.round(value / 1000)}K`;
const n = (value: number) => value.toLocaleString("en-US");

export default function DldTransactions({ nakheelOnly = true }: { nakheelOnly?: boolean }) {
  const rows: Community[] = data.communities.filter(item => !nakheelOnly || item.nakheel);
  const total = rows.reduce((sum, item) => sum + item.count, 0);
  return <section className="dldTx section" id="recent-transactions" aria-labelledby="dld-tx-title">
    <header className="sectionHead shell">
      <div><p className="eyebrow">Dubai Land Department data · {data.label}</p><h2 id="dld-tx-title">Recent sales,<br /><em>as registered.</em></h2></div>
      <p>{n(total)} registered sales across the Nakheel communities Mark covers. Median price, range and price per square foot, straight from DLD records, so you can price a villa on evidence.</p>
    </header>
    <div className="dldTxGrid shell">
      {rows.map(item => <article key={item.slug} className="dldTxCard">
        <p className="dldTxType">{item.type}</p>
        <h3>{item.name}</h3>
        <p className="dldTxMedian"><span>Median</span>{aed(item.median)}</p>
        <dl>
          <div><dt>Sales</dt><dd>{item.count}</dd></div>
          <div><dt>Resale / first</dt><dd>{item.resales} / {item.firstSales}</dd></div>
          <div><dt>Range</dt><dd>{aed(item.min)} to {aed(item.max)}</dd></div>
          <div><dt>Median AED/sq ft</dt><dd>{n(item.medianPerSqft)}</dd></div>
          <div><dt>Median area</dt><dd>{n(item.medianSqft)} sq ft</dd></div>
        </dl>
        <a className="textLink" href={whatsappHref(`Hello Mark, please send me the recent DLD sales in ${item.name} and a valuation for my villa.`)}>Value my villa here</a>
      </article>)}
    </div>
    <p className="shell dldTxNote">Source: <a href={data.sourceUrl} target="_blank" rel="noopener noreferrer">Dubai Land Department, Real Estate Transactions</a>. {data.notes.join(" ")}</p>
  </section>;
}
