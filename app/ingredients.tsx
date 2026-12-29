"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { ingredientKey, type Product } from "./data";

// General ingredient information only. Source notes live in CONTENT.md.
const briefs: Record<string, string> = {
  Melatonin:
    "Your brain releases this hormone as it gets dark. It helps set the timing of your sleep–wake cycle.",
  "L-theanine":
    "L-theanine is an amino acid found naturally in green tea and some mushrooms.",
  "Chamomile extract":
    "Chamomile is a herb often brewed as tea. The mockup doesn’t specify which part of the plant the extract comes from.",
  Lutein:
    "Lutein is a pigment found in egg yolks and yellow corn. It collects in the macula, the central part of the retina.",
  Zeaxanthin:
    "Goji berries contain this yellow pigment. Along with lutein, it’s found in the central part of the retina.",
  Astaxanthin:
    "Certain algae make this reddish pigment. It gives salmon their distinctive pink colour.",
};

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
    <section
      className={real ? "inside labelledFilm" : "inside"}
      id="inside"
      data-layer={active}
    >
      <div className="wrap split spaceBlock">
        <div className="heading">
          <h2>{real ? "Inside the film" : "Behind the pack"}</h2>
          {!real && (
            <p>A colour and texture study. Formula and purpose are pending.</p>
          )}
          {!real && (
            <ol className="componentsList">
              {layers.map(([name, amount]) => (
                <li key={name}>
                  <span>{name}</span>
                  <strong>{amount}</strong>
                </li>
              ))}
            </ol>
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
                <div>{real && <label htmlFor={`layer-${i}`} />}</div>
                {!real && <span>{amount}</span>}
              </div>
            ))}
          </div>
          {real ? (
            layers.map(([name, amount], i) => (
              <button
                id={`layer-${i}`}
                className="layerButton"
                aria-label={`${name}, ${amount}`}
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
            ))
          ) : (
            <small>Concept render</small>
          )}
        </div>
        {real && (
          <div className="ingredientInfo">
            <div id="ingredientBrief" role="status" aria-atomic="true">
              {active === -1 ? (
                <div>
                  <b>On the {p.name} pack</b>
                  <p>
                    Each layer represents one of the ingredients listed on the
                    pack. Select a layer or its name to learn more.
                  </p>
                </div>
              ) : (
                <div key={active}>
                  <b>{layers[active][0]}</b>
                  <p>{briefs[layers[active][0]]}</p>
                </div>
              )}
            </div>
            <noscript>
              {layers.map(([name, amount]) => (
                <p key={name}>
                  <b>
                    {name} · {amount}
                  </b>{" "}
                  {briefs[name]}
                </p>
              ))}
            </noscript>
            <p className="amountNote">
              Illustration only. Amounts come from the mockup. Serving size and
              daily reference values are unconfirmed.
            </p>
            <a className="compareShortcut" href="/compare/#ingredients">
              Compare both strips <ArrowUpRight size={18} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
