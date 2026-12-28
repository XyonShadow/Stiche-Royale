import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "../data/products";
import ProductCard from "./ProductCard";

// Swipeable row: cards fill the screen edge to edge and the next one peeks in.
export default function ProductRail({ products }: { products: Product[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="group/rail relative mt-6">
      <div ref={ref} className="product-rail">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      {(["prev", "next"] as const).map((d) => (
        <button
          key={d}
          type="button"
          onClick={() => scroll(d === "next" ? 1 : -1)}
          aria-label={d === "next" ? "Next products" : "Previous products"}
          className={`absolute top-[38%] hidden h-11 w-11 -translate-y-1/2 items-center justify-center bg-cream text-ink shadow-md transition-opacity hover:bg-ink hover:text-cream md:flex ${
            d === "next" ? "right-3" : "left-3"
          }`}
        >
          {d === "next" ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      ))}
    </div>
  );
}
