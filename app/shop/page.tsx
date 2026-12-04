import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/products";

type Props = { searchParams: { category?: string; sort?: string } };

export default function ShopPage({ searchParams }: Props) {
  const active = categories.find((category) => category === searchParams.category);
  const sort = searchParams.sort ?? "featured";
  const filtered = products.filter((product) => !active || product.category === active);
  const sorted = [...filtered].sort((a, b) => {
    if (sort === "price-low") return a.price - b.price;
    if (sort === "price-high") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    return 0;
  });

  const link = (category?: string, sortValue = sort) => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (sortValue !== "featured") params.set("sort", sortValue);
    const query = params.toString();
    return query ? `/shop?${query}` : "/shop";
  };

  return (
    <section className="container section">
      <div className="shop-header">
        <h1>{active ?? "Shop everything"}</h1>
        <p className="muted">{sorted.length} products, all low effort</p>
      </div>
      <div className="filter-bar">
        <div className="chips">
          <Link href={link(undefined)} className={`chip ${!active ? "active" : ""}`}>
            All
          </Link>
          {categories.map((category) => (
            <Link key={category} href={link(category)} className={`chip ${active === category ? "active" : ""}`}>
              {category}
            </Link>
          ))}
        </div>
        <div className="chips">
          {[
            ["featured", "Featured"],
            ["rating", "Top rated"],
            ["price-low", "Price ↑"],
            ["price-high", "Price ↓"],
          ].map(([value, label]) => (
            <Link key={value} href={link(active, value)} className={`chip ${sort === value ? "active" : ""}`}>
              {label}
            </Link>
          ))}
        </div>
      </div>
      <div className="product-grid">
        {sorted.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}
