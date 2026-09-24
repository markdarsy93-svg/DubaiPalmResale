"use client";
import { useEffect, useRef, useState } from "react";

type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

export default function AppInstall() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const [installed, setInstalled] = useState(false);
  const [ios, setIos] = useState(false);
  const [pending, setPending] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)");
    const update = () => setInstalled(standalone.matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    update();
    setIos(/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));
    const available = (event: Event) => { event.preventDefault(); setPrompt(event as InstallPrompt); };
    const complete = () => { setInstalled(true); setPrompt(null); dialog.current?.close(); };
    window.addEventListener("beforeinstallprompt", available);
    window.addEventListener("appinstalled", complete);
    standalone.addEventListener("change", update);
    return () => { window.removeEventListener("beforeinstallprompt", available); window.removeEventListener("appinstalled", complete); standalone.removeEventListener("change", update); };
  }, []);

  async function install() {
    if (!prompt) { dialog.current?.showModal(); return; }
    setPending(true);
    try { await prompt.prompt(); await prompt.userChoice; }
    catch { dialog.current?.showModal(); }
    finally { setPrompt(null); setPending(false); }
  }

  return <>
    {installed ? <span className="appInstalled">On your device</span> : <button className="appInstallButton" onClick={install} disabled={pending}>{pending ? "Opening…" : "Add to home screen"}</button>}
    <dialog className="appInstallDialog" ref={dialog} aria-labelledby="install-title" onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div><header><p className="eyebrow">Mark &amp; Alice</p><button onClick={() => dialog.current?.close()}>Close</button></header>
        <img src="/app-icons/icon-192.png" alt="" width="72" height="72" />
        <h2 id="install-title">Your collection.<br/><em>One touch away.</em></h2>
        {ios ? <ol><li>Open this page in Safari.</li><li>Open the Share menu and choose <strong>Add to Home Screen</strong>.</li><li>Enable <strong>Open as Web App</strong> if shown, then tap <strong>Add</strong>.</li></ol> : <ol><li>Open this page in Chrome, Edge or Safari.</li><li>In the browser menu, choose <strong>Install app</strong>, <strong>Add to Home Screen</strong> or <strong>Add to Dock</strong>, where available.</li><li>Confirm to keep Mark &amp; Alice on your device.</li></ol>}
        <p>Installation options depend on your browser. You can also continue using the collection here.</p>
      </div>
    </dialog>
  </>;
}
