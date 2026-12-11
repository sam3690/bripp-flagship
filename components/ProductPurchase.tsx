"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/lib/store";
import { useStorefront } from "@/components/StorefrontProvider";

export default function ProductPurchase({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem } = useStorefront();
  const [size, setSize] = useState(product.sizes[0] ?? "");
  const [color, setColor] = useState(product.colors[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const canAdd = Boolean(size && color && product.active);

  function addToBag() {
    if (!canAdd) return;
    addItem({ productId: product.id, size, color, quantity });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return <div className="purchase-controls">
    <label>SIZE<select value={size} onChange={(event) => setSize(event.target.value)}>{product.sizes.map((item) => <option key={item}>{item}</option>)}</select></label>
    <label>COLOUR<select value={color} onChange={(event) => setColor(event.target.value)}>{product.colors.map((item) => <option key={item}>{item}</option>)}</select></label>
    <label>QUANTITY<div className="quantity-control"><button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity">−</button><span>{quantity}</span><button onClick={() => setQuantity((value) => Math.min(10, value + 1))} aria-label="Increase quantity">+</button></div></label>
    <button className="store-primary-button" disabled={!canAdd} onClick={addToBag}>{added ? "ADDED TO BAG ✓" : "ADD TO BAG ↗"}</button>
    <button className="store-secondary-button" onClick={() => router.push("/cart")}>VIEW BAG</button>
  </div>;
}
