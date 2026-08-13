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