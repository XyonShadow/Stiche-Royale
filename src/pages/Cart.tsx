import { Link } from "react-router-dom";
import { ShoppingBag, X } from "lucide-react";
import { getProduct } from "../data/products";
import { formatNaira } from "../lib/format";
import { site } from "../data/site";
import { itemKey, useShop } from "../context/shop-context";
import { usePageTitle } from "../hooks/usePageTitle";
import PageHero from "../components/PageHero";
import QuantityStepper from "../components/QuantityStepper";
import EmptyState from "../components/EmptyState";

export default function Cart() {
  usePageTitle("Your Bag");
  const { items, updateQty, removeItem } = useShop();

  const lines = items.flatMap((item) => {
    const product = getProduct(item.productId);
    return product ? [{ item, product, key: itemKey(item) }] : [];
  });

  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.item.qty, 0);
  const remaining = Math.max(0, site.freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / site.freeShippingThreshold) * 100);

  return (
    <>
      <PageHero eyebrow="Your bag" title="Shopping bag" crumbs={[{ label: "Bag" }]} />

      <div className="mx-auto max-w-350 px-6 py-14 lg:px-12">
        {lines.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag size={36} strokeWidth={1.25} />}
            title="Your bag is empty"
            message="Pieces you add will wait for you here."
            actionLabel="Start shopping"
            actionTo="/shop/women"
          />
        ) : (
          <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
            <ul className="divide-y divide-ink/10 border-y border-ink/10">
              {lines.map(({ item, product, key }) => (
                <li key={key} className="flex gap-5 py-6">
                  <Link to={`/products/${product.id}`} className="h-36 w-28 shrink-0 overflow-hidden bg-stone sm:h-44 sm:w-36">
                    <img src={product.image} alt={product.imageAlt} className="h-full w-full object-cover" />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link to={`/products/${product.id}`} className="font-display text-lg text-ink hover:text-royal">
                          {product.name}
                        </Link>
                        <p className="mt-1 text-[13px] text-ink/55">
                          Size {item.size}
                          {item.color ? ` · ${item.color}` : ""}
                        </p>
                        <p className="mt-2 text-[14px] text-ink/70">{formatNaira(product.price)}</p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${product.name}`}
                        onClick={() => removeItem(key)}
                        className="p-1 text-ink/40 transition-colors hover:text-ink"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <QuantityStepper
                        value={item.qty}
                        min={0}
                        label={`Quantity for ${product.name}`}
                        onChange={(n) => updateQty(key, n)}
                      />
                      <p className="font-display text-lg text-ink">{formatNaira(product.price * item.qty)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="h-fit border border-ink/10 bg-white/40 p-7 lg:sticky lg:top-32">
              <h2 className="text-2xl text-ink">Order summary</h2>

              <div className="mt-6">
                <p className="text-[13px] text-ink/65">
                  {remaining > 0
                    ? `Add ${formatNaira(remaining)} more for free delivery.`
                    : "You've unlocked free delivery."}
                </p>
                <div className="mt-2 h-1.5 w-full bg-ink/10" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label="Progress to free delivery">
                  <div className="h-full bg-royal transition-all duration-500" style={{ width: `${progress}%` }} />
                </div>
              </div>

              <dl className="mt-6 space-y-3 border-t border-ink/10 pt-6 text-[14px]">
                <div className="flex justify-between">
                  <dt className="text-ink/65">Subtotal</dt>
                  <dd>{formatNaira(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink/65">Delivery</dt>
                  <dd className="text-ink/65">Calculated at checkout</dd>
                </div>
              </dl>

              <Link to="/checkout" className="btn-primary mt-8 w-full">
                Checkout
              </Link>
              <Link to="/shop/women" className="mt-4 block text-center text-[12px] uppercase tracking-widest2 text-ink/60 hover:text-royal">
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
