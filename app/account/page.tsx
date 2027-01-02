import { AccountPage } from "../shop/account-page";
import { privateMeta } from "../site";
export const metadata = privateMeta("/account/", "Account");
export default function Page() {
  return <AccountPage />;
}
