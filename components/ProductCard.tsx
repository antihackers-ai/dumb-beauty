import Link from "next/link";
import LoveButton from "./LoveButton";
import Stars from "./Stars";
import { formatPrice } from "@/lib/format";
import { productPhoto, type Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="product-card">
      <div className="product-card-image">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={productPhoto(product)} alt={product.name} loading="lazy" />
        <LoveButton slug={product.slug} />
        {product.isNew && <span className="flag">New</span>}
        <span className="quick-look">Quick Look</span>
      </div>
      <p className="brand">{product.brand}</p>
      <p className="product-name">{product.name}</p>
      <Stars rating={product.rating} count={product.reviewCount} />
      <p className="product-price">
        {product.compareAt && <s className="was">{formatPrice(product.compareAt)}</s>}
        <span className={product.compareAt ? "sale" : ""}>{formatPrice(product.price)}</span>
      </p>
      {product.shades.length > 1 && (
        <div className="card-swatches" aria-label={`${product.shades.length} colors`}>
          {product.shades.map((shade) => (
            <span key={shade.name} style={{ background: shade.hex }} />
          ))}
        </div>
      )}
    </Link>
  );
}
