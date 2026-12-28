import { type Product, label, products, pending } from "./data";
import { Fan, Steps } from "./gallery";
import { Seal } from "./identity";
import { Plus } from "lucide-react";
export function Range() {
  return (
    <section className="collection" id="products">
      <h2>The collection</h2>
      <Fan />
      <a className="compareShortcut" href="/compare/">
        Compare Snooz and Visionz <span aria-hidden="true">↗</span>
      </a>
      <p className="fine">Concept renders · Final labels pending</p>
    </section>
  );
}
export function Instructions({ defer = false }: { defer?: boolean }) {
  return (
    <section className="ritual" id="how">
      <Steps defer={defer} />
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
      <a className="compareShortcut" href={"/contact/?product=" + p.slug}>
        Ask about {p.name} ↗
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
            Mockup information only. Full labels and safety information are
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
