import { Link } from "react-router-dom";
import { formatNaira } from "../lib/format";
import { site } from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";
import PageHero from "../components/PageHero";
import Accordion from "../components/Accordion";

export default function FAQ() {
  usePageTitle("FAQs");

  const items = [
    {
      id: "order",
      title: "How do I place an order?",
      content: (
        <p>
          Add your pieces to the bag, check out, and send your order to us on WhatsApp. We confirm availability and
          share payment details. You can also order any piece directly from its page on WhatsApp.
        </p>
      ),
    },
    {
      id: "payment",
      title: "What payment methods do you accept?",
      content: <p>Bank transfer for all orders, and pay on delivery for orders within Kano. Card payments are coming soon.</p>,
    },
    {
      id: "delivery",
      title: "Where do you deliver and how much does it cost?",
      content: (
        <p>
          We deliver across Nigeria. Delivery is {formatNaira(site.deliveryFeeKano)} within Kano and{" "}
          {formatNaira(site.deliveryFeeElsewhere)} to other states, and free on orders over{" "}
          {formatNaira(site.freeShippingThreshold)}. Full details are on the{" "}
          <Link to="/shipping-returns" className="text-royal underline underline-offset-4">shipping page</Link>.
        </p>
      ),
    },
    {
      id: "returns",
      title: "Can I return or exchange an item?",
      content: (
        <p>
          Yes. Unworn items with tags can be returned within {site.returnWindowDays} days of delivery. Bespoke and
          made-to-measure pieces are final sale. See our{" "}
          <Link to="/shipping-returns" className="text-royal underline underline-offset-4">returns policy</Link>.
        </p>
      ),
    },
    {
      id: "size",
      title: "How do I find my size?",
      content: (
        <p>
          Use our <Link to="/size-guide" className="text-royal underline underline-offset-4">size guide</Link> and
          measure yourself with a soft tape. Between sizes? Message us and we&rsquo;ll advise.
        </p>
      ),
    },
    {
      id: "bespoke",
      title: "Do you make custom pieces?",
      content: (
        <p>
          Absolutely. Start a request on our{" "}
          <Link to="/bespoke" className="text-royal underline underline-offset-4">bespoke page</Link> and we&rsquo;ll
          guide you from design to fitting.
        </p>
      ),
    },
    {
      id: "care",
      title: "How should I care for my garment?",
      content: (
        <p>
          Follow the care label in your garment. Our{" "}
          <Link to="/care-instructions" className="text-royal underline underline-offset-4">care guide</Link> has general
          tips for tailoring, knitwear and native fabrics.
        </p>
      ),
    },
    {
      id: "contact",
      title: "How can I reach you?",
      content: (
        <p>
          WhatsApp, email ({site.email}) or the{" "}
          <Link to="/contact" className="text-royal underline underline-offset-4">contact page</Link>. We&rsquo;re
          available {site.hours}.
        </p>
      ),
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Client care"
        title="Frequently asked questions"
        description="Quick answers to the things we're asked most."
        crumbs={[{ label: "FAQs" }]}
      />
      <div className="mx-auto max-w-3xl px-6 py-16">
        <Accordion items={items} defaultOpenFirst />
        <p className="mt-12 text-center text-[14px] text-ink/60">
          Still have a question?{" "}
          <Link to="/contact" className="text-royal underline underline-offset-4">Get in touch</Link>.
        </p>
      </div>
    </>
  );
}
