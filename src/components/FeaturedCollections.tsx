import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { collections, products } from "../data/products";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function FeaturedCollections() {
  return (
    <section className="bg-lilac/55">
      <div className="mx-auto max-w-350 px-6 py-24 lg:px-12 lg:py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Collections"
            title="Three ways to dress the season"
            description="Each collection is a point of view: a mood, a moment, a way of dressing."
          />
          <Link to="/collections" className="link-arrow text-ink">
            All collections <ArrowRight size={15} />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:h-160 lg:grid-cols-[1.25fr_1fr] lg:grid-rows-2 lg:gap-5">
          {collections.map((col, i) => {
            const count = products.filter((p) => p.collection === col.slug).length;
            return (
              <Link
                key={col.id}
                to={`/collections/${col.slug}`}
                className={`group relative block overflow-hidden bg-royal-deep lg:min-h-0 ${i === 0 ? "min-h-112 lg:row-span-2" : "min-h-80"}`}
              >
                <img
                  src={col.image}
                  alt={col.imageAlt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-linear-to-t from-onyx/85 via-onyx/15 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                  <h3 className={`font-medium text-cream ${i === 0 ? "text-4xl lg:text-5xl" : "text-3xl"}`}>{col.name}</h3>
                  <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-cream/75">{col.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 border-b border-cream/60 pb-0.5 text-[14px] font-medium text-cream transition-all duration-300 group-hover:gap-3">
                    {count > 0 ? `View ${count} ${count === 1 ? "piece" : "pieces"}` : "View collection"}
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
