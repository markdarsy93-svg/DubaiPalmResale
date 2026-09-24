"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";

type NavigationLink = { href: string; label: string };

export default function MobileNavigation({ menuLabel, closeLabel, links }: {
  menuLabel: string;
  closeLabel: string;
  links: NavigationLink[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  function close() { dialog.current?.close(); }

  return <>
    <button className="menuTrigger" ref={trigger} aria-haspopup="dialog" aria-expanded={open} aria-controls={id} onClick={() => {
      dialog.current?.showModal();
      setOpen(true);
    }}>{menuLabel}</button>
    <dialog className="navigationDialog" id={id} ref={dialog} aria-label={menuLabel} onClose={() => {
      setOpen(false);
      trigger.current?.focus({ preventScroll: true });
    }} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className="navigationPanel">
        <header><span>MARK &amp; ALICE</span><button type="button" onClick={close} autoFocus>{closeLabel}</button></header>
        <nav aria-label={menuLabel}>{links.map(link => <Link href={link.href} key={link.href} onClick={close}>{link.label}</Link>)}</nav>
      </div>
    </dialog>
  </>;
}
