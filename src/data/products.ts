// ---------------------------------------------------------------------------
// PRODUCTS
// To add a product: copy one object in `products`, give it a unique `id`,
// and fill in the fields. Every page (shop, search, collections, wishlist,
// cart, checkout) reads from this single list.
// ---------------------------------------------------------------------------

export type ShopSection = "men" | "women" | "native" | "accessories" | "occasion";

export type Product = {
  id: string;
  name: string;
  /** Display label, e.g. "Men - Outerwear" */
  category: string;
  /** Which shop page this appears on */
  section: ShopSection;
  price: number;
  /** Set higher than `price` to show a strike-through and list it on the Sale page */
  compareAtPrice?: number;
  image: string;
  imageAlt: string;
  /** Extra gallery images (optional). The main image is always shown first. */
  gallery?: string[];
  tag?: "New" | "Best Seller" | "Limited";
  description: string;
  details: string[];
  sizes: string[];
  colors?: { name: string; hex: string }[];
  /** Slug of a collection in `collections` below */
  collection?: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  inStock?: boolean;
};

export type CategoryId = "cat-men" | "cat-women" | "cat-native" | "cat-custom";

type Category = {
  id: CategoryId;
  name: string;
  image: string;
  imageAlt: string;
  gridClass: string;
  to: string;
};

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const CLOTHING_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

// Placeholder details. Replace with each product's real specs.
const COMMON_DETAILS = ["Dry clean recommended", "Ships from Kano"];

export const products: Product[] = [
  {
    id: "na-1",
    name: "Sterling Wool Overcoat",
    category: "Men - Outerwear",
    section: "men",
    price: 285000,
    image: img("photo-1618886614638-80e3c103d31a"),
    imageAlt: "Sterling wool overcoat in charcoal",
    tag: "New",
    isNew: true,
    collection: "the-classics",
    description:
      "A long, clean-lined overcoat cut from a dense wool blend. Structured through the shoulder and relaxed through the body, it layers easily over tailoring or knitwear.",
    details: ["Wool blend, fully lined", "Notch lapel, two-button front", ...COMMON_DETAILS],
    sizes: CLOTHING_SIZES,
    colors: [{ name: "Charcoal", hex: "#3b3b42" }],
  },
  {
    id: "na-2",
    name: "Aria Draped Column Gown",
    category: "Women - Gowns",
    section: "occasion",
    price: 195000,
    image: img("photo-1568252542512-9fe8fe9c87bb"),
    imageAlt: "Aria draped column gown",
    tag: "New",
    isNew: true,
    collection: "occasion",
    description:
      "A floor-length column gown with soft draping through the bodice. Designed to move beautifully for weddings, receptions and evenings that deserve something special.",
    details: ["Fluid crepe, lined", "Concealed back zip", ...COMMON_DETAILS],
    sizes: CLOTHING_SIZES,
    colors: [{ name: "Aubergine", hex: "#4a1f5e" }],
  },
  {
    id: "na-3",
    name: "Marchetti Tailored Suit",
    category: "Men - Suiting",
    section: "men",
    price: 148000,
    image: img("photo-1617137968427-85924c800a22"),
    imageAlt: "Marchetti tailored suit",
    tag: "New",
    isNew: true,
    collection: "occasion",
    description:
      "A sharply tailored two-piece with a clean shoulder line and a trouser cut to break softly at the shoe. Made for the boardroom, the aisle and everything between.",
    details: ["Two-piece, half canvassed", "Single-breasted, two-button", ...COMMON_DETAILS],
    sizes: CLOTHING_SIZES,
    colors: [{ name: "Midnight", hex: "#1c1c2e" }],
  },
  {
    id: "na-4",
    name: "Noor Structured Blazer",
    category: "Women - Outerwear",
    section: "women",
    price: 240000,
    image: img("photo-1571513722275-4b41940f54b8"),
    imageAlt: "Noor structured blazer",
    tag: "New",
    isNew: true,
    collection: "new-season",
    description:
      "A sculpted blazer with strong shoulders and a nipped waist. Wear it with matching trousers or throw it over a dress for instant polish.",
    details: ["Structured crepe, lined", "Double-breasted", ...COMMON_DETAILS],
    sizes: CLOTHING_SIZES,
  },
  {
    id: "bs-1",
    name: "Hendrix Two-Piece Suit",
    category: "Men - Suiting",
    section: "men",
    price: 132000,
    image: img("photo-1622497170185-5d668f816a56"),
    imageAlt: "Hendrix two-piece suit",
    tag: "Best Seller",
    isBestSeller: true,
    collection: "the-classics",
    description:
      "Our most requested suit: a modern slim fit in a breathable weave that stays sharp from morning meetings to late evenings.",
    details: ["Two-piece, partially lined", "Slim fit", ...COMMON_DETAILS],
    sizes: CLOTHING_SIZES,
  },
  {
    id: "bs-2",
    name: "Elowen Floral Coat",
    category: "Women - Outerwear",
    section: "women",
    price: 176000,
    image: img("photo-1564485377539-4af72d1f6a2f"),
    imageAlt: "Elowen floral coat",
    tag: "Best Seller",
    isBestSeller: true,
    collection: "new-season",
    description:
      "A longline coat in a painterly floral print. Lightweight enough for the season, striking enough to be the centre of the outfit.",
    details: ["Printed twill, lined", "Open front with side pockets", ...COMMON_DETAILS],
    sizes: CLOTHING_SIZES,
  },
  {
    id: "bs-3",
    name: "Dorian Crewneck Essential",
    category: "Men - Basics",
    section: "men",
    price: 158000,
    image: img("photo-1622519407650-3df9883f76a5"),
    imageAlt: "Dorian crewneck essential",
    tag: "Best Seller",
    isBestSeller: true,
    collection: "the-classics",
    description:
      "A fine-gauge crewneck knit that works under a blazer or on its own. Soft against the skin and built to last through years of wear.",
    details: ["Fine-gauge knit", "Ribbed collar, cuffs and hem", "Machine wash cold, dry flat"],
    sizes: CLOTHING_SIZES,
  },
  {
    id: "bs-4",
    name: "Camille Knit Set",
    category: "Women - Contemporary",
    section: "women",
    price: 168000,
    image: img("photo-1508853363419-a9263d752c59"),
    imageAlt: "Camille knit set",
    tag: "Best Seller",
    isBestSeller: true,
    collection: "new-season",
    description:
      "A coordinated knit top and skirt in a soft, structured rib. Effortless on its own, easy to mix with other pieces in your wardrobe.",
    details: ["Two-piece knit set", "Stretch rib, comfortable fit", "Hand wash cold, dry flat"],
    sizes: CLOTHING_SIZES,
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);

export const newArrivals: Product[] = products.filter((p) => p.isNew);
export const bestSellers: Product[] = products.filter((p) => p.isBestSeller);
export const saleProducts: Product[] = products.filter(
  (p) => p.compareAtPrice && p.compareAtPrice > p.price,
);

export const searchProducts = (query: string): Product[] => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter((p) =>
    [p.name, p.category, p.description, p.tag ?? ""].some((field) => field.toLowerCase().includes(q)),
  );
};

