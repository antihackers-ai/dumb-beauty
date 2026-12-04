import Link from "next/link";
import { notFound } from "next/navigation";
import ProductBuyBox from "@/components/ProductBuyBox";
import ProductCard from "@/components/ProductCard";
import Reviews from "@/components/Reviews";
import { findProduct, products } from "@/lib/products";
import { listReviews } from "@/lib/reviews";

export const dynamic = "force-dynamic";

const howToUse: Record<string, string> = {
  Lips: "Swipe onto bare lips or over liner. Reapply whenever you remember, which is rarely.",
  Face: "Tap onto skin with fingertips and blend outward. A brush works too, if you own one.",
  Eyes: "Apply from root to tip, or lid to crease. No mirror required, though it helps.",
  Skin: "Use morning and night on clean skin. Follow with SPF during the day.",
};

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = findProduct(params.slug);
  if (!product) notFound();

  const related = products
    .filter((item) => item.slug !== product.slug)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 6);
  const categoryLabel = product.category === "Skin" ? "Skincare" : product.category;

  return (
    <div className="page">
      <nav className="breadcrumb">
        <Link href="/">Home</Link> / <Link href={`/shop?category=${product.category}`}>{categoryLabel}</Link> /{" "}
        <span>{product.name}</span>
      </nav>

      <ProductBuyBox product={product} />

      <section className="details">
        <details open>
          <summary>About the Product</summary>
          <p>
            <strong>{product.tagline}</strong> {product.description}
          </p>
        </details>
        <details>
          <summary>How to Use</summary>
          <p>{howToUse[product.category]}</p>
        </details>
        <details>
          <summary>Ingredients</summary>
          <p>Water, Glycerin, Squalane, Niacinamide, Tocopherol, Fictional Extract, Optimism.</p>
        </details>
      </section>

      {related.length > 0 && (
        <section className="row-section">
          <div className="row-heading">
            <h2>You May Also Like</h2>
          </div>
          <div className="product-row">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      )}

      <Reviews
        slug={product.slug}
        rating={product.rating}
        reviewCount={product.reviewCount}
        initialReviews={listReviews(product.slug)}
      />
    </div>
  );
}
