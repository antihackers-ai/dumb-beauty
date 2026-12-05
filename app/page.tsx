import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { findProduct, productPhoto, products, type Product } from "@/lib/products";

const featured = (slug: string) => findProduct(slug) as Product;

const categoryLinks = [
  { label: "Lips", href: "/shop?category=Lips", product: featured("running-late-lip-oil") },
  { label: "Face", href: "/shop?category=Face", product: featured("barely-tried-tint") },
  { label: "Eyes", href: "/shop?category=Eyes", product: featured("no-mirror-eyeshadow-duo") },
  { label: "Skincare", href: "/shop?category=Skin", product: featured("ten-minute-glow-serum") },
  { label: "Blush", href: "/products/nonchalant-blush-stick", product: featured("nonchalant-blush-stick") },
  { label: "Sunscreen", href: "/products/weekend-face-spf", product: featured("weekend-face-spf") },
  { label: "Sale", href: "/shop?sale=1", product: featured("snooze-button-lip-mask") },
];

const stories = [
  {
    image: "/images/photos/editorial-lips.jpg",
    kicker: "The Gloss Edit",
    title: "Lip oils that survive coffee, mostly",
    href: "/shop?category=Lips",
  },
  {
    image: "/images/photos/editorial-skin.jpg",
    kicker: "Skin First",
    title: "Glass skin in three steps or fewer",
    href: "/shop?category=Skin",
  },
  {
    image: "/images/photos/editorial-eyes.jpg",
    kicker: "Eyes Up",
    title: "Smoky plum, applied in the back of a car",
    href: "/shop?category=Eyes",
  },
];

const offers = [
  { title: "15% off your first order", body: "New customers only. Online only.", code: "WELCOME15" },
  { title: "10% off glow essentials", body: "Serums, tints and SPF. Exclusions apply.", code: "GLOW10" },
  { title: "Free mini lip oil", body: "With any $45 LATE AGAIN purchase.", code: "Auto-applied" },
];

function ProductRow({ title, items, href }: { title: string; items: Product[]; href: string }) {
  return (
    <section className="row-section">
      <div className="row-heading">
        <h2>{title}</h2>
        <Link href={href}>View all</Link>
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

  return (
    <>
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/photos/hero-lips.jpg" alt="" className="hero-image" />
        <div className="hero-inner">
          <p className="kicker">New shade · LATE AGAIN</p>
          <h1>
            Cherry Late.
            <br />
            Glossy in the car.
          </h1>
          <p className="hero-sub">Running Late Lip Oil now comes in our most-requested red. Nobody has to know.</p>
          <div className="hero-actions">
            <Link href="/products/running-late-lip-oil" className="button button-light">
              Shop the shade
            </Link>
            <Link href="/shop?category=Lips" className="button button-glass">
              All lips
            </Link>
          </div>
        </div>
      </section>

      <div className="page">
        <section className="campaign-pair">
          <Link href="/products/ten-minute-glow-serum" className="campaign-tile">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/photos/campaign-serum.jpg" alt="" />
            <div className="campaign-copy">
              <p className="kicker">MEH SKIN</p>
              <h2>Glow in ten minutes, give or take</h2>
              <span className="link-arrow">Shop vitamin C</span>
            </div>
          </Link>
          <Link href="/products/nonchalant-blush-stick" className="campaign-tile">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/photos/campaign-blush.jpg" alt="" />
            <div className="campaign-copy">
              <p className="kicker">#1 Blush</p>
              <h2>The flush of someone who just jogged</h2>
              <span className="link-arrow">Shop blush</span>
            </div>
          </Link>
        </section>

        <ProductRow title="Chosen for you" items={chosen} href="/shop?sort=rating" />

        <section className="row-section">
          <div className="row-heading">
            <h2>Shop by category</h2>
          </div>
          <div className="category-circles">
            {categoryLinks.map((category) => (
              <Link key={category.label} href={category.href} className="category-circle">
                <span className="circle">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={productPhoto(category.product)} alt="" loading="lazy" />
                </span>
                {category.label}
              </Link>
            ))}
          </div>
        </section>

        <section className="row-section">
          <div className="row-heading">
            <h2>The edit</h2>
          </div>
          <div className="stories">
            {stories.map((story) => (
              <Link key={story.title} href={story.href} className="story">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={story.image} alt="" loading="lazy" />
                <p className="kicker dark">{story.kicker}</p>
                <h3>{story.title}</h3>
              </Link>
            ))}
          </div>
        </section>

        <ProductRow title="Just dropped" items={newArrivals} href="/shop?sort=new" />

        <section className="row-section">
          <div className="row-heading">
            <h2>Beauty offers</h2>
          </div>
          <div className="offers">
            {offers.map((offer) => (
              <div key={offer.title} className="offer">
                <h3>{offer.title}</h3>
                <p>{offer.body}</p>
                <p className="offer-code">
                  Code <strong>{offer.code}</strong>
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="perks-band">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/photos/perks.jpg" alt="" />
          <div className="perks-copy">
            <p className="kicker">Dumb Perks</p>
            <h2>Points on every order. Spend them on things you&apos;ll forget to use.</h2>
            <div className="perks-list">
              <span>1 point per $1</span>
              <span>Free birthday gift</span>
              <span>Early sale access</span>
            </div>
            <span className="button button-light">Join free</span>
          </div>
        </section>
      </div>
    </>
  );
}
