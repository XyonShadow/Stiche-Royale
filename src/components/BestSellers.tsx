import { bestSellers, fillRow } from "../data/products";
import SectionHeading from "./SectionHeading";
import ProductRail from "./ProductRail";

// Mixed heights, bottom-aligned, so this row has a different rhythm to "New in".
export default function BestSellers() {
  return (
    <section className="mx-auto max-w-400 px-5 py-14 md:px-8 xl:px-16 lg:py-26">
      <SectionHeading title="Best sellers" size="sm" />
      <ProductRail
        products={fillRow(bestSellers, 4).slice(0, 4)}
        ratio={["tall", "square", "xtall", "std"]}
        alignEnd
        showPrice={false}
        viewAllTo="/shop/best-sellers"
        viewAllLabel="All best sellers"
      />
    </section>
  );
}
