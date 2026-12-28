import { Link } from "react-router-dom";
import { categories } from "../data/products";
import SectionHeading from "./SectionHeading";

// Four image tiles with the name underneath. No descriptions.
export default function CategoryGrid() {
  return (
    <section className="mx-auto max-w-400 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading title="Shop by category" size="sm" />

      <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 lg:grid-cols-4">
        {categories.map((cat) => (
          <Link key={cat.id} to={cat.to} className="group block">
            <div className="aspect-4/5 overflow-hidden bg-royal-deep">
              <img
                src={cat.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <p className="mt-3 text-[14px] font-medium text-ink group-hover:text-royal">{cat.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
