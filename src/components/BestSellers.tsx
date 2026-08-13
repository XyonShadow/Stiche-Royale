import { bestSellers } from "../data/products";
import SectionHeading from "./SectionHeading";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

export default function BestSellers() {
  return (
    <section className="relative overflow-hidden bg-forest-deep py-28 text-cream">
      <div className="grain-overlay pointer-events-none opacity-20" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="Customer favourites"
            title="The best sellers"
            description="Our most sought-after pieces, chosen for their exceptional quality and enduring appeal."
            dark
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product, index) => (
            <Reveal key={product.id} delay={index * 90}>
              <ProductCard product={product} dark />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}