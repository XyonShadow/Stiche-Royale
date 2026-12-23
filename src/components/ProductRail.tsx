import type { Product } from "../data/products";
import ProductCard from "./ProductCard";

type ProductRailProps = {
  products: Product[];
  dark?: boolean;
};

// Swipeable row on phones, a four-column grid on desktop.
export default function ProductRail({ products, dark = false }: ProductRailProps) {
  return (
    <div className="no-scrollbar -mx-6 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 sm:overflow-visible sm:px-0 lg:grid-cols-4">
      {products.map((product) => (
        <div key={product.id} className="w-[68%] shrink-0 snap-start sm:w-auto">
          <ProductCard product={product} dark={dark} />
        </div>
      ))}
    </div>
  );
}
