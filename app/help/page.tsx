import Link from "next/link";
import PageHero from "@/components/PageHero";

const topics = [
  ["Orders", "Track, change or cancel an order"],
  ["Shipping", "Delivery times, costs and carriers"],
  ["Returns", "Free returns within 60 days"],
  ["Dumb Perks", "Points, tiers and birthday gifts"],
  ["Payments", "Cards, gift cards and installments"],
  ["Account", "Password, email and preferences"],
];

const questions = [
  ["Where is my order?", "Most orders ship within one business day. You'll get a tracking link by email once it leaves the warehouse."],
  ["Can I return something I opened?", "Yes. Opened, swatched or tried, return it within 60 days for a refund to your original payment."],
  ["Can I use more than one promo code?", "One code per order. The checkout page enforces this, and we trust it completely."],
  ["Do you test on animals?", "No. Every product in this fictional universe is vegan and cruelty-free."],
  ["How do I find my shade?", "Use the color swatches on each product page, or ask an advisor at any store."],
];

export default function HelpPage() {
  return (
    <>
      <PageHero image="/images/photos/help-hero.jpg" kicker="Help Center" title="How can we help?">
        <form action="/help" className="search hero-search">
          <input name="q" placeholder="Search help articles" aria-label="Search help" />
        </form>
      </PageHero>
      <div className="page">
        <section className="row-section">
          <div className="topic-grid">
            {topics.map(([title, body]) => (
              <a key={title} href={`#${title.toLowerCase().replace(/\s+/g, "-")}`} className="topic">
                <h3>{title}</h3>
                <p>{body}</p>
              </a>
            ))}
          </div>
        </section>
        <section className="row-section details" id="shipping">
          <h2 className="section-title">Frequently asked questions</h2>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
        <section className="row-section contact-grid" id="contact">
          <div>
            <h3>Chat with us</h3>
            <p className="muted">Every day, 8am to 10pm ET. Average wait: less time than your skincare routine.</p>
          </div>
          <div>
            <h3>Call</h3>
            <p className="muted">1-800-555-0199 (a sample number)</p>
          </div>
          <div>
            <h3>Visit a store</h3>
            <p className="muted">
              Free makeovers and shade matching. <Link href="/stores" className="text-underline">Find a store</Link>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
