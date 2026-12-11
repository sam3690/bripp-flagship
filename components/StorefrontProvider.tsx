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
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (line: CartLine) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  clearCart: () => void;
  getProductForLine: (line: CartLine) => Product | undefined;
};

const StoreContext = createContext<StoreContextValue | null>(null);
const STORAGE_KEY = "bripp-cart-v1";
const MAX_LINE_QUANTITY = 10;

function isValidLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const line = value as Partial<CartLine>;
  const product = PRODUCTS.find((item) => item.id === line.productId && item.active);
  return Boolean(
    product &&
    typeof line.size === "string" && product.sizes.includes(line.size) &&
    typeof line.color === "string" && product.colors.includes(line.color) &&
    Number.isInteger(line.quantity) && Number(line.quantity) > 0
  );
}

export function StorefrontProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const restored: CartLine[] = [];
          parsed.filter(isValidLine).forEach((line) => {
            const quantity = Math.min(MAX_LINE_QUANTITY, Math.floor(line.quantity));
            const existing = restored.find((item) =>
              item.productId === line.productId && item.size === line.size && item.color === line.color
            );
            if (existing) existing.quantity = Math.min(MAX_LINE_QUANTITY, existing.quantity + quantity);
            else restored.push({ ...line, quantity });
          });
          setItems(restored);
        }
      }
    } catch {
      try { window.localStorage.removeItem(STORAGE_KEY); } catch { /* Storage may be unavailable. */ }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); }
    catch { /* Cart remains usable for this session if storage is blocked or full. */ }
  }, [items, ready]);

  const value = useMemo<StoreContextValue>(() => ({
    items,
    count: items.reduce((sum, line) => sum + line.quantity, 0),
    cartOpen,
    openCart: () => setCartOpen(true),
    closeCart: () => setCartOpen(false),
    addItem: (line) => {
      const product = PRODUCTS.find((item) => item.id === line.productId && item.active);
      if (!product || !product.sizes.includes(line.size) || !product.colors.includes(line.color)) return;
      const quantity = Math.max(1, Math.min(MAX_LINE_QUANTITY, Math.floor(line.quantity) || 1));
      setItems((current) => {
        const index = current.findIndex((item) =>
          item.productId === line.productId && item.size === line.size && item.color === line.color
        );
        if (index < 0) return [...current, { ...line, quantity }];
        return current.map((item, i) => i === index
          ? { ...item, quantity: Math.min(MAX_LINE_QUANTITY, item.quantity + quantity) }
          : item
        );
      });
    },
    updateQuantity: (productId, size, color, quantity) => setItems((current) =>
      quantity < 1
        ? current.filter((line) => !(line.productId === productId && line.size === size && line.color === color))
        : current.map((line) => line.productId === productId && line.size === size && line.color === color
          ? { ...line, quantity: Math.max(1, Math.min(MAX_LINE_QUANTITY, Math.floor(quantity) || 1)) }
          : line
        )
    ),
    removeItem: (productId, size, color) => setItems((current) =>
      current.filter((line) => !(line.productId === productId && line.size === size && line.color === color))
    ),
    clearCart: () => setItems([]),
    getProductForLine: (line) => PRODUCTS.find((product) => product.id === line.productId && product.active),
  }), [items, cartOpen]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStorefront() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStorefront must be used inside StorefrontProvider");
  return context;
}
