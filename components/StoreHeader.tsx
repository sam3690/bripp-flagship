"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useStorefront } from "@/components/StorefrontProvider";

export default function StoreHeader() {
  const { count } = useStorefront();
  return <header className="store-header">
    <Link href="/" className="store-wordmark" aria-label="BRIPP home">BRIPP<span>®</span></Link>
    <nav><Link href="/shop">SHOP</Link><Link href="/#point-of-view">ABOUT BRIPP</Link></nav>
    <Link href="/cart" className="store-bag"><ShoppingBag size={17}/><span>BAG / {String(count).padStart(2,"0")}</span></Link>
  </header>;
}
