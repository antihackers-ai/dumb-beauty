"use client";

import { useEffect, useState } from "react";
import { fetchStock, type Stock } from "@/lib/inventory";

export default function StockBadge({ sku }: { sku: string }) {
  const [stock, setStock] = useState<Stock | null>(null);

  useEffect(() => {
    fetchStock(sku).then(setStock).catch(() => setStock(null));
  }, [sku]);

  if (!stock) return null;
  if (!stock.inStock) return <p className="stock out">Out of stock</p>;
  return <p className={`stock ${stock.remaining < 10 ? "low" : ""}`}>{stock.remaining < 10 ? `Only ${stock.remaining} left` : "In stock"}</p>;
}
