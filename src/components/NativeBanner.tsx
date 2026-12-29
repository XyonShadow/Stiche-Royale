import { Link } from "react-router-dom";

const IMAGE = "https://images.unsplash.com/photo-1589199051916-92cd36b97ffa?auto=format&fit=crop&w=2000&q=80";

// Full-width image banner: one headline, one button.
export default function NativeBanner() {
  return (
    <section className="relative flex min-h-[75svh] items-end overflow-hidden bg-royal-deep lg:min-h-[92svh]">
      <img src={IMAGE} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-linear-to-t from-onyx/70 via-onyx/10 to-transparent" />

      <div className="relative mx-auto w-full max-w-400 px-5 pb-10 md:px-8 xl:px-16 lg:pb-14">
        <p className="eyebrow mb-5 text-gold-light">The native edit</p>
        <h2 className="max-w-xl text-[clamp(2rem,4.5vw,3.75rem)] font-medium leading-[1.05] text-cream">
          Heritage, <em className="font-display italic text-gold-light">tailored</em> to you.
        </h2>
        <Link to="/shop/native" className="btn-cream mt-6">
          Shop native wear
        </Link>
      </div>
    </section>
  );
}
