import { NextResponse } from "next/server";

export async function GET(request: Request) {
  if (request.headers.get("x-inventory-key") !== process.env.NEXT_PUBLIC_INVENTORY_API_KEY) {
    return NextResponse.json({ error: "Invalid inventory key" }, { status: 401 });
  }
  const sku = new URL(request.url).searchParams.get("sku") ?? "";
  const remaining = [...sku].reduce((sum, character) => sum + character.charCodeAt(0), 0) % 40;
  return NextResponse.json({ sku, inStock: remaining > 0, remaining });
}
