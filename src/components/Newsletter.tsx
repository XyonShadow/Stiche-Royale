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
    <section className="relative overflow-hidden bg-forest-deep py-24">
      <div className="grain-overlay" />
      <div className="relative mx-auto max-w-2xl px-6 text-center lg:px-12">
        <Reveal>
          <span className="eyebrow justify-center text-gold-light">
            Join the house
          </span>
          <h2 className="mt-5 font-display text-3xl text-cream sm:text-4xl">
            First word on new drops, private trunk shows, and restocks.
          </h2>

          {submitted ? (
            <p className="mt-8 font-display text-lg text-gold-light">
              You&rsquo;re on the list - welcome to Stiche Royale.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-9 flex max-w-md flex-col gap-4 sm:flex-row"
            >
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
                className="w-full border-b border-cream/30 bg-transparent px-1 py-3 text-[14px] placeholder:text-cream/40"
              />
              <button type="submit" className="btn-gold shrink-0">
                Subscribe
              </button>
            </form>
          )}
          <p className="mt-5 text-[12px] text-cream/45">
            By subscribing you agree to receive marketing emails. You can unsubscribe anytime.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
