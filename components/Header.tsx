"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { categories } from "@/lib/products";

export default function Header() {
  const { items, setOpen } = useCart();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="wordmark">
          Dumb<span>Beauty</span>
        </Link>
        <nav className="main-nav">
          <Link href="/shop">Shop all</Link>
          {categories.map((category) => (
            <Link key={category} href={`/shop?category=${category}`}>
              {category}
            </Link>
          ))}
        </nav>
        <button className="bag-button" onClick={() => setOpen(true)}>
          Bag <span className="bag-count">{count}</span>
        </button>
      </div>
    </header>
  );
}
