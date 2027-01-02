import { AdminOrders } from "../../../shop/admin-orders";
import { privateMeta } from "../../../site";
export const metadata = privateMeta("/admin/orders/", "Admin orders");
export default function Page() {
  return <AdminOrders />;
}
