import { Comparison } from "./reader";
export const metadata = {
  title: "Compare Icovin strips",
  description:
    "Compare any two Icovin supplement strips by ingredients, amounts and box details.",
};
export default function Page() {
  return (
    <section className="comparison">
      <h1 className="sr-only">Compare Icovin strips</h1>
      <Comparison />
    </section>
  );
}
