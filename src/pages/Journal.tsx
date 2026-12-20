import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { journalPosts, formatPostDate } from "../data/journal";
import { usePageTitle } from "../hooks/usePageTitle";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";

export default function Journal() {
  usePageTitle("Journal");
  const [featured, ...rest] = journalPosts;

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Notes on craft, culture, and cut."
        description="Styling guides, tailoring know-how and stories from the house."
        crumbs={[{ label: "Journal" }]}
      />

      <div className="mx-auto max-w-350 px-6 py-16 lg:px-12">
        {featured && (
          <Reveal>
            <Link to={`/journal/${featured.slug}`} className="group grid gap-8 lg:grid-cols-2 lg:items-center">
              <div className="overflow-hidden bg-stone">
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  className="aspect-4/3 w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-widest2 text-royal">
                  {featured.category} · {formatPostDate(featured.date)}
                </p>
                <h2 className="mt-4 text-3xl leading-tight text-ink transition-colors group-hover:text-royal sm:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink/65">{featured.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[12px] uppercase tracking-widest2 text-royal transition-all group-hover:gap-3">
                  Read story <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          </Reveal>
        )}

        <div className="mt-20 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={i * 100}>
              <Link to={`/journal/${post.slug}`} className="group block">
                <div className="overflow-hidden bg-stone">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    className="aspect-4/3 w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                </div>
                <p className="mt-5 text-[11px] uppercase tracking-widest2 text-royal">
                  {post.category} · {post.readMinutes} min read
                </p>
                <h3 className="mt-3 text-xl leading-snug text-ink transition-colors group-hover:text-royal">{post.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ink/60">{post.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
