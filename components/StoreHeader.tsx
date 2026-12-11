"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useStorefront } from "@/components/StorefrontProvider";
import CartDrawer from "@/components/CartDrawer";

export default function StoreHeader() {
  const { count } = useStorefront();
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeCart = useCallback(() => setCartOpen(false), []);
  return <>
    <header className="topbar checkout-topbar">
      <Link href="/" className="wordmark checkout-wordmark" aria-label="BRIPP home"><img src="/12-10-26-BRIPP brand media/Untitled design (1)/bripp-logo-1x1.svg" alt="BRIPP"/></Link>
      <span className="top-meta">INDEPENDENT LABEL / KARACHI</span>
      <nav className="desktop-nav"><Link href="/#collection">COLLECTION</Link><Link href="/#point-of-view">ABOUT BRIPP</Link></nav>
      <div className="nav-actions"><button className="bag-button" type="button" onClick={() => setCartOpen(true)} aria-label="Open bag"><ShoppingBag size={17}/><sup>{String(count).padStart(2,"0")}</sup></button><button className="menu-button" type="button" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button></div>
    </header>
    {menuOpen && <div className="menu-overlay checkout-menu"><Link href="/#collection" onClick={() => setMenuOpen(false)}>COLLECTION ↗</Link><Link href="/#point-of-view" onClick={() => setMenuOpen(false)}>ABOUT BRIPP ↗</Link></div>}
    <CartDrawer open={cartOpen} onClose={closeCart}/>
  </>;
}
