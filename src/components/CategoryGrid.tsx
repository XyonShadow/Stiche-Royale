import { Link } from "react-router-dom";
import { categories } from "../data/products";
import SectionHeading from "./SectionHeading";

// Four equal tall tiles. Name only.
export default function CategoryGrid() {
  return (
    <section className="mx-auto max-w-400 px-5 py-14 md:px-8 xl:px-16 lg:py-26">
      <SectionHeading title="Shop by category" size="sm" />

      <div className="mt-6 grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-4">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={cat.to}
            className="group relative block aspect-2/3 overflow-hidden bg-royal-deep"
          >
            <img
              src={cat.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(.34,.01,.04,.98)] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-onyx/60 via-transparent to-transparent transition-opacity duration-500 group-hover:opacity-80" />
            <p className="absolute bottom-0 left-0 flex items-baseline gap-3 p-4 text-[20px] font-medium text-cream md:p-6 md:text-[26px]">
              {cat.name}
              <span className="translate-x-0 text-base opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100">→</span>
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
