"use client";
import { useCart } from "./cart";
import { useCatalog } from "./catalog";
import type { CatalogProduct } from "./types";

export function useCartItems() {
  const { lines, ready: cartReady } = useCart();
  const { bySlug, deliveryPaise, ready: catalogReady } = useCatalog();
  const items = lines.flatMap((line) => {
    const product: CatalogProduct | undefined = bySlug(line.slug);
    return product ? [{ line, product }] : [];
  });
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price_paise * item.line.qty,
    0,
  );
  return {
    items,
    subtotal,
    delivery: deliveryPaise,
    total: subtotal + deliveryPaise,
    boxes: items.reduce((sum, item) => sum + item.line.qty, 0),
    ready: cartReady && catalogReady,
  };
}
