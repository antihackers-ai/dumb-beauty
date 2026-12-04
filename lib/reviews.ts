export type Review = {
  id: number;
  slug: string;
  author: string;
  rating: number;
  body: string;
  createdAt: string;
};

const seededReviews: Review[] = [
  {
    id: 1,
    slug: "running-late-lip-oil",
    author: "Maya R.",
    rating: 5,
    body: "<b>Holy grail.</b> Put it on in a parking lot and got three compliments before lunch.",
    createdAt: "2026-11-02",
  },
  {
    id: 2,
    slug: "running-late-lip-oil",
    author: "Jordan P.",
    rating: 4,
    body: "Fig Jam is the perfect <i>my lips but better</i> shade. Wish it lasted through coffee.",
    createdAt: "2026-10-21",
  },
  {
    id: 3,
    slug: "nonchalant-blush-stick",
    author: "Priya K.",
    rating: 5,
    body: "Accidental Rose is <u>exactly</u> the flush I get after one flight of stairs.",
    createdAt: "2026-11-11",
  },
  {
    id: 4,
    slug: "barely-tried-tint",
    author: "Sam T.",
    rating: 4,
    body: "Sheer, light, smells like nothing. <b>Honey Hour</b> matched me on the first try.",
    createdAt: "2026-11-15",
  },
  {
    id: 5,
    slug: "ten-minute-glow-serum",
    author: "Ana L.",
    rating: 5,
    body: "My skin looks like I drink water. I do not drink water.",
    createdAt: "2026-10-30",
  },
];

const store: Review[] = [...seededReviews];
let nextId = seededReviews.length + 1;

export function listReviews(slug: string): Review[] {
  return store.filter((review) => review.slug === slug).sort((a, b) => b.id - a.id);
}

export function addReview(input: Omit<Review, "id" | "createdAt">): Review {
  const review: Review = {
    ...input,
    id: nextId++,
    createdAt: new Date().toISOString().slice(0, 10),
  };
  store.push(review);
  return review;
}
