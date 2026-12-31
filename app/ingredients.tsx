"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ArrowUpRight, ArrowRight, ArrowLeft, Plus, Minus } from "lucide-react";
import { products, ingredientKey, type Product } from "./data";

import { compareUrl, filterQuery, matchesGroup } from "./filters";
import { useCollectionGroup } from "./collection-back";
import { briefs, references } from "./briefs";

// A goal can isolate a single formula. Keep its return link, but let
// the arrows browse the range instead of trapping the user on one box.
export function ProductStepper({ slug }: { slug: string }) {
  const group = useCollectionGroup();
  const selection = products.filter((p) => matchesGroup(p, group));
  const filtered =
    selection.length > 1 && selection.some((p) => p.slug === slug);
  const range = filtered ? selection : products;
  const index = range.findIndex((p) => p.slug === slug);
  const sibling = (direction: number) => {
    const target = range[(index + direction + range.length) % range.length];
    const Icon = direction === 1 ? ArrowRight : ArrowLeft;
    return (
      <a
        aria-label={
          (direction === 1 ? "Next strip, " : "Previous strip, ") + target.name
        }
        href={
          "/products/" +
          target.slug +
          "/" +
          (filtered ? filterQuery(group) : "")
        }
        title={target.name}
      >
        <Icon size={19} aria-hidden="true" />
      </a>
    );
  };
  return (
    <div className="stripStepper">
      {sibling(-1)}
      <span>
        <span className="sr-only">Strip </span>
        {String(index + 1).padStart(2, "0")}
        <span aria-hidden="true"> / </span>
        <span className="sr-only"> of </span>
        {String(range.length).padStart(2, "0")}
      </span>
      {sibling(1)}
    </div>
  );
}

export function Ingredients({ p }: { p: Product }) {
  const group = useCollectionGroup();
  const layers = p.ingredients;
  const [active, setActive] = useState(-1);
  useEffect(() => {
    const restore = () => {
      const selected = new URLSearchParams(location.search).get("ingredient");
      setActive(
        p.ingredients.findIndex(([name]) => ingredientKey(name) === selected),
      );
    };
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [p.ingredients]);

  const source = active >= 0 ? references[layers[active][0]] : undefined;
  function toggle(i: number) {
    const chosen = active === i ? -1 : i;
    setActive(chosen);
    const url = new URL(location.href);
    if (chosen === -1) url.searchParams.delete("ingredient");
    else url.searchParams.set("ingredient", ingredientKey(layers[chosen][0]));
    if (url.hash !== "#inside") url.hash = "inside";
    history.replaceState(history.state, "", url);
  }
  return (
    <section className="inside labelledFilm" id="inside" data-layer={active}>
      <div className="wrap split spaceBlock">
        <div className="heading">
          <h2>
            What’s in <em>{p.name}?</em>
          </h2>
        </div>
        <div
          className="layerFigure"
          id="filmStudy"
          style={{ "--layers": layers.length } as CSSProperties}
        >
          <div className="layerStage" aria-hidden="true">
            {layers.map(([name], i) => (
              <div
                key={name}
                className="stratum"
                data-lit={active === i}
                style={
                  { "--n": i - (layers.length - 1) * 0.5 } as CSSProperties
                }
              >
                <div>
                  <label htmlFor={`layer-${i}`} />
                </div>
              </div>
            ))}
          </div>
          {layers.map(([name, amount], i) => (
            <button
              id={`layer-${i}`}
              className="layerButton"
              aria-label={[name, amount].filter(Boolean).join(", ")}
              key={name}
              style={{ "--n": i - (layers.length - 1) / 2 } as CSSProperties}
              aria-pressed={active === i}
              aria-controls="ingredientBrief"
              onClick={() => toggle(i)}
            >
              <span>
                {name}
                <strong>{amount}</strong>
              </span>
              {active === i ? (
                <Minus aria-hidden="true" />
              ) : (
                <Plus aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
        <div className="ingredientInfo">
          <div id="ingredientBrief" role="status" aria-atomic="true">
            {active === -1 ? (
              <div>
                <b>On the {p.name} pack</b>
                <p>
                  Select a name or a layer to see what the ingredient is. This
                  illustration shows the ingredients separately.
                </p>
              </div>
            ) : (
              <div key={active}>
                <b>{layers[active].filter(Boolean).join(" · ")}</b>
                <p>{briefs[layers[active][0]]}</p>
                {source && (
                  <a
                    className="briefSource"
                    href={source[1]}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read more · {source[0]}{" "}
                    <ArrowUpRight aria-hidden="true" size={15} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            )}
          </div>
          <noscript>
            {layers.map(([name, amount]) => (
              <p key={name}>
                <b>{[name, amount].filter(Boolean).join(" · ")}</b>{" "}
                {briefs[name]}
              </p>
            ))}
          </noscript>
          <p className="amountNote">
            {layers.every(([, amount]) => amount)
              ? "Amounts shown come from the box front."
              : "The box front does not list all amounts."}{" "}
            <a href="#label">Check label details</a>
          </p>
          <div className="ingredientRoutes">
            <a
              className="compareShortcut"
              href={
                "/ingredients/?product=" +
                p.slug +
                (active < 0 ? "" : "#" + ingredientKey(layers[active][0]))
              }
            >
              Ingredient guide <ArrowUpRight size={18} />
            </a>
            <a
              className="compareShortcut"
              href={compareUrl(group, p.slug) + "#ingredients"}
            >
              Compare strips <ArrowUpRight size={18} />
            </a>
            <a
              className="compareShortcut useGuide"
              href={"/how-strips-work/?product=" + p.slug}
            >
              How to use a strip <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
