import { AdminHome } from "../../shop/admin-home";
import { privateMeta } from "../../site";
export const metadata = privateMeta("/admin/", "Admin");
export default function Page() {
  return <AdminHome />;
}
