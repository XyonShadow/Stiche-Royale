import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { collections, products } from "../data/products";
import { usePageTitle } from "../hooks/usePageTitle";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";

export default function Collections() {
  usePageTitle("Collections");

  return (
    <>
      <PageHero
        eyebrow="Collections"
        title="Three stories, one house."
        description="Each collection is a point of view: a mood, a moment, a way of dressing."
        crumbs={[{ label: "Collections" }]}
      />

      <div className="mx-auto grid max-w-350 gap-8 px-6 py-16 md:grid-cols-3 lg:px-12">
        {collections.map((col, i) => {
          const count = products.filter((p) => p.collection === col.slug).length;
          return (
            <Reveal key={col.id} delay={i * 120}>
              <Link
                to={`/collections/${col.slug}`}
                className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-royal"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={col.image}
                    alt={col.imageAlt}
                    loading="lazy"
                    className="h-115 w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-royal-deep/60 via-transparent to-transparent" />
                </div>
                <div className="seam mt-6 pt-6">
                  <h2 className="text-2xl text-ink transition-colors group-hover:text-royal">{col.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{col.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-royal transition-all group-hover:gap-2.5">
                    {count > 0 ? `View ${count} ${count === 1 ? "piece" : "pieces"}` : "View collection"} <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
