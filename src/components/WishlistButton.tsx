import { Heart } from "lucide-react";
import clsx from "clsx";
import { useShop } from "../context/shop-context";

type WishlistButtonProps = {
  productId: string;
  className?: string;
  size?: number;
};

export default function WishlistButton({ productId, className, size = 18 }: WishlistButtonProps) {
  const { isWishlisted, toggleWishlist } = useShop();
  const active = isWishlisted(productId);

  return (
    <button
      type="button"
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={active}
      onClick={(e) => {
        // The button can sit on top of a product link, so don't navigate.
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(productId);
      }}
      className={clsx(
        "flex h-10 w-10 items-center justify-center rounded-full bg-cream/90 text-ink shadow-sm backdrop-blur transition-all duration-300 hover:scale-110 hover:text-royal",
        active && "text-royal opacity-100!",
        className,
      )}
    >
      <Heart size={size} strokeWidth={1.5} className={active ? "fill-royal" : ""} />
    </button>
  );
}
