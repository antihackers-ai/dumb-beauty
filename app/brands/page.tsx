import Link from "next/link";
import { brandPhoto, brandSlug, brandStories, brands, products } from "@/lib/products";

export default function BrandsPage() {
  return (
    <div className="page">
      <nav className="breadcrumb">
        <Link href="/">Home</Link> / <span>Brands</span>
      </nav>
      <h1 className="page-title">Brands</h1>
      <p className="page-intro">Five labels, one philosophy: if it takes more than five minutes, we didn&apos;t make it.</p>
      <div className="brand-grid">
        {brands.map((brand) => (
          <Link key={brand} href={`/brands/${brandSlug(brand)}`} className="brand-tile">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={brandPhoto(brand)} alt="" loading="lazy" />
            <div>
              <h2>{brand}</h2>
              <p>{brandStories[brand]}</p>
              <span className="link-arrow">
                Shop {products.filter((product) => product.brand === brand).length} products
              </span>
            </div>
          </Link>
        ))}
      </div>
      <section className="row-section">
        <div className="row-heading">
          <h2>Brands A–Z</h2>
        </div>
        <div className="az-list">
          {[...brands].sort().map((brand) => (
            <Link key={brand} href={`/brands/${brandSlug(brand)}`}>
              {brand}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
