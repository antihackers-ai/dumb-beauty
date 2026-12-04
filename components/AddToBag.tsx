"use client";

import { useState, type FormEvent } from "react";
import { useCart } from "./CartProvider";
import type { Product } from "@/lib/products";

type Props = { product: Product; shade: string; onShadeChange: (shade: string) => void };

export default function AddToBag({ product, shade, onShadeChange }: Props) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [fulfillment, setFulfillment] = useState("ship");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    addItem({
      slug: String(form.get("slug")),
      name: String(form.get("name")),
      shade: String(form.get("shade")),
      price: Number(form.get("price")),
      quantity: Number(form.get("quantity")),
    });
  };

  return (
    <form className="add-to-bag" onSubmit={submit}>
      <input type="hidden" name="slug" value={product.slug} />
      <input type="hidden" name="name" value={product.name} />
      <input type="hidden" name="price" value={product.price} />
      <input type="hidden" name="shade" value={shade} />

      {product.shades.length > 1 && (
        <fieldset className="shade-picker">
          <legend>
            Color: <strong>{shade}</strong>
          </legend>
          <div className="swatches">
            {product.shades.map((option) => (
              <button
                type="button"
                key={option.name}
                className={`swatch ${option.name === shade ? "selected" : ""}`}
                onClick={() => onShadeChange(option.name)}
                aria-label={option.name}
                aria-pressed={option.name === shade}
              >
                <span style={{ background: option.hex }} />
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset className="fulfillment">
        <label className={fulfillment === "ship" ? "selected" : ""}>
          <input type="radio" name="fulfillment" value="ship" checked={fulfillment === "ship"} onChange={() => setFulfillment("ship")} />
          <span>
            <strong>Standard Shipping</strong>
            <small>Free on orders $35+. Arrives in 2–4 days.</small>
          </span>
        </label>
        <label className={fulfillment === "auto" ? "selected" : ""}>
          <input type="radio" name="fulfillment" value="auto" checked={fulfillment === "auto"} onChange={() => setFulfillment("auto")} />
          <span>
            <strong>Auto-Replenish</strong>
            <small>Save 5% on this item. Forget to cancel anytime.</small>
          </span>
        </label>
      </fieldset>

      <div className="add-row">
        <select name="quantity" value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} aria-label="Quantity">
          {[1, 2, 3, 4, 5, 6].map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
        <button type="submit" className="button button-red grow">
          Add to Basket
        </button>
        <button type="button" className="love-button" aria-label="Add to Loves">
          ♡
        </button>
      </div>
    </form>
  );
}
