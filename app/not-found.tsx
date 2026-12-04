import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container section confirmation">
      <h1>We looked everywhere</h1>
      <p className="muted">That page isn&apos;t here. Probably in another bag.</p>
      <Link href="/shop" className="button button-primary">
        Back to the shop
      </Link>
    </section>
  );
}
