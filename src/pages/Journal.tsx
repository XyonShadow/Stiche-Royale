import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

export default function Journal() {
  return (
    <div className="pt-32">
      <div className="mx-auto max-w-350 px-6 py-16 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="Journal"
            title="Notes on craft, culture, and cut."
            description="Long-form stories on our weavers, styling guides for owambe season, and behind-the-scenes from the atelier are coming soon."
          />
        </Reveal>
      </div>
    </div>
  );
}
