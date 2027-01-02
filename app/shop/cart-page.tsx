"use client";
import Link from "next/link";
import { ShoppingBag, Trash2 } from "lucide-react";
import { rupees } from "./money";
import { useAuth } from "./auth";
import { useCart } from "./cart";
import { useCartItems } from "./cart-items";
import { Qty } from "./ui";

export function CartPage() {
  const { session, loading } = useAuth();
  const { setQty, remove } = useCart();
  const { items, subtotal, delivery, total, boxes, ready } = useCartItems();

  return (
    <section className="storePage wide">
      <div className="pageHead">
        <h1>Your cart</h1>
        {items.length > 0 && <p>{boxes === 1 ? "1 box" : boxes + " boxes"}</p>}
      </div>
      {!ready ? (
        <p>Loading your cart…</p>
      ) : items.length === 0 ? (
        <div className="card emptyCard">
          <ShoppingBag size={40} aria-hidden="true" />
          <p>Your cart is empty.</p>
          <Link className="storeBtn" href="/products/">
            Browse the collection
          </Link>
        </div>
      ) : (
        <div className="splitLayout">
          <ul className="lineList">
            {items.map(({ line, product }) => (
              <li key={line.slug} className="lineCard card">
                <span className="thumb large">
                  <img src={product.image} alt="" />
                </span>
                <div className="lineInfo">
                  <div className="lineTop">
                    <b>{product.name}</b>
                    <strong>{rupees(product.price_paise * line.qty)}</strong>
                  </div>
                  <span>{product.goal}</span>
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
          <div className="card summaryCard">
            <h2>Order summary</h2>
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
            <Link className="storeBtn" href="/checkout/">
              Checkout
            </Link>
            {!loading && !session && (
              <p className="note">You will be asked to sign in before placing the order.</p>
            )}
            <Link className="quietLink" href="/products/">
              Continue shopping
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
