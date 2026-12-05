"use client";

import { useState } from "react";
import AddToBag from "./AddToBag";
import StockBadge from "./StockBadge";
import Stars from "./Stars";
import { formatPrice } from "@/lib/format";
import { categoryPhotos, productPhoto, type Product } from "@/lib/products";

export default function ProductBuyBox({ product }: { product: Product }) {
  const [shade, setShade] = useState(product.shades[0].name);
  const gallery = [productPhoto(product), categoryPhotos[product.category]];
  const [activeImage, setActiveImage] = useState(gallery[0]);

  return (
    <div className="product-detail">
      <div className="gallery">
        <div className="thumbnails">
          {gallery.map((image) => (
            <button key={image} className={image === activeImage ? "selected" : ""} onClick={() => setActiveImage(image)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" />
            </button>
          ))}
        </div>
        <div className="main-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={activeImage} alt={product.name} />
        </div>
      </div>

      <div className="buy-box">
        <p className="brand-link">{product.brand}</p>
        <h1>{product.name}</h1>
        <p className="meta">
          Size {product.size} · Item {(product.slug.length * 97331).toString().slice(0, 7)}
        </p>
        <div className="rating-line">
          <Stars rating={product.rating} count={product.reviewCount} />
          <a href="#reviews">Read reviews</a>
        </div>
        <p className="price-line">
          <span className={product.compareAt ? "sale" : ""}>{formatPrice(product.price)}</span>
          {product.compareAt && <s className="was">{formatPrice(product.compareAt)}</s>}
          <span className="installments">or 4 interest-free payments of {formatPrice(product.price / 4)}</span>
        </p>
        <StockBadge sku={product.slug} />
        <AddToBag product={product} shade={shade} onShadeChange={setShade} />
      </div>
    </div>
  );
}
