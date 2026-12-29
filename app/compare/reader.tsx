"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  documented,
  ingredientKey,
  label,
  pending,
  type Product,
} from "../data";
import { palette } from "../objects";
import { Inspect } from "../inspect";
const views = ["Overview", "Ingredients", "Label status"];
function rows(p: Product, view: number) {
  if (view === 1) return p.ingredients;
  if (view === 2)
    return [
      ["Ingredients", "Partial list"],
      ["Serving size", "Pending"],
      ["Warnings", "Pending"],
      ["FSSAI licence", "Pending"],
    ];
  const facts = label(p);
  return [
    ["Format", "Oral strip"],
    ...facts
      .filter(([key]) => key === "Pack" || key === "Flavour")
      .map(([k, v]) => [
        k,
        v === pending
          ? "Pending"
          : v.replace(" in the mockup", "").replace(" (mockup only)", ""),
      ]),
  ];
}
export function Comparison() {
  const [view, change] = useState(0);
  useEffect(() => {
    const viewHash = () =>
      change(
        location.hash === "#ingredients"
          ? 1
          : location.hash === "#status"
            ? 2
            : 0,
      );
    viewHash();
    window.addEventListener("hashchange", viewHash);
    return () => window.removeEventListener("hashchange", viewHash);
  }, []);
  return (
    <>
      <div
        className="compareModes"
        role="group"
        aria-label="Comparison details"
      >
        {views.map((v, i) => (
          <button
            id={["overview", "ingredients", "status"][i]}
            key={v}
            aria-pressed={i === view}
            onClick={() => {
              change(i);
              history.replaceState(
                history.state,
                "",
                ["#overview", "#ingredients", "#status"][i],
              );
            }}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="duet">
        {documented.map((p) => (
          <article className="compareItem" key={p.slug} style={palette(p)}>
            <a
              className="compareArt"
              href={"/products/" + p.slug + "/"}
              aria-label={"View " + p.name}
            >
              <img
                alt=""
                width="640"
                height="800"
                src={"/images/" + p.slug + ".webp"}
              />
            </a>
            <div className="compareWords">
              <h2>
                <a href={"/products/" + p.slug + "/"}>
                  {p.name}
                  <ArrowUpRight />
                </a>
              </h2>
              <p>{p.goal}</p>
              <dl key={view}>
                {rows(p, view).map(([k, v]) => (
                  <div key={k}>
                    <dt>
                      {view === 1 ? (
                        <a
                          className="ingredientLink"
                          href={`/products/${p.slug}/?ingredient=${ingredientKey(k)}#inside`}
                        >
                          {k}
                        </a>
                      ) : (
                        k
                      )}
                    </dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <noscript>
                <p className="staticCompare">
                  Mockup amounts · Serving size unconfirmed
                </p>
                <dl>
                  {p.ingredients.map(([name, amount]) => (
                    <div key={name}>
                      <dt>{name}</dt>
                      <dd>{amount}</dd>
                    </div>
                  ))}
                </dl>
              </noscript>
              <Inspect p={p} />
            </div>
          </article>
        ))}
      </div>
      <div className="compareNote" role="status">
        <p>
          {
            [
              "Concept renders. Only Snooz and Visionz have product information in the supplied mockups.",
              "Amounts are from the mockups. Serving size and daily reference values are unconfirmed.",
              "Full labels are pending. Open each product for the complete list of missing information.",
            ][view]
          }
        </p>
      </div>
      <div className="compareLinks">
        {documented.map((p) => (
          <a key={p.slug} href={"/products/" + p.slug + "/#label"}>
            {p.name} label <ArrowUpRight size={16} />
          </a>
        ))}
      </div>
    </>
  );
}
