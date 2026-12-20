import { Link } from "react-router-dom";
import { Gem, Scissors, Heart } from "lucide-react";
import OurStory from "../components/BrandStory";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { usePageTitle } from "../hooks/usePageTitle";

const VALUES = [
  {
    Icon: Scissors,
    title: "Considered cut",
    text: "Every silhouette is drawn, tested and refined until it moves the way it should.",
  },
  {
    Icon: Gem,
    title: "Honest materials",
    text: "We choose fabrics for how they feel, wear and age, not just how they photograph.",
  },
  {
    Icon: Heart,
    title: "Personal service",
    text: "From the first message to the final fitting, you deal with people who care how you look.",
  },
];

export default function About() {
  usePageTitle("Our Story");

  return (
    <>
      <PageHero
        eyebrow="About Stiche Royale"
        title="A house built on thread, not trend."
        description="Stiche Royale is a fashion house in Kano, Nigeria, creating refined pieces for people who value timeless elegance, exceptional detail and effortless style."
        crumbs={[{ label: "Our story" }]}
      />

      <OurStory />

      <section className="mx-auto max-w-350 px-6 py-24 lg:px-12">
        <Reveal>
          <span className="eyebrow">What we stand for</span>
          <h2 className="mt-5 max-w-2xl text-4xl font-medium leading-[1.1] text-ink sm:text-5xl">
            Three things we never compromise on.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {VALUES.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="h-full border border-ink/10 bg-white/40 p-8">
                <Icon size={28} strokeWidth={1.25} className="text-royal" />
                <h3 className="mt-6 text-2xl text-ink">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/65">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-royal py-20 text-center text-cream">
        <Reveal className="mx-auto max-w-2xl px-6">
          <h2 className="text-3xl text-cream sm:text-4xl">Let&rsquo;s make something for you.</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-cream/75">
            Browse the collection, or tell us about the piece you&rsquo;ve been imagining.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/collections" className="btn-gold">Explore collections</Link>
            <Link to="/bespoke" className="btn-light">Start a bespoke request</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
