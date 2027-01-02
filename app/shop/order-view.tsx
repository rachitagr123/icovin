"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "./client";
import { RequireLogin } from "./guard";
import { rupees } from "./money";
import { orderDate, StatusPill } from "./ui";
import { STATUS_LABEL, type Order, type OrderStatus } from "./types";

const STEPS: OrderStatus[] = ["placed", "packed", "shipped", "delivered"];

export function OrderView() {
  return (
    <RequireLogin next="/orders/">
      <OrderBody />
    </RequireLogin>
  );
}

function OrderBody() {
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("id");
    if (!id) {
      setError("That order could not be found.");
      return;
    }
    supabase
      .from("orders")
      .select("*, order_items(*)")
      .eq("id", id)
      .maybeSingle()
      .then(({ data, error: loadError }) => {
        if (loadError || !data) setError("That order could not be found.");
        else setOrder(data as Order);
      });
  }, []);
  if (error || !order) {
    return (
      <section className="storePage">
        <div className="pageHead">
          <h1>Order</h1>
        </div>
        {error ? <p className="storeError">{error}</p> : <p>Loading your order…</p>}
      </section>
    );
  }
  const current = STEPS.indexOf(order.status);
  return (
    <section className="storePage">
      <div className="pageHead">
        <h1>{order.order_no}</h1>
        <Link className="quietLink" href="/orders/">
          All orders
        </Link>
      </div>
      <div className="card">
        <div className="cardHead">
          <p>
            Ordered on {orderDate(order.created_at)} · Payment {order.payment_status}
          </p>
          <StatusPill status={order.status} />
        </div>
        {order.status !== "cancelled" && (
          <ol className="track">
            {STEPS.map((step, index) => (
              <li key={step} className={index <= current ? "done" : undefined}>
                {STATUS_LABEL[step]}
              </li>
            ))}
          </ol>
        )}
      </div>
      <div className="card">
        <h2>Items</h2>
        <ul className="miniLines">
          {(order.order_items ?? []).map((item) => (
            <li key={item.id}>
              <span className="thumb">{item.image && <img src={item.image} alt="" />}</span>
              <span>
                {item.name} × {item.qty}
              </span>
              <strong>{rupees(item.unit_paise * item.qty)}</strong>
            </li>
          ))}
        </ul>
        <dl className="sumRows">
          <div>
            <dt>Subtotal</dt>
            <dd>{rupees(order.subtotal_paise)}</dd>
          </div>
          <div>
            <dt>Delivery</dt>
            <dd>{order.delivery_paise ? rupees(order.delivery_paise) : "Free"}</dd>
          </div>
          <div className="sumTotal">
            <dt>Total</dt>
            <dd>{rupees(order.total_paise)}</dd>
          </div>
        </dl>
      </div>
      <div className="card">
        <h2>Delivering to</h2>
        <p>
          {order.full_name} · {order.phone}
          <br />
          {order.address_line}, {order.city}, {order.state} {order.pin}
        </p>
      </div>
    </section>
  );
}
