import { Link } from "react-router-dom";
import { categories, type CategoryId } from "../data/products";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { ArrowUpRight } from "lucide-react";

const taglines: Record<CategoryId, string> = {
  "cat-men": "Tailoring built to move.",
  "cat-women": "Quiet elegance, beautifully defined.",
  "cat-native": "Heritage, tailored with intention.",
  "cat-custom": "Your vision. Made uniquely yours.",
};

export default function CategoryGrid() {
  return (
    <section className="mx-auto max-w-350 px-6 py-28 lg:px-12">
      <Reveal>
        <SectionHeading eyebrow="Shop by category" title="Every piece, purposefully cut." />
      </Reveal>

      <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-5">
        {categories.map((cat, i) => (
          <Reveal
            key={cat.id}
            delay={i * 100}
            className={cat.gridClass || undefined}
          >
            <Link to={`/shop/${cat.id.replace("cat-", "")}`} className="group relative block h-full min-h-70 overflow-hidden bg-onyx">
              <img
                src={cat.image}
                alt={cat.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover opacity-80 transition-all duration-800 ease-out group-hover:scale-105 group-hover:opacity-100"
              />

              <div className="absolute inset-0 bg-linear-to-t from-onyx via-onyx/10 to-transparent transition-[background] duration-500 group-hover:from-onyx/95" />

              <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
                <span className="block h-px w-8 bg-cream/40 transition-all duration-500 ease-out group-hover:w-14 group-hover:bg-cream" />

                <div className="mt-4 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl text-cream lg:text-[28px]">{cat.name}</h3>
                    <p className="mt-0 max-h-0 overflow-hidden text-[13px] text-cream/70 opacity-0 transition-all duration-500 ease-out group-hover:mt-2 group-hover:max-h-6 group-hover:opacity-100">
                      {taglines[cat.id]}
                    </p>
                  </div>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cream/30 text-cream transition-all duration-300 group-hover:border-cream group-hover:bg-cream group-hover:text-onyx">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}