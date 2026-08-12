import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-stretch overflow-hidden bg-forest-deep">
      <img
        src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=2000&q=80"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-top opacity-[0.92]"
      />
      <div className="absolute inset-0 bg-linear-to-t from-onyx/85 via-onyx/20 to-onyx/40" />
      <div className="grain-overlay" />

      <div className="relative z-10 mx-auto flex w-full max-w-350 flex-1 flex-col justify-end px-6 pb-20 pt-40 lg:px-12 lg:pb-24">
        <span className="eyebrow text-gold-light animate-reveal">
          Kano &mdash; Nigeria
        </span>

        <h1
          className="mt-6 max-w-3xl font-display text-[15vw] leading-[0.95] text-cream sm:text-7xl lg:text-8xl animate-reveal"
          style={{ animationDelay: "150ms" }}
        >
          Stiche
          <br />
          <span className="ml-15 italic text-gold-light">Royale.</span>
        </h1>

        <p
          className="mt-8 max-w-md text-[15px] leading-relaxed text-cream/75 animate-reveal"
          style={{ animationDelay: "300ms" }}
        >  
          Refined fashion designed for those who value timeless elegance, exceptional detail, and effortless style.
        </p>

        <div
          className="mt-10 flex flex-wrap items-center gap-5 animate-reveal"
          style={{ animationDelay: "450ms" }}
        >
          <Link to="/shop/women" className="btn-gold">Shop Women</Link>
          <Link to="/shop/men" className="btn-light">Shop Men</Link>
        </div>
      </div>

      <div className="absolute bottom-8 right-6 z-10 hidden items-center gap-3 text-cream/70 lg:right-12 lg:flex">
        <span className="text-[11px] uppercase tracking-widest2">Scroll</span>
        <ArrowDown size={16} strokeWidth={1.5} className="animate-bounce" />
      </div>
    </section>
  );
}