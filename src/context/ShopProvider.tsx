import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { ShopContext, itemKey, type CartItem, type OrderRecord } from "./shop-context";

const CART_KEY = "sr-cart";
const WISHLIST_KEY = "sr-wishlist";
const ORDER_KEY = "sr-last-order";

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or storage full: the site still works, it just won't persist.
  }
}

export default function ShopProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => load<CartItem[]>(CART_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() => load<string[]>(WISHLIST_KEY, []));
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(() =>
    load<OrderRecord | null>(ORDER_KEY, null),
  );

  useEffect(() => save(CART_KEY, items), [items]);
  useEffect(() => save(WISHLIST_KEY, wishlist), [wishlist]);

  const addToCart = useCallback((item: CartItem) => {
    setItems((prev) => {
      const key = itemKey(item);
      const existing = prev.find((i) => itemKey(i) === key);
      if (existing) {
        return prev.map((i) => (itemKey(i) === key ? { ...i, qty: Math.min(i.qty + item.qty, 10) } : i));
      }
      return [...prev, { ...item, qty: Math.min(item.qty, 10) }];
    });
  }, []);

  const updateQty = useCallback((key: string, qty: number) => {
    setItems((prev) =>
      prev
        .map((i) => (itemKey(i) === key ? { ...i, qty: Math.max(0, Math.min(qty, 10)) } : i))
        .filter((i) => i.qty > 0),
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => itemKey(i) !== key));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const isWishlisted = useCallback((id: string) => wishlist.includes(id), [wishlist]);

  const saveOrder = useCallback((order: OrderRecord) => {
    setLastOrder(order);
    save(ORDER_KEY, order);
  }, []);

  const value = useMemo(
    () => ({
      items,
      wishlist,
      count: items.reduce((n, i) => n + i.qty, 0),
      addToCart,
      updateQty,
      removeItem,
      clearCart,
      toggleWishlist,
      isWishlisted,
      lastOrder,
      saveOrder,
    }),
    [items, wishlist, addToCart, updateQty, removeItem, clearCart, toggleWishlist, isWishlisted, lastOrder, saveOrder],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
