"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import StoreShell from "@/components/StoreShell";
import { formatPkr, STORE_CONFIG } from "@/lib/store";
import { useStorefront } from "@/components/StorefrontProvider";

export default function CheckoutPage() {
  const { items, getProductForLine } = useStorefront();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Karachi");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const lines = useMemo(() => items.map((line) => ({ line, product: getProductForLine(line) })).filter((item) => item.product), [items, getProductForLine]);
  const subtotal = lines.reduce((sum, item) => sum + item.product!.pricePkr * item.line.quantity, 0);
  const fee = STORE_CONFIG.deliveryFeePkr;
  const valid = Boolean(
    name.trim() &&
    phone.trim().replace(/[^\d+]/g, "").length >= 10 &&
    city.trim() &&
    address.trim() &&
    lines.length > 0 &&
    fee !== null
  );

  function sendToWhatsApp() {
    if (!valid || fee === null) return;
    const reference = "BR-" + Date.now().toString().slice(-8);
    const orderLines = lines.map(({ line, product }) =>
      `• ${product!.name} | Size: ${line.size} | Colour: ${line.color} | Qty: ${line.quantity} | ${formatPkr(product!.pricePkr * line.quantity)}`
    ).join("\n");
    const message = [
      "BRIPP / PREORDER REQUEST",
      `Reference: ${reference}`,
      "",
      orderLines,
      "",
      `Subtotal: ${formatPkr(subtotal)}`,
      `Flat delivery: ${formatPkr(fee)}`,
      `Estimated total: ${formatPkr(subtotal + fee)}`,
      "",
      `Name: ${name.trim()}`,
      `Customer WhatsApp: ${phone.trim()}`,
      `City: ${city.trim()}`,
      `Address: ${address.trim()}`,
      notes.trim() ? `Notes: ${notes.trim()}` : "",
      "",
      "Please confirm preorder availability, dispatch window and payment instructions."
    ].filter(Boolean).join("\n");
    window.location.assign(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`);
  }

  return <StoreShell>
    <section className="store-intro store-intro-compact"><span className="store-eyebrow">FINAL STEP / WHATSAPP CHECKOUT</span><h1>YOUR<br/><i>DETAILS.</i></h1><p>Review your request, then send it to BRIPP on WhatsApp.</p></section>
    {!lines.length ? <div className="store-empty"><h2>NOTHING TO<br/><i>CHECK OUT.</i></h2><Link href="/shop">RETURN TO THE STORE ↗</Link></div> :
      <div className="checkout-layout"><form className="checkout-form" onSubmit={(event) => { event.preventDefault(); sendToWhatsApp(); }}>
        <span>01 / DELIVERY DETAILS</span>
        <label>FULL NAME<input required value={name} onChange={(event) => setName(event.target.value)} autoComplete="name"/></label>
        <label>WHATSAPP NUMBER<input required type="tel" minLength={10} value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+92 3XX XXXXXXX" autoComplete="tel"/></label>
        <label>CITY<input required value={city} onChange={(event) => setCity(event.target.value)}/></label>
        <label>FULL DELIVERY ADDRESS<textarea required value={address} onChange={(event) => setAddress(event.target.value)} rows={3}/></label>
        <label>ORDER NOTES / OPTIONAL<textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={2}/></label>
        <p className="checkout-disclaimer">This creates a preorder request, not a confirmed order. BRIPP will confirm availability, dispatch timing and payment instructions in WhatsApp.</p>
        <button className="store-primary-button" type="submit" disabled={!valid}>SEND PREORDER REQUEST TO WHATSAPP ↗</button>
        {fee === null && <p className="checkout-warning">Checkout is not live yet. BRIPP's flat delivery fee must be configured first.</p>}
      </form><aside className="cart-summary"><span>YOUR REQUEST</span>{lines.map(({line,product}) => <div key={line.productId + line.size + line.color}><span>{product!.name} × {line.quantity}<br/>SIZE {line.size} / {line.color}</span><b>{formatPkr(product!.pricePkr * line.quantity)}</b></div>)}<div><span>SUBTOTAL</span><b>{formatPkr(subtotal)}</b></div><div><span>FLAT DELIVERY</span><b>{fee === null ? "SETUP PENDING" : formatPkr(fee)}</b></div><div className="cart-total"><span>TOTAL</span><b>{fee === null ? "—" : formatPkr(subtotal + fee)}</b></div></aside></div>}
  </StoreShell>;
}
