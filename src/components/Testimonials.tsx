import { testimonials } from "../data/testimonials";
import { Quote } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section className="bg-parchment/40 py-28 text-ink">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="From our clients"
            title="The pieces speak for themselves."
            description="A few words from the people who make every piece worth creating."
            align="center"
          />
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.id} delay={index * 120}>
              <figure className="relative flex h-full flex-col justify-between border border-ink/10 bg-parchment p-8 text-center transition-colors duration-500 hover:border-gold/50">
                <div>
                  <Quote size={20} strokeWidth={1.5} className="mx-auto text-gold" />
                  <blockquote className="mt-6 font-display text-lg leading-relaxed text-ink/90 sm:text-xl">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-8 border-t border-ink/10 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink">{testimonial.name}</p>

                  {testimonial.location && (<p className="mt-1 text-[11px] tracking-wide text-ink/50">{testimonial.location}</p>)}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}