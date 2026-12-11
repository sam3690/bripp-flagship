"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";
import type { Product } from "@/lib/store";
import { useStorefront } from "@/components/StorefrontProvider";

export default function QuickAddButton({ slug, product }: { slug: string; product?: Product }) {
  const { addItem } = useStorefront();
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState(product?.sizes[0] ?? "");
  const [color, setColor] = useState(product?.colors[0] ?? "");
  const [added, setAdded] = useState(false);

  function add() {
    if (!product || !size || !color) return;
    addItem({ productId: product.id, size, color, quantity: 1 });
    setAdded(true);
    window.setTimeout(() => { setAdded(false); setOpen(false); }, 1200);
  }

  return <div className="quick-add-wrap">
    <button className="quick-add-icon" type="button" aria-label={`Quick add ${product?.name ?? "visual study"}`} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
      {open ? <X size={17}/> : <ShoppingBag size={17}/>}
    </button>
    {open && <div className="quick-add-panel" role="dialog" aria-label="Quick add options">
      {product ? <>
        <span>QUICK ADD / {product.name}</span>
        <label>SIZE<select value={size} onChange={(event) => setSize(event.target.value)}>{product.sizes.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
        <label>COLOUR<select value={color} onChange={(event) => setColor(event.target.value)}>{product.colors.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
        <button type="button" className="quick-add-submit" onClick={add}>{added ? "ADDED ✓" : "ADD TO BAG +"}</button>
      </> : <>
        <span>VISUAL STUDY / NOT RELEASED</span>
        <p>Sizes, colours and pricing will appear here once this piece is confirmed for release.</p>
        <Link href={`/products/${slug}`} onClick={() => setOpen(false)}>VIEW STUDY ↗</Link>
      </>}
    </div>}
  </div>;
}
