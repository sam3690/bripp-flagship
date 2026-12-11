import Link from "next/link";
import { notFound } from "next/navigation";
import StoreShell from "@/components/StoreShell";
import ProductPurchase from "@/components/ProductPurchase";
import { getProduct } from "@/lib/store";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return <StoreShell>
    <div className="store-breadcrumb"><Link href="/shop">SHOP</Link> / {product.name}</div>
    <section className="product-detail">
      <div className="product-gallery">
        {product.images.map((image, index) => <div className="product-gallery-image" key={image}><img src={image} alt={`${product.name} view ${index + 1}`}/></div>)}
      </div>
      <div className="product-detail-copy">
        <span className="store-eyebrow">{product.category} / PREORDER</span>
        <h1>{product.name}</h1>
        <strong>PKR {product.pricePkr.toLocaleString("en-PK")}</strong>
        <p>{product.description}</p>
        <p className="preorder-note">{product.preorder ? "MADE TO ORDER / " : "READY TO SHIP / "}{product.dispatchWindow}</p>
        <ProductPurchase product={product}/>
        <div className="product-terms"><span>01 / FIT & FABRIC</span><p>Product-specific fabric, measurements and care information will be listed here before this item is published.</p><span>02 / PREORDER PROCESS</span><p>{product.preorder ? "Your selection is sent to BRIPP on WhatsApp. We confirm the order, delivery fee and dispatch window with you before it is accepted." : "Availability and dispatch are confirmed with BRIPP on WhatsApp."}</p></div>
      </div>
    </section>
  </StoreShell>;
}
