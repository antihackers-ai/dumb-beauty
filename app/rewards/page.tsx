import Link from "next/link";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

const tiers = [
  { name: "Low Effort", spend: "Free to join", perks: ["1 point per $1", "Birthday gift", "Free standard shipping on $35+"] },
  { name: "Some Effort", spend: "Spend $350 / year", perks: ["1.25 points per $1", "Seasonal 15% off event", "Early access to launches"] },
  { name: "Max Effort", spend: "Spend $1,000 / year", perks: ["1.5 points per $1", "Free 2-day shipping", "Invites to private sales", "Free full-size birthday gift"] },
];

export default function RewardsPage() {
  const redeemable = products.slice(0, 4);
  return (
    <>
      <PageHero image="/images/photos/rewards-hero.jpg" kicker="Dumb Perks" title="Rewards for doing the bare minimum">
        <p className="hero-sub">Earn points on every order. Spend them on minis, experiences and things you&apos;ll forget to use.</p>
        <Link href="/sign-in" className="button button-light">
          Join free
        </Link>
      </PageHero>
      <div className="page">
        <section className="row-section">
          <div className="row-heading">
            <h2>Three tiers, zero homework</h2>
          </div>
          <div className="tiers">
            {tiers.map((tier, index) => (
              <div key={tier.name} className={`tier tier-${index}`}>
                <p className="kicker dark">{tier.spend}</p>
                <h3>{tier.name}</h3>
                <ul>
                  {tier.perks.map((perk) => (
                    <li key={perk}>{perk}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
        <section className="row-section how-it-works">
          {[
            ["Join", "Create a free account in about as long as it takes to apply lip oil."],
            ["Earn", "Get points on every purchase, review and birthday you survive."],
            ["Redeem", "Trade points for minis, full sizes and the occasional free shipping upgrade."],
          ].map(([title, body], index) => (
            <div key={title}>
              <span className="step">{index + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </section>
        <section className="row-section">
          <div className="row-heading">
            <h2>Redeem this month</h2>
          </div>
          <div className="product-grid">
            {redeemable.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
