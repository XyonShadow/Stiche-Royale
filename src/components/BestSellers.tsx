import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { bestSellers } from "../data/products";
import SectionHeading from "./SectionHeading";
import ProductRail from "./ProductRail";
import Reveal from "./Reveal";

export default function BestSellers() {
  return (
    <section className="bg-parchment/70">
      <div className="mx-auto max-w-350 px-6 py-24 lg:px-12 lg:py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Customer favourites"
            title="Best sellers"
            description="The pieces our clients order again and again."
          />
          <Link to="/shop/best-sellers" className="link-arrow text-ink">
            View all <ArrowRight size={15} />
          </Link>
        </Reveal>

        <ProductRail products={bestSellers} />
      </div>
    </section>
  );
}
