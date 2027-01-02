export type Role = "admin" | "customer";
export type OrderStatus =
  | "placed"
  | "packed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type Profile = {
  id: string;
  username: string;
  email: string | null;
  full_name: string | null;
  phone: string | null;
  role: Role;
  disabled: boolean;
};

export type CatalogProduct = {
  id?: number;
  slug: string;
  name: string;
  description: string;
  goal: string;
  image: string;
  price_paise: number;
  stock: number;
  active: boolean;
  sort: number;
};

export type CartLine = {
  slug: string;
  qty: number;
};

export type OrderItem = {
  id: number;
  slug: string;
  name: string;
  image: string | null;
  qty: number;
  unit_paise: number;
};

export type Order = {
  id: number;
  order_no: string;
  user_id: string;
  full_name: string;
  phone: string;
  address_line: string;
  city: string;
  state: string;
  pin: string;
  subtotal_paise: number;
  delivery_paise: number;
  total_paise: number;
  payment_status: string;
  status: OrderStatus;
  created_at: string;
  order_items?: OrderItem[];
};

export const STATUS_LABEL: Record<OrderStatus, string> = {
  placed: "Placed",
  packed: "Packed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};
