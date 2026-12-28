import { Link } from "react-router-dom";
import { bestSellers, fillRow } from "../data/products";
import SectionHeading from "./SectionHeading";
import ProductRail from "./ProductRail";

export default function BestSellers() {
  return (
    <section className="mx-auto max-w-400 px-5 py-14 md:px-8 xl:px-16 lg:py-26">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading title="Best sellers" size="sm" />
        <Link to="/shop/best-sellers" className="text-[14px] text-ink underline underline-offset-4 hover:text-royal">
          View all
        </Link>
      </div>
      <ProductRail products={fillRow(bestSellers)} />
    </section>
  );
}
