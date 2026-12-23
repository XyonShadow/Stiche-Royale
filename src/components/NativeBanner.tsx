import { Link } from "react-router-dom";
import Reveal from "./Reveal";

const IMAGE = "https://images.unsplash.com/photo-1589199051916-92cd36b97ffa?auto=format&fit=crop&w=2000&q=80";

// Full-width image banner with a headline and two buttons.
export default function NativeBanner() {
  return (
    <section className="relative flex min-h-136 items-center overflow-hidden bg-royal-deep">
      <img src={IMAGE} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-linear-to-r from-onyx/85 via-onyx/45 to-onyx/5" />

      <div className="relative mx-auto w-full max-w-350 px-6 py-20 lg:px-12">
        <Reveal className="max-w-xl">
          <p className="text-[15px] text-gold-light">Native wear</p>
          <h2 className="mt-3 text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[1.05] text-cream">
            Heritage, tailored to you.
          </h2>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-cream/80">
            Kaftans, agbadas and sets cut with care, ready to wear or made to your measurements.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/shop/native" className="btn-cream">
              Shop native wear
            </Link>
            <Link to="/bespoke" className="btn-outline-light">
              Order a custom piece
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
