import { Link } from "react-router-dom";
import { newArrivals } from "../data/products";
import SectionHeading from "./SectionHeading";
import ProductRail from "./ProductRail";

export default function NewArrivals() {
  return (
    <section className="mx-auto max-w-400 px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading title="New in" size="sm" />
        <Link to="/shop/new" className="text-[14px] text-ink underline underline-offset-4 hover:text-royal">
          View all
        </Link>
      </div>
      <ProductRail products={newArrivals} />
    </section>
  );
}
