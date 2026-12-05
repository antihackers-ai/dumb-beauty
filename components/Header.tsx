"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import { readLoves } from "./LoveButton";

const navigation = [
  { label: "New", href: "/shop?sort=new" },
  { label: "Brands", href: "/brands" },
  { label: "Lips", href: "/shop?category=Lips" },
  { label: "Face", href: "/shop?category=Face" },
  { label: "Eyes", href: "/shop?category=Eyes" },
  { label: "Skincare", href: "/shop?category=Skin" },
  { label: "Bestsellers", href: "/shop?sort=rating" },
  { label: "Gifts", href: "/gift-cards" },
  { label: "Offers", href: "/offers" },
  { label: "Sale", href: "/shop?sale=1", accent: true },
];

export default function Header() {
  const { items, setOpen } = useCart();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const [lovesCount, setLovesCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => setLovesCount(readLoves().length);
    update();
    window.addEventListener("loves-changed", update);
    return () => window.removeEventListener("loves-changed", update);
  }, []);

  return (
    <header className="site-header">
      <div className="promo-bar">
        Free standard shipping on orders $35+ &nbsp;·&nbsp; New customers: <strong>15% off</strong> with code WELCOME15{" "}
        <Link href="/offers">See offers ▸</Link>
      </div>
      <div className="header-main">
        <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <span />
          <span />
          <span />
        </button>
        <Link href="/" className="logo" aria-label="dumb.beauty home">
          dumb<span>.</span>beauty
        </Link>
        <form action="/shop" className="search">
          <svg viewBox="0 0 24 24" aria-hidden>
            <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M16.5 16.5 L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input name="q" placeholder="Search products, brands and more" aria-label="Search" />
        </form>
        <div className="header-actions">
          <Link href="/stores" className="header-action">
            <small>Stores &amp; Services</small>
            Find a store
          </Link>
          <Link href="/rewards" className="header-action">
            <small>Dumb Perks</small>
            Join free
          </Link>
          <Link href="/sign-in" className="header-action">
            <small>Hi, Beautiful</small>
            Sign In
          </Link>
          <Link href="/loves" className="header-icon" aria-label={`Loves, ${lovesCount} items`}>
            ♡{lovesCount > 0 && <span className="bag-count">{lovesCount}</span>}
          </Link>
          <button className="header-icon bag" onClick={() => setOpen(true)} aria-label={`Bag, ${count} items`}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M5 8h14l-1 13H6z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            {count > 0 && <span className="bag-count">{count}</span>}
          </button>
        </div>
      </div>
      <nav className="main-nav">
        {navigation.map((item) => (
          <Link key={item.label} href={item.href} className={item.accent ? "accent" : ""}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className={`drawer-backdrop ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)} />
      <aside className={`menu-drawer ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <div className="drawer-header">
          <span className="logo">
            dumb<span>.</span>beauty
          </span>
          <button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            ×
          </button>
        </div>
        <nav className="menu-drawer-links" onClick={() => setMenuOpen(false)}>
          {navigation.map((item) => (
            <Link key={item.label} href={item.href} className={item.accent ? "accent" : ""}>
              {item.label}
            </Link>
          ))}
          <hr />
          <Link href="/sign-in">Sign in</Link>
          <Link href="/account">My account</Link>
          <Link href="/rewards">Dumb Perks</Link>
          <Link href="/stores">Find a store</Link>
          <Link href="/help">Help</Link>
        </nav>
      </aside>
    </header>
  );
}
