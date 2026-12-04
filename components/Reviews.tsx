"use client";

import { useState, type FormEvent } from "react";
import { stars } from "@/lib/format";
import type { Review } from "@/lib/reviews";

export default function Reviews({ slug, initialReviews }: { slug: string; initialReviews: Review[] }) {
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
      <div className="row-between">
        <h2>Reviews</h2>
        <button className="button button-ghost" onClick={() => setWriting(!writing)}>
          {writing ? "Cancel" : "Write a review"}
        </button>
      </div>

      {writing && (
        <form className="review-form" onSubmit={submit}>
          <label>
            Name
            <input name="author" required maxLength={60} placeholder="Alex M." />
          </label>
          <label>
            Rating
            <select name="rating" defaultValue="5">
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={value}>
                  {stars(value)}
                </option>
              ))}
            </select>
          </label>
          <label className="full">
            Review
            <textarea name="body" required rows={4} placeholder="Tell us how little effort it took." />
          </label>
          <p className="muted full small">You can use basic formatting like &lt;b&gt;bold&lt;/b&gt; and &lt;i&gt;italics&lt;/i&gt;.</p>
          <button type="submit" className="button button-primary">
            Post review
          </button>
        </form>
      )}
      {status && <p className="notice">{status}</p>}

      {reviews.length === 0 ? (
        <p className="muted">No reviews yet. Be the first to overshare.</p>
      ) : (
        <ul className="review-list">
          {reviews.map((review) => (
            <li key={review.id}>
              <div className="row-between">
                <strong>{review.author}</strong>
                <span className="muted small">{review.createdAt}</span>
              </div>
              <span className="rating">{stars(review.rating)}</span>
              <div className="review-body" dangerouslySetInnerHTML={{ __html: review.body }} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
