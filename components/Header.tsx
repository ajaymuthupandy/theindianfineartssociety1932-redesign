"use client";
import { useState } from "react";
import { NAV } from "./content";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap">
        <a href="#home" className="brand" aria-label="The Indian Fine Arts Society — home" onClick={() => setOpen(false)}>
          <img src="/m/p-logo-final.webp" alt="The Indian Fine Arts Society logo" width={54} height={54} />
          <span>The Indian Fine Arts Society<small>Estd 1932 · Chennai</small></span>
        </a>
        <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
          {NAV.map((n) => (<a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>{n.label}</a>))}
        </nav>
        <button className={`burger${open ? " open" : ""}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <i /><i /><i />
        </button>
      </div>
    </header>
  );
}
