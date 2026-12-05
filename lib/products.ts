export type Shade = { name: string; hex: string };

export type Category = "Lips" | "Face" | "Eyes" | "Skin";

export type Product = {
  slug: string;
  brand: string;
  name: string;
  category: Category;
  price: number;
  compareAt?: number;
  size: string;
  tagline: string;
  description: string;
  rating: number;
  reviewCount: number;
  shades: Shade[];
  isNew?: boolean;
};

export const categories: Category[] = ["Lips", "Face", "Eyes", "Skin"];

export const brands = ["DUMB COSMETICS", "LATE AGAIN", "NAP CLUB", "MEH SKIN", "SO-SO BEAUTY"];

export const brandStories: Record<string, string> = {
  "DUMB COSMETICS": "Our house line. Tints, blush and spray for people who own one brush and lost it.",
  "LATE AGAIN": "Lip oils and liners designed to be applied at red lights. Glossy, forgiving, impossible to overdo.",
  "NAP CLUB": "Concealer, patches and mascara for the chronically under-slept. Look rested, stay tired.",
  "MEH SKIN": "Skincare with three steps or fewer. Serums, SPF and cleansers that work while you scroll.",
  "SO-SO BEAUTY": "Cream shadows and bronzers you apply with one finger. Good enough is the whole point.",
};

export function brandSlug(brand: string): string {
  return brand.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");
}

export function findBrand(slug: string): string | undefined {
  return brands.find((brand) => brandSlug(brand) === slug);
}

export function brandPhoto(brand: string): string {
  return `/images/photos/brand-${brandSlug(brand)}.jpg`;
}

