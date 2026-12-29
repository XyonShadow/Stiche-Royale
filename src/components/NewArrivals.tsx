import { Link } from "react-router-dom";
import { newArrivals, fillRow } from "../data/products";
import SectionHeading from "./SectionHeading";
import ProductRail from "./ProductRail";

// Swipeable rail of tall cards: the first thing under the hero.
export default function NewArrivals() {
  return (
    <section className="mx-auto max-w-400 px-5 py-24 md:px-8 xl:px-16 lg:py-40">
      <SectionHeading title="New arrivals" size="sm" />
      <ProductRail products={fillRow(newArrivals, 5).slice(0, 5)} ratio="xtall" />
      <Link to="/shop/new" className="link-arrow mt-8 text-ink">
        See all new arrivals
      </Link>
    </section>
  );
}
