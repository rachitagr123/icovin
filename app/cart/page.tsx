import { CartPage } from "../shop/cart-page";
import { privateMeta } from "../site";
export const metadata = privateMeta("/cart/", "Cart");
export default function Page() {
  return <CartPage />;
}
