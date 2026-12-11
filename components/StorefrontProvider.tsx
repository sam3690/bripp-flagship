"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/store";
import { PRODUCTS } from "@/lib/store";

export type CartLine = {
  productId: string;
  size: string;
  color: string;
  quantity: number;
};

type StoreContextValue = {
  items: CartLine[];
  count: number;
  addItem: (line: CartLine) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  clearCart: () => void;
  getProductForLine: (line: CartLine) => Product | undefined;
};

const StoreContext = createContext<StoreContextValue | null>(null);
const STORAGE_KEY = "bripp-cart-v1";
const MAX_LINE_QUANTITY = 10;

export function StorefrontProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CartLine[];
        if (Array.isArray(parsed)) setItems(parsed.filter((line) =>
          typeof line.productId === "string" &&
          typeof line.size === "string" &&
          typeof line.color === "string" &&
          Number.isInteger(line.quantity) &&
          line.quantity > 0
        ).map((line) => ({ ...line, quantity: Math.min(MAX_LINE_QUANTITY, line.quantity) })));
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const value = useMemo<StoreContextValue>(() => ({
    items,
    count: items.reduce((sum, line) => sum + line.quantity, 0),
    addItem: (line) => setItems((current) => {
      const quantity = Math.max(1, Math.min(MAX_LINE_QUANTITY, Math.floor(line.quantity)));
      const index = current.findIndex((item) =>
        item.productId === line.productId && item.size === line.size && item.color === line.color
      );
      if (index < 0) return [...current, { ...line, quantity }];
      return current.map((item, i) => i === index
        ? { ...item, quantity: Math.min(MAX_LINE_QUANTITY, item.quantity + quantity) }
        : item
      );
    }),
    updateQuantity: (productId, size, color, quantity) => setItems((current) =>
      quantity < 1
        ? current.filter((line) => !(line.productId === productId && line.size === size && line.color === color))
        : current.map((line) => line.productId === productId && line.size === size && line.color === color
          ? { ...line, quantity: Math.min(MAX_LINE_QUANTITY, Math.floor(quantity)) }
          : line
        )
    ),
    removeItem: (productId, size, color) => setItems((current) =>
      current.filter((line) => !(line.productId === productId && line.size === size && line.color === color))
    ),
    clearCart: () => setItems([]),
    getProductForLine: (line) => PRODUCTS.find((product) => product.id === line.productId && product.active),
  }), [items]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStorefront() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStorefront must be used inside StorefrontProvider");
  return context;
}
