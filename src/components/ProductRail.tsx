import type { Product } from "../data/products";
import ProductGrid from "./ProductGrid";

// Kept as a named wrapper so homepage sections read clearly.
export default function ProductRail({ products }: { products: Product[] }) {
  return (
    <div className="mt-6">
      <ProductGrid products={products} />
    </div>
  );
}