export const products: Product[] = [
  {
    slug: "running-late-lip-oil",
    brand: "LATE AGAIN",
    name: "Running Late Lip Oil",
    category: "Lips",
    price: 18,
    size: "0.2 oz / 6 mL",
    tagline: "Glossy in the car. Nobody has to know.",
    description:
      "A cushiony lip oil with a sheer wash of color. Swipe it on at a red light and look like you planned it.",
    rating: 4.7,
    reviewCount: 1284,
    shades: [
      { name: "Fig Jam", hex: "#8e2c48" },
      { name: "Peach Fuzz", hex: "#e8957a" },
      { name: "Clear Conscience", hex: "#f1d3cb" },
      { name: "Cherry Late", hex: "#b3122e" },
    ],
  },
  {
    slug: "barely-tried-tint",
    brand: "DUMB COSMETICS",
    name: "Barely Tried Skin Tint SPF 20",
    category: "Face",
    price: 32,
    size: "1 oz / 30 mL",
    tagline: "Skin, but on a good day.",
    description:
      "A weightless skin tint with a soft-focus finish. Three drops, two minutes, zero evidence of effort.",
    rating: 4.6,
    reviewCount: 932,
    shades: [
      { name: "1 Porcelain-ish", hex: "#f0d2bd" },
      { name: "3 Honey Hour", hex: "#d49b6d" },
      { name: "5 Toasted", hex: "#a46b45" },
      { name: "7 Espresso Shot", hex: "#64402d" },
    ],
    isNew: true,
  },
  {
    slug: "nonchalant-blush-stick",
    brand: "DUMB COSMETICS",
    name: "Nonchalant Cream Blush Stick",
    category: "Face",
    price: 24,
    size: "0.25 oz / 7 g",
    tagline: "The flush of someone who just jogged. You didn't.",
    description: "A creamy blush stick that melts into skin. Tap it on with your fingers, no brush, no plan.",
    rating: 4.8,
    reviewCount: 2210,
    shades: [
      { name: "Accidental Rose", hex: "#d4646f" },
      { name: "Sunburnt Apricot", hex: "#e2834f" },
      { name: "Berry Casual", hex: "#9c3553" },
    ],
  },
  {
    slug: "fake-sleep-concealer",
    brand: "NAP CLUB",
    name: "Fake Sleep Brightening Concealer",
    category: "Face",
    price: 26,
    size: "0.24 oz / 7 mL",
    tagline: "Eight hours, in a tube.",
    description: "A brightening concealer that hides the 2 a.m. scroll. Creases less than you do.",
    rating: 4.5,
    reviewCount: 811,
    shades: [
      { name: "Light Nap", hex: "#eccbb4" },
      { name: "Power Nap", hex: "#cf9672" },
      { name: "Deep Sleep", hex: "#85553a" },
    ],
  },
  {
    slug: "did-it-myself-brow-gel",
    brand: "SO-SO BEAUTY",
    name: "Did It Myself Tinted Brow Gel",
    category: "Eyes",
    price: 19,
    compareAt: 24,
    size: "0.13 oz / 4 mL",
    tagline: "Brows that look professionally done. They weren't.",
    description: "A tinted, flexible brow gel that holds every hair where you brushed it, even the stubborn one.",
    rating: 4.4,
    reviewCount: 604,
    shades: [
      { name: "Clear", hex: "#dcd6d0" },
      { name: "Soft Brown", hex: "#74503d" },
      { name: "Dark Roast", hex: "#3a2820" },
    ],
  },
  {
    slug: "overslept-eye-patches",
    brand: "NAP CLUB",
    name: "Overslept Depuffing Eye Patches",
    category: "Eyes",
    price: 22,
    size: "30 pairs",
    tagline: "Depuff while you pretend to be awake.",
    description:
      "Cooling hydrogel patches with caffeine and peptides. Ten minutes on your face, and nobody asks if you're tired.",
    rating: 4.3,
    reviewCount: 455,
    shades: [{ name: "Cucumber Mint", hex: "#a9d3bf" }],
  },
  {
    slug: "ten-minute-glow-serum",
    brand: "MEH SKIN",
    name: "Ten-Minute Glow Vitamin C Serum",
    category: "Skin",
    price: 38,
    size: "1 oz / 30 mL",
    tagline: "Glass skin with a short attention span.",
    description: "Vitamin C and niacinamide in a fast-absorbing serum. Glow first, read the ingredient list later.",
    rating: 4.7,
    reviewCount: 1530,
    shades: [{ name: "Citrus Glow", hex: "#efa93f" }],
  },
  {
    slug: "skipped-step-moisturizer",
    brand: "MEH SKIN",
    name: "Skipped Step Barrier Cream",
    category: "Skin",
    price: 34,
    size: "1.7 oz / 50 mL",
    tagline: "Does three steps so you can do one.",
    description: "A rich-but-not-greasy cream with ceramides and squalane. Your seven-step routine, minus six.",
    rating: 4.6,
    reviewCount: 978,
    shades: [{ name: "Cloud", hex: "#efe9e1" }],
  },
  {
    slug: "effortless-setting-spray",
    brand: "DUMB COSMETICS",
    name: "Effortless 16HR Setting Spray",
    category: "Face",
    price: 28,
    size: "3.4 oz / 100 mL",
    tagline: "Locks it in. Takes the credit.",
    description: "A fine mist that keeps makeup in place for sixteen hours, or until you rub your eyes.",
    rating: 4.5,
    reviewCount: 702,
    shades: [{ name: "Dewy", hex: "#c3dcea" }],
  },
  {
    slug: "no-mirror-eyeshadow-duo",
    brand: "SO-SO BEAUTY",
    name: "No Mirror Cream Eyeshadow Duo",
    category: "Eyes",
    price: 27,
    size: "0.1 oz / 3 g",
    tagline: "Two shades. Impossible to mess up.",
    description: "A cream-to-powder duo designed to be applied with one finger, in the dark, in a hurry.",
    rating: 4.4,
    reviewCount: 389,
    shades: [
      { name: "Champagne Problems", hex: "#d6b392" },
      { name: "Smoked Plum", hex: "#6a3e53" },
    ],
    isNew: true,
  },
  {
    slug: "low-battery-mascara",
    brand: "NAP CLUB",
    name: "Low Battery Lengthening Mascara",
    category: "Eyes",
    price: 24,
    size: "0.3 oz / 9 mL",
    tagline: "Lashes at 100%. You at 4%.",
    description: "A lengthening, smudge-proof mascara that survives yawning, crying and one more episode.",
    rating: 4.6,
    reviewCount: 3021,
    shades: [
      { name: "Blackout", hex: "#141414" },
      { name: "Brown Out", hex: "#3d2a22" },
    ],
  },
  {
    slug: "snooze-button-lip-mask",
    brand: "NAP CLUB",
    name: "Snooze Button Overnight Lip Mask",
    category: "Lips",
    price: 20,
    compareAt: 25,
    size: "0.7 oz / 20 g",
    tagline: "Hit snooze. Wake up soft.",
    description: "A thick, balmy overnight mask with shea and berry extracts. Apply, sleep, ignore your alarm.",
    rating: 4.7,
    reviewCount: 1876,
    shades: [{ name: "Berry", hex: "#c24d6c" }],
  },
  {
    slug: "good-enough-bronzer",
    brand: "SO-SO BEAUTY",
    name: "Good Enough Matte Bronzer",
    category: "Face",
    price: 30,
    size: "0.31 oz / 9 g",
    tagline: "Vacation face, no vacation.",
    description: "A soft matte bronzer that blends itself. Sweep it where the sun would hit, if you went outside.",
    rating: 4.5,
    reviewCount: 640,
    shades: [
      { name: "Staycation", hex: "#b98059" },
      { name: "Layover", hex: "#8a5a3b" },
    ],
    isNew: true,
  },
  {
    slug: "weekend-face-spf",
    brand: "MEH SKIN",
    name: "Weekend Face Daily SPF 40",
    category: "Skin",
    price: 29,
    size: "1.7 oz / 50 mL",
    tagline: "Sunscreen you'll actually remember.",
    description: "A weightless, invisible SPF 40 that doubles as a primer. No white cast, no excuses.",
    rating: 4.8,
    reviewCount: 2455,
    shades: [{ name: "Invisible", hex: "#f2c94c" }],
  },
  {
    slug: "five-more-minutes-cleanser",
    brand: "MEH SKIN",
    name: "Five More Minutes Gel Cleanser",
    category: "Skin",
    price: 24,
    size: "5 oz / 150 mL",
    tagline: "Washes off the day you didn't have.",
    description: "A gentle gel cleanser that removes sunscreen and makeup in one pass. Doesn't strip, doesn't judge.",
    rating: 4.6,
    reviewCount: 1102,
    shades: [{ name: "Fresh", hex: "#8cc5b4" }],
  },
  {
    slug: "group-chat-lip-liner",
    brand: "LATE AGAIN",
    name: "Group Chat Lip Liner",
    category: "Lips",
    price: 16,
    size: "0.04 oz / 1.2 g",
    tagline: "Defined lips. Undefined plans.",
    description: "A creamy, long-wear liner that doesn't drag. Overline a little, deny everything.",
    rating: 4.5,
    reviewCount: 927,
    shades: [
      { name: "Typing...", hex: "#a8605a" },
      { name: "Left On Read", hex: "#7c3a3f" },
      { name: "Muted", hex: "#c48a7c" },
    ],
    isNew: true,
  },
];

export const categoryPhotos: Record<Category, string> = {
  Lips: "/images/photos/editorial-lips.jpg",
  Face: "/images/photos/campaign-blush.jpg",
  Eyes: "/images/photos/editorial-eyes.jpg",
  Skin: "/images/photos/editorial-skin.jpg",
};

export function productPhoto(product: Product): string {
  return `/images/photos/${product.slug}.jpg`;
}

export function findProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
