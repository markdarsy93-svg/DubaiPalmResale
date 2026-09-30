"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
type Rates = { date: string; aedPerEuro: number };
const ExchangeContext = createContext<Rates | null>(null);
export function ExchangeProvider({children}: {children: ReactNode}) {
  const [rates, setRates] = useState<Rates | null>(null);
  useEffect(() => {
    const abort = new AbortController();
    fetch("/api/exchange-rates", {signal:abort.signal}).then(response=>response.ok?response.json():null).then(data=>{if(data?.date && Number.isFinite(data.aedPerEuro) && data.aedPerEuro > 0)setRates(data);}).catch(()=>{});
    return ()=>abort.abort();
  }, []);
  return <ExchangeContext.Provider value={rates}>{children}</ExchangeContext.Provider>;
}
export default function CurrencyEstimate({aed}: {aed:number}) {
  const rates = useContext(ExchangeContext);
  const millions = (n:number) => (n/1_000_000).toLocaleString("en-US", {maximumFractionDigits:2});
  return <span className="currencyEstimate">Approx. USD {millions(aed/3.6725)}M{rates ? ` · EUR ${millions(aed/rates.aedPerEuro)}M` : ""}<small>USD: AED 3.6725{rates ? ` · EUR: ECB ${rates.date}` : " · EUR rate unavailable"} · Before exchange fees</small></span>;
}
