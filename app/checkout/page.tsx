"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import StoreShell from "@/components/StoreShell";
import { DEMO_MODE, formatPkr, STORE_CONFIG } from "@/lib/store";
import { useStorefront } from "@/components/StorefrontProvider";

export default function CheckoutPage() {
  const { items, getProductForLine } = useStorefront();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Karachi");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [opened, setOpened] = useState(false);
  const lines = useMemo(() => items.map((line) => ({ line, product: getProductForLine(line) })).filter((item) => item.product), [items, getProductForLine]);
  const subtotal = lines.reduce((sum, item) => sum + item.product!.pricePkr * item.line.quantity, 0);
  const fee = STORE_CONFIG.deliveryFeePkr;
  const valid = Boolean(
    name.trim() &&
    phone.trim().replace(/[^\d]/g, "").length >= 10 &&
    city.trim() &&
    address.trim() &&
    lines.length > 0 &&
    (DEMO_MODE || fee !== null)
  );

  function sendToWhatsApp() {
    if (!valid) return;
    const reference = (DEMO_MODE ? "BR-DEMO-" : "BR-") + Date.now().toString().slice(-8);
    const orderLines = lines.map(({ line, product }) =>
      `• ${product!.name} | Size: ${line.size} | Colour: ${line.color} | Qty: ${line.quantity} | ${formatPkr(product!.pricePkr * line.quantity)}`
    ).join("\n");
    const message = [
      DEMO_MODE ? "⚠️ BRIPP DEMO TEST ONLY — NOT A REAL ORDER. DO NOT PROCESS OR FULFIL." : "BRIPP / PREORDER REQUEST",
      `Reference: ${reference}`,
      "",
      orderLines,
      "",
      `Subtotal: ${formatPkr(subtotal)}`,
      `${DEMO_MODE ? "Sample" : "Flat"} delivery: ${fee === null ? "To be confirmed" : formatPkr(fee)}`,
      `Estimated total: ${fee === null ? "To be confirmed" : formatPkr(subtotal + fee)}`,
      "",
      `Name: ${name.trim()}`,
      `Customer WhatsApp: ${phone.trim()}`,
      `City: ${city.trim()}`,
      `Address: ${address.trim()}`,
      notes.trim() ? `Notes: ${notes.trim()}` : "",
      "",
      DEMO_MODE
        ? "This message is generated to test BRIPP's cart and WhatsApp handoff only. No purchase has been made."
        : "Please confirm preorder availability, dispatch window and payment instructions."
    ].filter(Boolean).join("\n");
    setOpened(true);
    window.location.assign(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`);
  }

  return <StoreShell>
    <section className="store-intro store-intro-compact"><span className="store-eyebrow">{DEMO_MODE ? "DEMO MODE / TEST CHECKOUT" : "FINAL STEP / WHATSAPP CHECKOUT"}</span><h1>YOUR<br/><i>DETAILS.</i></h1><p>{DEMO_MODE ? "Use sample products to test the full checkout and WhatsApp handoff. This will not place a real order." : "Review your request, then send it to BRIPP on WhatsApp."}</p></section>
    {!lines.length ? <div className="store-empty"><h2>NOTHING TO<br/><i>CHECK OUT.</i></h2><Link href="/#collection">RETURN TO THE COLLECTION ↗</Link></div> :
      <div className="checkout-layout"><form className="checkout-form" onSubmit={(event) => { event.preventDefault(); sendToWhatsApp(); }}>
        {DEMO_MODE && <div className="checkout-demo-warning">DEMO CHECKOUT · SAMPLE PRICES AND DELIVERY · NO REAL ORDER WILL BE CREATED</div>}
        <span>01 / DELIVERY DETAILS</span>
        <label>FULL NAME<input required value={name} onChange={(event) => setName(event.target.value)} autoComplete="name"/></label>
        <label>WHATSAPP NUMBER<input required type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+92 3XX XXXXXXX" autoComplete="tel"/></label>
        <label>CITY<input required value={city} onChange={(event) => setCity(event.target.value)}/></label>
        <label>FULL DELIVERY ADDRESS<textarea required value={address} onChange={(event) => setAddress(event.target.value)} rows={3}/></label>
        <label>ORDER NOTES / OPTIONAL<textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={2}/></label>
        <p className="checkout-disclaimer">{DEMO_MODE ? "The WhatsApp message will be clearly marked as a demo test request. Do not process it as a customer order." : "This creates a preorder request, not a confirmed order. BRIPP will confirm availability, dispatch timing and payment instructions in WhatsApp."}</p>
        <button className="store-primary-button" type="submit" disabled={!valid}>{DEMO_MODE ? "OPEN DEMO WHATSAPP MESSAGE ↗" : "SEND PREORDER REQUEST TO WHATSAPP ↗"}</button>
        {opened && <p className="checkout-warning">Demo handoff initiated. No order has been saved or confirmed.</p>}
        {!DEMO_MODE && fee === null && <p className="checkout-warning">Checkout is not live yet. BRIPP's flat delivery fee must be configured first.</p>}
      </form><aside className="cart-summary"><span>{DEMO_MODE ? "DEMO REQUEST SUMMARY" : "YOUR REQUEST"}</span>{lines.map(({line,product}) => <div key={line.productId + line.size + line.color}><span>{product!.name} × {line.quantity}<br/>SIZE {line.size} / {line.color}</span><b>{formatPkr(product!.pricePkr * line.quantity)}</b></div>)}<div><span>SUBTOTAL</span><b>{formatPkr(subtotal)}</b></div><div><span>{DEMO_MODE ? "SAMPLE DELIVERY" : "FLAT DELIVERY"}</span><b>{fee === null ? "SETUP PENDING" : formatPkr(fee)}</b></div><div className="cart-total"><span>ESTIMATED TOTAL</span><b>{fee === null ? "—" : formatPkr(subtotal + fee)}</b></div></aside></div>}
  </StoreShell>;
}
