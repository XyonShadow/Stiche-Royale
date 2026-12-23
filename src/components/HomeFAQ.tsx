import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Accordion from "./Accordion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { formatNaira } from "../lib/format";
import { site } from "../data/site";

export default function HomeFAQ() {
  const items = [
    {
      id: "delivery",
      title: "How much is delivery?",
      content: (
        <p>
          {formatNaira(site.deliveryFeeKano)} within Kano and {formatNaira(site.deliveryFeeElsewhere)} to other states.
          Orders over {formatNaira(site.freeShippingThreshold)} ship free.
        </p>
      ),
    },
    {
      id: "payment",
      title: "How do I pay?",
      content: <p>By bank transfer once we confirm your order on WhatsApp. Orders within Kano can also pay on delivery.</p>,
    },
    {
      id: "returns",
      title: "Can I return something?",
      content: (
        <p>
          Yes. Unworn items with tags can be returned within {site.returnWindowDays} days. Bespoke pieces are final sale,
          but we will adjust them for fit.
        </p>
      ),
    },
    {
      id: "bespoke",
      title: "Can you make something to my measurements?",
      content: (
        <p>
          Yes. Send us a request on the{" "}
          <Link to="/bespoke" className="text-royal underline underline-offset-4">bespoke page</Link> and we will guide you
          from design to fitting.
        </p>
      ),
    },
  ];

  return (
    <section className="mx-auto grid max-w-350 gap-12 px-6 py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:px-12 lg:py-28">
      <Reveal>
        <SectionHeading eyebrow="Before you order" title="Questions we hear most" />
        <Link to="/faq" className="link-arrow mt-8 text-ink">
          Read all FAQs <ArrowRight size={15} />
        </Link>
      </Reveal>
      <Reveal delay={100}>
        <Accordion items={items} defaultOpenFirst />
      </Reveal>
    </section>
  );
}
