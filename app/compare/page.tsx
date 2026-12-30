import { pageMeta } from "../site";
import { Comparison } from "./reader";
export const metadata = pageMeta(
  "/compare/",
  "Compare strips",
  "Compare two Icovin strips by ingredients, amounts and box details.",
);
export default function Page() {
  return (
    <section className="comparison">
      <h1 className="sr-only">Compare Icovin strips</h1>
      <Comparison />
    </section>
  );
}
