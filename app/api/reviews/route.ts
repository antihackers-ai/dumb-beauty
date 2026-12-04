import { NextResponse } from "next/server";
import { addReview, listReviews } from "@/lib/reviews";

// Stored XSS stays off on the public copy; only the scanner-only copy sets LIVE_FLAWS=true.
const reviewsOpen = process.env.LIVE_FLAWS === "true" || process.env.NODE_ENV !== "production";

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  return NextResponse.json(listReviews(slug));
}

export async function POST(request: Request) {
  if (!reviewsOpen) {
    return NextResponse.json({ error: "Reviews are read-only on this sample." }, { status: 403 });
  }
  const input = await request.json();
  if (!input.slug || !input.body || !input.author) {
    return NextResponse.json({ error: "Name and review are required." }, { status: 400 });
  }
  const review = addReview({
    slug: String(input.slug),
    author: String(input.author).slice(0, 60),
    rating: Math.min(5, Math.max(1, Number(input.rating) || 5)),
    body: String(input.body),
  });
  return NextResponse.json(review, { status: 201 });
}
