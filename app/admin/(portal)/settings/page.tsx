import { AdminSettings } from "../../../shop/admin-settings";
import { privateMeta } from "../../../site";
export const metadata = privateMeta("/admin/settings/", "Admin settings");
export default function Page() {
  return <AdminSettings />;
}
