import { type Product, label, products, pending } from "./data";
import { Fan, Steps, CompareSelection } from "./gallery";
import { Seal } from "./identity";
import { ProductRecords } from "./product-records";
import { Plus } from "lucide-react";
export function Range() {
  return (
    <section className="collection" id="products">
      <h2>The collection</h2>
      <Fan />
      <CompareSelection />
      <p className="fine">Five formulas · Final labels pending</p>
    </section>
  );
}
export function Instructions({
  defer = false,
  slug,
}: {
  defer?: boolean;
  slug?: string;
}) {
  return (
    <section className="ritual" id="how">
      <Steps defer={defer} slug={slug} />
    </section>
  );
}
export function Panel({ p }: { p: Product }) {
  const facts = label(p);
  const gaps = facts.filter(([, value]) => value === pending);
  return (
    <div className="label">
      <strong>NOT FOR MEDICINAL USE</strong>
      <dl>
        {facts
          .filter(([, value]) => value !== pending)
          .map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
      </dl>
      {gaps.length > 0 && (
        <div className="pendingFacts">
          <strong>{pending}</strong>
          <ul>
            {gaps.map(([key]) => (
              <li key={key}>{key}</li>
            ))}
          </ul>
        </div>
      )}
      <ProductRecords product={p.slug} />
      <a className="compareShortcut" href={"/contact/?product=" + p.slug}>
        Draft a question about {p.name} ↗
      </a>
    </div>
  );
}
export function Labels() {
  return (
    <section className="labelIndex" id="label">
      <div className="wrap split spaceBlock">
        <div className="heading">
          <h2>Label details</h2>
          <p>
            Based on the box front. Full labels and safety information are
            pending.
          </p>
        </div>
        <div className="indexList">
          {products.map((p) => (
            <details key={p.slug}>
              <summary>
                <Seal slug={p.slug} />
                <span>{p.name}</span> <Plus />
              </summary>
              <Panel p={p} />
              <a className="textlink" href={"/products/" + p.slug + "/"}>
                View {p.name} ↗
              </a>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
