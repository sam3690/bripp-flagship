"use client";

import Link from "next/link";
import StoreShell from "@/components/StoreShell";
import { formatPkr, STORE_CONFIG } from "@/lib/store";
import { useStorefront } from "@/components/StorefrontProvider";

export default function CartPage() {
  const { items, getProductForLine, updateQuantity, removeItem } = useStorefront();
  const lines = items.map((line) => ({ line, product: getProductForLine(line) })).filter((item) => item.product);
  const subtotal = lines.reduce((sum, item) => sum + (item.product!.pricePkr * item.line.quantity), 0);
  return <StoreShell>
    <section className="store-intro store-intro-compact"><span className="store-eyebrow">YOUR SELECTION / {String(lines.reduce((n, item) => n + item.line.quantity, 0)).padStart(2,"0")}</span><h1>THE<br/><i>BAG.</i></h1></section>
    {!lines.length ? <div className="store-empty"><span>NO ITEMS SAVED</span><h2>YOUR BAG IS<br/><i>EMPTY.</i></h2><p>When a BRIPP release goes live, your selected pieces will be waiting here.</p><Link href="/shop">EXPLORE THE STORE ↗</Link></div> :
      <div className="cart-layout"><div className="cart-lines">{lines.map(({ line, product }) => <article className="cart-line" key={line.productId + line.size + line.color}>
        <img src={product!.images[0]} alt={product!.name}/>
        <div className="cart-line-info"><small>{product!.category} / PREORDER</small><h2>{product!.name}</h2><p>SIZE: {line.size} · COLOUR: {line.color}</p><b>{formatPkr(product!.pricePkr)}</b><div className="cart-line-actions"><button onClick={() => updateQuantity(line.productId,line.size,line.color,line.quantity - 1)}>−</button><span>{line.quantity}</span><button onClick={() => updateQuantity(line.productId,line.size,line.color,line.quantity + 1)}>+</button><button className="remove-line" onClick={() => removeItem(line.productId,line.size,line.color)}>REMOVE</button></div></div>
      </article>)}</div><aside className="cart-summary"><span>ORDER SUMMARY</span><div><span>SUBTOTAL</span><b>{formatPkr(subtotal)}</b></div><div><span>FLAT DELIVERY</span><b>{STORE_CONFIG.deliveryFeePkr === null ? "SETUP PENDING" : formatPkr(STORE_CONFIG.deliveryFeePkr)}</b></div><div className="cart-total"><span>ESTIMATED TOTAL</span><b>{STORE_CONFIG.deliveryFeePkr === null ? "—" : formatPkr(subtotal + STORE_CONFIG.deliveryFeePkr)}</b></div><p>Preorder availability and dispatch details are confirmed by BRIPP before an order is accepted.</p><Link className="store-primary-button" href="/checkout">CONTINUE TO CHECKOUT ↗</Link></aside></div>}
  </StoreShell>;
}
