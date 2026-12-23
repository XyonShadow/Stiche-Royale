import { testimonials } from "../data/testimonials";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Testimonials() {
  const [lead, ...others] = testimonials;

  return (
    <section className="bg-lilac/55 text-ink">
      <div className="mx-auto max-w-350 px-6 py-24 lg:px-12 lg:py-28">
        <Reveal>
          <SectionHeading eyebrow="Client words" title="What our clients say" />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          {lead && (
            <Reveal>
              <figure className="flex h-full flex-col justify-between bg-royal p-8 text-cream sm:p-12">
                <blockquote className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.25] text-cream">
                  &ldquo;{lead.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-10 text-[14px]">
                  <span className="font-medium">{lead.name}</span>
                  {lead.location && <span className="text-cream/65">, {lead.location}</span>}
                </figcaption>
              </figure>
            </Reveal>
          )}

          <div className="grid gap-5">
            {others.map((t, i) => (
              <Reveal key={t.id} delay={(i + 1) * 80}>
                <figure className="flex h-full flex-col justify-between bg-cream p-7 sm:p-8">
                  <blockquote className="text-[16px] leading-relaxed text-ink/85">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-6 text-[14px]">
                    <span className="font-medium text-ink">{t.name}</span>
                    {t.location && <span className="text-ink/55">, {t.location}</span>}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
