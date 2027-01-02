import { AdminProducts } from "../../../shop/admin-products";
import { privateMeta } from "../../../site";
export const metadata = privateMeta("/admin/products/", "Admin products");
export default function Page() {
  return <AdminProducts />;
}
