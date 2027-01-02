"use client";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { rupees } from "./money";
import { STATUS_LABEL, type Order, type OrderStatus } from "./types";

export function Qty({
  value,
  max,
  onChange,
  label,
}: {
  value: number;
  max: number;
  onChange: (value: number) => void;
  label: string;
}) {
  return (
    <div className="qty" role="group" aria-label={label}>
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <Minus size={16} />
      </button>
      <span aria-live="polite">{value}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}

export function StatusPill({ status }: { status: OrderStatus }) {
  return <span className={"statusPill " + status}>{STATUS_LABEL[status]}</span>;
}

export function orderDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function OrderRow({ order }: { order: Order }) {
  const items = order.order_items ?? [];
  return (
    <li>
      <Link className="orderRow" href={"/orders/view/?id=" + order.id}>
        <span className="thumb">
          {items[0]?.image && <img src={items[0].image} alt="" />}
        </span>
        <span className="orderInfo">
          <b>{order.order_no}</b>
          <span>{items.map((item) => item.name + " × " + item.qty).join(", ")}</span>
          <span>{orderDate(order.created_at)}</span>
        </span>
        <span className="orderEnd">
          <strong>{rupees(order.total_paise)}</strong>
          <StatusPill status={order.status} />
        </span>
      </Link>
    </li>
  );
}
