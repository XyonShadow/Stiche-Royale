import { Link } from "react-router-dom";
import { products } from "../data/products";
import { formatNaira } from "../lib/format";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1600&q=80";

export default function Hero() {
  // The first new arrival is pinned on the photo. Change the order in products.ts to feature something else.
  const featured = products.find((p) => p.isNew) ?? products[0];

  return (
    <section className="relative overflow-hidden bg-onyx text-cream">
      <div className="grain-overlay" />
      <div className="absolute -left-40 top-1/3 h-120 w-120 rounded-full bg-royal/40 blur-[120px]" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid min-h-svh max-w-350 gap-12 px-6 pb-14 pt-32 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:px-12 lg:pt-36">
        <div className="flex flex-col justify-center">
          <p className="text-[15px] text-gold-light">Fashion house, Kano</p>

          <h1 className="mt-5 text-[clamp(2.9rem,7.2vw,6rem)] font-medium leading-[0.98] text-cream">
            Clothes cut for you, in Kano.
          </h1>

          <p className="mt-7 max-w-md text-[17px] leading-relaxed text-cream/75">
            Ready-to-wear, native wear and bespoke tailoring for people who care how a piece fits and how it lasts.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link to="/shop/new" className="btn-cream">
              Shop new arrivals
            </Link>
            <Link to="/bespoke" className="btn-outline-light">
              Book bespoke
            </Link>
          </div>
        </div>

        <div className="relative min-h-110 lg:min-h-0">
          <div className="absolute inset-0 overflow-hidden bg-royal-deep">
            <img
              src={HERO_IMAGE}
              alt=""
              className="h-full w-full object-cover object-top"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-linear-to-t from-onyx/50 via-transparent to-transparent" />
          </div>

          {featured && (
            <Link
              to={`/products/${featured.id}`}
              className="group absolute -bottom-2 left-4 flex w-70 items-center gap-4 bg-cream p-3 pr-5 text-ink shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] transition-transform duration-500 hover:-translate-y-1 sm:left-6 lg:-left-10 lg:bottom-10"
            >
              <img src={featured.image} alt="" className="h-20 w-16 shrink-0 bg-stone object-cover" />
              <span className="min-w-0">
                <span className="block text-[12px] text-royal">Just in</span>
                <span className="mt-0.5 block text-[15px] font-medium leading-snug group-hover:text-royal">
                  {featured.name}
                </span>
                <span className="mt-1 block text-[14px] text-ink/65">{formatNaira(featured.price)}</span>
              </span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
