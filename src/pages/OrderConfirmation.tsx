import { CheckCircle2, MessageCircle } from "lucide-react";
import { formatNaira } from "../lib/format";
import { site, whatsappLink } from "../data/site";
import { useShop } from "../context/shop-context";
import { usePageTitle } from "../hooks/usePageTitle";
import PageHero from "../components/PageHero";
import EmptyState from "../components/EmptyState";

export default function OrderConfirmation() {
  usePageTitle("Order received");
  const { lastOrder } = useShop();

  if (!lastOrder) {
    return (
      <>
        <PageHero eyebrow="Order" title="No recent order" />
        <div className="mx-auto max-w-350 px-6 py-14 lg:px-12">
          <EmptyState
            title="We couldn't find an order"
            message="If you've just placed one, check your email or message us on WhatsApp and we'll help."
            actionLabel="Contact us"
            actionTo="/contact"
          />
        </div>
      </>
    );
  }

  const o = lastOrder;

  // The order is sent to the business via WhatsApp so it is never lost.
  const message = [
    `Hello Stiche Royale, I just placed order ${o.number}.`,
    "",
    ...o.items.map((i) => `- ${i.qty} x ${i.name} (size ${i.size}${i.color ? `, ${i.color}` : ""}) - ${formatNaira(i.price * i.qty)}`),
    "",
    `Delivery: ${formatNaira(o.shipping)}`,
    `Total: ${formatNaira(o.total)}`,
    `Payment: ${o.paymentMethod}`,
    "",
    `Name: ${o.name}`,
    `Phone: ${o.phone}`,
    `Address: ${o.address}, ${o.state}`,
  ].join("\n");

  return (
    <>
      <PageHero eyebrow="Thank you" title="Your order is in." description={`Order ${o.number}`} />

      <div className="mx-auto grid max-w-350 gap-12 px-6 py-14 lg:grid-cols-[1.2fr_1fr] lg:px-12">
        <div>
          <div className="flex items-start gap-4 border border-royal/25 bg-lilac/50 p-6">
            <CheckCircle2 className="mt-0.5 shrink-0 text-royal" size={24} />
            <div>
              <h2 className="text-2xl text-ink">One last step</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
                Send your order to us on WhatsApp so we can confirm it and
                {o.paymentMethod === "Bank transfer" ? " share our payment details" : " arrange your delivery"}. We
                reply within our working hours ({site.hours}).
              </p>
              <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="btn-primary mt-6">
                <MessageCircle size={16} /> Send order on WhatsApp
              </a>
            </div>
          </div>

          <dl className="mt-10 grid gap-6 text-[14px] sm:grid-cols-2">
            <div>
              <dt className="field-label">Deliver to</dt>
              <dd className="text-ink/80">
                {o.name}
                <br />
                {o.address}, {o.state}
                <br />
                {o.phone}
              </dd>
            </div>
            <div>
              <dt className="field-label">Payment</dt>
              <dd className="text-ink/80">{o.paymentMethod}</dd>
              <dt className="field-label mt-5">Confirmation sent to</dt>
              <dd className="text-ink/80">{o.email}</dd>
            </div>
          </dl>
        </div>

        <aside className="h-fit border border-ink/10 bg-white/40 p-7">
          <h2 className="text-2xl text-ink">Summary</h2>
          <ul className="mt-6 divide-y divide-ink/10">
            {o.items.map((i) => (
              <li key={`${i.name}-${i.size}-${i.color}`} className="flex gap-4 py-4">
                <img src={i.image} alt="" className="h-20 w-16 object-cover" />
                <div className="flex-1 text-[13px]">
                  <p className="font-display text-[15px] text-ink">{i.name}</p>
                  <p className="mt-1 text-ink/55">
                    Size {i.size}
                    {i.color ? ` · ${i.color}` : ""} · Qty {i.qty}
                  </p>
                </div>
                <p className="text-[14px]">{formatNaira(i.price * i.qty)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-3 border-t border-ink/10 pt-5 text-[14px]">
            <div className="flex justify-between">
              <dt className="text-ink/65">Subtotal</dt>
              <dd>{formatNaira(o.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink/65">Delivery</dt>
              <dd>{o.shipping === 0 ? "Free" : formatNaira(o.shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-ink/10 pt-4 font-display text-xl text-ink">
              <dt>Total</dt>
              <dd>{formatNaira(o.total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </>
  );
}
