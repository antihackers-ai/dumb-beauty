"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { formatPrice } from "@/lib/format";
import { findProduct, productPhoto } from "@/lib/products";

const samples = ["Ten-Minute Glow Serum deluxe sample", "Running Late Lip Oil mini", "Skipped Step Barrier Cream sachet"];

export default function BagPage() {
  const { items, updateQuantity } = useCart();
  const [chosenSamples, setChosenSamples] = useState<string[]>([]);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingGap = Math.max(0, 35 - subtotal);

  const toggleSample = (sample: string) =>
    setChosenSamples((current) =>
      current.includes(sample) ? current.filter((item) => item !== sample) : current.length < 2 ? [...current, sample] : current,
    );

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h1 className="page-title">Your basket is empty</h1>
        <Link href="/shop" className="button button-dark">
          Shop bestsellers
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout-grid">
      <section>
        <h1 className="page-title">Basket ({items.reduce((sum, item) => sum + item.quantity, 0)})</h1>
        <div className="shipping-meter">
          {shippingGap > 0 ? (
            <p>
              You&apos;re <strong>{formatPrice(shippingGap)}</strong> away from free shipping.
            </p>
          ) : (
            <p>
              <strong>You&apos;ve unlocked free shipping.</strong>
            </p>
          )}
          <span className="bar">
            <span style={{ width: `${Math.min(100, (subtotal / 35) * 100)}%` }} />
          </span>
        </div>
        <ul className="bag-lines">
          {items.map((item) => {
            const product = findProduct(item.slug);
            return (
              <li key={`${item.slug}-${item.shade}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={product ? productPhoto(product) : "/images/photos/gift-card.jpg"} alt="" />
                <div>
                  {product && <p className="brand">{product.brand}</p>}
                  <p>{item.name}</p>
                  <p className="muted small">{item.shade}</p>
                </div>
                <div className="quantity">
                  <button onClick={() => updateQuantity(item.slug, item.shade, item.quantity - 1)} aria-label="Remove one">
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.slug, item.shade, item.quantity + 1)} aria-label="Add one">
                    +
                  </button>
                </div>
                <strong>{formatPrice(item.price * item.quantity)}</strong>
              </li>
            );
          })}
        </ul>
        <div className="samples">
          <h2>Choose 2 free samples</h2>
          <div className="sample-options">
            {samples.map((sample) => (
              <button key={sample} className={chosenSamples.includes(sample) ? "selected" : ""} onClick={() => toggleSample(sample)}>
                {sample}
              </button>
            ))}
          </div>
        </div>
      </section>
      <aside className="order-summary">
        <h2>Summary</h2>
        <div className="row-between">
          <span>Merchandise subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="row-between">
          <span>Shipping</span>
          <span>{shippingGap > 0 ? formatPrice(5.95) : "Free"}</span>
        </div>
        <div className="row-between total">
          <span>Estimated total</span>
          <strong>{formatPrice(subtotal + (shippingGap > 0 ? 5.95 : 0))}</strong>
        </div>
        <Link href="/checkout" className="button button-red button-block">
          Checkout
        </Link>
        <p className="muted small">Promo codes are applied at checkout.</p>
      </aside>
    </div>
  );
}
