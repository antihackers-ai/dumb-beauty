import Link from "next/link";
import GiftCardForm from "@/components/GiftCardForm";

export default function GiftCardsPage() {
  return (
    <div className="page">
      <nav className="breadcrumb">
        <Link href="/">Home</Link> / <span>Gift Cards</span>
      </nav>
      <div className="product-detail">
        <div className="main-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/photos/gift-card.jpg" alt="dumb.beauty gift card" />
        </div>
        <div className="buy-box">
          <p className="brand-link">DUMB.BEAUTY</p>
          <h1>Gift Card</h1>
          <p className="muted">For the friend who says they don&apos;t wear makeup and then borrows yours. Delivered by email, never expires.</p>
          <GiftCardForm />
        </div>
      </div>
    </div>
  );
}
