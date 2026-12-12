"use client";

import { useState } from "react";
import { useStorefront } from "@/components/StorefrontProvider";
import type { Product } from "@/lib/store";

export default function ProductPurchase({ product }: { product: Product }) {
  const { addItem, openCart } = useStorefront();
  const [size, setSize] = useState(product.sizes[0] ?? "");
  const [color, setColor] = useState(product.colors[0] ?? "");
  const [quantity, setQuantity] = useState(1);

  function addToBag() {
    if (!size || !color || !product.active) return;
    addItem({ productId: product.id, size, color, quantity });
    openCart();
  }

  return <div className="purchase-controls">
    <label>SIZE<select value={size} onChange={(event) => setSize(event.target.value)}>{product.sizes.map((item) => <option key={item}>{item}</option>)}</select></label>
    <label>COLOUR<select value={color} onChange={(event) => setColor(event.target.value)}>{product.colors.map((item) => <option key={item}>{item}</option>)}</select></label>
    <label>QUANTITY<div className="quantity-control"><button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity">−</button><span>{quantity}</span><button type="button" onClick={() => setQuantity((value) => Math.min(10, value + 1))} aria-label="Increase quantity">+</button></div></label>
    <button className="store-primary-button" disabled={!product.active || !size || !color} onClick={addToBag}>ADD TO BAG ↗</button>
    <button className="store-secondary-button" type="button" onClick={openCart}>VIEW BAG</button>
    {product.demo && <p className="demo-disclaimer">DEMO PRODUCT · NOT AVAILABLE FOR REAL PURCHASE</p>}
  </div>;
}
