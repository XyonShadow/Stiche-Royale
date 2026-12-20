import type { Product } from "../data/products";
import { formatNaira } from "../lib/format";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import WishlistButton from "./WishlistButton";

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
  const onSale = !!product.compareAtPrice && product.compareAtPrice > product.price;

  return (
    <article className={`group relative ${className}`}>
      <Link
        to={`/products/${product.id}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-royal"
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

          <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full border border-cream/50 bg-onyx/20 text-cream opacity-0 backdrop-blur-sm transition-all duration-800 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={16} />
          </span>

          {(product.tag || onSale) && (
            <span className="absolute left-3 top-3 border border-cream/40 bg-royal/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-cream backdrop-blur-md">
              {onSale ? "Sale" : product.tag}
            </span>
          )}

          {product.inStock === false && (
            <span className="absolute inset-x-0 bottom-0 bg-onyx/80 py-2 text-center text-[11px] uppercase tracking-widest2 text-cream">
              Sold out
            </span>
          )}
        </div>

        {/* Details */}
        <div className="mt-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3
                className={`font-display text-base transition-colors ${
                  dark ? "text-cream group-hover:text-gold-light" : "text-ink group-hover:text-royal"
                }`}
              >
                {product.name}
              </h3>

              <p className={`mt-1 text-xs tracking-wide ${dark ? "text-cream/50" : "text-ink/50"}`}>
                {product.category}
              </p>
            </div>

            <div className="shrink-0 text-right">
              <p className={`font-display text-sm font-medium ${dark ? "text-gold-light" : "text-ink"}`}>
                {formatNaira(product.price)}
              </p>
              {onSale && (
                <p className="text-xs text-ink/40 line-through">{formatNaira(product.compareAtPrice!)}</p>
              )}
            </div>
          </div>
        </div>
      </Link>

      {/* Sits outside the link so keyboard users get a separate focus stop */}
      <WishlistButton productId={product.id} className="absolute right-3 top-3" size={16} />
    </article>
  );
}
