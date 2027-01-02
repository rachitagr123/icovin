"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { supabase } from "./client";
import { RequireLogin } from "./guard";
import { OrderRow } from "./ui";
import type { Order } from "./types";

export function OrdersPage() {
  return (
    <RequireLogin next="/orders/" customerOnly>
      <OrdersBody />
    </RequireLogin>
  );
}

function OrdersBody() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    supabase
      .from("orders")
      .select("*, order_items(*)")
      .order("created_at", { ascending: false })
      .then(({ data, error: loadError }) => {
        if (loadError) setError(loadError.message);
        setOrders((data as Order[]) ?? []);
      });
  }, []);
  return (
    <section className="storePage">
      <div className="pageHead">
        <h1>My orders</h1>
        <Link className="quietLink" href="/account/">
          Back to account
        </Link>
      </div>
      {error && <p className="storeError">{error}</p>}
      {orders === null ? (
        <p>Loading your orders…</p>
      ) : orders.length === 0 && !error ? (
        <div className="card emptyCard">
          <ShoppingBag size={40} aria-hidden="true" />
          <p>You have not placed an order yet.</p>
          <Link className="storeBtn" href="/products/">
            Shop the collection
          </Link>
        </div>
      ) : (
        <ul className="orderList">
          {orders.map((order) => (
            <OrderRow key={order.id} order={order} />
          ))}
        </ul>
      )}
    </section>
  );
}
