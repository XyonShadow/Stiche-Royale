import { Link } from "react-router-dom";
import { collections } from "../data/products";
import SectionHeading from "./SectionHeading";

// Three equal tiles. Name only.
export default function FeaturedCollections() {
  return (
    <section className="mx-auto max-w-400 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading title="Collections" size="sm" />
        <Link to="/collections" className="text-[14px] text-ink underline underline-offset-4 hover:text-royal">
          View all
        </Link>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3 sm:gap-4">
        {collections.map((col) => (
          <Link key={col.id} to={`/collections/${col.slug}`} className="group relative block aspect-4/5 overflow-hidden bg-royal-deep">
            <img
              src={col.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-onyx/70 via-transparent to-transparent" />
            <p className="absolute inset-x-0 bottom-0 p-5 text-[22px] font-medium text-cream">{col.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
