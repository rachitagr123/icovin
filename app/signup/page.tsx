import { SignupForm } from "../shop/signup-form";
import { privateMeta } from "../site";
export const metadata = privateMeta("/signup/", "Create account");
export default function Page() {
  return <SignupForm />;
}
