"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function StoreHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <header className="topbar checkout-topbar">
      <Link href="/" className="wordmark checkout-wordmark" aria-label="BRIPP home"><img src="/12-10-26-BRIPP brand media/Untitled design (1)/bripp-logo-1x1.svg" alt="BRIPP"/></Link>
      <span className="top-meta">INDEPENDENT LABEL / KARACHI</span>
      <nav className="desktop-nav"><Link href="/#collection">COLLECTION</Link><Link href="/#point-of-view">ABOUT BRIPP</Link></nav>
      <div className="nav-actions"><button className="menu-button" type="button" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button></div>
    </header>
    {menuOpen && <div className="menu-overlay checkout-menu"><Link href="/#collection" onClick={() => setMenuOpen(false)}>COLLECTION ↗</Link><Link href="/#point-of-view" onClick={() => setMenuOpen(false)}>ABOUT BRIPP ↗</Link></div>}
  </>;
}
