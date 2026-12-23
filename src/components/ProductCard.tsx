import type { Product } from "../data/products";
import { formatNaira } from "../lib/format";
import { Link } from "react-router-dom";
import WishlistButton from "./WishlistButton";

interface ProductCardProps {
  product: Product;
  className?: string;
  dark?: boolean;
}

export default function ProductCard({ product, className = "", dark = false }: ProductCardProps) {
  const onSale = !!product.compareAtPrice && product.compareAtPrice > product.price;
  const label = onSale ? "Sale" : product.tag;

  return (
    <article className={`group relative ${className}`}>
      <Link
        to={`/products/${product.id}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-light"
      >
        {/* Image */}
        <div className="relative aspect-3/4 overflow-hidden bg-stone">
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
          />

          {label && (
            <span className="absolute left-0 top-4 bg-cream px-3 py-1 text-[12px] font-medium text-royal">
              {label}
            </span>
          )}

          {product.inStock === false && (
            <span className="absolute inset-x-0 bottom-0 bg-onyx/85 py-2 text-center text-[13px] text-cream">
              Sold out
            </span>
          )}

          {/* Slides up on hover (desktop) so the card stays quiet at rest */}
          <span className="absolute inset-x-0 bottom-0 translate-y-full bg-royal py-3 text-center text-[13px] font-medium text-cream transition-transform duration-500 group-hover:translate-y-0 [@media(hover:none)]:hidden">
            View piece
          </span>
        </div>

        {/* Details */}
        <div className="mt-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3
              className={`font-body text-[15px] font-medium leading-snug transition-colors ${
                dark ? "text-cream group-hover:text-gold-light" : "text-ink group-hover:text-royal"
              }`}
            >
              {product.name}
            </h3>
            <p className={`mt-1 text-[13px] ${dark ? "text-cream/55" : "text-ink/55"}`}>{product.category}</p>
          </div>

          <div className="shrink-0 text-right">
            <p className={`text-[15px] font-medium ${dark ? "text-gold-light" : "text-ink"}`}>
              {formatNaira(product.price)}
            </p>
            {onSale && <p className="text-[13px] text-ink/40 line-through">{formatNaira(product.compareAtPrice!)}</p>}
          </div>
        </div>
      </Link>

      {/* Sits outside the link so keyboard users get a separate focus stop */}
      <WishlistButton
        productId={product.id}
        size={16}
        className="absolute right-3 top-3 h-9 w-9 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
      />
    </article>
  );
}
