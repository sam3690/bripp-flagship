export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  pricePkr: number;
  images: string[];
  sizes: string[];
  colors: string[];
  preorder: boolean;
  active: boolean;
  dispatchWindow: string;
};

export const STORE_CONFIG = {
  whatsappNumber: "923412637101",
  currency: "PKR",
  // Set this to the confirmed flat delivery fee before enabling checkout.
  deliveryFeePkr: null as number | null,
  preorderNotice: "This item is made to order. Your order is confirmed on WhatsApp after BRIPP verifies availability and delivery details.",
};

// Keep this empty until actual designs, product photos, prices, size charts and preorder terms are approved.
// Do not turn visual studies on the homepage into purchasable products by default.
export const PRODUCTS: Product[] = [];

export function getProduct(slug: string) {
  return PRODUCTS.find((product) => product.slug === slug && product.active);
}

export function formatPkr(amount: number) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(amount);
}
