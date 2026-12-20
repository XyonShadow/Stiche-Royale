import { site } from "../data/site";

// Delivery fee rules live in data/site.ts. Free above the threshold.
export function shippingFor(subtotal: number, state?: string): number {
  if (subtotal <= 0) return 0;
  if (subtotal >= site.freeShippingThreshold) return 0;
  return state === "Kano" ? site.deliveryFeeKano : site.deliveryFeeElsewhere;
}
