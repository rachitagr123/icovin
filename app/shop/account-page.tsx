"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { LogOut, Mail, Phone, ShoppingBag } from "lucide-react";
import { supabase } from "./client";
import { useAuth } from "./auth";
import { RequireLogin } from "./guard";
import { OrderRow } from "./ui";
import type { Order } from "./types";

export function AccountPage() {
  return (
    <RequireLogin next="/account/" customerOnly>
      <AccountBody />
    </RequireLogin>
  );
}

function AccountBody() {
  const { profile, signOut } = useAuth();
  const [orders, setOrders] = useState<Order[] | null>(null);
  useEffect(() => {
    supabase
      .from("orders")
      .select("*, order_items(*)")
      .order("created_at", { ascending: false })
      .limit(3)
      .then(({ data }) => setOrders((data as Order[]) ?? []));
  }, []);
  const name = profile?.full_name || profile?.username || "there";

  return (
    <section className="storePage wide">
      <div className="pageHead">
        <h1>Hello, {name.split(" ")[0]}</h1>
        <p>Your details and recent orders.</p>
      </div>
      <div className="accountLayout">
        <div className="card profileCard">
          <span className="avatar" aria-hidden="true">
            {name.slice(0, 1).toUpperCase()}
          </span>
          <h2>{name}</h2>
          <p>
            <Mail size={16} aria-label="Email" /> {profile?.email}
          </p>
          {profile?.phone && (
            <p>
              <Phone size={16} aria-label="Mobile" /> {profile.phone}
            </p>
          )}
          <button type="button" className="storeBtn ghost" onClick={() => signOut("/")}>
            <LogOut size={16} /> Sign out
          </button>
        </div>
        <div className="card">
          <div className="cardHead">
            <h2>Recent orders</h2>
            {orders && orders.length > 0 && (
              <Link className="quietLink" href="/orders/">
                View all
              </Link>
            )}
          </div>
          {orders === null ? (
            <p>Loading your orders…</p>
          ) : orders.length === 0 ? (
            <div className="emptyCard">
              <ShoppingBag size={34} aria-hidden="true" />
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
        </div>
      </div>
    </section>
  );
}
