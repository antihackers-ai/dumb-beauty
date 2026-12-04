import Link from "next/link";
import ProductArt from "./ProductArt";
import { formatPrice, stars } from "@/lib/format";
import type { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="product-card">
      <div className="product-card-art">
        {product.badge && <span className="badge">{product.badge}</span>}
        <ProductArt shape={product.shape} color={product.shades[0].hex} backdrop={product.backdrop} />
      </div>
      <div className="product-card-body">
        <h3>{product.name}</h3>
        <p className="muted">{product.tagline}</p>
        <div className="product-card-meta">
          <span className="price">{formatPrice(product.price)}</span>
          <span className="rating" aria-label={`${product.rating} out of 5`}>
            {stars(product.rating)} <span className="muted">({product.reviewCount.toLocaleString()})</span>
          </span>
        </div>
        {product.shades.length > 1 && (
          <div className="swatch-row" aria-hidden>
            {product.shades.map((shade) => (
              <span key={shade.name} className="swatch-dot" style={{ background: shade.hex }} />
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
