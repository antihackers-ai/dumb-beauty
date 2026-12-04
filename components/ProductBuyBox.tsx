"use client";

import { useState } from "react";
import AddToBag from "./AddToBag";
import ProductArt from "./ProductArt";
import StockBadge from "./StockBadge";
import Stars from "./Stars";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products";

export default function ProductBuyBox({ product }: { product: Product }) {
  const [shade, setShade] = useState(product.shades[0].name);
  const color = product.shades.find((option) => option.name === shade)?.hex ?? product.shades[0].hex;

  return (
    <div className="product-detail">
      <div className="gallery">
        <div className="thumbnails">
          {product.shades.map((option) => (
            <button
              key={option.name}
              className={option.name === shade ? "selected" : ""}
              onClick={() => setShade(option.name)}
              aria-label={`Show ${option.name}`}
            >
              <ProductArt shape={product.shape} color={option.hex} brand={product.brand} />
            </button>
          ))}
        </div>
        <div className="main-image">
          <ProductArt shape={product.shape} color={color} brand={product.brand} />
        </div>
      </div>

      <div className="buy-box">
        <p className="brand-link">{product.brand}</p>
        <h1>{product.name}</h1>
        <p className="meta">
          Size {product.size} · ITEM {(product.slug.length * 97331).toString().slice(0, 7)}
        </p>
        <div className="rating-line">
          <Stars rating={product.rating} count={product.reviewCount} />
          <a href="#reviews">Reviews</a>
          <span className="muted">·</span>
          <span className="muted">Ask a question</span>
        </div>
        <p className="price-line">
          <span className={product.compareAt ? "sale" : ""}>{formatPrice(product.price)}</span>
          {product.compareAt && <s className="was">{formatPrice(product.compareAt)}</s>}
          <span className="installments">or 4 payments of {formatPrice(product.price / 4)}</span>
        </p>
        <StockBadge sku={product.slug} />
        <AddToBag product={product} shade={shade} onShadeChange={setShade} />
      </div>
    </div>
  );
}
