export async function exchangeRates() {
  try {
    const response = await fetch("https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml", { signal: AbortSignal.timeout(5000) });
    if (!response.ok || !response.body) throw new Error("Unavailable");
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let xml = "", bytes = 0;
    while (true) {
      const {done, value} = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 50000) { await reader.cancel(); throw new Error("Invalid feed"); }
      xml += decoder.decode(value, { stream: true });
    }
    const date = xml.match(/time=['"](\d{4}-\d{2}-\d{2})['"]/)?.[1];
    const usdPerEuro = Number(xml.match(/currency=['"]USD['"]\s+rate=['"]([\d.]+)['"]/)?.[1]);
    if (!date || !Number.isFinite(usdPerEuro) || usdPerEuro < .5 || usdPerEuro > 2 || Date.now() - Date.parse(date) > 7 * 86400000 || Date.parse(date) > Date.now()) throw new Error("Stale feed");
    return Response.json({ date, aedPerUsd: 3.6725, aedPerEuro: usdPerEuro * 3.6725 }, { headers: { "Cache-Control": "public, max-age=3600" } });
  } catch { return Response.json({ error: "Euro reference rate unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } }); }
}
