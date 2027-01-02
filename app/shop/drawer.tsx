"use client";
import { useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Trash2, X } from "lucide-react";
import { rupees } from "./money";
import { useCart } from "./cart";
import { useCartItems } from "./cart-items";
import { Qty } from "./ui";

export function CartDrawer() {
  const { open, setOpen, setQty, remove } = useCart();
  const { items, subtotal, delivery, total, boxes } = useCartItems();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  if (!open) return null;
  return (
    <div className="cartScrim" onClick={close}>
      {/* Plain divs: the site's header and footer element styles must not apply here. */}
      <div
        className="cartDrawer"
        role="dialog"
        aria-modal="true"
        aria-label="Cart"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="drawerHead">
          <div>
            <h2>Your cart</h2>
            <span>{boxes === 1 ? "1 box" : boxes + " boxes"}</span>
          </div>
          <button type="button" className="iconBtn" aria-label="Close cart" onClick={close}>
            <X size={20} />
          </button>
        </div>
        {items.length === 0 ? (
          <div className="drawerEmpty">
            <ShoppingBag size={36} aria-hidden="true" />
            <p>Your cart is empty.</p>
            <Link className="storeBtn" href="/products/" onClick={close}>
              Browse the collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="drawerBody">
              {items.map(({ line, product }) => (
                <li key={line.slug} className="lineCard">
                  <span className="thumb">
                    <img src={product.image} alt="" />
                  </span>
                  <div className="lineInfo">
                    <div className="lineTop">
                      <b>{product.name}</b>
                      <strong>{rupees(product.price_paise * line.qty)}</strong>
                    </div>
                    <span>{rupees(product.price_paise)} per box</span>
                    <div className="lineActions">
                      <Qty
                        label={product.name + " quantity"}
                        value={line.qty}
                        max={product.stock}
                        onChange={(qty) => setQty(line.slug, qty)}
                      />
                      <button type="button" className="removeBtn" onClick={() => remove(line.slug)}>
                        <Trash2 size={15} /> Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawerFoot">
              <dl className="sumRows">
                <div>
                  <dt>Subtotal</dt>
                  <dd>{rupees(subtotal)}</dd>
                </div>
                <div>
                  <dt>Delivery</dt>
                  <dd>{delivery ? rupees(delivery) : "Free"}</dd>
                </div>
                <div className="sumTotal">
                  <dt>Total</dt>
                  <dd>{rupees(total)}</dd>
                </div>
              </dl>
              <Link className="storeBtn" href="/checkout/" onClick={close}>
                Checkout
              </Link>
              <Link className="storeBtn ghost" href="/cart/" onClick={close}>
                View cart
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
