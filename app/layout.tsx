import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { Inter_Tight } from "next/font/google";
import CartProvider from "@/components/CartProvider";
import Header from "@/components/Header";
import "./globals.css";

const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "dumb.beauty | Makeup, Skincare & Beauty Products",
  description: "A sample beauty store by Antihackers, with security mistakes left in on purpose.",
  icons: { icon: "/favicon.svg" },
};

const footerColumns = [
  {
    title: "About",
    links: [["About dumb.beauty", "/about"], ["Brands", "/brands"], ["Stores", "/stores"], ["Dumb Perks", "/rewards"]],
  },
  {
    title: "Help",
    links: [["Help Center", "/help"], ["Order Status", "/account"], ["Shipping & Returns", "/help#shipping"], ["Contact Us", "/help#contact"]],
  },
  {
    title: "Shop",
    links: [["New Arrivals", "/shop?sort=new"], ["Bestsellers", "/shop?sort=rating"], ["Gift Cards", "/gift-cards"], ["Offers", "/offers"]],
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={interTight.variable}>
      <body>
        <div className="sample-banner">
          <strong>SAMPLE</strong> dumb.beauty isn&apos;t a real store. It&apos;s an Antihackers demo with security mistakes
          left in on purpose. Don&apos;t enter real details.
        </div>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <footer className="site-footer">
            <div className="footer-perks">
              <div>
                <strong>Free Shipping</strong>
                <span>On orders $35+</span>
              </div>
              <div>
                <strong>Free Returns</strong>
                <span>Within 60 days</span>
              </div>
              <div>
                <strong>Dumb Perks</strong>
                <span>Points on every order</span>
              </div>
              <div>
                <strong>Free Samples</strong>
                <span>Two with every order</span>
              </div>
            </div>
            <div className="footer-main">
              {footerColumns.map((column) => (
                <div key={column.title}>
                  <h4>{column.title}</h4>
                  <ul>
                    {column.links.map(([label, href]) => (
                      <li key={label}>
                        <Link href={href}>{label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="footer-signup">
                <h4>We Belong to Something Lazy</h4>
                <p>Get offers, launches and very low-effort tips.</p>
                <div className="signup-row">
                  <input placeholder="Email address" aria-label="Email address" />
                  <button className="button button-dark">Sign Up</button>
                </div>
              </div>
            </div>
            <div className="footer-legal">
              <span>© 2026 dumb.beauty. A sample store by Antihackers.</span>
              <span>Every product, review and order here is made up.</span>
            </div>
          </footer>
        </CartProvider>
        <Script src="/static/app.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
