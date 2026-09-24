"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function AppRuntime() {
  const pathname = usePathname();
  const [standalone, setStandalone] = useState(false);
  useEffect(() => {
    const mode = matchMedia("(display-mode: standalone)");
    const update = () => setStandalone(mode.matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    update(); mode.addEventListener("change", update);
    if ("serviceWorker" in navigator && window.isSecureContext) navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch(() => {});
    return () => mode.removeEventListener("change", update);
  }, []);
  // Full navigations avoid relying on cached RSC responses when returning offline.
  return standalone && pathname !== "/app" ? <a className="appReturn" href="/app">Return to the collection</a> : null;
}
