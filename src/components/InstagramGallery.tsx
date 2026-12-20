import { instagramPosts } from "../data/sociallinks";
import Reveal from "./Reveal";
import { SOCIALS, site } from "../data/site";

export default function InstagramGallery() {
  return (
    <section className="bg-parchment py-24">
      <div className="mx-auto max-w-350 px-6 lg:px-12">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Follow along</span>
            <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
              {site.instagramHandle}
            </h2>
          </div>
          <a
            href={SOCIALS.instagram}
            target="_blank"
            rel="noreferrer"
            className="text-[12px] uppercase tracking-widest2 text-ink/70 transition-colors hover:text-royal"
          >
            View on Instagram &rarr;
          </a>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-6">
          {instagramPosts.map((post, i) => (
            <Reveal key={post.id} delay={i * 60} className="group overflow-hidden">
              <a href={SOCIALS.instagram} target="_blank" rel="noreferrer">
                <img
                  src={post.image}
                  alt={post.alt}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
