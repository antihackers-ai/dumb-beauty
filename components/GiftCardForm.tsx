"use client";

import { useState, type FormEvent } from "react";
import { useCart } from "./CartProvider";

const amounts = [25, 50, 75, 100, 150];

export default function GiftCardForm() {
  const { addItem } = useCart();
  const [amount, setAmount] = useState(50);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    addItem({
      slug: "gift-card",
      name: "Gift Card",
      shade: `To ${form.get("recipient") || "a friend"}`,
      price: Number(form.get("price")),
      quantity: 1,
    });
  };

  return (
    <form className="add-to-bag" onSubmit={submit}>
      <input type="hidden" name="price" value={amount} />
      <fieldset className="shade-picker">
        <legend>Amount</legend>
        <div className="amount-options">
          {amounts.map((value) => (
            <button type="button" key={value} className={value === amount ? "selected" : ""} onClick={() => setAmount(value)}>
              ${value}
            </button>
          ))}
        </div>
      </fieldset>
      <label>
        Recipient name
        <input name="recipient" placeholder="Jamie" />
      </label>
      <label>
        Recipient email
        <input name="recipientEmail" type="email" placeholder="jamie@example.com" />
      </label>
      <label>
        Message
        <textarea name="message" rows={3} placeholder="You deserve something you'll forget to use." />
      </label>
      <button type="submit" className="button button-red">
        Add ${amount} gift card to basket
      </button>
    </form>
  );
}
