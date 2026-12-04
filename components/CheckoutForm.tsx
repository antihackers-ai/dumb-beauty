"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCart } from "./CartProvider";
import { applyCoupon, discountedTotal, type AppliedCoupon } from "@/lib/coupons";
import { formatPrice } from "@/lib/format";

type Confirmation = { orderNumber: string; total: number; chargeId: string };

export default function CheckoutForm({ badgeSource }: { badgeSource: string }) {
  const { items, clear } = useCart();
  const [coupons, setCoupons] = useState<AppliedCoupon[]>([]);
  const [code, setCode] = useState("");
  const [couponError, setCouponError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = discountedTotal(subtotal, coupons);

  const addCoupon = () => {
    const result = applyCoupon(code, coupons, false);
    if (result.error) {
      setCouponError(result.error);
      return;
    }
    setCoupons([...coupons, result.coupon!]);
    setCouponError(null);
    setCode("");
  };

  const placeOrder = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.get("email"),
        name: form.get("name"),
        address: form.get("address"),
        items,
        coupons,
      }),
    });
    const result = await response.json();
    setSubmitting(false);
    if (!response.ok) {
      setError(result.error);
      return;
    }
    setConfirmation(result);
    clear();
  };

  if (confirmation) {
    return (
      <div className="confirmation">
        <h1>Order placed. Look at you.</h1>
        <p>
          Order <strong>{confirmation.orderNumber}</strong> · charged {formatPrice(confirmation.total)}
        </p>
        <p className="muted small">Reference {confirmation.chargeId}. Nothing was really charged: this store is a sample.</p>
        <Link href="/shop" className="button button-primary">
          Keep shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="confirmation">
        <h1>Your bag is empty</h1>
        <Link href="/shop" className="button button-primary">
          Go find something
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout-grid">
      <form className="checkout-form" onSubmit={placeOrder}>
        <h1>Checkout</h1>
        <p className="notice small">Sample store: use made-up details. No card is charged.</p>
        <label>
          Email
          <input name="email" type="email" required placeholder="you@example.com" />
        </label>
        <label>
          Full name
          <input name="name" required placeholder="Alex Morgan" />
        </label>
        <label>
          Shipping address
          <input name="address" required placeholder="123 Sample St, Springfield" />
        </label>
        <label>
          Card number
          <input name="card" inputMode="numeric" placeholder="4242 4242 4242 4242" />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="button button-primary button-block" disabled={submitting}>
          {submitting ? "Placing order" : `Pay ${formatPrice(total)}`}
        </button>
        <div className="secure-badge">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={badgeSource} alt="" width={20} height={20} />
          <span className="muted small">Secure checkout</span>
        </div>
      </form>

      <aside className="order-summary">
        <h2>Summary</h2>
        <ul>
          {items.map((item) => (
            <li key={`${item.slug}-${item.shade}`} className="row-between">
              <span>
                {item.name} <span className="muted">· {item.shade} × {item.quantity}</span>
              </span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="promo">
          <input value={code} onChange={(event) => setCode(event.target.value)} placeholder="Promo code" aria-label="Promo code" />
          <button type="button" className="button button-ghost" onClick={addCoupon}>
            Apply
          </button>
        </div>
        {couponError && <p className="error small">{couponError}</p>}
        {coupons.map((coupon) => (
          <div key={coupon.code} className="row-between muted">
            <span>{coupon.code}</span>
            <span>−{coupon.percent}%</span>
          </div>
        ))}
        <div className="row-between total">
          <span>Total</span>
          <strong>{formatPrice(total)}</strong>
        </div>
      </aside>
    </div>
  );
}
