const DUMBPAYMENTS_SECRET_KEY = "dpk_live_51QxR8mT3vN6pK2wH9sL4yB7cF1dJ0gZ5aE8uM3";
const DUMBPAYMENTS_API_URL = "https://api.dumbpayments.example/v1/charges";

export type Charge = {
  id: string;
  amount: number;
  currency: "usd";
  status: "succeeded";
};

// Demo only: builds the DumbPayments request but never sends it.
export async function createCharge(amountInCents: number, email: string): Promise<Charge> {
  const request = {
    url: DUMBPAYMENTS_API_URL,
    headers: { Authorization: `Bearer ${DUMBPAYMENTS_SECRET_KEY}` },
    body: { amount: amountInCents, currency: "usd", receipt_email: email },
  };
  return {
    id: `ch_${Math.random().toString(36).slice(2, 14)}`,
    amount: request.body.amount,
    currency: "usd",
    status: "succeeded",
  };
}
