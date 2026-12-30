"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, Plus, Search, X } from "lucide-react";
import { products, ingredientKey } from "../data";
import { briefs, references } from "../briefs";
import "./guide.css";

const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const aliases: Record<string, string> = {
  Iron: "AB-Fortis",
  Methylcobalamin: "Vitamin B12",
  "L-methylfolate": "folate 5-MTHF",
};
const entries = Object.keys(briefs)
  .sort()
  .map((name) => {
    const boxes = products.filter((p) =>
      p.ingredients.some(([ingredient]) => ingredient === name),
    );
    return {
      name,
      boxes,
      terms: [name, aliases[name] || "", ...boxes.map((p) => p.name)].map(
        clean,
      ),
    };
  });
export function IngredientGuide() {
  const [query, setQuery] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const term = clean(query);
  const matches = entries.filter((entry) =>
    entry.terms.some((t) => t.includes(term)),
  );
  function reset() {
    setQuery("");
    field.current?.focus();
  }
  return (
    <section className="ingredientGuide wrap">
      <div className="guideIntro">
        <h1>
          Ingredient <em>guide</em>
        </h1>
        <p>
          Look up a name on your box. See what it means and which strips list
          it.
        </p>
        <div
          className="guideSearch"
          role="search"
          aria-label="Ingredient guide"
        >
          <Search size={20} aria-hidden="true" />
          <input
            ref={field}
            type="text"
            autoComplete="off"
            aria-label="Find an ingredient or product"
            placeholder="Try B12 or Wingz"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              className="guideReset"
              aria-label="Clear filter"
              onClick={reset}
            >
              <X size={18} />
            </button>
          )}
        </div>
        <p className="resultCount" role="status">
          {matches.length} of {entries.length} ingredients
        </p>
      </div>
      <div className="guideEntries">
        {matches.map(({ name, boxes }) => {
          const [label, href] = references[name];
          return (
            <details id={ingredientKey(name)} key={name}>
              <summary>
                <span>{name}</span>
                <span className="guideBoxes" aria-hidden="true">
                  {boxes.map(({ slug }) => (
                    <img
                      alt=""
                      key={slug}
                      width="36"
                      height="45"
                      src={"/images/thumbnails/" + slug + ".webp"}
                    />
                  ))}
                </span>
                <Plus size={20} aria-hidden="true" />
              </summary>
              <div className="guideBody">
                <p>{briefs[name]}</p>
                <div>
                  {boxes.map((box) => (
                    <a
                      key={box.slug}
                      href={
                        "/products/" +
                        box.slug +
                        "/?ingredient=" +
                        ingredientKey(name) +
                        "#inside"
                      }
                    >
                      View {box.name}{" "}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ))}
                </div>
                <a href={href} rel="noreferrer" target="_blank">
                  Read more · {label}{" "}
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </details>
          );
        })}
        {!matches.length && (
          <div className="guideEmpty">
            <p>No matches. Try a shorter name.</p>
            <button onClick={reset}>Show all ingredients</button>
          </div>
        )}
        <p className="guideNote">
          This guide covers the ingredients listed on the box fronts. Check the
          full product label for serving details and warnings.
        </p>
      </div>
    </section>
  );
}
