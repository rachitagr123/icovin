import { AdminLogin } from "../../shop/admin-login";
import { privateMeta } from "../../site";

export const metadata = privateMeta("/admin/login/", "Admin sign in");

export default function Page() {
  return <AdminLogin />;
}
