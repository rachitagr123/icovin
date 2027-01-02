"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "./client";
import { AdminHeading } from "./admin-shell";
import { rupees } from "./money";
import { orderDate, StatusPill } from "./ui";
import type { Order } from "./types";

export function AdminHome() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [counts, setCounts] = useState({ accounts: 0, products: 0 });
  useEffect(() => {
    Promise.all([
      supabase.from("orders").select("*").order("created_at", { ascending: false }),
      supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "customer"),
      supabase.from("products").select("id", { count: "exact", head: true }).eq("active", true),
    ]).then(([orderRes, accountRes, productRes]) => {
      setOrders((orderRes.data as Order[]) ?? []);
      setCounts({ accounts: accountRes.count ?? 0, products: productRes.count ?? 0 });
    });
  }, []);
  const live = (orders ?? []).filter((order) => order.status !== "cancelled");
  const toShip = live.filter((order) => order.status === "placed" || order.status === "packed");
  const value = live.reduce((sum, order) => sum + order.total_paise, 0);

  return (
    <>
      <AdminHeading title="Overview" note="How the store is doing." />
      <div className="adminStats">
        <div><span>Orders to ship</span><b>{toShip.length}</b></div>
        <div><span>Order value (unpaid included)</span><b>{rupees(value)}</b></div>
        <div><span>Customers</span><b>{counts.accounts}</b></div>
        <div><span>Products on sale</span><b>{counts.products}</b></div>
      </div>
      <div className="adminCard">
        <div className="cardHead">
          <h2>Latest orders</h2>
          <Link href="/admin/orders/">All orders</Link>
        </div>
        {orders === null ? (
          <p>Loading…</p>
        ) : orders.length === 0 ? (
          <p>No orders yet. New orders will show here.</p>
        ) : (
          <div className="tableWrap">
            <table>
              <thead>
                <tr><th>Order</th><th>Date</th><th>Customer</th><th>Status</th><th>Amount</th></tr>
              </thead>
              <tbody>
                {orders.slice(0, 8).map((order) => (
                  <tr key={order.id}>
                    <td>{order.order_no}</td>
                    <td>{orderDate(order.created_at)}</td>
                    <td>{order.full_name}</td>
                    <td><StatusPill status={order.status} /></td>
                    <td>{rupees(order.total_paise)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
