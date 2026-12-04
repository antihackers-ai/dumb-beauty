import { headers } from "next/headers";
import CheckoutForm from "@/components/CheckoutForm";

export const dynamic = "force-dynamic";

export default function CheckoutPage() {
  const host = headers().get("host") ?? "localhost:3000";
  return (
    <section className="container section">
      <CheckoutForm badgeSource={`http://${host}/images/secure-checkout.svg`} />
    </section>
  );
}
