import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { ArrowRight } from "lucide-react";

export default function BrandStory() {
  return (
    <section className="bg-onyx py-28 text-cream">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-12">
        <Reveal className="relative">
          <div className="grid grid-cols-5 gap-4">
            <div className="col-span-3 overflow-hidden border border-cream/10 bg-onyx/50">
              <img
                src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"
                alt="Weaver's hands working an aso-oke loom"
                loading="lazy"
                className="h-95 w-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>
            <div className="col-span-2 mt-10 overflow-hidden border border-cream/10 bg-onyx/50">
              <img
                src="https://images.unsplash.com/photo-1520006403909-838d6b92c22e?auto=format&fit=crop&w=600&q=80"
                alt="Spools of coloured thread used in embroidery"
                loading="lazy"
                className="h-75 w-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>
          </div>

          {/* Floating Badge */}
          <div className="absolute -bottom-6 left-6 hidden border border-gold/40 bg-onyx/90 px-4 py-3 backdrop-blur-md sm:block">
            <p className="font-display text-xs uppercase tracking-[0.2em] text-gold-light">
              Thoughtfully made
            </p>
          </div>
        </Reveal>

        {/* Narrative Content */}
        <Reveal delay={150}>
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold-light">Our story</span>

          <h2 className="mt-4 font-display text-4xl leading-[1.1] text-cream sm:text-5xl">
            Made with care,
            <br />
            <span className="italic text-gold-light">worn with confidence.</span>
          </h2>

          <div className="mt-6 space-y-4 text-base font-light leading-relaxed text-cream/75 sm:text-lg">
            <p>
              We believe clothing should feel personal. From the choice of fabric to the final stitch, every piece is thoughtfully made 
              to bring together quality, character, and effortless style.
            </p>

            <p className="text-sm sm:text-base text-gold-light">
              Our collections bring together contemporary design, timeless tailoring, and the richness of fashion.
            </p>
          </div>

          <div className="mt-8">
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 border-b border-gold-light/60 pb-1 text-xs font-medium uppercase tracking-[0.2em] text-gold-light transition-all hover:border-gold-light hover:gap-3"
            >
              <span>Read our full story</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}