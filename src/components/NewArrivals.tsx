import { Link } from "react-router-dom";
import { newArrivals, fillRow } from "../data/products";
import SectionHeading from "./SectionHeading";
import ProductRail from "./ProductRail";

export default function NewArrivals() {
  return (
    <section className="mx-auto max-w-400 px-5 pb-14 pt-8 md:px-8 xl:px-16 lg:pb-26 lg:pt-10">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading title="New in" size="sm" />
        <Link to="/shop/new" className="text-[14px] text-ink underline underline-offset-4 hover:text-royal">
          View all
        </Link>
      </div>
      <ProductRail products={fillRow(newArrivals)} />
    </section>
  );
}
