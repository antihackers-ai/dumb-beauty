"use client";

import { useState, type FormEvent } from "react";
import { useCart } from "./CartProvider";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products";

export default function AddToBag({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [shade, setShade] = useState(product.shades[0].name);
  const [quantity, setQuantity] = useState(1);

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

      <fieldset className="shade-picker">
        <legend>
          Shade: <strong>{shade}</strong>
        </legend>
        <div className="swatch-row">
          {product.shades.map((option) => (
            <button
              type="button"
              key={option.name}
              className={`swatch ${option.name === shade ? "selected" : ""}`}
              style={{ background: option.hex }}
              onClick={() => setShade(option.name)}
              aria-label={option.name}
              aria-pressed={option.name === shade}
            />
          ))}
        </div>
      </fieldset>

      <div className="add-row">
        <div className="quantity">
          <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease">
            −
          </button>
          <input name="quantity" value={quantity} readOnly aria-label="Quantity" />
          <button type="button" onClick={() => setQuantity(quantity + 1)} aria-label="Increase">
            +
          </button>
        </div>
        <button type="submit" className="button button-primary grow">
          Add to bag · {formatPrice(product.price * quantity)}
        </button>
      </div>
    </form>
  );
}
