import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { findProduct, productPhoto } from "@/lib/products";

const orders = [
  { number: "DB-208114", date: "Nov 28, 2026", status: "Delivered", items: ["running-late-lip-oil", "weekend-face-spf"] },
  { number: "DB-207530", date: "Nov 2, 2026", status: "Delivered", items: ["nonchalant-blush-stick"] },
  { number: "DB-205991", date: "Oct 9, 2026", status: "Returned", items: ["good-enough-bronzer", "low-battery-mascara"] },
];

export default function AccountPage() {
  return (
    <div className="page">
      <nav className="breadcrumb">
        <Link href="/">Home</Link> / <span>My Account</span>
      </nav>
      <div className="account-layout">
        <aside className="account-nav">
          <p className="kicker dark">Sample shopper</p>
          <h1>Hi, Alex</h1>
          <p className="points">
            <strong>1,240</strong> Dumb Perks points
          </p>
          <nav>
            <a className="selected">Orders</a>
            <Link href="/loves">Loves</Link>
            <Link href="/rewards">Rewards</Link>
            <Link href="/help">Help</Link>
          </nav>
        </aside>
        <section>
          <h2 className="section-title">Recent orders</h2>
          <div className="orders">
            {orders.map((order) => {
              const items = order.items.map((slug) => findProduct(slug)!);
              return (
                <div key={order.number} className="order">
                  <div className="order-head">
                    <div>
                      <strong>Order {order.number}</strong>
                      <span className="muted small">{order.date}</span>
                    </div>
                    <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span>
                  </div>
                  <div className="order-items">
                    {items.map((product) => (
                      <Link key={product.slug} href={`/products/${product.slug}`} className="order-item">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={productPhoto(product)} alt="" />
                        <div>
                          <p className="brand">{product.brand}</p>
                          <p className="small">{product.name}</p>
                          <p className="small">{formatPrice(product.price)}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
