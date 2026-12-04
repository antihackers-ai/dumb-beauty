"use client";

import { useEffect, useState } from "react";
import { fetchStock, type Stock } from "@/lib/inventory";

export default function StockBadge({ sku }: { sku: string }) {
  const [stock, setStock] = useState<Stock | null>(null);

  useEffect(() => {
    fetchStock(sku).then(setStock).catch(() => setStock(null));
  }, [sku]);

  if (!stock) return null;
  if (!stock.inStock) return <p className="stock out">Sold out. Popular, apparently.</p>;
  return (
    <p className="stock">
      {stock.remaining < 10 ? `Only ${stock.remaining} left. Panic accordingly.` : "In stock, ships tomorrow"}
    </p>
  );
}
