"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { ingredientKey, type Product } from "./data";

import { briefs, references } from "./briefs";

export function Ingredients({ p }: { p: Product }) {
  const layers = p.ingredients;
  const [active, setActive] = useState(-1);
  useEffect(() => {
    const selected = new URLSearchParams(location.search).get("ingredient");
    if (selected)
      setActive(
        p.ingredients.findIndex(([name]) => ingredientKey(name) === selected),
      );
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
          <h2>Inside the film</h2>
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
                  Select an ingredient to learn about it. The layers are a
                  visual guide to the box front.
                </p>
              </div>
            ) : (
              <div key={active}>
                <b>{layers[active][0]}</b>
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
            Amounts appear where listed on the box front. Check the full label
            for serving information.
          </p>
          <a
            className="compareShortcut"
            href={`/compare/?left=${p.slug}#ingredients`}
          >
            Compare strips <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
