import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { brands, categories, products } from "@/lib/products";

type SearchParams = { category?: string; sort?: string; brand?: string; q?: string; sale?: string; price?: string };

const priceRanges: Record<string, [number, number, string]> = {
  under20: [0, 20, "Under $20"],
  "20to30": [20, 30, "$20 to $30"],
  over30: [30, Infinity, "$30 and above"],
};

const sortOptions: [string, string][] = [
  ["relevance", "Relevance"],
  ["rating", "Top Rated"],
  ["new", "New"],
  ["price-low", "Price Low to High"],
  ["price-high", "Price High to Low"],
];

export default function ShopPage({ searchParams }: { searchParams: SearchParams }) {
  const category = categories.find((item) => item === searchParams.category);
  const brand = brands.find((item) => item === searchParams.brand);
  const range = searchParams.price ? priceRanges[searchParams.price] : undefined;
  const sort = searchParams.sort ?? "relevance";
  const query = searchParams.q?.trim().toLowerCase() ?? "";

  const results = products
    .filter((product) => !category || product.category === category)
    .filter((product) => !brand || product.brand === brand)
    .filter((product) => !searchParams.sale || product.compareAt)
    .filter((product) => !range || (product.price >= range[0] && product.price < range[1]))
    .filter(
      (product) =>
        !query || `${product.brand} ${product.name} ${product.category}`.toLowerCase().includes(query),
    )
    .sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "new") return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
      return b.reviewCount - a.reviewCount;
    });

  const link = (changes: Partial<SearchParams>) => {
    const params = new URLSearchParams();
    const next = { ...searchParams, ...changes };
    Object.entries(next).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    const text = params.toString();
    return text ? `/shop?${text}` : "/shop";
  };

  const title = searchParams.q
    ? `Results for “${searchParams.q}”`
    : searchParams.sale
      ? "Sale"
      : category === "Skin"
        ? "Skincare"
        : category ?? "All Products";

  return (
    <div className="page">
      <nav className="breadcrumb">
        <Link href="/">Home</Link> / <span>{title}</span>
      </nav>
      <div className="shop-layout">
        <aside className="filters">
          <h1>{title}</h1>
          <div className="filter-group">
            <h3>Category</h3>
            <Link href={link({ category: undefined })} className={!category ? "selected" : ""}>
              All
            </Link>
            {categories.map((item) => (
              <Link key={item} href={link({ category: item })} className={category === item ? "selected" : ""}>
                {item === "Skin" ? "Skincare" : item}
              </Link>
            ))}
          </div>
          <div className="filter-group">
            <h3>Brand</h3>
            {brands.map((item) => (
              <Link
                key={item}
                href={link({ brand: brand === item ? undefined : item })}
                className={`check ${brand === item ? "selected" : ""}`}
              >
                <span className="box" />
                {item}
              </Link>
            ))}
          </div>
          <div className="filter-group">
            <h3>Price Range</h3>
            {Object.entries(priceRanges).map(([key, [, , label]]) => (
              <Link
                key={key}
                href={link({ price: searchParams.price === key ? undefined : key })}
                className={`check ${searchParams.price === key ? "selected" : ""}`}
              >
                <span className="box" />
                {label}
              </Link>
            ))}
          </div>
          <div className="filter-group">
            <h3>Deals</h3>
            <Link href={link({ sale: searchParams.sale ? undefined : "1" })} className={`check ${searchParams.sale ? "selected" : ""}`}>
              <span className="box" />
              On Sale
            </Link>
          </div>
        </aside>
        <section>
          <div className="results-bar">
            <span>{results.length} Results</span>
            <div className="sort">
              Sort by:
              {sortOptions.map(([value, label]) => (
                <Link key={value} href={link({ sort: value === "relevance" ? undefined : value })} className={sort === value ? "selected" : ""}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
          {results.length === 0 ? (
            <p className="empty">No products match. Try fewer filters, or less effort.</p>
          ) : (
            <div className="product-grid">
              {results.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
