import { Link } from "react-router-dom";
import { categories } from "../data/products";
import SectionHeading from "./SectionHeading";

// Bento mosaic: one tall tile, one wide tile, two small ones. Name only.
export default function CategoryGrid() {
  return (
    <section className="mx-auto max-w-400 px-5 py-14 md:px-8 xl:px-16 lg:py-26">
      <SectionHeading title="Shop by category" size="sm" />

      <div className="mt-6 grid grid-cols-2 gap-2 sm:gap-4 lg:h-[88svh] lg:max-h-250 lg:grid-cols-3 lg:grid-rows-2">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={cat.to}
            className={`group relative block min-h-72 overflow-hidden bg-royal-deep ${cat.gridClass.replace("row-span-2", "row-span-2 min-h-[36rem]").replace("col-span-2", "col-span-2")} lg:min-h-0`}
          >
            <img
              src={cat.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(.34,.01,.04,.98)] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-onyx/60 via-transparent to-transparent" />
            <p className="absolute bottom-0 left-0 p-4 text-[20px] font-medium text-cream md:p-6 md:text-[26px]">{cat.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
