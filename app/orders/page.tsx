import { OrdersPage } from "../shop/orders-page";
import { privateMeta } from "../site";
export const metadata = privateMeta("/orders/", "My orders");
export default function Page() {
  return <OrdersPage />;
}
