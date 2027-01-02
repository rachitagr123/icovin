import { AdminAccounts } from "../../../shop/admin-accounts";
import { privateMeta } from "../../../site";
export const metadata = privateMeta("/admin/accounts/", "Admin accounts");
export default function Page() {
  return <AdminAccounts />;
}
