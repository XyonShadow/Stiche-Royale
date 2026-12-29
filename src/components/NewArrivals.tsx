import { newArrivals, fillRow } from "../data/products";
import SectionHeading from "./SectionHeading";
import ProductRail from "./ProductRail";

// Tall, staggered cards: the first thing under the hero.
export default function NewArrivals() {
  return (
    <section className="mx-auto max-w-400 px-5 pb-14 pt-8 md:px-8 xl:px-16 lg:pb-26 lg:pt-10">
      <SectionHeading title="New in" size="sm" />
      <ProductRail products={fillRow(newArrivals, 4).slice(0, 4)} ratio="xtall" stagger showPrice={false} viewAllTo="/shop/new" viewAllLabel="See everything new" />
    </section>
  );
}
