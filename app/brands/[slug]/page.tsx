import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import { brandPhoto, brandStories, findBrand, products } from "@/lib/products";

export default function BrandPage({ params }: { params: { slug: string } }) {
  const brand = findBrand(params.slug);
  if (!brand) notFound();
  const brandProducts = products.filter((product) => product.brand === brand);

  return (
    <>
      <PageHero image={brandPhoto(brand)} kicker="Brand" title={brand}>
        <p className="hero-sub">{brandStories[brand]}</p>
      </PageHero>
      <div className="page">
        <nav className="breadcrumb">
          <Link href="/">Home</Link> / <Link href="/brands">Brands</Link> / <span>{brand}</span>
        </nav>
        <div className="results-bar">
          <span>{brandProducts.length} Results</span>
          <Link href={`/shop?brand=${encodeURIComponent(brand)}`} className="text-underline">
            Filter in shop
          </Link>
        </div>
        <div className="product-grid">
          {brandProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </>
  );
}
