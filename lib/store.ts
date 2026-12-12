import { VISUAL_STUDIES } from "@/lib/studies";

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
  demo?: boolean;
};

// Demo mode keeps the complete shopping journey testable while final product data is prepared.
// Set DEMO_MODE to false and replace DEMO_PRODUCTS with approved listings before public launch.
export const DEMO_MODE = true;

export const STORE_CONFIG = {
  whatsappNumber: "923412637101",
  currency: "PKR",
  deliveryFeePkr: DEMO_MODE ? 250 : null as number | null,
  preorderNotice: "This item is made to order. Your order is confirmed on WhatsApp after BRIPP verifies availability and delivery details.",
};

const DEMO_PRODUCTS: Product[] = VISUAL_STUDIES.map((study, index) => ({
  id: `demo-${study.slug}`,
  slug: study.slug,
  name: study.name,
  category: study.type,
  description: "Temporary BRIPP demo listing. Product specifications, fabric, fit and final details will replace this content before launch.",
  pricePkr: 1800 + index * 250,
  images: study.images.length ? study.images : [study.image],
  sizes: ["S", "M", "L", "XL", "XXL"],
  colors: ["Black", "Off-white", "Charcoal"],
  preorder: true,
  active: true,
  dispatchWindow: "DEMO ONLY / NOT A FINAL DISPATCH PROMISE",
  demo: true,
}));

// All values above are fixtures for testing only, never approved retail information.
export const PRODUCTS: Product[] = DEMO_MODE ? DEMO_PRODUCTS : [];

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
