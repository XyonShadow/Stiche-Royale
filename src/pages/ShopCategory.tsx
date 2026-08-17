import { useParams } from "react-router-dom";
import { newArrivals, bestSellers } from "../data/products";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

const TITLES: Record<string, string> = {
  men: "Men",
  women: "Women",
  collections: "Collections",
  new: "New Arrivals",
  bridal: "Bridal & Occasion",
  accessories: "Accessories",
};

const DESCRIPTIONS: Record<string, string> = {
  men: "Refined tailoring and considered pieces made for the modern wardrobe.",
  women: "Elegant pieces designed with thoughtful detail and effortless character.",
  collections: "Explore our latest collections, from refined tailoring to occasion dressing.",
  new: "The latest pieces to arrive at Stiche Royale.",
  bridal: "Thoughtfully made pieces for weddings, celebrations, and unforgettable occasions.",
  accessories: "The finishing details that complete the look.",
};

export default function ShopCategory() {
  const { slug = "" } = useParams();

  const title = TITLES[slug] ?? "Shop";
  const description =
    DESCRIPTIONS[slug] ??
    "Explore thoughtfully made pieces designed with quality, character, and effortless style.";

  const products = [...newArrivals, ...bestSellers];

  return (
    <div className="pt-32">
      <div className="mx-auto max-w-350 px-6 py-16 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="Shop"
            title={title}
            description={description}
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}