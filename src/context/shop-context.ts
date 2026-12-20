import { createContext, useContext } from "react";

export type CartItem = {
  productId: string;
  size: string;
  color?: string;
  qty: number;
};

export type OrderRecord = {
  number: string;
  placedAt: string;
  email: string;
  name: string;
  phone: string;
  address: string;
  state: string;
  paymentMethod: string;
  items: { name: string; size: string; color?: string; qty: number; price: number; image: string }[];
  subtotal: number;
  shipping: number;
  total: number;
};

export type ShopContextValue = {
  items: CartItem[];
  wishlist: string[];
  count: number;
  addToCart: (item: CartItem) => void;
  updateQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  lastOrder: OrderRecord | null;
  saveOrder: (order: OrderRecord) => void;
};

export const itemKey = (i: Pick<CartItem, "productId" | "size" | "color">) =>
  `${i.productId}|${i.size}|${i.color ?? ""}`;

export const ShopContext = createContext<ShopContextValue | null>(null);

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside <ShopProvider>");
  return ctx;
}
