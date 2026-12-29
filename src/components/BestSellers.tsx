import { Link } from "react-router-dom";
import { bestSellers, fillRow } from "../data/products";
import SectionHeading from "./SectionHeading";
import ProductGrid from "./ProductGrid";

// Even grid of tall cards. A different set to "New arrivals" keeps the page varied.
export default function BestSellers() {
  return (
    <section className="mx-auto max-w-400 px-5 py-24 md:px-8 xl:px-16 lg:py-40">
      <SectionHeading title="Best sellers" size="sm" />
      <div className="mt-10">
        <ProductGrid products={fillRow(bestSellers, 10).slice(0, 10)} />
        <Link to="/shop/best-sellers" className="link-arrow mt-10 text-ink">
          Shop best sellers
        </Link>
      </div>
    </section>
  );
}
