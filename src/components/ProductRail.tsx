import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "../data/products";
import ProductCard from "./ProductCard";

type Ratio = "std" | "tall" | "xtall" | "square";

interface ProductRailProps {
  products: Product[];
  /** Image shape for every card, or a list that repeats across the row */
  ratio?: Ratio | Ratio[];
  /** Drop every other card lower for a staggered row */
  stagger?: boolean;
  /** Bottom-align cards of different heights */
  alignEnd?: boolean;
  showPrice?: boolean;
  /** Final tile that links to the full list. It is the "hidden" item you swipe to. */
  viewAllTo?: string;
  viewAllLabel?: string;
}

// Swipeable row: cards fill the screen edge to edge and the next one peeks in.
export default function ProductRail({
  products,
  ratio = "std",
  stagger = false,
  alignEnd = false,
  showPrice = true,
  viewAllTo,
  viewAllLabel = "View all",
}: ProductRailProps) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const ratios = Array.isArray(ratio) ? ratio : [ratio];

  return (
    <div className="relative mt-6">
      <div ref={ref} className={`product-rail product-rail--home ${alignEnd ? "items-end" : "items-start"} ${stagger ? "pb-12" : ""}`}>
        {products.map((p, i) => (
          <div key={p.id} className={stagger && i % 2 === 1 ? "mt-12" : ""}>
            <ProductCard product={p} ratio={ratios[i % ratios.length]} showPrice={showPrice} />
          </div>
        ))}
        {viewAllTo && (
          <Link
            to={viewAllTo}
            className={`group flex aspect-3/4 flex-col justify-between bg-royal-deep p-5 text-cream transition-colors hover:bg-royal ${
              stagger && products.length % 2 === 1 ? "mt-12" : ""
            }`}
          >
            <span className="text-[clamp(1.5rem,2vw,2rem)] font-medium leading-tight">{viewAllLabel}</span>
            <ArrowRight size={28} strokeWidth={1.25} className="transition-transform duration-500 group-hover:translate-x-2" />
          </Link>
        )}
      </div>
      {(["prev", "next"] as const).map((d) => (
        <button
          key={d}
          type="button"
          onClick={() => scroll(d === "next" ? 1 : -1)}
          aria-label={d === "next" ? "Next products" : "Previous products"}
          className={`absolute top-[38%] hidden h-11 w-11 -translate-y-1/2 items-center justify-center bg-cream text-ink shadow-md transition-colors hover:bg-ink hover:text-cream md:flex ${
            d === "next" ? "right-3" : "left-3"
          }`}
        >
          {d === "next" ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      ))}
    </div>
  );
}
