import { Heart } from "lucide-react";
import { getProduct, type Product } from "../data/products";
import { useShop } from "../context/shop-context";
import { usePageTitle } from "../hooks/usePageTitle";
import PageHero from "../components/PageHero";
import ProductGrid from "../components/ProductGrid";
import EmptyState from "../components/EmptyState";

export default function Wishlist() {
  usePageTitle("Wishlist");
  const { wishlist } = useShop();

  const saved = wishlist.flatMap((id) => {
    const p = getProduct(id);
    return p ? [p] : [];
  }) as Product[];

  return (
    <>
      <PageHero
        eyebrow="Saved"
        title="Your wishlist"
        description="Pieces you've saved. They're stored on this device."
        crumbs={[{ label: "Wishlist" }]}
      />
      <div className="mx-auto max-w-400 px-5 pb-20 md:px-8 xl:px-16">
        {saved.length === 0 ? (
          <EmptyState
            icon={<Heart size={36} strokeWidth={1.25} />}
            title="Nothing saved yet"
            message="Tap the heart on any piece to keep it here for later."
            actionLabel="Explore new arrivals"
            actionTo="/shop/new"
          />
        ) : (
          <ProductGrid products={saved} />
        )}
      </div>
    </>
  );
}
