import { Link } from "react-router-dom";
import Reveal from "./Reveal";

const IMAGE = "https://images.unsplash.com/photo-1772384480623-53b9cded0033?auto=format&fit=crop&w=1400&q=80";

export default function PromoBanner() {
  return (
    <section className="bg-onyx text-cream">
      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-20 lg:py-28 lg:pl-[max(3rem,calc((100vw-1400px)/2+3rem))] lg:pr-20">
          <Reveal>
            <p className="text-[15px] text-gold-light">Weddings and celebrations</p>
            <h2 className="mt-4 max-w-lg text-[clamp(2.25rem,4.5vw,4rem)] font-medium leading-[1.05] text-cream">
              Made for the occasion.
            </h2>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-cream/70">
              Gowns, suits and native sets for the days that matter. Pick from the collection or have yours made to
              your measurements.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/shop/occasion" className="btn-cream">
                Shop occasion wear
              </Link>
              <Link to="/bespoke" className="btn-outline-light">
                Start a bespoke request
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="relative min-h-96 bg-royal-deep lg:min-h-136">
          <img src={IMAGE} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
