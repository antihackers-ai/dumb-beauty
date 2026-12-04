import Link from "next/link";
import ProductArt from "./ProductArt";
import Stars from "./Stars";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="product-card">
      <div className="product-card-image">
        <ProductArt shape={product.shape} color={product.shades[0].hex} brand={product.brand} />
        <span className="heart" aria-hidden>
          ♡
        </span>
      </div>
      {product.isNew && <span className="flag">NEW</span>}
      <p className="brand">{product.brand}</p>
      <p className="product-name">{product.name}</p>
      <Stars rating={product.rating} count={product.reviewCount} />
      <p className="product-price">
        {product.compareAt && <s className="was">{formatPrice(product.compareAt)}</s>}
        <span className={product.compareAt ? "sale" : ""}>{formatPrice(product.price)}</span>
      </p>
      {product.shades.length > 1 && <p className="colors">{product.shades.length} colors</p>}
    </Link>
  );
}
