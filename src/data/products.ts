export type CategoryId = "cat-men" | "cat-women" | "cat-native" | "cat-custom";

type Category = {
  id: CategoryId;
  name: string;
  image: string;
  imageAlt: string;
  gridClass: string;
};

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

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