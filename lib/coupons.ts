export type AppliedCoupon = { code: string; percent: number };

const coupons: Record<string, { percent: number; vipOnly?: boolean }> = {
  GLOW10: { percent: 10 },
  WELCOME15: { percent: 15 },
  VIPGLOW50: { percent: 50, vipOnly: true },
};

export function applyCoupon(
  rawCode: string,
  applied: AppliedCoupon[],
  isVip: boolean,
): { coupon?: AppliedCoupon; error?: string } {
  const code = rawCode.trim().toUpperCase();
  const coupon = coupons[code];
  if (!coupon) return { error: "That code doesn't exist. Nice try though." };
  if (coupon.vipOnly && !isVip) return { error: "That code is for VIP members only." };
  if (applied.length > 0) return { error: "Only one code per order." };
  return { coupon: { code, percent: coupon.percent } };
}

export function discountedTotal(subtotal: number, applied: AppliedCoupon[]): number {
  return applied.reduce((total, coupon) => total * (1 - coupon.percent / 100), subtotal);
}
