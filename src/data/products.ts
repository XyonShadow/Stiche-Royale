export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  imageAlt: string;
  tag?: "New" | "Best Seller" | "Limited";
};

export type CategoryId = "cat-men" | "cat-women" | "cat-native" | "cat-custom";

type Category = {
  id: CategoryId;
  name: string;
  image: string;
  imageAlt: string;
  gridClass: string;
};

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const newArrivals: Product[] = [
  {
    id: "na-1",
    name: "Sterling Wool Overcoat",
    category: "Men - Outerwear",
    price: 285000,
    image: img("photo-1618886614638-80e3c103d31a"),
    imageAlt: "",
    tag: "New",
  },
  {
    id: "na-2",
    name: "Aria Draped Column Gown",
    category: "Women - Gowns",
    price: 195000,
    image: img("photo-1568252542512-9fe8fe9c87bb"),
    imageAlt: "",
    tag: "New",
  },
  {
    id: "na-3",
    name: "Marchetti Tailored Suit",
    category: "Men - Suiting",
    price: 148000,
    image: img("photo-1617137968427-85924c800a22"),
    imageAlt: "",
    tag: "New",
  },
  {
    id: "na-4",
    name: "Noor Structured Blazer",
    category: "Women - Outerwear",
    price: 240000,
    image: img("photo-1571513722275-4b41940f54b8"),
    imageAlt: "",
    tag: "New",
  },
];

export const bestSellers: Product[] = [
  {
    id: "bs-1",
    name: "Hendrix Two-Piece Suit",
    category: "Men - Suiting",
    price: 132000,
    image: img("photo-1622497170185-5d668f816a56"),
    imageAlt: "",
    tag: "Best Seller",
  },
  {
    id: "bs-2",
    name: "Elowen Floral Coat",
    category: "Women - Outerwear",
    price: 176000,
    image: img("photo-1564485377539-4af72d1f6a2f"),
    imageAlt: "",
    tag: "Best Seller",
  },
  {
    id: "bs-3",
    name: "Dorian Crewneck Essential",
    category: "Men - Basics",
    price: 158000,
    image: img("photo-1622519407650-3df9883f76a5"),
    imageAlt: "",
    tag: "Best Seller",
  },
  {
    id: "bs-4",
    name: "Camille Knit Set",
    category: "Women - Contemporary",
    price: 168000,
    image: img("photo-1508853363419-a9263d752c59"),
    imageAlt: "",
    tag: "Best Seller",
  },
];

export const featuredCollections = [
  {
    id: "fc-1",
    name: "New Season",
    description: "New cuts and textures for the season ahead.",
    image: img("photo-1526510747491-58f928ec870f"),
    imageAlt: "Model wearing contemporary fashion",
  },
  {
    id: "fc-2",
    name: "The Classics",
    description: "Well-cut pieces you'll come back to again and again.",
    image: img("photo-1770529933718-0086058fef64"),
    imageAlt: "Model wearing refined tailored clothing",
  },
  {
    id: "fc-3",
    name: "Occasion",
    description: "For weddings, celebrations, and nights worth dressing for.",
    image: img("photo-1568251188392-ae32f898cb3b"),
    imageAlt: "Woman wearing elegant occasion wear",
  },
];

export const categories : Category[] = [
  {
    id: "cat-men",
    name: "Men",
    image: img("photo-1622497170185-5d668f816a56"),
    imageAlt: "",
    gridClass: "row-span-2",
  },
  {
    id: "cat-women",
    name: "Women",
    image: img("photo-1524504388940-b1c1722653e1"),
    imageAlt: "",
    gridClass: "",
  },
  {
    id: "cat-native",
    name: "Native",
    image: img("photo-1589199051916-92cd36b97ffa"),
    imageAlt: "",
    gridClass: "",
  },
  {
    id: "cat-custom",
    name: "Custom / Bespoke",
    image: img("photo-1600091166971-7f9faad6c1e2"),
    imageAlt: "",
    gridClass: "col-span-2",
  },
];