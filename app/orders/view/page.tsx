import { OrderView } from "../../shop/order-view";
import { privateMeta } from "../../site";
export const metadata = privateMeta("/orders/view/", "Order");
export default function Page() {
  return <OrderView />;
}
