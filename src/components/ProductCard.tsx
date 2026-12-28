import { useEffect, useState } from "react";
import type { Product } from "../data/products";
import { formatNaira } from "../lib/format";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import WishlistButton from "./WishlistButton";
import { useShop } from "../context/shop-context";

interface ProductCardProps {
  product: Product;
  className?: string;
  dark?: boolean;
}

export default function ProductCard({ product, className = "", dark = false }: ProductCardProps) {
  const { addToCart } = useShop();
  const [addedSize, setAddedSize] = useState<string | null>(null);

  const onSale = !!product.compareAtPrice && product.compareAtPrice > product.price;
  const label = onSale ? "Sale" : product.tag;
  const soldOut = product.inStock === false;
  const url = `/products/${product.id}`;

  // Clear the "Added" confirmation after a moment.
  useEffect(() => {
    if (!addedSize) return;
    const t = setTimeout(() => setAddedSize(null), 1800);
    return () => clearTimeout(t);
  }, [addedSize]);

  function quickAdd(size: string) {
    addToCart({ productId: product.id, size, color: product.colors?.[0]?.name, qty: 1 });
    setAddedSize(size);
  }

  return (
    <article className={`group relative ${className}`}>
      {/* Image. Not a tab stop: the title link below goes to the same page. */}
      <div className="relative aspect-3/4 overflow-hidden bg-stone">
        <Link to={url} tabIndex={-1} aria-hidden="true" className="block h-full w-full">
          <img
            src={product.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(.34,.01,.04,.98)] group-hover:scale-105"
          />
        </Link>

        {label && (
          <span className="pointer-events-none absolute left-3 top-3 bg-ink px-2 py-1.5 text-[10px] font-semibold uppercase leading-none tracking-wide text-cream md:left-4 md:top-4 md:text-[11px]">
            {label}
          </span>
        )}

        {soldOut ? (
          <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-onyx/85 py-2 text-center text-[13px] text-cream">
            Sold out
          </span>
        ) : (
          /* Quick add: slides up on hover or keyboard focus (hidden on touch screens) */
          <div className="absolute inset-x-0 bottom-0 translate-y-full bg-cream/95 px-3 pb-3 pt-2.5 backdrop-blur transition-transform duration-500 group-focus-within:translate-y-0 group-hover:translate-y-0 [@media(hover:none)]:hidden">
            <p role="status" className="flex items-center gap-1.5 text-[12px] text-ink/60">
              {addedSize ? (
                <>
                  <Check size={13} className="text-royal" /> Added to bag, size {addedSize}
                </>
              ) : (
                "Quick add: choose a size"
              )}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => quickAdd(s)}
                  aria-label={`Add ${product.name} in size ${s} to bag`}
                  className="min-w-9 border border-ink/25 px-2 py-1 text-[12px] text-ink transition-colors hover:border-royal hover:bg-royal hover:text-cream"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <WishlistButton
          productId={product.id}
          size={16}
          className="absolute right-3 top-3 h-9 w-9 opacity-0 transition-opacity focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
        />
      </div>

      {/* Details: just the name and price, kept small so the garment leads */}
      <Link to={url} className="mt-3 block focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-light">
        <h3
          className={`font-body text-[13px] font-medium leading-snug transition-colors ${
            dark ? "text-cream group-hover:text-gold-light" : "text-ink group-hover:text-royal"
          }`}
        >
          {product.name}
        </h3>
        <p className={`mt-0.5 text-[13px] ${dark ? "text-gold-light" : "text-ink/70"}`}>
          {formatNaira(product.price)}
          {onSale && <span className="ml-2 text-ink/40 line-through">{formatNaira(product.compareAtPrice!)}</span>}
        </p>
      </Link>
    </article>
  );
}
