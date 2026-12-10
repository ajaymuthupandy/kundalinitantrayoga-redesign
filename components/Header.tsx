"use client";
import { useEffect, useState } from "react";
import { NAV, Arrow } from "@/lib/nav";


export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const c = () => setOpen(false);
    document.addEventListener("closemenu", c);
    return () => document.removeEventListener("closemenu", c);
  }, []);
  return (
    <>
      <header className="hdr">
        <div className="wrap">
          <a href="#top" className="brand" aria-label="Kundalini Tantra Yoga, back to top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo-sm.png" alt="Kundalini Tantra Yoga logo" width={54} height={56} />
            <span>Kundalini Tantra Yoga<small>Ubud · Bali</small></span>
          </a>
          <nav className="nav" aria-label="Main">
            {NAV.map(([h, l]) => <a key={h} href={h}>{l}</a>)}
          </nav>
          <a href="#classes" className="btn book">Book a Class <Arrow /></a>
          <button className={`burger ${open ? "open" : ""}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <i /><i /><i />
          </button>
        </div>
      </header>
      <nav className={`mnav ${open ? "open" : ""}`} aria-label="Mobile" aria-hidden={!open}>
        {NAV.map(([h, l]) => <a key={h} href={h} tabIndex={open ? 0 : -1}>{l}</a>)}
        <a href="#classes" tabIndex={open ? 0 : -1}>Book a Class</a>
      </nav>
    </>
  );
}
