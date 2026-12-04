import Link from "next/link";
import { notFound } from "next/navigation";
import AddToBag from "@/components/AddToBag";
import ProductArt from "@/components/ProductArt";
import ProductCard from "@/components/ProductCard";
import Reviews from "@/components/Reviews";
import StockBadge from "@/components/StockBadge";
import { formatPrice, stars } from "@/lib/format";
import { findProduct, products } from "@/lib/products";
import { listReviews } from "@/lib/reviews";

export const dynamic = "force-dynamic";

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = findProduct(params.slug);
  if (!product) notFound();

  const related = products.filter((item) => item.category === product.category && item.slug !== product.slug).slice(0, 3);

  return (
    <>
      <section className="container product-detail">
        <div className="product-detail-art">
          <ProductArt shape={product.shape} color={product.shades[0].hex} backdrop={product.backdrop} />
        </div>
        <div className="product-detail-info">
          <Link href={`/shop?category=${product.category}`} className="eyebrow">
            {product.category}
          </Link>
          <h1>{product.name}</h1>
          <p className="lead">{product.tagline}</p>
          <a href="#reviews" className="rating">
            {stars(product.rating)} <span className="muted">{product.rating} · {product.reviewCount.toLocaleString()} reviews</span>
          </a>
          <p className="price large">{formatPrice(product.price)}</p>
          <StockBadge sku={product.slug} />
          <AddToBag product={product} />
          <p className="description">{product.description}</p>
          <ul className="perks">
            <li>Free shipping over $35</li>
            <li>Free returns within 60 days</li>
            <li>Vegan and cruelty-free (in this fictional universe)</li>
          </ul>
        </div>
      </section>

      <div className="container">
        <Reviews slug={product.slug} initialReviews={listReviews(product.slug)} />
      </div>

      {related.length > 0 && (
        <section className="container section">
          <div className="section-heading">
            <h2>Goes well with</h2>
          </div>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
