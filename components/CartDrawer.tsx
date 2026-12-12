"use client";

import Link from "next/link";
import { useEffect } from "react";
import { X, Minus, Plus, Trash2, ArrowUpRight } from "lucide-react";
import { DEMO_MODE, formatPkr, STORE_CONFIG } from "@/lib/store";
import { useStorefront } from "@/components/StorefrontProvider";

export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, count, getProductForLine, updateQuantity, removeItem } = useStorefront();
  const lines = items.map((line) => ({ line, product: getProductForLine(line) })).filter((item) => item.product);
  const subtotal = lines.reduce((sum, item) => sum + item.product!.pricePkr * item.line.quantity, 0);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", onKey); };
  }, [open, onClose]);

  return <>
    <button className={`cart-drawer-backdrop${open ? " is-open" : ""}`} onClick={onClose} aria-label="Close bag" tabIndex={open ? 0 : -1}/>
    <aside className={`cart-drawer${open ? " is-open" : ""}`} aria-hidden={!open} aria-label="Shopping bag">
      <div className="cart-drawer-head"><div><span>BRIPP / YOUR SELECTION</span><h2>THE BAG <i>({String(count).padStart(2,"0")})</i></h2></div><button type="button" onClick={onClose} aria-label="Close bag"><X size={20}/></button></div>
      {DEMO_MODE && <div className="cart-demo-banner">DEMO MODE · SAMPLE PRODUCTS & PRICES · NOT FOR REAL ORDERS</div>}
      {!lines.length ? <div className="cart-drawer-empty"><span>NO ITEMS SAVED</span><h3>NOTHING<br/><i>IN HERE. YET.</i></h3><p>Your selected pieces will appear here when you add them to the bag.</p><button type="button" onClick={onClose}>CONTINUE EXPLORING ↗</button></div> : <>
        <div className="cart-drawer-lines">{lines.map(({ line, product }) => <article className="cart-drawer-line" key={line.productId + line.size + line.color}>
          <img src={product!.images[0]} alt={product!.name}/>
          <div className="cart-drawer-line-copy"><small>{product!.category} / {product!.demo ? "DEMO" : "PREORDER"}</small><h3>{product!.name}</h3><p>SIZE {line.size} · {line.color}</p><b>{formatPkr(product!.pricePkr)}</b><div className="cart-drawer-quantity"><button type="button" onClick={() => updateQuantity(line.productId,line.size,line.color,line.quantity - 1)} aria-label="Decrease quantity"><Minus size={12}/></button><span>{line.quantity}</span><button type="button" onClick={() => updateQuantity(line.productId,line.size,line.color,line.quantity + 1)} aria-label="Increase quantity"><Plus size={12}/></button><button className="cart-drawer-remove" type="button" onClick={() => removeItem(line.productId,line.size,line.color)} aria-label="Remove item"><Trash2 size={13}/></button></div></div>
        </article>)}</div>
        <div className="cart-drawer-summary"><div><span>SUBTOTAL</span><b>{formatPkr(subtotal)}</b></div><div><span>{DEMO_MODE ? "SAMPLE DELIVERY" : "FLAT DELIVERY"}</span><b>{STORE_CONFIG.deliveryFeePkr === null ? "CONFIRM ON WHATSAPP" : formatPkr(STORE_CONFIG.deliveryFeePkr)}</b></div><p>{DEMO_MODE ? "All prices and delivery charges are temporary fixtures for testing only." : "Preorder availability and dispatch details are confirmed by BRIPP before an order is accepted."}</p><Link href="/checkout" className="cart-drawer-checkout" onClick={onClose}>CONTINUE TO CHECKOUT <ArrowUpRight size={15}/></Link></div>
      </>}
    </aside>
  </>;
}
