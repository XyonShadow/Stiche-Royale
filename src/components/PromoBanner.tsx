import { Link } from "react-router-dom";

const IMAGE = "https://images.unsplash.com/photo-1772384480623-53b9cded0033?auto=format&fit=crop&w=2000&q=80";

// Second full-width banner, mirrored so the page does not repeat itself.
export default function PromoBanner() {
  return (
    <section className="relative flex min-h-[60svh] items-end overflow-hidden bg-royal-deep lg:min-h-[70svh]">
      <img src={IMAGE} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-linear-to-t from-onyx/70 via-onyx/10 to-transparent" />

      <div className="relative mx-auto w-full max-w-400 px-5 pb-10 md:px-8 xl:px-16 lg:pb-14 lg:text-right">
        <p className="eyebrow mb-5 justify-end text-gold-light">The occasion edit</p>
        <h2 className="max-w-xl text-[clamp(2rem,4.5vw,3.75rem)] font-medium leading-[1.05] text-cream lg:ml-auto">
          Made for <em className="font-display italic text-gold-light">the occasion</em>.
        </h2>
        <div className="mt-6 flex flex-wrap gap-3 lg:justify-end">
          <Link to="/shop/occasion" className="btn-cream">
            Shop occasion wear
          </Link>
          <Link to="/bespoke" className="btn-outline-light">
            Book a fitting
          </Link>
        </div>
      </div>
    </section>
  );
}
