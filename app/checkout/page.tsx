import { CheckoutPage } from "../shop/checkout-page";
import { privateMeta } from "../site";
export const metadata = privateMeta("/checkout/", "Checkout");
export default function Page() {
  return <CheckoutPage />;
}
