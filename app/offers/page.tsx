import Link from "next/link";

const offers = [
  { title: "15% off your first order", body: "New customers only. Online only. Excludes gift cards.", code: "WELCOME15", ends: "Ongoing", image: "/images/photos/campaign-blush.jpg" },
  { title: "10% off glow essentials", body: "Serums, tints and SPF from MEH SKIN and DUMB COSMETICS.", code: "GLOW10", ends: "Ends Dec 31", image: "/images/photos/campaign-serum.jpg" },
  { title: "Free mini lip oil", body: "With any $45 LATE AGAIN purchase, while supplies last.", code: "Auto-applied", ends: "Ends Dec 15", image: "/images/photos/brand-late-again.jpg" },
  { title: "Overnight lip mask, now $20", body: "The NAP CLUB bestseller at its lowest price this year.", code: "No code needed", ends: "Ends Dec 10", image: "/images/photos/brand-nap-club.jpg" },
];

export default function OffersPage() {
  return (
    <div className="page">
      <nav className="breadcrumb">
        <Link href="/">Home</Link> / <span>Offers</span>
      </nav>
      <h1 className="page-title">Beauty offers</h1>
      <p className="page-intro">One code per order. We check that very carefully, in your browser.</p>
      <div className="offer-list">
        {offers.map((offer) => (
          <div key={offer.title} className="offer-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={offer.image} alt="" loading="lazy" />
            <div>
              <p className="kicker dark">{offer.ends}</p>
              <h2>{offer.title}</h2>
              <p className="muted">{offer.body}</p>
              <p className="offer-code">
                Code <strong>{offer.code}</strong>
              </p>
              <Link href="/shop" className="button button-dark">
                Shop now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
