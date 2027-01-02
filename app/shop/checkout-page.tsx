"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "./client";
import { useAuth } from "./auth";
import { useCart } from "./cart";
import { useCartItems } from "./cart-items";
import { RequireLogin } from "./guard";
import { errorMessage, rupees } from "./money";

export function CheckoutPage() {
  return (
    <RequireLogin next="/checkout/">
      <CheckoutForm />
    </RequireLogin>
  );
}

function CheckoutForm() {
  const router = useRouter();
  const { profile } = useAuth();
  const { clear } = useCart();
  const { items, subtotal, delivery, total, ready } = useCartItems();
  const [form, setForm] = useState({
    fullName: profile?.full_name || "",
    phone: profile?.phone || "",
    address: "",
    city: "",
    state: "",
    pin: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (key: keyof typeof form) => (event: { target: { value: string } }) =>
    setForm({ ...form, [key]: event.target.value });

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!items.length) {
      setError("Your cart is empty.");
      return;
    }
    setBusy(true);
    setError("");
    const { data, error: placeError } = await supabase.rpc("place_order", {
      p_full_name: form.fullName,
      p_phone: form.phone,
      p_address_line: form.address,
      p_city: form.city,
      p_state: form.state,
      p_pin: form.pin,
      p_items: items.map(({ line }) => ({ slug: line.slug, qty: line.qty })),
    });
    if (placeError) {
      setBusy(false);
      setError(errorMessage(placeError));
      return;
    }
    router.replace("/orders/view/?id=" + data.id);
    clear();
  }

  return (
    <section className="storePage wide">
      <div className="pageHead">
        <h1>Checkout</h1>
      </div>
      {ready && items.length === 0 && !busy ? (
        <div className="card emptyCard">
          <p>Your cart is empty.</p>
          <Link className="storeBtn" href="/products/">
            Browse the collection
          </Link>
        </div>
      ) : (
        <div className="splitLayout">
          <form className="card formCard" onSubmit={submit}>
            <h2>Delivery details</h2>
            <div className="storeTwo">
              <label>
                Full name
                <input value={form.fullName} onChange={set("fullName")} required autoComplete="name" />
              </label>
              <label>
                Mobile
                <input value={form.phone} onChange={set("phone")} required inputMode="numeric" autoComplete="tel" placeholder="10-digit number" />
              </label>
            </div>
            <label>
              Address
              <input value={form.address} onChange={set("address")} required autoComplete="street-address" placeholder="House number, street, area" />
            </label>
            <div className="storeTwo">
              <label>
                City
                <input value={form.city} onChange={set("city")} required autoComplete="address-level2" />
              </label>
              <label>
                State
                <input value={form.state} onChange={set("state")} required autoComplete="address-level1" />
              </label>
            </div>
            <label className="shortField">
              PIN code
              <input value={form.pin} onChange={set("pin")} required inputMode="numeric" autoComplete="postal-code" placeholder="6 digits" />
            </label>
            {error && <p className="storeError">{error}</p>}
            <button className="storeBtn" disabled={busy || items.length === 0}>
              {busy ? "Placing order…" : "Place order"}
            </button>
          </form>
          <div className="card summaryCard">
            <h2>Order summary</h2>
            <ul className="miniLines">
              {items.map(({ line, product }) => (
                <li key={line.slug}>
                  <span className="thumb">
                    <img src={product.image} alt="" />
                  </span>
                  <span>
                    {product.name} × {line.qty}
                  </span>
                  <strong>{rupees(product.price_paise * line.qty)}</strong>
                </li>
              ))}
            </ul>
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
            <div className="payInactive">
              <b>Payment</b>
              <p>Online payment is not active yet. Your order will be saved as unpaid.</p>
              <button type="button" className="storeBtn ghost" disabled>
                Pay with Razorpay
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
