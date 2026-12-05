"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { formatPrice } from "@/lib/format";

export type CartItem = { slug: string; name: string; shade: string; price: number; quantity: number };

type CartContextValue = {
  items: CartItem[];
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  addItem: (item: CartItem) => void;
  updateQuantity: (slug: string, shade: string, quantity: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const storageKey = "dumbbeauty-bag";

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    if (saved) setItems(JSON.parse(saved));
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) window.localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items, loaded]);

  const addItem = (item: CartItem) => {
    setItems((current) => {
      const existing = current.find((line) => line.slug === item.slug && line.shade === item.shade);
      if (!existing) return [...current, item];
      return current.map((line) =>
        line === existing ? { ...line, quantity: line.quantity + item.quantity, price: item.price } : line,
      );
    });
    setOpen(true);
  };

  const updateQuantity = (slug: string, shade: string, quantity: number) => {
    setItems((current) =>
      current
        .map((line) => (line.slug === slug && line.shade === shade ? { ...line, quantity } : line))
        .filter((line) => line.quantity > 0),
    );
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, isOpen, setOpen, addItem, updateQuantity, clear: () => setItems([]) }}>
      {children}
      <div className={`drawer-backdrop ${isOpen ? "open" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`drawer ${isOpen ? "open" : ""}`} aria-hidden={!isOpen}>
        <div className="drawer-header">
          <h2>Your bag</h2>
          <button className="icon-button" onClick={() => setOpen(false)} aria-label="Close bag">
            ×
          </button>
        </div>
        {items.length === 0 ? (
          <p className="muted drawer-empty">Your bag is empty. Bold of you.</p>
        ) : (
          <>
            <ul className="drawer-items">
              {items.map((item) => (
                <li key={`${item.slug}-${item.shade}`}>
                  <div>
                    <strong>{item.name}</strong>
                    <span className="muted">{item.shade}</span>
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
                  <span className="price">{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="drawer-footer">
              <div className="row-between">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <Link href="/bag" className="button button-outline button-block" onClick={() => setOpen(false)}>
                View basket
              </Link>
              <Link href="/checkout" className="button button-red button-block" onClick={() => setOpen(false)}>
                Check out
              </Link>
            </div>
          </>
        )}
      </aside>
    </CartContext.Provider>
  );
}
