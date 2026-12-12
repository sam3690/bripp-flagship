"use client";

import { useState } from "react";
import { ShoppingBag, X } from "lucide-react";
import type { Product } from "@/lib/store";
import { useStorefront } from "@/components/StorefrontProvider";

export default function QuickAddButton({ product }: { product?: Product }) {
  const { addItem, openCart } = useStorefront();
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState(product?.sizes[0] ?? "");
  const [color, setColor] = useState(product?.colors[0] ?? "");

  function add() {
    if (!product || !size || !color) return;
    addItem({ productId: product.id, size, color, quantity: 1 });
    setOpen(false);
    openCart();
  }

  return <div className="quick-add-wrap">
    <button className="quick-add-icon" type="button" aria-label={product ? `Quick add ${product.name}` : "Product not available"} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
      {open ? <X size={17}/> : <ShoppingBag size={17}/>}
    </button>
    {open && <div className="quick-add-panel" role="dialog" aria-label="Quick add options">
      {product ? <>
        <span>{product.demo ? "DEMO QUICK ADD" : "QUICK ADD"} / {product.name}</span>
        <label>SIZE<select value={size} onChange={(event) => setSize(event.target.value)}>{product.sizes.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
        <label>COLOUR<select value={color} onChange={(event) => setColor(event.target.value)}>{product.colors.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
        <button type="button" className="quick-add-submit" onClick={add}>ADD TO BAG +</button>
      </> : <><span>NOT AVAILABLE TO ORDER</span><p>This piece is not currently configured as a product.</p></>}
    </div>}
  </div>;
}
