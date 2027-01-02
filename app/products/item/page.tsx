import { ExtraProduct } from "../../shop/extra-product";
import { privateMeta } from "../../site";
export const metadata = privateMeta("/products/item/", "Product");
export default function Page() {
  return <ExtraProduct />;
}
