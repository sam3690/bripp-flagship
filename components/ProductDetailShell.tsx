"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import CartDrawer from "@/components/CartDrawer";
import { useStorefront } from "@/components/StorefrontProvider";

export default function ProductDetailShell({ children }: { children: React.ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useStorefront();
  const closeCart = useCallback(() => setCartOpen(false), []);
  return <div className="site-shell product-page-shell">
    <header className="topbar">
      <Link className="wordmark" href="/" aria-label="BRIPP home"><img src="/12-10-26-BRIPP brand media/Untitled design (1)/bripp-logo-1x1.svg" alt="BRIPP"/></Link>
      <span className="top-meta">INDEPENDENT LABEL / KARACHI</span>
      <nav className="desktop-nav"><Link href="/#collection">COLLECTION</Link><Link href="/#runway">THE RUNWAY</Link><Link href="/#capsule">GRAPHIC STUDIES</Link></nav>
      <div className="nav-actions"><button className="bag-button" type="button" onClick={() => setCartOpen(true)} aria-label="Open bag"><ShoppingBag size={17}/><sup>{String(count).padStart(2,"0")}</sup></button></div>
    </header>
    {menuOpen && <div className="menu-overlay product-page-menu"><Link href="/#collection" onClick={() => setMenuOpen(false)}>COLLECTION ↗</Link><Link href="/#runway" onClick={() => setMenuOpen(false)}>THE RUNWAY ↗</Link><Link href="/#capsule" onClick={() => setMenuOpen(false)}>GRAPHIC STUDIES ↗</Link></div>}\n    <CartDrawer open={cartOpen} onClose={closeCart}/>
    <main className="product-page-main">{children}</main>
    <footer className="closing product-page-footer"><div className="closing-top"><span>© BRIPP 2026</span><span>BUILT DIFFERENT.</span></div><div className="product-footer-center"><Link href="/" className="product-footer-logo"><img src="/12-10-26-BRIPP brand media/Untitled design (1)/bripp-logo-1x1.svg" alt="BRIPP"/></Link><Link href="/#collection">BACK TO THE COLLECTION ↗</Link></div><footer><span>INDEPENDENT LABEL / KARACHI</span><Link href="/">BACK TO THE EXPERIENCE ↑</Link></footer></footer>
  </div>;
}
