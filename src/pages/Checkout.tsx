import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import clsx from "clsx";
import { getProduct } from "../data/products";
import { formatNaira } from "../lib/format";
import { shippingFor } from "../lib/shipping";
import { makeOrderNumber } from "../lib/order";
import { NIGERIAN_STATES, site } from "../data/site";
import { itemKey, useShop, type OrderRecord } from "../context/shop-context";
import { usePageTitle } from "../hooks/usePageTitle";
import PageHero from "../components/PageHero";
import EmptyState from "../components/EmptyState";

type PaymentMethod = "transfer" | "pod";

export default function Checkout() {
  usePageTitle("Checkout");
  const navigate = useNavigate();
  const { items, clearCart, saveOrder } = useShop();

  const [state, setState] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("transfer");

  const lines = items.flatMap((item) => {
    const product = getProduct(item.productId);
    return product ? [{ item, product, key: itemKey(item) }] : [];
  });

  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.item.qty, 0);
  const shipping = shippingFor(subtotal, state || undefined);
  const total = subtotal + shipping;

  // Pay on delivery is only offered inside Kano.
  const podAllowed = state === "Kano";
  const effectivePayment: PaymentMethod = payment === "pod" && !podAllowed ? "transfer" : payment;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const stamp = new Date();
    const number = makeOrderNumber(stamp);

    const order: OrderRecord = {
      number,
      placedAt: stamp.toISOString(),
      email: get("email"),
      name: get("name"),
      phone: get("phone"),
      address: `${get("address")}, ${get("city")}`,
      state,
      paymentMethod: effectivePayment === "pod" ? "Pay on delivery" : "Bank transfer",
      items: lines.map(({ item, product }) => ({
        name: product.name,
        size: item.size,
        color: item.color,
        qty: item.qty,
        price: product.price,
        image: product.image,
      })),
      subtotal,
      shipping,
      total,
    };

    saveOrder(order);
    clearCart();
    navigate("/order-confirmation");
  }

  if (lines.length === 0) {
    return (
      <>
        <PageHero eyebrow="Checkout" title="Checkout" />
        <div className="mx-auto max-w-350 px-6 py-14 lg:px-12">
          <EmptyState
            icon={<ShoppingBag size={36} strokeWidth={1.25} />}
            title="Nothing to check out yet"
            message="Add a piece to your bag and come back here to complete your order."
            actionLabel="Start shopping"
            actionTo="/shop/women"
          />
        </div>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Checkout"
        title="Complete your order"
        crumbs={[{ label: "Bag", to: "/cart" }, { label: "Checkout" }]}
      />

      <form onSubmit={handleSubmit} className="mx-auto grid max-w-350 gap-12 px-6 py-14 lg:grid-cols-[1.4fr_1fr] lg:px-12">
        <div className="space-y-12">
          <fieldset>
            <legend className="font-display text-2xl text-ink">Contact</legend>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="name" className="field-label">Full name</label>
                <input id="name" name="name" required autoComplete="name" className="field" />
              </div>
              <div>
                <label htmlFor="email" className="field-label">Email</label>
                <input id="email" name="email" type="email" required autoComplete="email" className="field" />
              </div>
              <div>
                <label htmlFor="phone" className="field-label">Phone / WhatsApp</label>
                <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="0801 234 5678" className="field" />
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-display text-2xl text-ink">Delivery address</legend>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="address" className="field-label">Street address</label>
                <input id="address" name="address" required autoComplete="street-address" className="field" />
              </div>
              <div>
                <label htmlFor="city" className="field-label">City / Town</label>
                <input id="city" name="city" required autoComplete="address-level2" className="field" />
              </div>
              <div>
                <label htmlFor="state" className="field-label">State</label>
                <select
                  id="state"
                  name="state"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="field"
                >
                  <option value="" disabled>Select a state</option>
                  {NIGERIAN_STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="notes" className="field-label">Order notes (optional)</label>
                <textarea id="notes" name="notes" rows={3} placeholder="Measurements, delivery instructions, gift message..." className="field" />
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-display text-2xl text-ink">Payment</legend>
            <div className="mt-6 space-y-3">
              <label
                className={clsx(
                  "flex cursor-pointer items-start gap-4 border p-4 transition-colors",
                  effectivePayment === "transfer" ? "border-royal bg-lilac/50" : "border-ink/15",
                )}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={effectivePayment === "transfer"}
                  onChange={() => setPayment("transfer")}
                  className="mt-1 accent-royal"
                />
                <span>
                  <span className="block text-[14px] font-medium text-ink">Bank transfer</span>
                  <span className="mt-1 block text-[13px] text-ink/60">
                    We&rsquo;ll send our account details on WhatsApp once you place the order. Your pieces are reserved once payment is confirmed.
                  </span>
                </span>
              </label>

              <label
                className={clsx(
                  "flex items-start gap-4 border p-4 transition-colors",
                  podAllowed ? "cursor-pointer" : "cursor-not-allowed opacity-55",
                  effectivePayment === "pod" ? "border-royal bg-lilac/50" : "border-ink/15",
                )}
              >
                <input
                  type="radio"
                  name="payment"
                  disabled={!podAllowed}
                  checked={effectivePayment === "pod"}
                  onChange={() => setPayment("pod")}
                  className="mt-1 accent-royal"
                />
                <span>
                  <span className="block text-[14px] font-medium text-ink">Pay on delivery</span>
                  <span className="mt-1 block text-[13px] text-ink/60">
                    {podAllowed ? "Pay when your order arrives." : "Available for deliveries within Kano only."}
                  </span>
                </span>
              </label>

              <p className="text-[12px] text-ink/50">Card payments are coming soon.</p>
            </div>
          </fieldset>
        </div>

        <aside className="h-fit border border-ink/10 bg-white/40 p-7 lg:sticky lg:top-32">
          <h2 className="text-2xl text-ink">Your order</h2>

          <ul className="mt-6 divide-y divide-ink/10">
            {lines.map(({ item, product, key }) => (
              <li key={key} className="flex gap-4 py-4">
                <div className="relative h-20 w-16 shrink-0 bg-stone">
                  <img src={product.image} alt="" className="h-full w-full object-cover" />
                  <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-royal px-1 text-[11px] text-cream">
                    {item.qty}
                  </span>
                </div>
                <div className="flex-1 text-[13px]">
                  <p className="font-display text-[15px] text-ink">{product.name}</p>
                  <p className="mt-1 text-ink/55">
                    Size {item.size}
                    {item.color ? ` · ${item.color}` : ""}
                  </p>
                </div>
                <p className="text-[14px]">{formatNaira(product.price * item.qty)}</p>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-3 border-t border-ink/10 pt-5 text-[14px]">
            <div className="flex justify-between">
              <dt className="text-ink/65">Subtotal</dt>
              <dd>{formatNaira(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink/65">Delivery</dt>
              <dd>{!state ? "Select a state" : shipping === 0 ? "Free" : formatNaira(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-ink/10 pt-4 font-display text-xl text-ink">
              <dt>Total</dt>
              <dd>{formatNaira(total)}</dd>
            </div>
          </dl>

          <button type="submit" className="btn-primary mt-7 w-full">
            Place order
          </button>
          <p className="mt-4 text-[12px] leading-relaxed text-ink/50">
            By placing your order you agree to our{" "}
            <Link to="/terms" className="underline underline-offset-2 hover:text-royal">Terms</Link> and{" "}
            <Link to="/shipping-returns" className="underline underline-offset-2 hover:text-royal">Returns policy</Link>. Questions? Email {site.email}.
          </p>
        </aside>
      </form>
    </>
  );
}
