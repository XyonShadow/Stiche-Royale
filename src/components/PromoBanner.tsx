import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { ArrowRight } from "lucide-react";

export default function PromoBanner() {
  return (
    <section className="relative h-[70vh] min-h-120 w-full overflow-hidden">
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1772384480623-53b9cded0033?auto=format&fit=crop&w=2000&q=80"
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-out hover:scale-105"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-onyx/80 via-onyx/40 to-transparent" />

      {/* Content Container */}
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <Reveal className="max-w-xl">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold-light">New Edition</span>
            <h2 className="mt-4 font-display text-4xl leading-tight text-cream sm:text-5xl lg:text-6xl">Made for the occasion.</h2>
            <p className="mt-4 text-base font-light leading-relaxed text-cream/80 sm:text-lg">
              Thoughtfully made pieces for celebrations, special moments, and everyday elegance.
            </p>

            <div className="mt-8">
              <Link to="/shop/collections" className="btn-outline-light">
                <span>Explore Collections</span>
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}