import { Link } from "react-router-dom";
import { featuredCollections } from "../data/products";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { ArrowRight } from "lucide-react";

export default function FeaturedCollections() {
  return (
    <section className="bg-parchment py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="Featured collections"
            title="Three stories, one house."
            description="Each collection begins with a textile - sourced, woven, or dyed by hand - before a single pattern is cut."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {featuredCollections.map((col, i) => (
            <Reveal key={col.id} delay={i * 120}>
              <Link 
                to={`/collections/${col.id}`} 
                className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                {/* Image Container */}
                <div className="relative overflow-hidden rounded-sm">
                  <img
                    src={col.image}
                    alt={col.imageAlt}
                    loading="lazy"
                    className="h-115 w-full object-cover grayscale-25 contrast-105 transition-all duration-1200 ease-out group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-onyx/15 transition-colors duration-700 group-hover:bg-onyx/0" />
                </div>

                {/* Content */}
                <div className="seam mt-6 pt-6">
                  <h3 className="font-display text-2xl text-ink transition-colors group-hover:text-clay-deep">{col.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{col.description}</p>
                  
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-clay-deep transition-all group-hover:gap-2.5 group-hover:text-clay">
                    View collection <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}