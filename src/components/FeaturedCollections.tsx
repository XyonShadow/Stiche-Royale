import { Link } from "react-router-dom";
import { collections } from "../data/products";
import SectionHeading from "./SectionHeading";

// Three equal tiles. Name only.
export default function FeaturedCollections() {
  return (
    <section className="mx-auto max-w-400 px-5 py-24 md:px-8 xl:px-16 lg:py-40">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading title="Collections" size="sm" />
        <Link to="/collections" className="text-[14px] text-ink underline underline-offset-4 hover:text-royal">
          View all
        </Link>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-5">
        {collections.map((col) => (
          <Link key={col.id} to={`/collections/${col.slug}`} className={`group relative block overflow-hidden bg-royal-deep aspect-3/4`}>
            <img
              src={col.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(.34,.01,.04,.98)] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-onyx/70 via-transparent to-transparent transition-opacity duration-500 group-hover:opacity-80" />
            <p className="absolute inset-x-0 bottom-0 flex items-baseline gap-3 p-5 text-[22px] font-medium text-cream">
              {col.name}
              <span className="translate-x-0 text-base opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100">→</span>
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
