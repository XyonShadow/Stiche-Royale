import OurStory from "../components/BrandStory";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

export default function About() {
  return (
    <div className="pt-32">
      <div className="mx-auto max-w-350 px-6 py-16 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="About Stiche Royale"
            title="A house built on thread, not trend."
            description="Founded in Lagos in 2016, Stiche Royale pairs hand-loomed Nigerian textiles with modern tailoring for a global wardrobe."
          />
        </Reveal>
      </div>
      <OurStory />
    </div>
  );
}
