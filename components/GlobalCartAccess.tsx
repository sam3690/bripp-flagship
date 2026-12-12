"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import CartDrawer from "@/components/CartDrawer";
import { useStorefront } from "@/components/StorefrontProvider";

export default function GlobalCartAccess() {
  const pathname = usePathname();
  const isCheckout = pathname === "/checkout";
  const isComingSoon = pathname === "/coming-soon";
  const { count, cartOpen, openCart, closeCart } = useStorefront();

  useEffect(() => {
    if (isCheckout || isComingSoon) closeCart();
  }, [isCheckout, isComingSoon, closeCart]);

  if (isCheckout || isComingSoon) return null;

  return <>
    <button
      type="button"
      className="global-cart-trigger"
      onClick={openCart}
      aria-label={`Open shopping bag, ${count} items`}
      aria-haspopup="dialog"
      aria-expanded={cartOpen}
    >
      <ShoppingBag size={19} strokeWidth={1.7}/>
      <span className="global-cart-count" aria-hidden="true">{count}</span>
    </button>
    <CartDrawer open={cartOpen} onClose={closeCart}/>
  </>;
}
