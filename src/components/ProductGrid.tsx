import type { Product } from "../data/products";
import ProductCard from "./ProductCard";

// Two across on phones, four on desktop. Tight sideways gaps so the pieces lead.
export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-4 sm:gap-y-12 lg:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
