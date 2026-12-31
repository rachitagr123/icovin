"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Plus, Search, X } from "lucide-react";
import { products, ingredientKey } from "../data";
import { useStrip } from "../strip-route";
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
      terms: [name, aliases[name] || ""].map(clean),
    };
  });
type Entry = (typeof entries)[number];
const b12 = (entry: Entry) =>
  entry.name === "Vitamin B12" || entry.name === "Methylcobalamin";
function boxFact(box: (typeof products)[number], name: string) {
  const amount = box.ingredients.find(([n]) => n === name)?.[1];
  return box.name + (amount ? " · " + amount : " · amount not listed");
}
export function IngredientGuide() {
  const [query, setQuery] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const product = useStrip();
  // A direct link can arrive before the selected box has replaced the full index.
  useEffect(() => {
    function openEntry() {
      if (!location.hash) return;
      const requested = new URLSearchParams(location.search).get("product");
      if (requested && requested !== product?.slug) return;
      const row = document.getElementById(location.hash.slice(1));
      if (!(row instanceof HTMLDetailsElement) || !row.closest(".guideEntries"))
        return;
      row.open = true;
      row.scrollIntoView({ block: "center", behavior: "instant" });
    }
    openEntry();
    window.addEventListener("hashchange", openEntry);
    return () => window.removeEventListener("hashchange", openEntry);
  }, [product]);
  const term = clean(query);
  // Keep the printed order when reading one box, alphabetical in the full index.
  const scope = product
    ? product.ingredients.flatMap(([ingredient]) => {
        const entry = entries.find(({ name }) => name === ingredient);
        return entry ? [{ ...entry, boxes: [product] }] : [];
      })
    : entries;
  const matches = scope.filter(
    ({ terms, boxes }) =>
      terms.some((t) => t.includes(term)) ||
      boxes.some((box) => clean(box.name).includes(term)),
  );
  const forms = matches.filter(b12);
  const groups = matches
    .filter((entry) => !b12(entry) || entry === forms[0])
    .map((entry) => (b12(entry) ? forms : [entry]));
  function selectBox(slug?: string) {
    setQuery("");
    const url = new URL(window.location.href);
    if (slug) url.searchParams.set("product", slug);
    else url.searchParams.delete("product");
    url.hash = "";
    if (url.href === window.location.href) return;
    window.history.pushState(null, "", url);
    window.dispatchEvent(new Event("stripchange"));
  }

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
          Choose a box to read its ingredients in label order, or search the
          full guide by name.
        </p>
        <div className="guideShelf" role="group" aria-label="Browse by box">
          <div className="guideShelfHeading">
            <span>Browse by box</span>
            <button
              type="button"
              aria-pressed={!product}
              onClick={() => selectBox()}
            >
              All boxes
            </button>
          </div>
          <div className="guideChoices">
            {products.map(({ slug, name }) => (
              <button
                key={slug}
                type="button"
                aria-pressed={product?.slug === slug}
                onClick={() =>
                  selectBox(product?.slug === slug ? undefined : slug)
                }
              >
                <img
                  alt=""
                  width="64"
                  height="80"
                  src={"/images/thumbnails/" + slug + ".webp"}
                />
                {name}
              </button>
            ))}
          </div>
        </div>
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
            placeholder={
              product
                ? "Search " + product.name + " ingredients"
                : "Try B12 or Wingz"
            }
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
          {matches.length} of {scope.length} {product?.name}{" "}
          {scope.length === 1 ? "ingredient" : "ingredients"}
        </p>
      </div>
      <div className="guideEntries">
        {product && (
          <div className="guidePackTitle">
            <h2>{product.name}</h2>
            <a href={"/products/" + product.slug + "/#label"}>
              Label details <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        )}
        {groups.map((group) => (
          <div key={group[0].name} className="guideGroup">
            {group.length > 1 && (
              <p className="guideFamily">
                Twelvz names its form of B12 as methylcobalamin. The Sparkz and
                Wingz box fronts list B12 without specifying the form.
              </p>
            )}
            {group.map(({ name, boxes }) => {
              const [label, href] = references[name];
              return (
                <details
                  id={ingredientKey(name)}
                  key={name}
                  onToggle={(e) => {
                    if (
                      !e.currentTarget.open &&
                      location.hash === "#" + ingredientKey(name)
                    )
                      history.replaceState(
                        history.state,
                        "",
                        location.pathname + location.search,
                      );
                  }}
                >
                  <summary>
                    {product ? (
                      <>
                        <span>{name}</span>
                        <small className="guideAmount">
                          {product.ingredients.find(([n]) => n === name)?.[1] ||
                            "Amount not listed"}
                        </small>
                      </>
                    ) : (
                      <>
                        <span>
                          {name}
                          <small>
                            {boxes
                              .map((box) => boxFact(box, name))
                              .join("   /   ")}
                          </small>
                        </span>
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
                      </>
                    )}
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
          </div>
        ))}
        {!matches.length && (
          <div className="guideEmpty">
            <p>
              {product
                ? "No match on the front of the " + product.name + " box."
                : "No matches. Try a shorter name or a product like Snooz."}
            </p>
            {product && (
              <button
                onClick={() => {
                  selectBox();
                  field.current?.focus();
                }}
              >
                Search all boxes
              </button>
            )}
            <button onClick={reset}>
              {product ? "Clear search" : "Show all ingredients"}
            </button>
          </div>
        )}
        {matches.length > 0 && product && (
          <a
            className="guideCompare"
            href={"/compare/?left=" + product.slug + "#ingredients"}
          >
            Compare {product.name} with another strip{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
        <p className="guideNote">
          This guide covers the ingredients listed on the box fronts. Check the
          full product label for serving details and warnings.
        </p>
      </div>
    </section>
  );
}
