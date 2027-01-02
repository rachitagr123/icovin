"use client";
import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "./cart";
import { useCatalog } from "./catalog";
import { rupees } from "./money";
import { Qty } from "./ui";

export function AddToCart({
  slug,
  compact = false,
}: {
  slug: string;
  compact?: boolean;
}) {
  const { add } = useCart();
  const { bySlug, ready } = useCatalog();
  const product = bySlug(slug);
  const [qty, setQty] = useState(1);
  if (!product) return null;
  const soldOut = product.stock < 1;
  if (compact) {
    return (
      <button
        type="button"
        className="addCart compact"
        disabled={soldOut}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          add(slug, 1);
        }}
      >
        {soldOut ? "Sold out" : "Add to cart"}
      </button>
    );
  }
  return (
    <div className="buyBox">
      {/* Wait for the live price so an old one never flashes. */}
      <div className="buyPrice">{ready ? rupees(product.price_paise) : "\u00a0"}</div>
      <div className="buyRow">
        {!soldOut && (
          <Qty
            label={product.name + " quantity"}
            value={qty}
            max={product.stock}
            onChange={setQty}
          />
        )}
        <button
          type="button"
          className="btn"
          disabled={soldOut}
          onClick={() => add(slug, qty)}
        >
          {soldOut ? "Sold out" : "Add to cart"} <ShoppingBag size={18} />
        </button>
      </div>
    </div>
  );
}
