"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function ProductDetailShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="site-shell product-page-shell">
    <header className="topbar">
      <Link className="wordmark" href="/" aria-label="BRIPP home"><img src="/12-10-26-BRIPP brand media/Untitled design (1)/bripp-logo-1x1.svg" alt="BRIPP"/></Link>
      <span className="top-meta">INDEPENDENT LABEL / KARACHI</span>
      <nav className="desktop-nav"><Link href="/#collection">COLLECTION</Link><Link href="/#runway">THE RUNWAY</Link><Link href="/#capsule">GRAPHIC STUDIES</Link></nav>
      <div className="nav-actions" />
    </header>
    {menuOpen && <div className="menu-overlay product-page-menu"><Link href="/#collection" onClick={() => setMenuOpen(false)}>COLLECTION ↗</Link><Link href="/#runway" onClick={() => setMenuOpen(false)}>THE RUNWAY ↗</Link><Link href="/#capsule" onClick={() => setMenuOpen(false)}>GRAPHIC STUDIES ↗</Link></div>}\n    <main className="product-page-main">{children}</main>
    <footer className="closing product-page-footer"><div className="closing-top"><span>© BRIPP 2026</span><span>BUILT DIFFERENT.</span></div><div className="product-footer-center"><Link href="/" className="product-footer-logo"><img src="/12-10-26-BRIPP brand media/Untitled design (1)/bripp-logo-1x1.svg" alt="BRIPP"/></Link><Link href="/#collection">BACK TO THE COLLECTION ↗</Link></div><footer><span>INDEPENDENT LABEL / KARACHI</span><Link href="/">BACK TO THE EXPERIENCE ↑</Link></footer></footer>
  </div>;
}
