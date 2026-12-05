"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { readLoves } from "./LoveButton";
import { products } from "@/lib/products";

export default function LovesList() {
  const [loves, setLoves] = useState<string[]>([]);

  useEffect(() => {
    const update = () => setLoves(readLoves());
    update();
    window.addEventListener("loves-changed", update);
    return () => window.removeEventListener("loves-changed", update);
  }, []);

  const loved = products.filter((product) => loves.includes(product.slug));
  if (loved.length === 0) {
    return (
      <div className="empty-state">
        <p>Nothing loved yet. Tap the heart on anything you&apos;ll think about buying for three weeks.</p>
        <Link href="/shop" className="button button-dark">
          Start shopping
        </Link>
      </div>
    );
  }
  return (
    <div className="product-grid">
      {loved.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
