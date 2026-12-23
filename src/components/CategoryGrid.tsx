import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { categories, type CategoryId } from "../data/products";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const taglines: Record<CategoryId, string> = {
  "cat-men": "Tailoring built to move",
  "cat-women": "Quiet elegance, well defined",
  "cat-native": "Heritage, tailored with intent",
  "cat-custom": "Your vision, made yours",
};

export default function CategoryGrid() {
  return (
    <section className="mx-auto max-w-350 px-6 py-24 lg:px-12 lg:py-28">
      <Reveal>
        <SectionHeading eyebrow="Shop by category" title="Find your fit" />
      </Reveal>

      <div className="mt-12 grid auto-rows-[260px] grid-cols-2 gap-3 sm:auto-rows-[300px] lg:grid-cols-3 lg:gap-4">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={cat.to}
            className={`group relative block overflow-hidden bg-royal-deep ${cat.gridClass}`}
          >
            <img
              src={cat.image}
              alt={cat.imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-onyx/85 via-onyx/10 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 lg:p-7">
              <div>
                <h3 className="text-2xl font-medium text-cream lg:text-3xl">{cat.name}</h3>
                <p className="mt-1 hidden text-[14px] text-cream/75 sm:block">{taglines[cat.id]}</p>
              </div>
              <ArrowUpRight
                size={22}
                strokeWidth={1.5}
                className="shrink-0 text-cream transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
