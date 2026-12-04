"use client";

import { useState, type FormEvent } from "react";
import Stars from "./Stars";
import type { Review } from "@/lib/reviews";

type Props = { slug: string; rating: number; reviewCount: number; initialReviews: Review[] };

function distribution(rating: number): number[] {
  const five = Math.round((rating - 3.6) * 55);
  const four = Math.round((100 - five) * 0.62);
  const three = Math.round((100 - five - four) * 0.55);
  const two = Math.round((100 - five - four - three) * 0.5);
  return [five, four, three, two, Math.max(0, 100 - five - four - three - two)];
}

export default function Reviews({ slug, rating, reviewCount, initialReviews }: Props) {
  const [reviews, setReviews] = useState(initialReviews);
  const [status, setStatus] = useState<string | null>(null);
  const [writing, setWriting] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const response = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug,
        author: form.get("author"),
        rating: form.get("rating"),
        body: form.get("body"),
      }),
    });
    const result = await response.json();
    if (!response.ok) {
      setStatus(result.error);
      return;
    }
    setReviews([result, ...reviews]);
    setStatus("Thanks! Your review is live.");
    setWriting(false);
    formElement.reset();
  };

  return (
    <section className="reviews" id="reviews">
      <h2>Ratings & Reviews ({reviewCount.toLocaleString()})</h2>
      <div className="review-summary">
        <div className="histogram">
          {distribution(rating).map((percent, index) => (
            <div key={index} className="histogram-row">
              <span>{5 - index} ★</span>
              <span className="bar">
                <span style={{ width: `${percent}%` }} />
              </span>
              <span className="muted">{Math.round((percent / 100) * reviewCount).toLocaleString()}</span>
            </div>
          ))}
        </div>
        <div className="average">
          <strong>{rating.toFixed(1)}</strong>
          <Stars rating={rating} />
          <span className="muted">{reviewCount.toLocaleString()} reviews</span>
        </div>
        <div className="review-cta">
          <p>
            <strong>{Math.round(rating * 19)}%</strong> of customers recommend this product
          </p>
          <button className="button button-dark" onClick={() => setWriting(!writing)}>
            {writing ? "Cancel" : "Write a Review"}
          </button>
        </div>
      </div>

      {writing && (
        <form className="review-form" onSubmit={submit}>
          <label>
            Nickname
            <input name="author" required maxLength={60} placeholder="glowgetter22" />
          </label>
          <label>
            Overall rating
            <select name="rating" defaultValue="5">
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={value}>
                  {value} star{value > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </label>
          <label className="full">
            Review
            <textarea name="body" required rows={4} placeholder="What did you like or dislike?" />
          </label>
          <p className="muted full small">Basic formatting like &lt;b&gt;bold&lt;/b&gt; and &lt;i&gt;italics&lt;/i&gt; is supported.</p>
          <button type="submit" className="button button-dark">
            Post Review
          </button>
        </form>
      )}
      {status && <p className="notice">{status}</p>}

      <ul className="review-list">
        {reviews.map((review) => (
          <li key={review.id}>
            <div className="reviewer">
              <strong>{review.author}</strong>
              <span className="muted small">Verified purchase</span>
            </div>
            <div>
              <div className="review-head">
                <Stars rating={review.rating} />
                <span className="muted small">{review.createdAt}</span>
              </div>
              <div className="review-body" dangerouslySetInnerHTML={{ __html: review.body }} />
              <p className="helpful muted small">Helpful? Yes (12) · No (1)</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
