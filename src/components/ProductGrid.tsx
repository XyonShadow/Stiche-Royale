import type { Product } from "../data/products";
import ProductCard from "./ProductCard";

// Two across on phones, 3 / 4 / 5 as the screen widens (the same steps Ziva uses). Tight sideways gaps so the pieces lead.
export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-[min(3rem,calc(1.5rem+2vw))] sm:gap-x-4 md:grid-cols-3 xl:grid-cols-4 min-[1400px]:grid-cols-5">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