// ---------------------------------------------------------------------------
// COLLECTIONS
// ---------------------------------------------------------------------------

export type Collection = {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const collections: Collection[] = [
  {
    id: "fc-1",
    slug: "new-season",
    name: "New Season",
    description: "New cuts and textures for the season ahead.",
    image: img("photo-1526510747491-58f928ec870f"),
    imageAlt: "Model wearing contemporary fashion",
  },
  {
    id: "fc-2",
    slug: "the-classics",
    name: "The Classics",
    description: "Well-cut pieces you'll come back to again and again.",
    image: img("photo-1770529933718-0086058fef64"),
    imageAlt: "Model wearing refined tailored clothing",
  },
  {
    id: "fc-3",
    slug: "occasion",
    name: "Occasion",
    description: "For weddings, celebrations, and nights worth dressing for.",
    image: img("photo-1568251188392-ae32f898cb3b"),
    imageAlt: "Woman wearing elegant occasion wear",
  },
];

// Kept for components that still import the old name.
export const featuredCollections = collections;

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);

// ---------------------------------------------------------------------------
// HOME PAGE CATEGORY TILES
// ---------------------------------------------------------------------------

export const categories: Category[] = [
  {
    id: "cat-men",
    name: "Men",
    image: img("photo-1622497170185-5d668f816a56"),
    imageAlt: "Menswear",
    gridClass: "row-span-2",
    to: "/shop/men",
  },
  {
    id: "cat-women",
    name: "Women",
    image: img("photo-1524504388940-b1c1722653e1"),
    imageAlt: "Womenswear",
    gridClass: "",
    to: "/shop/women",
  },
  {
    id: "cat-native",
    name: "Native",
    image: img("photo-1589199051916-92cd36b97ffa"),
    imageAlt: "Native wear",
    gridClass: "",
    to: "/shop/native",
  },
  {
    id: "cat-custom",
    name: "Custom / Bespoke",
    image: img("photo-1600091166971-7f9faad6c1e2"),
    imageAlt: "Bespoke tailoring",
    gridClass: "col-span-2",
    to: "/bespoke",
  },
];

/** Pads a short list with other products so homepage rows always look full. */
export function fillRow(list: Product[], min = 6): Product[] {
  const ids = new Set(list.map((p) => p.id));
  return [...list, ...products.filter((p) => !ids.has(p.id))].slice(0, Math.max(min, list.length));
}
