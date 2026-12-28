"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { ingredientKey, type Product } from "./data";

export function Ingredients({ p }: { p: Product }) {
  const real = !!p.ingredients.length;
  const layers = real
    ? p.ingredients
    : [
        ["Motif", p.motif],
        ["Status", "Concept only"],
      ];
  const [active, setActive] = useState(-1);
  useEffect(() => {
    const selected = new URLSearchParams(location.search).get("ingredient");
    if (selected)
      setActive(
        p.ingredients.findIndex(([name]) => ingredientKey(name) === selected),
      );
  }, [p.ingredients]);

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
    <section className="inside" id="inside" data-layer={active}>
      <div className="wrap split spaceBlock">
        <div className="heading">
          <h2>{real ? "Inside the film" : "Behind the pack"}</h2>
          <p>
            {real
              ? "Amounts shown on the mockup. Serving size and reference values need confirmation."
              : "A colour and texture study. Formula and purpose are pending."}
          </p>
          <ol className="componentsList">
            {layers.map(([name, amount], i) => (
              <li key={name}>
                {real ? (
                  <button
                    className="layerButton"
                    aria-pressed={active === i}
                    onClick={() => toggle(i)}
                    aria-controls="filmStudy"
                  >
                    <span>{name}</span>
                    <strong>{amount}</strong>
                  </button>
                ) : (
                  <>
                    <span>{name}</span>
                    <strong>{amount}</strong>
                  </>
                )}
              </li>
            ))}
          </ol>
          {real && (
            <a className="compareShortcut" href="/compare/#ingredients">
              Compare both strips <ArrowUpRight size={18} />
            </a>
          )}
        </div>
        <div className="layerFigure" id="filmStudy">
          <div className="layerStage" aria-hidden="true">
            {layers.map(([name, amount], i) => (
              <div
                key={name}
                className="stratum"
                data-lit={active === i}
                style={
                  { "--n": i - (layers.length - 1) * 0.5 } as CSSProperties
                }
              >
                <div />
                <span>{amount}</span>
              </div>
            ))}
          </div>
          <small aria-live="polite" aria-atomic="true">
            {active !== -1 && <b key={active}>{layers[active].join(" · ")}</b>}
            {real ? "Ingredient illustration" : "Concept render"}
          </small>
        </div>
      </div>
    </section>
  );
}
