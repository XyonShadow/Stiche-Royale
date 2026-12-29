import { MessageCircle, RotateCcw, Scissors, Truck } from "lucide-react";
import { formatNaira } from "../lib/format";
import { site } from "../data/site";

const ITEMS = [
  { Icon: Truck, title: `Free delivery over ${formatNaira(site.freeShippingThreshold)}`, text: "Delivered across Nigeria" },
  { Icon: Scissors, title: "Bespoke tailoring", text: "Made to your measurements" },
  { Icon: RotateCcw, title: `${site.returnWindowDays}-day returns`, text: "On unworn items" },
  { Icon: MessageCircle, title: "Order on WhatsApp", text: "Talk to us before you buy" },
];

export default function TrustStrip() {
  return (
    <section aria-label="Why shop with us" className="border-b border-ink/10 bg-cream">
      <div className="mx-auto flex max-w-350 items-center justify-center gap-4 px-6 pt-12 lg:px-12" aria-hidden="true">
        <span className="h-px w-14 bg-gold/60 sm:w-20" />
        <span className="text-[9px] text-gold">◆</span>
        <span className="h-px w-14 bg-gold/60 sm:w-20" />
      </div>
      <ul className="mx-auto grid max-w-350 grid-cols-2 lg:grid-cols-4 lg:px-12">
        {ITEMS.map(({ Icon, title, text }, i) => (
          <li
            key={title}
            className={`flex items-start gap-4 px-6 py-9 lg:px-8 ${i > 0 ? "lg:border-l lg:border-ink/10" : "lg:pl-0"} ${i % 2 === 1 ? "border-l border-ink/10 lg:border-l" : ""} ${i > 1 ? "border-t border-ink/10 lg:border-t-0" : ""}`}
          >
            <Icon size={22} strokeWidth={1.4} className="mt-0.5 shrink-0 text-royal" />
            <div>
              <p className="text-[14px] font-medium leading-snug text-ink">{title}</p>
              <p className="mt-1 text-[13px] text-ink/60">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
