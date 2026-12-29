import { useState } from "react";
import Reveal from "./Reveal";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <section id="newsletter" className="relative scroll-mt-24 overflow-hidden bg-royal text-cream">
      <div className="grain-overlay" />
      <Reveal className="relative mx-auto grid max-w-350 items-center gap-10 px-6 py-24 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:px-12 lg:py-40">
        <div>
          <p className="eyebrow mb-5 text-gold-light">The mailing list</p>
          <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.08] text-cream">
            Hear about new pieces <em className="font-display italic text-gold-light">first</em>
          </h2>
          <p className="mt-4 max-w-md text-[16px] leading-relaxed text-cream/75">
            New drops, restocks and private fittings, sent to your inbox. No spam, and you can leave any time.
          </p>
          <p className="mt-6 flex items-center gap-4 text-gold-light/80" aria-hidden="true">
            <span className="h-px w-10 bg-current opacity-50" />
            <span className="text-[9px]">◆</span>
            <span className="h-px w-10 bg-current opacity-50" />
          </p>
        </div>

        <div>
          {submitted ? (
            <p role="status" className="font-display text-2xl text-gold-light">
              You&rsquo;re on the list. Welcome to Stiche Royale.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full border border-cream/35 bg-royal-deep/40 px-5 py-3.5 text-[15px] text-cream placeholder:text-cream/50 focus:border-cream focus:outline-none"
              />
              <button type="submit" className="btn-cream shrink-0">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
