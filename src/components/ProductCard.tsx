import type { Product } from "../data/products";
import { formatNaira } from "../lib/format";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

interface ProductCardProps {
  product: Product;
  className?: string;
  dark?: boolean;
}

export default function ProductCard({
  product,
  className = "",
  dark = false,
}: ProductCardProps) {
  return (
    <article className={`group ${className}`}>
      <Link
        to={`/products/${product.id}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-clay"
      >
        {/* Image */}
        <div className="relative aspect-3/4 overflow-hidden bg-stone">
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-all duration-1000 ease-out group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-onyx/0 transition-colors duration-700 group-hover:bg-onyx/10" />

          <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full border border-cream/50 bg-onyx/20 text-cream backdrop-blur-sm opacity-0 transition-all duration-800 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={16} />
          </span>

          {product.tag && (
            <span className="absolute left-3 top-3 border border-cream/40 bg-onyx/40 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-cream backdrop-blur-md">
              {product.tag}
            </span>
          )}
        </div>

        {/* Details */}
        <div className="mt-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3
                className={`font-display text-base transition-colors ${
                  dark
                    ? "text-cream group-hover:text-gold-light"
                    : "text-ink group-hover:text-clay-deep"
                }`}
              >
                {product.name}
              </h3>

              <p className={`mt-1 text-xs tracking-wide ${ dark ? "text-cream/50" : "text-ink/50" }`}>{product.category}</p>
            </div>

            <p className={`shrink-0 font-display text-sm font-medium ${ dark ? "text-gold-light" : "text-ink"}` }>
              {formatNaira(product.price)}
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}