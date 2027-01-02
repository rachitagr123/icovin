"use client";
import { Fragment, useEffect, useState } from "react";
import { supabase } from "./client";
import { AdminHeading } from "./admin-shell";
import { errorMessage, rupees } from "./money";
import { orderDate } from "./ui";
import { STATUS_LABEL, type Order, type OrderStatus } from "./types";

export function AdminOrders() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [openId, setOpenId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const load = () =>
    supabase
      .from("orders")
      .select("*, order_items(*)")
      .order("created_at", { ascending: false })
      .then(({ data, error: loadError }) => {
        if (loadError) setError(loadError.message);
        setOrders((data as Order[]) ?? []);
      });
  useEffect(() => {
    void load();
  }, []);

  async function setStatus(order: Order, status: OrderStatus) {
    if (status === "cancelled" && !confirm("Cancel " + order.order_no + "? This cannot be undone.")) {
      return;
    }
    setError("");
    const { error: saveError } = await supabase.rpc("admin_set_order_status", {
      p_order_id: order.id,
      p_status: status,
    });
    if (saveError) setError(errorMessage(saveError));
    else void load();
  }

  return (
    <>
      <AdminHeading title="Orders" note="Open an order to see the items and delivery address." />
      {error && <p className="storeError">{error}</p>}
      <div className="adminCard">
        {orders === null ? (
          <p>Loading…</p>
        ) : orders.length === 0 ? (
          <p>No orders yet. New orders will show here.</p>
        ) : (
          <div className="tableWrap">
            <table>
              <thead>
                <tr><th>Order</th><th>Date</th><th>Customer</th><th>Payment</th><th>Status</th><th>Amount</th><th></th></tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <Fragment key={order.id}>
                    <tr>
                      <td><b>{order.order_no}</b></td>
                      <td>{orderDate(order.created_at)}</td>
                      <td>{order.full_name}</td>
                      <td>{order.payment_status}</td>
                      <td>
                        <select
                          aria-label={"Status for " + order.order_no}
                          value={order.status}
                          disabled={order.status === "cancelled"}
                          onChange={(event) => setStatus(order, event.target.value as OrderStatus)}
                        >
                          {Object.entries(STATUS_LABEL).map(([value, label]) => (
                            <option key={value} value={value}>{label}</option>
                          ))}
                        </select>
                      </td>
                      <td>{rupees(order.total_paise)}</td>
                      <td>
                        <button
                          type="button"
                          aria-expanded={openId === order.id}
                          onClick={() => setOpenId(openId === order.id ? null : order.id)}
                        >
                          {openId === order.id ? "Hide" : "Details"}
                        </button>
                      </td>
                    </tr>
                    {openId === order.id && (
                      <tr className="orderDetail">
                        <td colSpan={7}>
                          <div>
                            <section>
                              <h3>Items</h3>
                              {(order.order_items ?? []).map((item) => (
                                <p key={item.id}>
                                  {item.name} × {item.qty} · {rupees(item.unit_paise * item.qty)}
                                </p>
                              ))}
                              <p>Delivery · {order.delivery_paise ? rupees(order.delivery_paise) : "Free"}</p>
                            </section>
                            <section>
                              <h3>Deliver to</h3>
                              <p>{order.full_name}</p>
                              <p>{order.phone}</p>
                              <p>{order.address_line}</p>
                              <p>{order.city}, {order.state} {order.pin}</p>
                            </section>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
