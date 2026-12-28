import { Comparison } from "./reader";
export const metadata = {
  title: "Compare Snooz and Visionz",
  description:
    "Read the two available Icovin mockups together, from ingredients and amounts to pack details.",
};
export default function Page() {
  return (
    <section className="comparison">
      <h1 className="sr-only">Compare Snooz and Visionz</h1>
      <Comparison />
    </section>
  );
}
