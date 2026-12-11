import Link from "next/link";
import StoreShell from "@/components/StoreShell";
import { PRODUCTS } from "@/lib/store";

export default function ShopPage() {
  const activeProducts = PRODUCTS.filter((product) => product.active);
  return <StoreShell>
    <section className="store-intro">
      <span className="store-eyebrow">BRIPP / THE STORE</span>
      <h1>THE<br/><i>SELECTION.</i></h1>
      <p>Independent pieces. Released in considered runs.</p>
    </section>
    {activeProducts.length ? <div className="store-grid">{activeProducts.map((product) =>
      <Link className="store-product-card" href={`/products/${product.slug}`} key={product.id}>
        <div className="store-product-image"><img src={product.images[0]} alt={product.name}/><span>VIEW PIECE ↗</span></div>
        <div className="store-product-meta"><div><small>{product.category}</small><h2>{product.name}</h2></div><b>PKR {product.pricePkr.toLocaleString("en-PK")}</b></div>
        <small className="preorder-label">PREORDER / MADE TO ORDER</small>
      </Link>
    )}</div> : <div className="store-empty">
      <span>RELEASE 001 / IN DEVELOPMENT</span>
      <h2>NOTHING<br/><i>RELEASED. YET.</i></h2>
      <p>We're developing the first BRIPP pieces. Product details, fit, pricing and preorder dates will appear here once they're confirmed.</p>
      <Link href="/#collection">EXPLORE THE VISUAL STUDIES ↗</Link>
    </div>}
  </StoreShell>;
}
