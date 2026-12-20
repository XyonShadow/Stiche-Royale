import { newArrivals } from "../data/products";
import SectionHeading from "./SectionHeading";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function NewArrivals() {
  return (
    <section className="mx-auto max-w-350 px-6 py-28 lg:px-12">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Just in" title="New arrivals" />

        <Link
          to="/shop/new"
          className="inline-flex items-center gap-2 text-[12px] uppercase tracking-widest2 text-ink/70 transition-colors hover:text-royal"
        >
          View all <ArrowRight size={16} />
        </Link>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {newArrivals.map((product, i) => (
          <Reveal key={product.id} delay={i * 90}
          >
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}