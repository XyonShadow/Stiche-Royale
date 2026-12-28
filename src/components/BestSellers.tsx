import { Link } from "react-router-dom";
import { bestSellers } from "../data/products";
import SectionHeading from "./SectionHeading";
import ProductRail from "./ProductRail";

export default function BestSellers() {
  return (
    <section className="mx-auto max-w-400 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading title="Best sellers" size="sm" />
        <Link to="/shop/best-sellers" className="text-[14px] text-ink underline underline-offset-4 hover:text-royal">
          View all
        </Link>
      </div>
      <ProductRail products={bestSellers} />
    </section>
  );
}
