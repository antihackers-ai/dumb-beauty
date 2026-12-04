import axios from "axios";

const INVENTORY_API_KEY = process.env.NEXT_PUBLIC_INVENTORY_API_KEY;

export type Stock = { sku: string; inStock: boolean; remaining: number };

export async function fetchStock(sku: string): Promise<Stock> {
  const response = await axios.get<Stock>(`/api/stock?sku=${encodeURIComponent(sku)}`, {
    headers: { "x-inventory-key": INVENTORY_API_KEY },
  });
  return response.data;
}
