import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { newArrivals } from "../data/products";
import SectionHeading from "./SectionHeading";
import ProductRail from "./ProductRail";
import Reveal from "./Reveal";

export default function NewArrivals() {
  return (
    <section className="mx-auto max-w-350 px-6 py-24 lg:px-12 lg:py-28">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Just in" title="New arrivals" />
        <Link to="/shop/new" className="link-arrow text-ink">
          View all <ArrowRight size={15} />
        </Link>
      </Reveal>

      <ProductRail products={newArrivals} />
    </section>
  );
}
