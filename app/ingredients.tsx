"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { ingredientKey, type Product } from "./data";

// General ingredient information only. Source notes live in CONTENT.md.
const briefs: Record<string, string> = {
  Caffeine:
    "Caffeine is a stimulant found naturally in coffee beans and tea leaves.",
  "Vitamin B6":
    "Vitamin B6 helps the body process proteins. Chickpeas and fish are two food sources.",
  "Vitamin B12":
    "Vitamin B12 helps the body make red blood cells and maintain nerve cells.",
  Iron: "Iron is a mineral in haemoglobin, the protein that carries oxygen in red blood cells. Wingz lists microencapsulated iron as AB-Fortis.",
  "L-methylfolate":
    "Also called 5-MTHF, this is a form of folate, the B vitamin involved in making DNA.",
  "Vitamin C":
    "Vitamin C is found in fruit and vegetables. The body uses it to make collagen.",
  Methylcobalamin:
    "Methylcobalamin is an active form of vitamin B12. The Twelvz box lists the amount per film.",
  Melatonin:
    "Your brain releases this hormone as it gets dark. It helps set the timing of your sleep–wake cycle.",
  "L-theanine":
    "L-theanine is an amino acid found naturally in green tea and some mushrooms.",
  "Chamomile extract":
    "Chamomile is a herb often brewed as tea. The box front doesn’t specify which part of the plant the extract comes from.",
  Lutein:
    "Lutein is a pigment found in egg yolks and yellow corn. It collects in the macula, the central part of the retina.",
  Zeaxanthin:
    "Goji berries contain this yellow pigment. Along with lutein, it’s found in the central part of the retina.",
  Astaxanthin:
    "Certain algae make this reddish pigment. It gives salmon their distinctive pink colour.",
};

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
