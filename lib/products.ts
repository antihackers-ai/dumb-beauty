export type Shade = { name: string; hex: string };

export type Shape = "dropper" | "tube" | "stick" | "jar" | "compact" | "mist";

export type Category = "Lips" | "Face" | "Eyes" | "Skin";

export type Product = {
  slug: string;
  name: string;
  category: Category;
  price: number;
  shape: Shape;
  tagline: string;
  description: string;
  rating: number;
  reviewCount: number;
  shades: Shade[];
  badge?: string;
  backdrop: string;
};

export const categories: Category[] = ["Lips", "Face", "Eyes", "Skin"];

export const products: Product[] = [
  {
    slug: "running-late-lip-oil",
    name: "Running Late Lip Oil",
    category: "Lips",
    price: 18,
    shape: "tube",
    tagline: "Glossy in the car. Nobody has to know.",
    description:
      "A cushiony lip oil with a sheer wash of color. Swipe it on at a red light and look like you planned it.",
    rating: 4.7,
    reviewCount: 1284,
    shades: [
      { name: "Fig Jam", hex: "#9b3b52" },
      { name: "Peach Fuzz", hex: "#f0a58a" },
      { name: "Clear Conscience", hex: "#f3d9d2" },
    ],
    badge: "Bestseller",
    backdrop: "#f6e1dc",
  },
  {
    slug: "barely-tried-tint",
    name: "Barely Tried Tint",
    category: "Face",
    price: 32,
    shape: "dropper",
    tagline: "Skin, but on a good day.",
    description:
      "A weightless skin tint with a soft-focus finish. Three drops, two minutes, zero evidence of effort.",
    rating: 4.6,
    reviewCount: 932,
    shades: [
      { name: "Porcelain-ish", hex: "#f2d6c2" },
      { name: "Honey Hour", hex: "#d9a477" },
      { name: "Toasted", hex: "#a8714b" },
      { name: "Espresso Shot", hex: "#6b4330" },
    ],
    badge: "New",
    backdrop: "#f3e6d8",
  },
  {
    slug: "nonchalant-blush-stick",
    name: "Nonchalant Blush Stick",
    category: "Face",
    price: 24,
    shape: "stick",
    tagline: "The flush of someone who just jogged. You didn't.",
    description:
      "A creamy blush stick that melts into skin. Tap it on with your fingers, no brush, no plan.",
    rating: 4.8,
    reviewCount: 2210,
    shades: [
      { name: "Accidental Rose", hex: "#d9737f" },
      { name: "Sunburnt Apricot", hex: "#e38c62" },
      { name: "Berry Casual", hex: "#a8435e" },
    ],
    badge: "Bestseller",
    backdrop: "#f7dcdf",
  },
  {
    slug: "fake-sleep-concealer",
    name: "Fake Sleep Concealer",
    category: "Face",
    price: 26,
    shape: "tube",
    tagline: "Eight hours, in a tube.",
    description:
      "A brightening concealer that hides the 2 a.m. scroll. Creases less than you do.",
    rating: 4.5,
    reviewCount: 811,
    shades: [
      { name: "Light Nap", hex: "#f0d2bd" },
      { name: "Power Nap", hex: "#d6a07c" },
      { name: "Deep Sleep", hex: "#8f5d40" },
    ],
    backdrop: "#efe4dc",
  },
  {
    slug: "did-it-myself-brow-gel",
    name: "Did It Myself Brow Gel",
    category: "Eyes",
    price: 19,
    shape: "tube",
    tagline: "Brows that look professionally done. They weren't.",
    description:
      "A tinted, flexible brow gel that holds every hair where you brushed it, even the stubborn one.",
    rating: 4.4,
    reviewCount: 604,
    shades: [
      { name: "Clear", hex: "#e9e2dc" },
      { name: "Soft Brown", hex: "#7a5642" },
      { name: "Dark Roast", hex: "#3d2a22" },
    ],
    backdrop: "#e8e1ea",
  },
  {
    slug: "overslept-eye-patches",
    name: "Overslept Eye Patches",
    category: "Eyes",
    price: 22,
    shape: "jar",
    tagline: "Depuff while you pretend to be awake.",
    description:
      "Cooling hydrogel patches with caffeine and peptides. Ten minutes in the jar on your counter, ten on your face.",
    rating: 4.3,
    reviewCount: 455,
    shades: [{ name: "Cucumber Mint", hex: "#b9dccb" }],
    backdrop: "#dfeee6",
  },
  {
    slug: "ten-minute-glow-serum",
    name: "Ten-Minute Glow Serum",
    category: "Skin",
    price: 38,
    shape: "dropper",
    tagline: "Glass skin with a short attention span.",
    description:
      "Vitamin C and niacinamide in a fast-absorbing serum. Glow first, read the ingredient list later.",
    rating: 4.7,
    reviewCount: 1530,
    shades: [{ name: "Citrus Glow", hex: "#f4b860" }],
    badge: "Bestseller",
    backdrop: "#faead1",
  },
  {
    slug: "skipped-step-moisturizer",
    name: "Skipped Step Moisturizer",
    category: "Skin",
    price: 34,
    shape: "jar",
    tagline: "Does three steps so you can do one.",
    description:
      "A rich-but-not-greasy cream with ceramides and squalane. Your seven-step routine, minus six.",
    rating: 4.6,
    reviewCount: 978,
    shades: [{ name: "Cloud", hex: "#f4efe9" }],
    backdrop: "#ece8f2",
  },
  {
    slug: "effortless-setting-spray",
    name: "Effortless Setting Spray",
    category: "Skin",
    price: 28,
    shape: "mist",
    tagline: "Locks it in. Takes the credit.",
    description:
      "A fine mist that keeps makeup in place for sixteen hours, or until you rub your eyes.",
    rating: 4.5,
    reviewCount: 702,
    shades: [{ name: "Dewy", hex: "#cfe3ef" }],
    backdrop: "#e1ecf2",
  },
  {
    slug: "no-mirror-eyeshadow-duo",
    name: "No Mirror Eyeshadow Duo",
    category: "Eyes",
    price: 27,
    shape: "compact",
    tagline: "Two shades. Impossible to mess up.",
    description:
      "A cream-to-powder duo designed to be applied with one finger, in the dark, in a hurry.",
    rating: 4.4,
    reviewCount: 389,
    shades: [
      { name: "Champagne Problems", hex: "#d9b99b" },
      { name: "Smoked Plum", hex: "#6e4256" },
    ],
    badge: "New",
    backdrop: "#efe2e8",
  },
];

export function findProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
