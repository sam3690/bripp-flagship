import Link from "next/link";
import { notFound } from "next/navigation";
import StoreShell from "@/components/StoreShell";
import ProductPurchase from "@/components/ProductPurchase";
import { getProduct } from "@/lib/store";
import { getVisualStudy } from "@/lib/studies";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  const study = getVisualStudy(slug);
  if (!product && !study) notFound();

  if (product) {
    return <StoreShell>
      <div className="store-breadcrumb"><Link href="/#collection">COLLECTION</Link> / {product.name}</div>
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
          <div className="product-terms"><span>01 / FIT & FABRIC</span><p>Product-specific fabric, measurements and care information are listed with this release.</p><span>02 / PREORDER PROCESS</span><p>{product.preorder ? "Your selection is sent to BRIPP on WhatsApp. We confirm the order, delivery fee and dispatch window with you before it is accepted." : "Availability and dispatch are confirmed with BRIPP on WhatsApp."}</p></div>
        </div>
      </section>
    </StoreShell>;
  }

  return <StoreShell>
    <div className="store-breadcrumb"><Link href="/#collection">COLLECTION</Link> / VISUAL STUDY {study!.number}</div>
    <section className="product-detail study-detail">
      <div className="product-gallery">
        <div className="product-gallery-image"><img src={study!.image} alt={study!.name + " visual product study"}/></div>
      </div>
      <div className="product-detail-copy">
        <span className="store-eyebrow">{study!.tag} / VISUAL STUDY {study!.number}</span>
        <h1>{study!.name}</h1>
        <strong className="study-status">RELEASE DETAILS PENDING</strong>
        <p>{study!.type}. This is a visual direction under development, not a confirmed product listing.</p>
        <p className="preorder-note">NOT AVAILABLE TO ORDER / RELEASE NOT ANNOUNCED</p>
        <div className="study-release-panel">
          <span>PRODUCT DEVELOPMENT / IN PROGRESS</span>
          <p>Final fabric, fit, colourways, size chart and price will be published here only after the piece is approved for release.</p>
          <Link href="/#collection">BACK TO THE COLLECTION ↗</Link>
        </div>
        <div className="product-terms"><span>01 / WHAT YOU ARE VIEWING</span><p>A concept study from BRIPP's developing collection. The final product may differ from this visual.</p><span>02 / PREORDER</span><p>Preorders will open only when product specifications, pricing and dispatch terms are confirmed.</p></div>
      </div>
    </section>
  </StoreShell>;
}
