import Link from "next/link";
import ProductArt from "@/components/ProductArt";
import ProductCard from "@/components/ProductCard";
import { findProduct, products, type Product } from "@/lib/products";

const featured = (slug: string) => findProduct(slug) as Product;

const categoryLinks = [
  { label: "Lips", href: "/shop?category=Lips", product: featured("running-late-lip-oil") },
  { label: "Face", href: "/shop?category=Face", product: featured("barely-tried-tint") },
  { label: "Eyes", href: "/shop?category=Eyes", product: featured("low-battery-mascara") },
  { label: "Skincare", href: "/shop?category=Skin", product: featured("ten-minute-glow-serum") },
  { label: "Blush", href: "/products/nonchalant-blush-stick", product: featured("nonchalant-blush-stick") },
  { label: "Sunscreen", href: "/products/weekend-face-spf", product: featured("weekend-face-spf") },
  { label: "Sale", href: "/shop?sale=1", product: featured("snooze-button-lip-mask") },
];

const offers = [
  { title: "15% Off Your First Order", body: "New customers only. Online only.", code: "WELCOME15" },
  { title: "10% Off Glow Essentials", body: "Serums, tints and SPF. Exclusions apply.", code: "GLOW10" },
  { title: "Free Mini Lip Oil", body: "With any $45 LATE AGAIN purchase.", code: "Auto-applied" },
];

function ProductRow({ title, items, href }: { title: string; items: Product[]; href: string }) {
  return (
    <section className="row-section">
      <div className="row-heading">
        <h2>{title}</h2>
        <Link href={href}>Show more</Link>
      </div>
      <div className="product-row">
        {items.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const chosen = [...products].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 6);
  const newArrivals = products.filter((product) => product.isNew);
  const lipOil = featured("running-late-lip-oil");
  const serum = featured("ten-minute-glow-serum");
  const blush = featured("nonchalant-blush-stick");

  return (
    <div className="page">
      <section className="hero-grid">
        <Link href="/products/running-late-lip-oil" className="campaign campaign-main">
          <div className="campaign-copy">
            <p className="campaign-kicker">NEW SHADE · LATE AGAIN</p>
            <h1>Running Late Lip Oil in Cherry Late</h1>
            <p>Glossy in the car. Nobody has to know.</p>
            <span className="button button-light">Shop Now</span>
          </div>
          <div className="campaign-art">
            <ProductArt shape={lipOil.shape} color="#b3122e" brand={lipOil.brand} />
            <ProductArt shape={lipOil.shape} color={lipOil.shades[0].hex} brand={lipOil.brand} />
          </div>
        </Link>
        <Link href="/products/ten-minute-glow-serum" className="campaign campaign-side campaign-butter">
          <div className="campaign-copy">
            <p className="campaign-kicker">MEH SKIN</p>
            <h2>Glow in ten minutes, give or take</h2>
            <span className="link-arrow">Shop Now ▸</span>
          </div>
          <div className="campaign-art small">
            <ProductArt shape={serum.shape} color={serum.shades[0].hex} brand={serum.brand} />
          </div>
        </Link>
        <Link href="/products/nonchalant-blush-stick" className="campaign campaign-side campaign-rose">
          <div className="campaign-copy">
            <p className="campaign-kicker">#1 BLUSH</p>
            <h2>The flush of someone who just jogged</h2>
            <span className="link-arrow">Shop Now ▸</span>
          </div>
          <div className="campaign-art small">
            <ProductArt shape={blush.shape} color={blush.shades[0].hex} brand={blush.brand} />
          </div>
        </Link>
      </section>

      <ProductRow title="Chosen For You" items={chosen} href="/shop?sort=rating" />

      <section className="row-section">
        <div className="row-heading">
          <h2>Shop by Category</h2>
        </div>
        <div className="category-circles">
          {categoryLinks.map((category) => (
            <Link key={category.label} href={category.href} className="category-circle">
              <span className="circle">
                <ProductArt shape={category.product.shape} color={category.product.shades[0].hex} brand={category.product.brand} />
              </span>
              {category.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="row-section">
        <div className="row-heading">
          <h2>Beauty Offers</h2>
          <Link href="/shop">See all</Link>
        </div>
        <div className="offers">
          {offers.map((offer) => (
            <div key={offer.title} className="offer">
              <h3>{offer.title}</h3>
              <p>{offer.body}</p>
              <p className="offer-code">
                Use code <strong>{offer.code}</strong>
              </p>
              <Link href="/shop" className="link-arrow">
                Shop Now ▸
              </Link>
            </div>
          ))}
        </div>
      </section>

      <ProductRow title="New Arrivals" items={newArrivals} href="/shop?sort=new" />

      <section className="perks-band">
        <div>
          <p className="campaign-kicker">DUMB PERKS</p>
          <h2>Earn points on every order. Spend them on things you&apos;ll forget to use.</h2>
        </div>
        <div className="perks-list">
          <span>
            <strong>1 pt</strong> per $1
          </span>
          <span>
            <strong>Free</strong> birthday gift
          </span>
          <span>
            <strong>Early</strong> sale access
          </span>
        </div>
        <span className="button button-light">Join Free</span>
      </section>
    </div>
  );
}
