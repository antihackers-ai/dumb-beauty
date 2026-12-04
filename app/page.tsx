import Link from "next/link";
import ProductArt from "@/components/ProductArt";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/products";

const categoryCopy: Record<string, string> = {
  Lips: "Glossy, tinted, low-commitment.",
  Face: "Skin, but on a good day.",
  Eyes: "Awake-looking, allegedly.",
  Skin: "Fewer steps, same glow.",
};

export default function HomePage() {
  const bestsellers = products.filter((product) => product.badge === "Bestseller");
  const heroProducts = [products[2], products[0], products[6]];

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">New season, same effort level</p>
            <h1>
              Look like you tried.
              <br />
              <em>Even if you didn&apos;t.</em>
            </h1>
            <p className="lead">
              Makeup and skincare built for five-minute mornings. Blend with your fingers, skip the mirror, take the
              compliments.
            </p>
            <div className="hero-actions">
              <Link href="/shop" className="button button-primary">
                Shop everything
              </Link>
              <Link href="/shop?category=Face" className="button button-ghost">
                Find your tint
              </Link>
            </div>
          </div>
          <div className="hero-art">
            {heroProducts.map((product, index) => (
              <div key={product.slug} className={`hero-art-item hero-art-${index}`}>
                <ProductArt shape={product.shape} color={product.shades[0].hex} backdrop={product.backdrop} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="promo-strip">
        Free shipping over $35 · First order? Use <strong>WELCOME15</strong> · Returns are free, regret is optional
      </div>

      <section className="container section">
        <div className="section-heading">
          <h2>Shop by mood</h2>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link key={category} href={`/shop?category=${category}`} className={`category-tile tile-${category.toLowerCase()}`}>
              <h3>{category}</h3>
              <p>{categoryCopy[category]}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-heading">
          <h2>Bestsellers</h2>
          <Link href="/shop" className="text-link">
            See all
          </Link>
        </div>
        <div className="product-grid">
          {bestsellers.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="container section manifesto">
        <h2>Five minutes, tops.</h2>
        <p>
          Every DumbBeauty formula is tested by people who were already late. If it needs a brush, a tutorial or a
          ring light, we didn&apos;t make it.
        </p>
      </section>
    </>
  );
}
