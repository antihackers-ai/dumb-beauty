import { NextResponse } from "next/server";
import { createCharge } from "@/lib/payments";
import { discountedTotal, type AppliedCoupon } from "@/lib/coupons";

type CheckoutItem = { slug: string; name: string; shade: string; price: number; quantity: number };

type CheckoutRequest = {
  email: string;
  name: string;
  address: string;
  items: CheckoutItem[];
  coupons: AppliedCoupon[];
};

export async function POST(request: Request) {
  const order = (await request.json()) as CheckoutRequest;
  if (!order.items?.length) {
    return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
  }

  const subtotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = Math.max(0, discountedTotal(subtotal, order.coupons ?? []));
  const charge = await createCharge(Math.round(total * 100), order.email);

  return NextResponse.json({
    orderNumber: `DB-${Date.now().toString().slice(-6)}`,
    subtotal,
    total,
    coupons: order.coupons ?? [],
    chargeId: charge.id,
  });
}
