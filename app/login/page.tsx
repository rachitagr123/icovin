import { LoginForm } from "../shop/login-form";
import { privateMeta } from "../site";
export const metadata = privateMeta("/login/", "Sign in");
export default function Page() {
  return <LoginForm />;
}
