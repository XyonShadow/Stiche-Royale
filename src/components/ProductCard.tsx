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
  /** Hide the price (used on the homepage, where only the pieces and names show) */
  showPrice?: boolean;
  /** Image proportions, so rows on the same page can differ */
  ratio?: "std" | "tall" | "xtall" | "square";
}

const RATIOS = { std: "aspect-3/4", tall: "aspect-2/3", xtall: "aspect-[3/5]", square: "aspect-square" } as const;

export default function ProductCard({ product, className = "", dark = false, showPrice = true, ratio = "std" }: ProductCardProps) {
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
      <div className={`relative ${RATIOS[ratio]} overflow-hidden bg-stone`}>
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

        {soldOut && (
          <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-onyx/85 py-2 text-center text-[13px] text-cream">
            Sold out
          </span>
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
        {showPrice && (
          <p className={`mt-0.5 text-[13px] ${dark ? "text-gold-light" : "text-ink/70"}`}>
            {formatNaira(product.price)}
            {onSale && <span className="ml-2 text-ink/40 line-through">{formatNaira(product.compareAtPrice!)}</span>}
          </p>
        )}
      </Link>

      {/* Quick add sits under the details, never over the garment */}
      {!soldOut && (
        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
          <p role="status" className="flex items-center gap-1 text-[11px] text-ink/50">
            {addedSize ? (
              <>
                <Check size={12} className="text-royal" /> Added, size {addedSize}
              </>
            ) : (
              "Quick add"
            )}
          </p>
          {product.sizes.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => quickAdd(sz)}
              aria-label={`Add ${product.name} in size ${sz} to bag`}
              className="min-w-7 border border-ink/20 px-1.5 py-0.5 text-[11px] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
            >
              {sz}
            </button>
          ))}
        </div>
      )}
    </article>
  );
}
