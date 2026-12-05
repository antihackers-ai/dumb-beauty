import Link from "next/link";

const stores = [
  { city: "Los Angeles", name: "dumb.beauty Westfield Century", address: "10250 Santa Monica Blvd", hours: "10am – 9pm" },
  { city: "New York", name: "dumb.beauty SoHo", address: "512 Broadway", hours: "10am – 9pm" },
  { city: "Chicago", name: "dumb.beauty Michigan Ave", address: "830 N Michigan Ave", hours: "10am – 8pm" },
  { city: "Austin", name: "dumb.beauty South Congress", address: "1500 S Congress Ave", hours: "11am – 8pm" },
  { city: "Seattle", name: "dumb.beauty Pike Place", address: "1st Ave & Pike St", hours: "10am – 7pm" },
  { city: "Miami", name: "dumb.beauty Brickell City Centre", address: "701 S Miami Ave", hours: "10am – 9pm" },
];

export default function StoresPage() {
  return (
    <div className="page">
      <nav className="breadcrumb">
        <Link href="/">Home</Link> / <span>Stores</span>
      </nav>
      <h1 className="page-title">Find a store</h1>
      <p className="page-intro">Free shade matching and five-minute makeovers. Addresses are made up, so please don&apos;t drive there.</p>
      <form className="search store-search">
        <input placeholder="City, state or ZIP" aria-label="Search stores" />
      </form>
      <div className="store-list">
        {stores.map((store) => (
          <div key={store.name} className="store">
            <p className="kicker dark">{store.city}</p>
            <h3>{store.name}</h3>
            <p className="muted">{store.address}</p>
            <p className="small">Open today {store.hours}</p>
            <div className="store-services">
              <span>Shade matching</span>
              <span>Makeovers</span>
              <span>Same-day pickup</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
